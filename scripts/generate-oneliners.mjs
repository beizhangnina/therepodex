#!/usr/bin/env node
// Write data/one_liners.generated.yaml: one English line per live repo saying what it helps you do,
// summarized from the vault note that saved it, via this Mac's logged-in Claude Code CLI.
// Lines are always English. An older non-English line is kept in data/one_liners_zh.yaml and regenerated.
// Never writes overrides.yaml. Never calls a paid API. Falls back silently when the CLI fails.
//   --force       regenerate every entry
//   --limit N     only generate N new entries (for trying it out)
import { execFile } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';
import { DATA, readJSON, readYAML, loadOverrides } from './lib/io.mjs';
import { parseVault } from './parse-vault.mjs';
import { applyScanFlags } from '../lib/public-output.mjs';

const OUT = join(DATA, 'one_liners.generated.yaml');
const ZH = join(DATA, 'one_liners_zh.yaml');
const hasCJK = (s) => /[\u3400-\u9fff]/.test(s || '');
const BATCH = 15;
const PARALLEL = 3;

const arg = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : null; };
const FORCE = process.argv.includes('--force');
const LIMIT = Number(arg('--limit')) || Infinity;

const PROMPT = `You write one-line descriptions for cards in a directory of open-source GitHub repos for builders.
For each repo below you get its GitHub description, an excerpt from the note where someone saved it,
and sometimes an older line (often Chinese). Write ONE English line per repo saying what it helps you do.

Rules:
- Start with a verb or a plain noun phrase about the job, e.g. "Turn a script into a narrated explainer video".
- Always write plain English, even when the excerpt or older line is Chinese (keep product names like Xiaohongshu, Douyin, Godot).
- At most 90 characters.
- Do not repeat the repo name. No hype words (powerful, ultimate, revolutionary, 神器, 强大). No emoji. No trailing period.
- Use facts from the excerpt and description only. If they say little, describe the job plainly from what is there.

Reply with ONLY a JSON object mapping each id to its line, nothing else.

Repos:
`;

function claude(prompt) {
  return new Promise((resolve) => {
    const child = execFile('claude', ['-p', '--output-format', 'text', '--model', 'sonnet'],
      { timeout: 300000, maxBuffer: 4 << 20 }, (err, stdout) => resolve(err ? null : stdout));
    child.stdin.end(prompt);
  });
}

function parseReply(text) {
  if (!text) return null;
  const m = text.match(/\{[\s\S]*\}/);
  try { return m ? JSON.parse(m[0]) : null; } catch { return null; }
}

const clean = (s) => String(s || '').replace(/\s+/g, ' ').replace(/[。.]\s*$/, '').trim();

async function main() {
  const repos = (await readJSON(join(DATA, 'repos.generated.json'), [])).map(applyScanFlags).filter((r) => r.row !== 'retired');
  const overrides = await loadOverrides();
  const overrideIds = new Set(Object.keys(overrides.one_liners || {}).map((s) => s.toLowerCase()));
  const existing = FORCE ? {} : (await readYAML(OUT, {})) || {};
  // Non-English lines are archived (never lost) and regenerated in English.
  const zh = (await readYAML(ZH, {})) || {};
  for (const [id, line] of Object.entries(existing)) if (hasCJK(line)) { zh[id] ||= line; delete existing[id]; }

  // Note context per repo, keyed by the id after GitHub renames.
  const vault = process.env.BEIBRAIN_VAULT;
  const ctx = new Map();
  if (vault) {
    const renames = (await readYAML(join(DATA, 'aliases.generated.yaml'), {})) || {};
    for (const r of await parseVault(vault, { keepContext: true, overrides })) {
      const id = (renames[r.id] || r.id).toLowerCase();
      ctx.set(id, [ctx.get(id), r._context].filter(Boolean).join('\n---\n'));
    }
  } else console.warn('BEIBRAIN_VAULT not set: summarizing from GitHub descriptions only.');

  const todo = repos.filter((r) => !overrideIds.has(r.id) && !existing[r.id]).slice(0, LIMIT);
  const batches = [];
  for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));
  console.log(`${repos.length} live, ${Object.keys(existing).length} cached, ${todo.length} to generate in ${batches.length} batches`);

  const out = { ...existing };
  let done = 0, failed = 0, next = 0;
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    while (next < batches.length) {
      const batch = batches[next++];
      const items = batch.map((r) => ({
        id: r.id,
        github_description: r.description || '',
        note_excerpt: (ctx.get(r.id) || r.vault_one_liner || r.list_context || '').slice(0, 1800),
        ...(zh[r.id] ? { older_line: zh[r.id] } : {}),
      }));
      let got = parseReply(await claude(PROMPT + JSON.stringify(items, null, 1)));
      if (!got) got = parseReply(await claude(PROMPT + JSON.stringify(items, null, 1))); // one retry
      const lower = Object.fromEntries(Object.entries(got || {}).map(([k, v]) => [k.toLowerCase(), v]));
      for (const r of batch) {
        const line = clean(lower[r.id]);
        if (line && line.length <= 140 && !hasCJK(line)) { out[r.id] = line; done++; } else failed++;
      }
      console.log(`  ${done} written, ${failed} left to fallback`);
    }
  }));

  // Drop entries for repos no longer live, keep the file sorted for clean diffs.
  const live = new Set(repos.map((r) => r.id));
  const sorted = Object.fromEntries(Object.keys(out).filter((k) => live.has(k)).sort().map((k) => [k, out[k]]));
  const zhSorted = Object.fromEntries(Object.keys(zh).filter((k) => live.has(k)).sort().map((k) => [k, zh[k]]));
  await writeFile(ZH, '# Chinese one-liners kept from before lines were English-only (repos.json one_liner_zh). Written by generate-oneliners.mjs.\n'
    + yaml.dump(zhSorted, { lineWidth: -1 }));
  await writeFile(OUT, '# Written by generate-oneliners.mjs. Do not edit; put hand-written lines in overrides.yaml.\n'
    + yaml.dump(sorted, { lineWidth: -1 }));
  console.log(JSON.stringify({ generated: done, fallback: failed, total: Object.keys(sorted).length }));
}

await main();
