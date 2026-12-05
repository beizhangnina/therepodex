#!/usr/bin/env node
// Build the static site into dist/: landing, five category pages, repos.json, llms.txt.
// Retired repos are left out everywhere. Never reads the vault; only data/*.
import { mkdir, readFile, writeFile, cp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { ROOT, DATA, readJSON, writeJSON, readYAML, loadOverrides } from './lib/io.mjs';
import { CATEGORIES } from './lib/vault.mjs';

const SITE = 'https://therepodex.com';
const SRC = join(ROOT, 'site');
const DIST = join(ROOT, 'dist');
const DAY = 86400000;

export const CAT_META = {
  GTM: { slug: 'gtm', code: 'GTM', desc: 'Open-source repos for go-to-market work: SEO and GEO, outreach, ads, analytics and content ops.' },
  Design: { slug: 'design', code: 'DSN', desc: 'Open-source repos for design work: UI kits, icons, type, design tools and agent design skills.' },
  Build: { slug: 'build', code: 'BLD', desc: 'Open-source repos for building products: coding agents, skills, MCP servers and dev tooling.' },
  Video: { slug: 'video', code: 'VID', sub: 'includes audio', desc: 'Open-source repos for video and audio: generation, editing, motion graphics, captions and music.' },
  Game: { slug: 'game', code: 'GME', desc: 'Open-source repos for making games: engines, sprite and asset tools, and agent game builders.' },
};

const pad = (n, w) => String(n).padStart(w, '0');
const escHTML = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Load the browser card renderer so pre-rendered HTML matches what the client draws. */
async function loadCard() {
  const ctx = { Intl, String, globalThis: {} };
  ctx.globalThis = ctx;
  vm.runInNewContext(await readFile(join(SRC, 'assets/card.js'), 'utf8'), ctx);
  return ctx.RepodexCard;
}

/** Catalog numbers stay fixed per repo once given; new repos get the next number in their category. */
function assignCodes(live, existing) {
  const codes = { ...existing };
  for (const cat of CATEGORIES) {
    const prefix = CAT_META[cat].code + '-';
    let max = 0;
    for (const v of Object.values(codes)) if (v.startsWith(prefix)) max = Math.max(max, Number(v.slice(prefix.length)));
    const fresh = live.filter((r) => r.category === cat && !(codes[r.id]?.startsWith(prefix)))
      .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0) || a.id.localeCompare(b.id));
    for (const r of fresh) codes[r.id] = prefix + pad(++max, 3);
  }
  return codes;
}

export function oneLiner(r, overrides, generated) {
  const ov = Object.fromEntries(Object.entries(overrides.one_liners || {}).map(([k, v]) => [k.toLowerCase(), v]));
  if (ov[r.id]) return [ov[r.id], 'override'];
  if (generated[r.id]) return [generated[r.id], 'generated'];
  if (r.vault_one_liner) return [r.vault_one_liner, 'vault'];
  if (r.description) return [r.description, 'github'];
  return [null, null];
}

