#!/usr/bin/env node
// Enrich data/repos.raw.json from the GitHub API, write daily star snapshots,
// and merge into data/repos.generated.json. Never crashes on a single bad repo.
import { readdir, unlink, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';
import { DATA, readJSON, writeJSON, readYAML, githubToken, laDate, loadOverrides } from './lib/io.mjs';
import { applyScanFlags } from '../lib/public-output.mjs';

const KEEP_DAYS = 40;
const STARS_DIR = join(DATA, 'stars');
const CACHE = join(DATA, 'github-cache.json');

const pick = (j) => ({
  full_name: j.full_name,
  name: j.name,
  owner: j.owner?.login,
  html_url: j.html_url,
  description: j.description,
  stars: j.stargazers_count,
  forks: j.forks_count,
  language: j.language,
  license: j.license?.spdx_id && j.license.spdx_id !== 'NOASSERTION' ? j.license.spdx_id : null,
  created_at: j.created_at,
  pushed_at: j.pushed_at,
  archived: !!j.archived,
  disabled: !!j.disabled,
  topics: j.topics || [],
  homepage: j.homepage || null,
  default_branch: j.default_branch,
});

async function fetchRepo(id, token, cached) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'therepodex-updater',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (cached?.etag) headers['If-None-Match'] = cached.etag;
  for (let attempt = 0; attempt < 3; attempt++) {
    let res;
    try {
      res = await fetch(`https://api.github.com/repos/${id}`, { headers, redirect: 'follow' });
    } catch (e) {
      if (attempt === 2) return { status: 'error', error: String(e) };
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      continue;
    }
    if (res.status === 304 && cached?.data) return { status: 'ok', data: cached.data, etag: cached.etag, notModified: true };
    if (res.ok) return { status: 'ok', data: pick(await res.json()), etag: res.headers.get('etag') };
    if ([404, 410, 451].includes(res.status)) return { status: 'missing', code: res.status };
    if (res.status === 403 || res.status === 429) {
      const reset = Number(res.headers.get('x-ratelimit-reset') || 0) * 1000;
      const wait = Math.min(Math.max(reset - Date.now(), 2000), 60000);
      if (attempt === 2) return { status: 'error', code: res.status };
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }
    if (attempt === 2) return { status: 'error', code: res.status };
  }
  return { status: 'error' };
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}

const daysBetween = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 86400000);

/** Snapshot taken 28–32 days before `today`, closest to 30. */
export async function referenceSnapshot(today, dir = STARS_DIR) {
  let files = [];
  try { files = (await readdir(dir)).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)); } catch {}
  const candidates = files
    .map((f) => ({ f, age: daysBetween(today, f.slice(0, 10)) }))
    .filter((x) => x.age >= 28 && x.age <= 32)
    .sort((a, b) => Math.abs(a.age - 30) - Math.abs(b.age - 30));
  return candidates.length ? readJSON(join(dir, candidates[0].f), null) : null;
}

export async function enrich({ token = githubToken(), today = laDate() } = {}) {
  const raw = await readJSON(join(DATA, 'repos.raw.json'), []);
  const overrides = await loadOverrides();
  const hide = new Set((overrides.hide || []).map((s) => s.toLowerCase()));
  const aliasTargets = new Set(Object.values(overrides.aliases || {}).map((s) => s.toLowerCase()));
  const cache = (await readJSON(CACHE, {})) || {};
  const genAliases = (await readYAML(join(DATA, 'aliases.generated.yaml'), {})) || {};
  if (!token) console.warn('No GitHub token: unauthenticated limit is 60/hour; most repos will fail.');

  const results = await pool(raw, 8, async (r) => {
    const id = r.url.replace('https://github.com/', '');
    const res = await fetchRepo(id, token, cache[r.id]);
    if (res.status === 'ok') cache[r.id] = { etag: res.etag, data: res.data };
    return { r, res };
  });

  const byId = new Map();
  const stats = { ok: 0, missing: 0, error: 0, renamed: 0 };
  for (const { r, res } of results) {
    let rec = { ...r };
    if (res.status === 'ok') {
      stats.ok++;
      const d = res.data;
      const newId = d.full_name.toLowerCase();
      if (newId !== r.id) { genAliases[r.id] = d.full_name; stats.renamed++; }
      rec = { ...rec, ...d, id: newId, url: d.html_url, missing: false };
    } else if (res.status === 'missing') {
      stats.missing++;
      if (aliasTargets.has(r.id)) continue; // typo target vanished: drop silently
      rec = { ...rec, missing: true, stars: null };
    } else {
      stats.error++;
      const c = cache[r.id]?.data;
      rec = c ? { ...rec, ...c, id: c.full_name.toLowerCase(), url: c.html_url, stale: true } : { ...rec, stars: null, fetch_error: true };
    }
    if (hide.has(rec.id)) continue;
    // Second-pass scan of GitHub author text already fetched (description, topics, homepage).
    // README is not fetched or executed.
    rec = applyScanFlags(rec);
    // a rename can collide with a repo already in the list: merge source notes
    if (byId.has(rec.id)) {
      const prev = byId.get(rec.id);
      prev.source_notes = [...new Set([...prev.source_notes, ...rec.source_notes])];
      prev.vault_one_liner ||= rec.vault_one_liner;
      prev.source_post ||= rec.source_post;
      continue;
    }
    byId.set(rec.id, rec);
  }

  // stars snapshot
  await mkdir(STARS_DIR, { recursive: true });
  const snap = {};
  for (const rec of byId.values()) if (Number.isInteger(rec.stars) && rec.full_name) snap[rec.full_name] = rec.stars;
  await writeJSON(join(STARS_DIR, `${today}.json`), snap);
  await copyFile(join(STARS_DIR, `${today}.json`), join(STARS_DIR, 'latest.json'));
  for (const f of await readdir(STARS_DIR)) {
    if (/^\d{4}-\d{2}-\d{2}\.json$/.test(f) && daysBetween(today, f.slice(0, 10)) > KEEP_DAYS) await unlink(join(STARS_DIR, f));
  }
  const ref = await referenceSnapshot(today);
  const refLower = ref ? Object.fromEntries(Object.entries(ref).map(([k, v]) => [k.toLowerCase(), v])) : null;
  for (const rec of byId.values()) {
    const before = refLower?.[rec.id];
    rec.star_delta_30d = Number.isInteger(rec.stars) && Number.isInteger(before) ? rec.stars - before : null;
  }

  const repos = [...byId.values()].sort((a, b) => a.id.localeCompare(b.id));
  await writeJSON(join(DATA, 'repos.generated.json'), repos);
  await writeJSON(CACHE, cache);
  if (Object.keys(genAliases).length) {
    await writeFile(join(DATA, 'aliases.generated.yaml'), '# Written by enrich-github.mjs (GitHub renames). Do not edit; use overrides.yaml.\n' + yaml.dump(genAliases));
  }
  return { ...stats, total: repos.length, today, has_reference_snapshot: !!ref };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(await enrich()));
}