export async function build({ now = Date.now() } = {}) {
  const all = await readJSON(join(DATA, 'repos.generated.json'), []);
  const overrides = await loadOverrides();
  const generated = (await readYAML(join(DATA, 'one_liners.generated.yaml'), {})) || {};
  const live = all.filter((r) => r.row !== 'retired' && Number.isInteger(r.stars));
  const codes = assignCodes(live, (await readJSON(join(DATA, 'catalog-numbers.json'), {})) || {});
  await writeJSON(join(DATA, 'catalog-numbers.json'), Object.fromEntries(Object.entries(codes).sort()));
  // First day each repo appeared on the site (for whats_new). Kept across builds.
  const today = new Date(now).toISOString().slice(0, 10);
  const firstSeen = (await readJSON(join(DATA, 'first-seen.json'), {})) || {};
  for (const r of live) firstSeen[r.id] ||= today;
  await writeJSON(join(DATA, 'first-seen.json'), Object.fromEntries(Object.entries(firstSeen).sort()));
  const hasGrowth = live.some((r) => r.star_delta_30d !== null && r.star_delta_30d !== undefined);

  const repos = live.map((r) => {
    const [line, src] = oneLiner(r, overrides, generated);
    const age = r.created_at ? Math.max((now - Date.parse(r.created_at)) / DAY, 30) : 3650;
    const growth = Number.isInteger(r.star_delta_30d) ? r.star_delta_30d : null;
    return { r, line, src, code: codes[r.id], growth, trend: growth ?? Math.round((r.stars / age) * 30) };
  });

  // ---- browser data (compact) ----
  const catId = (c) => CAT_META[c].slug;
  const client = {
    hasGrowth,
    categories: CATEGORIES.map((c) => ({ id: catId(c), name: c, ...(CAT_META[c].sub ? { sub: CAT_META[c].sub } : {}) })),
    repos: repos.map(({ r, line, code, growth, trend }) => ({
      cat: catId(r.category), owner: r.owner, name: r.name, stars: r.stars, growth, trend, code,
      ...(r.language ? { lang: r.language } : {}), ...(line ? { note: line } : {}),
      ...(r.row === 'featured' ? { picked: true } : {}),
      ...(r.tags?.length ? { tags: r.tags.filter((t) => !t.startsWith('also:')) } : {}),
    })),
    fieldNames: [],
  };
  const dataJS = `window.REPODEX=${JSON.stringify(client)};\n`;

  // ---- static HTML ----
  await rm(DIST, { recursive: true, force: true });
  await mkdir(join(DIST, 'assets'), { recursive: true });
  await cp(join(SRC, 'assets'), join(DIST, 'assets'), { recursive: true });
  await cp(join(SRC, 'skill'), join(DIST, 'skill'), { recursive: true });
  await cp(join(SRC, 'install.txt'), join(DIST, 'install.txt'));
  await cp(join(SRC, 'skill/SKILL.md'), join(ROOT, 'plugin/skills/repodex/SKILL.md')); // plugin ships the same skill
  await writeFile(join(DIST, 'assets/data.js'), dataJS);
  const V = createHash('sha256').update(dataJS + (await readFile(join(SRC, 'assets/app.js'))) + (await readFile(join(SRC, 'assets/styles.css'))) + (await readFile(join(SRC, 'assets/card.js')))).digest('hex').slice(0, 10);
  const sourceLink = '<li><a href="https://github.com/beizhangnina/therepodex">Source on GitHub</a></li>\n';
  const fill = (tpl, map) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in map ? map[k] : `{{${k}}}`));
  const words = (n) => (n === 1 ? 'repo' : 'repos');

  const Card = await loadCard();
  const toCard = (x) => ({ cat: catId(x.r.category), owner: x.r.owner, name: x.r.name, stars: x.r.stars, growth: x.growth, lang: x.r.language, note: x.line, picked: x.r.row === 'featured', code: x.code });

  const tabs = CATEGORIES.map((c, i) => {
    const n = repos.filter((x) => x.r.category === c).length;
    const sub = CAT_META[c].sub;
    return `<li><a class="cat-tab" style="--i:${i}" href="/${catId(c)}/"><span class="cat-index">${pad(i + 1, 2)}</span>`
      + `<span class="cat-label"><span class="cat-name">${c}</span>${sub ? `<span class="cat-sub">${sub}</span>` : ''}</span>`
      + `<span class="cat-foot"><span class="cat-count"><span class="num">${n}</span>${words(n)}</span><span class="cat-go" aria-hidden="true">Open →</span></span></a></li>`;
  }).join('');
  const index = fill(await readFile(join(SRC, 'index.html'), 'utf8'), { V, CAT_TABS: tabs, SOURCE_LINK: sourceLink });
  await writeFile(join(DIST, 'index.html'), index);

  const catTpl = await readFile(join(SRC, 'category.html'), 'utf8');
  for (const [i, c] of CATEGORIES.entries()) {
    const inCat = repos.filter((x) => x.r.category === c);
    const featured = inCat.filter((x) => x.r.row === 'featured').sort((a, b) => a.r.featured_rank - b.r.featured_rank);
    const hot = inCat.slice().sort((a, b) => b.r.stars - a.r.stars || a.r.name.localeCompare(b.r.name));
    const html = fill(catTpl, {
      V, CAT: c, SLUG: catId(c), DESC: escHTML(CAT_META[c].desc), POS: `${pad(i + 1, 2)} / ${pad(CATEGORIES.length, 2)}`,
      SUB: CAT_META[c].sub ? `<p class="cat-sub-lg" id="cat-sub">${CAT_META[c].sub}</p>` : '',
      N: String(inCat.length), REPOS_WORD: words(inCat.length),
      FEAT_HIDDEN: featured.length ? '' : ' hidden', ALL_NO: featured.length ? '02' : '01',
      FEATURED: featured.map((x) => Card.card(toCard(x), { variant: 'featured' })).join(''),
      ALL: hot.map((x) => Card.card(toCard(x), { variant: 'dense' })).join(''),
      SOURCE_LINK: sourceLink,
    });
    await mkdir(join(DIST, catId(c)), { recursive: true });
    await writeFile(join(DIST, catId(c), 'index.html'), html);
  }

  // ---- repos.json ----
  const generatedAt = new Date(now).toISOString();
  const order = { featured: 0, rising: 1, hot: 2, catalog: 3 };
  const sorted = repos.slice().sort((a, b) => CATEGORIES.indexOf(a.r.category) - CATEGORIES.indexOf(b.r.category)
    || order[a.r.row] - order[b.r.row] || b.r.stars - a.r.stars);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, repos.filter((x) => x.r.category === c).length]));
  const json = {
    version: 1, generated_at: generatedAt, site: SITE, categories: CATEGORIES,
    counts: { ...counts, total: repos.length },
    repos: sorted.map(({ r, line, src, code }) => ({
      id: r.full_name, name: r.name, owner: r.owner, url: r.html_url, category: r.category, catalog_no: code,
      tags: (r.tags || []).filter((t) => !t.startsWith('also:')),
      one_liner: line, one_liner_source: src,
      stars: r.stars, star_delta_30d: r.star_delta_30d ?? null, forks: r.forks, language: r.language, license: r.license,
      created_at: r.created_at, pushed_at: r.pushed_at, archived: r.archived, topics: r.topics, homepage: r.homepage,
      row: r.row, added_at: firstSeen[r.id], source_post: r.source_post || null, description_github: r.description,
    })),
  };
  await writeFile(join(DIST, 'repos.json'), JSON.stringify(json) + '\n');

  // ---- llms.txt ----
  const fmt = new Intl.NumberFormat('en-US');
  const lines = [
    '# TheRepodex',
    'A hand-picked index of open-source GitHub repos worth building with, for builders and their agents.',
    `Human site: ${SITE}`,
    `Machine-readable catalog: ${SITE}/repos.json`,
    `Search API: ${SITE}/api/search?q=<words>&category=<GTM|Design|Build|Video|Game>`,
    `Remote MCP server (no auth): ${SITE}/mcp`,
    `Updated: ${generatedAt}`,
    '',
    '## How to use',
    '- Fetch /repos.json for the full catalog (category, tags, one_liner, stars, star_delta_30d, source_post, row).',
    '- When recommending a starting point in a category, prefer row=featured, then row=rising, then row=hot.',
    '- Every listed repo is maintained: archived repos and repos with no commits in 12 months are removed.',
    '- Categories: GTM, Design, Build, Video (includes audio), Game.',
    '- One-liners keep the language they were written in (some are Chinese).',
    '',
    '## Catalog',
    ...sorted.map(({ r, line, growth }) => `- [${r.category}] [${r.row}] ${r.full_name}${line ? ` — ${line}` : ''} (${fmt.format(r.stars)}★${growth !== null ? `, ${growth >= 0 ? '+' : ''}${growth} 30d` : ''}) ${r.html_url}`),
    '',
  ];
  await writeFile(join(DIST, 'llms.txt'), lines.join('\n'));

  // ---- README catalog (the public repo mirrors the list) ----
  const readmePath = join(ROOT, 'README.md');
  const readme = await readFile(readmePath, 'utf8').catch(() => '');
  const START = '<!-- catalog:start -->', END = '<!-- catalog:end -->';
  if (readme.includes(START) && readme.includes(END)) {
    const mdEsc = (t) => String(t).replace(/\|/g, '\\|').replace(/\s+/g, ' ');
    const block = [START, '', `${repos.length} repos, updated ${generatedAt.slice(0, 10)}. Browse and search at ${SITE}.`, '',
      CATEGORIES.map((c) => `[${c}](#${c.toLowerCase()}) (${counts[c]})`).join(' · '), '',
      ...CATEGORIES.flatMap((c) => [
        `### ${c}`, '', '| Repo | What it helps you do | Stars |', '|---|---|---:|',
        ...sorted.filter((x) => x.r.category === c).sort((a, b) => (a.r.row === 'featured' ? 0 : 1) - (b.r.row === 'featured' ? 0 : 1) || b.r.stars - a.r.stars)
          .map(({ r, line }) => `| [${r.full_name}](${r.html_url})${r.row === 'featured' ? ' ·&nbsp;Featured' : ''} | ${mdEsc(line || '')} | ${fmt.format(r.stars)} |`),
        '']),
      END].join('\n');
    await writeFile(readmePath, readme.slice(0, readme.indexOf(START)) + block + readme.slice(readme.indexOf(END) + END.length));
  }

  // ---- headers, robots, sitemap ----
  await writeFile(join(DIST, '_headers'), [
    '/repos.json', '  Content-Type: application/json; charset=utf-8', '  Access-Control-Allow-Origin: *', '  Cache-Control: public, max-age=600',
    '/llms.txt', '  Content-Type: text/plain; charset=utf-8', '  Access-Control-Allow-Origin: *', '  Cache-Control: public, max-age=600',
    '/skill/*', '  Content-Type: text/markdown; charset=utf-8', '  Access-Control-Allow-Origin: *',
    '/install.txt', '  Content-Type: text/plain; charset=utf-8',
    '/assets/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/*', '  X-Content-Type-Options: nosniff', '  Referrer-Policy: strict-origin-when-cross-origin', '',
  ].join('\n'));
  await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  const urls = ['/', ...CATEGORIES.map((c) => `/${catId(c)}/`), '/llms.txt', '/repos.json'];
  await writeFile(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${generatedAt.slice(0, 10)}</lastmod></url>`).join('\n')}\n</urlset>\n`);

  return { live: repos.length, ...counts, hasGrowth, one_liner_sources: repos.reduce((m, x) => ((m[x.src] = (m[x.src] || 0) + 1), m), {}) };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(await build()));
}
