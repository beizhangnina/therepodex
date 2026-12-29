#!/usr/bin/env node
// Build the static site into dist/: landing, five category pages, privacy, repos.json, llms.txt (+ llms-full.txt),
// sitemap, robots, favicon/OG images and SEO head tags.
// Retired repos are left out everywhere. Never reads the vault; only data/*.
import { mkdir, readFile, readdir, writeFile, cp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
import { ROOT, DATA, readJSON, writeJSON, readYAML, loadOverrides } from './lib/io.mjs';
import { CATEGORIES } from './lib/vault.mjs';
import { frontMatter, render as renderMD, githubRepos, sourceLinks } from './lib/markdown.mjs';
import { checkRedaction } from './check-redaction.mjs';
import { compactDiagram, spriteSvg } from './lib/cover.mjs';
import { applyScanFlags, holdBackReason, toPublicCatalog } from '../lib/public-output.mjs';

const SITE = 'https://therepodex.com';
const SRC = join(ROOT, 'site');
const DIST = join(ROOT, 'dist');
const DAY = 86400000;
const GA_ID = 'G-XJN5TYC12E';
const CF_BEACON = '0ef7cd363ea04152ac3e91729a913ded';
const INDEXNOW_KEY = 'ed2596b420ed43e29d8cb0e25ff0c138';
const PRIVACY_UPDATED = '2026-12-05';
// Files in site/ copied as-is to the web root.
const STATIC_FILES = ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon.svg', 'icon-64.png', 'icon-128.png', 'icon-400.png', 'icon-512.png'];

export const CAT_META = {
  GTM: { slug: 'gtm', code: 'GTM', desc: 'Open-source repos for go-to-market work: SEO and GEO, outreach, ads, analytics and content ops.',
    title: 'GTM & SEO Skills and Repos for Builders | TheRepodex',
    seo: 'Open-source GitHub repos for go-to-market: SEO and GEO skills, outreach, ads, analytics and content ops. Curated, with live stars and 30-day growth.' },
  Design: { slug: 'design', code: 'DSN', desc: 'Open-source repos for design work: UI kits, icons, type, design tools and agent design skills.',
    title: 'Design Skills, UI Kits & Tools on GitHub | TheRepodex',
    seo: 'Open-source GitHub repos for design: UI kits, icons, type, design tools and Claude Code design skills. Curated, with live stars and 30-day growth.' },
  Build: { slug: 'build', code: 'BLD', desc: 'Open-source repos for building products: coding agents, skills, MCP servers and dev tooling.',
    title: 'Claude Code Skills, MCP Servers & Dev Tools | TheRepodex',
    seo: 'Open-source GitHub repos for building products: Claude Code and Codex skills, MCP servers, coding agents and dev tooling. Curated and kept fresh.' },
  Video: { slug: 'video', code: 'VID', sub: 'includes audio', desc: 'Open-source repos for video and audio: generation, editing, motion graphics, captions and music.',
    title: 'Open-Source Video & Audio AI Repos | TheRepodex',
    seo: 'Open-source GitHub repos for video and audio: generation, editing, motion graphics, captions and music. Curated, with live stars and 30-day growth.' },
  Game: { slug: 'game', code: 'GME', desc: 'Open-source repos for making games: engines, sprite and asset tools, and agent game builders.',
    title: 'Open-Source Game Dev Repos & Agents | TheRepodex',
    seo: 'Open-source GitHub repos for making games: engines, sprite and asset tools, and agent game builders. Curated, with live stars and 30-day growth.' },
};
export const HOME_META = {
  title: 'TheRepodex — Open-Source GitHub Repos for Builders',
  seo: 'Hand-picked open-source GitHub repos for GTM, design, build, video and game work. Live stars, 30-day growth, and an MCP server for agents.',
};

export const hasCJK = (s) => /[\u3400-\u9fff]/.test(s || '');

/** Shared <head> tags: title, description, canonical, robots, Open Graph, Twitter, icons, analytics, JSON-LD. */
export function headTags({ title, desc, path, jsonld, extra = '' }) {
  const url = SITE + path;
  const t = escHTML(title), d = escHTML(desc), img = `${SITE}/og/default.png`;
  // JSON-LD lives in a <script>; only "<" needs escaping there.
  const ld = jsonld ? `\n  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : '';
  return `  <title>${t}</title>
  <meta name="description" content="${d}" />
  <link rel="canonical" href="${url}" />
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
  <meta property="og:type" content="website" /><meta property="og:site_name" content="TheRepodex" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${t}" /><meta property="og:description" content="${d}" />
  <meta property="og:image" content="${img}" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="${t}" /><meta name="twitter:description" content="${d}" /><meta name="twitter:image" content="${img}" />
  <link rel="icon" href="/favicon.ico" sizes="any" /><link rel="icon" href="/favicon.svg" type="image/svg+xml" /><link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
  <link rel="alternate" type="text/plain" href="/llms-full.txt" title="llms-full.txt" />${extra}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script>
  window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
  gtag('js',new Date());gtag('config','${GA_ID}');
  </script>
  <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${CF_BEACON}"}'></script>${ld}`;
}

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

/** [line, source]: the first English line from override, generated, vault.
    GitHub / README text is never a public one-liner. If none is English, the first line in any language. */
export function oneLiner(r, overrides, generated) {
  const ov = Object.fromEntries(Object.entries(overrides.one_liners || {}).map(([k, v]) => [k.toLowerCase(), v]));
  const cands = [[ov[r.id], 'override'], [generated[r.id], 'generated'], [r.vault_one_liner, 'vault']]
    .filter(([t]) => t && String(t).trim());
  const picked = cands.find(([t]) => !hasCJK(t)) || cands[0];
  if (picked) return picked;
  // Unrewritten GitHub text stays internal so the public hold-back can drop the entry.
  if (r.description && String(r.description).trim()) return [null, 'github'];
  return [null, null];
}

/** Chinese line for one_liner_zh: the archived generated line, else any Chinese candidate we wrote. */
export function oneLinerZh(r, overrides, zhArchive) {
  const ov = Object.fromEntries(Object.entries(overrides.one_liners || {}).map(([k, v]) => [k.toLowerCase(), v]));
  return [zhArchive[r.id], ov[r.id], r.vault_one_liner].find((t) => hasCJK(t)) || null;
}

export async function build({ now = Date.now() } = {}) {
  const all = await readJSON(join(DATA, 'repos.generated.json'), []);
  const overrides = await loadOverrides();
  const generated = (await readYAML(join(DATA, 'one_liners.generated.yaml'), {})) || {};
  const zhArchive = (await readYAML(join(DATA, 'one_liners_zh.yaml'), {})) || {};
  // v2 card fields: hand-written (index-extras.yaml) > generated (covers.generated.yaml) > defaults.
  const lowerKeys = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k.toLowerCase(), v]));
  const extras = lowerKeys(await readYAML(join(DATA, 'index-extras.yaml'), {}));
  const covers = lowerKeys(await readYAML(join(DATA, 'covers.generated.yaml'), {}));
  const scannedAll = all.map(applyScanFlags);
  const live = scannedAll.filter((r) => r.row !== 'retired' && Number.isInteger(r.stars));
  const codes = assignCodes(live, (await readJSON(join(DATA, 'catalog-numbers.json'), {})) || {});
  await writeJSON(join(DATA, 'catalog-numbers.json'), Object.fromEntries(Object.entries(codes).sort()));
  // First day each repo appeared on the site (for whats_new). Kept across builds.
  const today = new Date(now).toISOString().slice(0, 10);
  const firstSeen = (await readJSON(join(DATA, 'first-seen.json'), {})) || {};
  for (const r of live) firstSeen[r.id] ||= today;
  await writeJSON(join(DATA, 'first-seen.json'), Object.fromEntries(Object.entries(firstSeen).sort()));
  const hasGrowth = live.some((r) => r.star_delta_30d !== null && r.star_delta_30d !== undefined);

  const assembled = live.map((r) => {
    const [line, src] = oneLiner(r, overrides, generated);
    const zh = oneLinerZh(r, overrides, zhArchive);
    const age = r.created_at ? Math.max((now - Date.parse(r.created_at)) / DAY, 30) : 3650;
    const growth = Number.isInteger(r.star_delta_30d) ? r.star_delta_30d : null;
    const ex = extras[r.id.toLowerCase()] || {}, gen = covers[r.id.toLowerCase()] || {};
    const short = String(ex.short_name || gen.short_name || r.name).trim();
    const tagline = ex.tagline || null;
    const diagram = ex.diagram || gen.diagram || null;
    return { r, line, src, zh, en: line && !hasCJK(line) ? line : null, code: codes[r.id], growth, trend: growth ?? Math.round((r.stars / age) * 30),
      type: 'repo', short, tagline, diagram, dg: compactDiagram(diagram, r.category, short) };
  });
  const heldBack = [];
  const repos = assembled.filter((x) => {
    const probe = {
      ...x.r, id: x.r.full_name || x.r.id, one_liner: x.line, one_liner_en: x.en, one_liner_source: x.src,
      description_github: x.r.description,
    };
    const reason = holdBackReason(applyScanFlags(probe));
    if (reason) { heldBack.push({ id: probe.id, reason }); return false; }
    return true;
  });

  // ---- browser data (compact) ----
  const catId = (c) => CAT_META[c].slug;
  const client = {
    hasGrowth,
    categories: CATEGORIES.map((c) => ({ id: catId(c), name: c, ...(CAT_META[c].sub ? { sub: CAT_META[c].sub } : {}) })),
    repos: repos.map(({ r, line, tagline, code, growth, trend, short, dg, type }) => ({
      cat: catId(r.category), owner: r.owner, name: r.name, stars: r.stars, growth, trend, code,
      ...(r.language ? { lang: r.language } : {}), ...((tagline || line) ? { note: tagline || line } : {}),
      ...(short !== r.name ? { short } : {}), dg, ...(type !== 'repo' ? { type } : {}), row: r.row,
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
  for (const f of STATIC_FILES) await cp(join(SRC, f), join(DIST, f));
  await cp(join(SRC, 'og'), join(DIST, 'og'), { recursive: true });
  await cp(join(SRC, '.well-known'), join(DIST, '.well-known'), { recursive: true }).catch(() => {});
  await writeFile(join(DIST, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY); // IndexNow key file: exactly the key
  await cp(join(SRC, 'skill/SKILL.md'), join(ROOT, 'plugin/skills/repodex/SKILL.md')); // plugin ships the same skill
  await writeFile(join(DIST, 'assets/data.js'), dataJS);
  const V = createHash('sha256').update(dataJS + (await readFile(join(SRC, 'assets/app.js'))) + (await readFile(join(SRC, 'assets/styles.css'))) + (await readFile(join(SRC, 'assets/playbook.css'))) + (await readFile(join(SRC, 'assets/card.js')))).digest('hex').slice(0, 10);
  const sourceLink = '<li><a href="https://github.com/beizhangnina/therepodex">Source on GitHub</a></li>\n';
  const fill = (tpl, map) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in map ? map[k] : `{{${k}}}`));
  const words = (n) => (n === 1 ? 'repo' : 'repos');
  // Real change dates: the last day a repo joined the page (not "today" on every build).
  const lastAdded = (list) => list.map((x) => firstSeen[x.r.id]).filter(Boolean).sort().at(-1) || today;
  const longDate = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

  const Card = await loadCard();
  const toCard = (x) => ({ cat: catId(x.r.category), owner: x.r.owner, name: x.r.name, stars: x.r.stars, growth: x.growth, lang: x.r.language, note: x.line, code: x.code });
  const toBig = (x) => ({ ...toCard(x), note: x.tagline || x.line, short: x.short, dg: x.dg, type: x.type });
  // One hidden sprite per page with every icon a cover can use (search results cross categories).
  const SPRITE = spriteSvg(repos.flatMap((x) => x.dg.n.map((n) => n[1])));
  const typeWord = { repo: ['Repo', 'Repos'], skill: ['Skill', 'Skills'], guide: ['Guide', 'Guides'] };
  // Type filter: only when a category holds more than one type (repos only today, so it stays hidden).
  const typeFilter = (list) => {
    const types = ['repo', 'skill', 'guide'].filter((t) => list.some((x) => x.type === t));
    if (types.length < 2) return '';
    return `<div class="ctl"><span class="ctl-label" id="lbl-type">Show</span><div class="seg type-seg" role="group" aria-labelledby="lbl-type"><button type="button" data-type="all" aria-pressed="true">All</button>${types.map((t) => `<button type="button" data-type="${t}" aria-pressed="false">${typeWord[t][0]}</button>`).join('')}</div></div>`;
  };
  const catSwitch = (cur) => CATEGORIES.map((c) => `<li><a href="/${catId(c)}/"${c === cur ? ' aria-current="page"' : ''}>${c}<span class="num">${repos.filter((x) => x.r.category === c).length}</span></a></li>`).join('');

  const tabs = CATEGORIES.map((c, i) => {
    const n = repos.filter((x) => x.r.category === c).length;
    const sub = CAT_META[c].sub;
    return `<li><a class="cat-tab" style="--i:${i}" href="/${catId(c)}/"><span class="cat-index">${pad(i + 1, 2)}</span>`
      + `<span class="cat-label"><span class="cat-name">${c}</span>${sub ? `<span class="cat-sub">${sub}</span>` : ''}</span>`
      + `<span class="cat-foot"><span class="cat-count"><span class="num">${n}</span>${words(n)}</span><span class="cat-go" aria-hidden="true">Open →</span></span></a></li>`;
  }).join('');
  const homeLD = {
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'TheRepodex', url: `${SITE}/`,
    description: 'A hand-picked index of open-source GitHub repos for builders and their agents.', inLanguage: 'en',
    publisher: { '@type': 'Organization', name: 'TheRepodex', url: `${SITE}/`, logo: `${SITE}/icon-512.png`, sameAs: ['https://github.com/beizhangnina/therepodex'] },
    potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: `${SITE}/?q={search_term_string}` }, 'query-input': 'required name=search_term_string' },
  };
  const HEAD_HOME = headTags({ title: HOME_META.title, desc: HOME_META.seo, path: '/', jsonld: homeLD });

  const catTpl = await readFile(join(SRC, 'category.html'), 'utf8');
  for (const [i, c] of CATEGORIES.entries()) {
    const inCat = repos.filter((x) => x.r.category === c);
    const hot = inCat.slice().sort((a, b) => b.r.stars - a.r.stars || a.r.name.localeCompare(b.r.name));
    const m = CAT_META[c], path = `/${catId(c)}/`;
    const catLD = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage', name: m.title, url: SITE + path, description: m.seo, inLanguage: 'en',
          dateModified: lastAdded(inCat), isPartOf: { '@type': 'WebSite', url: `${SITE}/` },
          mainEntity: {
            '@type': 'ItemList', numberOfItems: inCat.length,
            itemListElement: hot.slice(0, 25)
              .map((x, k) => ({ '@type': 'ListItem', position: k + 1, name: x.r.full_name, url: x.r.html_url, ...(x.en ? { description: x.en } : {}) })),
          },
        },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'TheRepodex', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: c, item: SITE + path },
        ] },
      ],
    };
    const intro = `${inCat.length} hand-picked ${m.desc.replace(/^Open-source repos/, 'open-source GitHub repos')} Stars refresh daily; last repo added ${longDate(lastAdded(inCat))}.`;
    const html = fill(catTpl, {
      V, HEAD: headTags({ title: m.title, desc: m.seo, path, jsonld: catLD }), INTRO: escHTML(intro), CAT: c, SLUG: catId(c), DESC: escHTML(CAT_META[c].desc), POS: `${pad(i + 1, 2)} / ${pad(CATEGORIES.length, 2)}`,
      SUB: CAT_META[c].sub ? `<p class="cat-sub-lg" id="cat-sub">${CAT_META[c].sub}</p>` : '',
      N: String(inCat.length), REPOS_WORD: words(inCat.length),
      SPRITE, TYPE_FILTER: typeFilter(inCat), CAT_SWITCH: catSwitch(c),
      ALL: hot.map((x) => Card.card(toBig(x), { variant: 'big', catName: c })).join(''),
      SOURCE_LINK: sourceLink,
    });
    await mkdir(join(DIST, catId(c)), { recursive: true });
    await writeFile(join(DIST, catId(c), 'index.html'), html);
  }

  // ---- use cases: /use/ and /use/<slug>/ (data/use-cases.yaml) ----
  const byId = new Map(repos.map((x) => [x.r.id.toLowerCase(), x]));
  const useCases = ((await readYAML(join(DATA, 'use-cases.yaml'), [])) || []).map((u) => {
    const steps = (u.steps || []).map((s) => ({
      name: s.name,
      repos: (s.repos || []).map((e) => {
        const x = byId.get(String(e.repo).toLowerCase());
        if (!x) console.warn(`use case ${u.slug}: ${e.repo} is not in the catalog; skipped`);
        return x ? { x, why: e.why } : null;
      }).filter(Boolean),
    })).filter((s) => s.repos.length);
    return { ...u, steps, n: steps.reduce((a, s) => a + s.repos.length, 0) };
  }).filter((u) => u.steps.length);
  const usePath = (u) => `/use/${u.slug}/`;
  const useUpdated = (u) => u.steps.flatMap((s) => s.repos.map(({ x }) => firstSeen[x.r.id])).filter(Boolean).sort().at(-1) || today;
  const goalItem = (u, i, compact, thumb) => `<li><a class="goal${thumb ? ' goal-thumb' : ''}" href="${usePath(u)}">${thumb ? `<img class="goal-img" src="/use/${u.slug}/hero.svg?v=${V}" alt="" width="1600" height="720" loading="lazy" />` : ''}<span class="goal-no num">${pad(i + 1, 2)}</span>`
    + `<span class="goal-text"><span class="goal-title">${escHTML(u.title)}</span>${compact ? '' : `<span class="goal-intro">${escHTML(u.intro)}</span>`}</span>`
    + `<span class="goal-n"><span class="num">${u.n}</span> repos</span><span class="goal-go" aria-hidden="true">→</span></a></li>`;
  const goalsHTML = useCases.map((u, i) => goalItem(u, i, false)).join('');
  const useTpl = await readFile(join(SRC, 'use.html'), 'utf8');
  for (const [i, u] of useCases.entries()) {
    const path = usePath(u);
    const hasHero = await readFile(join(SRC, 'use-heroes', `${u.slug}.svg`)).then(() => true, () => false);
    if (hasHero) { await mkdir(join(DIST, 'use', u.slug), { recursive: true }); await cp(join(SRC, 'use-heroes', `${u.slug}.svg`), join(DIST, 'use', u.slug, 'hero.svg')); }
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', name: u.title, url: SITE + path, description: u.intro, inLanguage: 'en', dateModified: useUpdated(u), isPartOf: { '@type': 'WebSite', url: `${SITE}/` },
          mainEntity: { '@type': 'ItemList', numberOfItems: u.n, itemListElement: u.steps.flatMap((s) => s.repos).map(({ x, why }, k) => ({ '@type': 'ListItem', position: k + 1, name: x.r.full_name, url: x.r.html_url, description: why })) } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'TheRepodex', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Use cases', item: `${SITE}/use/` },
          { '@type': 'ListItem', position: 3, name: u.title, item: SITE + path },
        ] },
      ],
    };
    const stepsHTML = u.steps.map((s, k) => `<section class="shelf use-step" aria-labelledby="h-step-${k + 1}">
      <header class="shelf-head"><div class="shelf-title"><span class="shelf-no">Step ${pad(k + 1, 2)}</span><h2 id="h-step-${k + 1}">${escHTML(s.name)}</h2><p class="shelf-count">${s.repos.length} ${words(s.repos.length)}</p></div></header>
      <ul class="grid use-grid">${s.repos.map(({ x, why }) => `<li class="use-item"><p class="use-why">${escHTML(why)}</p>${Card.card(toCard(x), {})}</li>`).join('')}</ul>
    </section>`).join('\n    ');
    const glance = u.steps.map((s, k) => `<li><span class="glance-no num">${pad(k + 1, 2)}</span><span class="glance-step">${escHTML(s.name)}</span><span class="glance-repos">${s.repos.map(({ x }) => `<a href="${x.r.html_url}" target="_blank" rel="noopener">${escHTML(x.r.name)}</a>`).join(', ')}</span></li>`).join('');
    const others = useCases.map((o, j) => [o, j]).filter(([o]) => o !== u);
    const html = fill(useTpl, {
      V, PAGE: 'use', SOURCE_LINK: sourceLink, SLUG: u.slug,
      HEAD: headTags({ title: `${u.title}: open-source repos, step by step | TheRepodex`.length <= 70 ? `${u.title}: open-source repos, step by step | TheRepodex` : `${u.title} | TheRepodex`, desc: `${u.intro} ${u.n} hand-picked open-source GitHub repos in ${u.steps.length} steps, with live stars.`.slice(0, 160), path, jsonld: ld }),
      POS: `${pad(i + 1, 2)} / ${pad(useCases.length, 2)}`, TITLE: escHTML(u.title), LEDE: escHTML(u.lede || u.intro),
      N_STEPS: String(u.steps.length), N_REPOS: String(u.n), UPDATED: longDate(useUpdated(u)),
      HERO: hasHero ? `<figure class="use-hero"><img src="/use/${u.slug}/hero.svg?v=${V}" alt="${escHTML(u.hero_alt || u.title)}" width="1600" height="720" /></figure>` : '',
      GLANCE: glance, STEPS: stepsHTML, ASK: escHTML(u.ask || `What should I use to ${u.title.charAt(0).toLowerCase()}${u.title.slice(1)}?`),
      MORE: others.slice(0, 4).map(([o, j]) => goalItem(o, j, true)).join(''),
    });
    await mkdir(join(DIST, 'use', u.slug), { recursive: true });
    await writeFile(join(DIST, 'use', u.slug, 'index.html'), html);
  }
  const useIndexLD = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Use cases | TheRepodex', url: `${SITE}/use/`, inLanguage: 'en',
    mainEntity: { '@type': 'ItemList', numberOfItems: useCases.length, itemListElement: useCases.map((u, k) => ({ '@type': 'ListItem', position: k + 1, name: u.title, url: SITE + usePath(u) })) } };
  await mkdir(join(DIST, 'use'), { recursive: true });
  await writeFile(join(DIST, 'use', 'index.html'), fill(await readFile(join(SRC, 'use-index.html'), 'utf8'), {
    V, PAGE: 'use-index', SOURCE_LINK: sourceLink, N: String(useCases.length), GOALS: useCases.map((u, i) => goalItem(u, i, false, true)).join(''),
    INTRO: 'Start from what you want to make. Each page walks through the job step by step, with the open-source repos worth using at each step and why.',
    HEAD: headTags({ title: 'Use cases: open-source repos by goal | TheRepodex', desc: 'Start from a goal: landing pages, web games, security, branding, outbound, SEO and GEO, launch videos, social content, coding agents and scraping. Repos step by step.', path: '/use/', jsonld: useIndexLD }),
  }));

  // ---- playbooks: /playbooks/<category>/<slug>/ from playbooks/<category>/<slug>.md ----
  // Public, redacted playbooks. The same .md file is served raw for agents (and later the MCP).
  // The redaction gate runs first: any private path, name, account or untranslated text stops the build.
  const PB = join(ROOT, 'playbooks');
  const pbFiles = [];
  for (const c of await readdir(PB, { withFileTypes: true }).catch(() => [])) {
    if (!c.isDirectory()) continue;
    for (const f of await readdir(join(PB, c.name))) if (f.endsWith('.md')) pbFiles.push(join(PB, c.name, f));
  }
  if (pbFiles.length) await checkRedaction([PB]);
  // Same web fonts as the use-case pages, so a font change there carries over.
  const FONT_RE = /  <link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^\n]*\n/;
  const pbTpl = (await readFile(join(SRC, 'playbook.html'), 'utf8')).replace(FONT_RE, useTpl.match(FONT_RE)?.[0] || '');
  const playbooks = [];
  for (const file of pbFiles) {
    const src = await readFile(file, 'utf8');
    const { meta, body } = frontMatter(src);
    const cat = CATEGORIES.find((c) => catId(c) === meta.category);
    if (!cat || !meta.slug || !meta.title) throw new Error(`playbook ${file}: needs slug, title and a category of ${CATEGORIES.map(catId).join('/')}`);
    const path = `/playbooks/${meta.category}/${meta.slug}/`, mdPath = `/playbooks/${meta.category}/${meta.slug}.md`;
    const updated = meta.updated instanceof Date ? meta.updated.toISOString().slice(0, 10) : String(meta.updated || today);
    const { html: bodyHTML, toc } = renderMD(body);
    const cited = githubRepos(body), sources = sourceLinks(body);
    const inCatalog = cited.map((id) => byId.get(id.toLowerCase())).filter(Boolean);
    const notInCatalog = cited.filter((id) => !byId.has(id.toLowerCase()));
    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'TechArticle', headline: meta.title, description: meta.summary, url: SITE + path, inLanguage: 'en',
          ...(meta.hero ? { image: SITE + path + meta.hero } : {}), dateModified: updated, version: String(meta.version || '1.0'), articleSection: `${cat} playbook`,
          isPartOf: { '@type': 'WebSite', url: `${SITE}/` }, publisher: { '@type': 'Organization', name: 'TheRepodex', url: `${SITE}/` },
          encoding: { '@type': 'MediaObject', encodingFormat: 'text/markdown', contentUrl: SITE + mdPath },
          mentions: cited.map((id) => ({ '@type': 'SoftwareSourceCode', name: id, codeRepository: `https://github.com/${id}` })),
          citation: sources },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'TheRepodex', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: cat, item: `${SITE}/${catId(cat)}/` },
          { '@type': 'ListItem', position: 3, name: meta.title, item: SITE + path },
        ] },
      ],
    };
    const title = `${meta.title} | TheRepodex`;
    const html = fill(pbTpl, {
      V, PAGE: 'playbook', SOURCE_LINK: sourceLink, CAT_SLUG: catId(cat), CAT_NAME: escHTML(cat), SLUG: escHTML(meta.slug),
      HEAD: headTags({ title: title.length <= 70 ? title : `${meta.title.slice(0, 55)} | TheRepodex`, desc: String(meta.summary || '').slice(0, 160), path, jsonld: ld,
        extra: `\n  <link rel="alternate" type="text/markdown" href="${mdPath}" title="Markdown" />` }),
      HERO: meta.hero ? `<figure class="use-hero"><img src="${path}${meta.hero}?v=${V}" alt="${escHTML(meta.hero_alt || meta.title)}" width="1600" height="720" /></figure>` : '',
      TITLE: escHTML(meta.title), SUMMARY: escHTML(meta.summary || ''), UPDATED: longDate(updated),
      N_REPOS: String(cited.length), N_SOURCES: String(sources.length), MD_PATH: mdPath,
      TOC: toc.map((t) => `<li><a href="#${t.id}">${escHTML(t.text.replace(/\*\*/g, ''))}</a></li>`).join(''),
      BODY: bodyHTML.replace(/(<img src="\/playbooks\/[^"?]+)"/g, `$1?v=${V}"`), // cache-bust figures like other assets
      REPO_CARDS: inCatalog.map((x) => `<li class="use-item">${Card.card(toCard(x), {})}</li>`).join(''),
      REPO_MORE: notInCatalog.length ? `<p class="pb-more">Also cited: ${notInCatalog.map((id) => `<a href="https://github.com/${id}" target="_blank" rel="noopener">${escHTML(id)}</a>`).join(', ')}.</p>` : '',
    });
    await mkdir(join(DIST, 'playbooks', meta.category, meta.slug), { recursive: true });
    await writeFile(join(DIST, 'playbooks', meta.category, meta.slug, 'index.html'), html);
    await writeFile(join(DIST, 'playbooks', meta.category, `${meta.slug}.md`), src);
    // Images live next to the .md in a folder named after the slug and are served at the page path.
    await cp(join(PB, meta.category, meta.slug), join(DIST, 'playbooks', meta.category, meta.slug), { recursive: true }).catch(() => {});
    playbooks.push({ slug: meta.slug, category: cat, title: meta.title, summary: meta.summary || '', version: typeof meta.version === 'number' ? meta.version.toFixed(1) : String(meta.version || '1.0'), updated,
      order: Number(meta.order) || 99, url: SITE + path, md_url: SITE + mdPath, path, repos: cited, sources: sources.length });
  }
  const dupe = playbooks.map((p) => p.slug).find((x, i, a) => a.indexOf(x) !== i);
  if (dupe) throw new Error(`playbook slug "${dupe}" is used twice; get_playbook needs unique slugs`);
  playbooks.sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.order - b.order || a.title.localeCompare(b.title));
  // /playbooks/: every public playbook, grouped by category.
  if (playbooks.length) {
    const pbItem = (p, i) => `<li><a class="goal" href="${p.path}"><span class="goal-no num">${pad(i + 1, 2)}</span>`
      + `<span class="goal-text"><span class="goal-title">${escHTML(p.title)}</span><span class="goal-intro">${escHTML(p.summary)}</span></span>`
      + `<span class="goal-n"><span class="num">${p.repos.length}</span> repos</span><span class="goal-go" aria-hidden="true">→</span></a></li>`;
    const groups = CATEGORIES.map((c) => [c, playbooks.filter((p) => p.category === c)]).filter(([, l]) => l.length);
    const pbIndexLD = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Playbooks | TheRepodex', url: `${SITE}/playbooks/`, inLanguage: 'en',
      mainEntity: { '@type': 'ItemList', numberOfItems: playbooks.length, itemListElement: playbooks.map((p, k) => ({ '@type': 'ListItem', position: k + 1, name: p.title, url: p.url })) } };
    await writeFile(join(DIST, 'playbooks', 'index.html'), fill((await readFile(join(SRC, 'playbooks-index.html'), 'utf8')).replace(FONT_RE, useTpl.match(FONT_RE)?.[0] || ''), {
      V, PAGE: 'use-index', SOURCE_LINK: sourceLink, N: playbooks.length === 1 ? '1 playbook' : `${playbooks.length} playbooks`,
      INTRO: 'Step-by-step methods for shipping with coding agents: what to decide first, the brief to hand your agent, the phases and their checks, and the open-source repos for each step. Agents can read every playbook as Markdown or through the MCP server.',
      GROUPS: groups.map(([c, l]) => `<section class="pb-group" aria-labelledby="h-${catId(c)}"><h2 id="h-${catId(c)}" class="glance-title">${escHTML(c)}</h2><ul class="goal-list">${l.map(pbItem).join('')}</ul></section>`).join('\n    '),
      HEAD: headTags({ title: 'Playbooks: build with coding agents, step by step | TheRepodex', desc: 'Step-by-step playbooks for building games, designs, videos, products and launches with coding agents, with the open-source repos for each step.', path: '/playbooks/', jsonld: pbIndexLD }),
    }));
  }

  const index = fill(await readFile(join(SRC, 'index.html'), 'utf8'), { V, HEAD: HEAD_HOME, CAT_TABS: tabs, SOURCE_LINK: sourceLink, GOALS: goalsHTML, SPRITE });
  await writeFile(join(DIST, 'index.html'), index);

  // ---- privacy ----
  const privacy = fill(await readFile(join(SRC, 'privacy.html'), 'utf8'), {
    V, HEAD: headTags({ title: 'Privacy | TheRepodex', desc: 'What TheRepodex, its search API and its MCP server collect: no accounts, no cookies of our own, aggregate analytics and short-lived request logs.', path: '/privacy' }),
    UPDATED: longDate(PRIVACY_UPDATED), SOURCE_LINK: sourceLink,
  });
  await writeFile(join(DIST, 'privacy.html'), privacy);

  // ---- repos.json ----
  const generatedAt = new Date(now).toISOString();
  const order = { featured: 0, rising: 1, hot: 2, catalog: 3 };
  const sorted = repos.slice().sort((a, b) => CATEGORIES.indexOf(a.r.category) - CATEGORIES.indexOf(b.r.category)
    || order[a.r.row] - order[b.r.row] || b.r.stars - a.r.stars);
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, repos.filter((x) => x.r.category === c).length]));
  const json = {
    version: 2, generated_at: generatedAt, site: SITE, categories: CATEGORIES,
    counts: { ...counts, total: repos.length },
    counts_by_type: { repo: repos.filter((x) => x.type === 'repo').length, skill: repos.filter((x) => x.type === 'skill').length, guide: repos.filter((x) => x.type === 'guide').length },
    repos: sorted.map(({ r, line, src, zh, en, code, type, short, tagline, diagram }) => ({
      id: r.full_name, name: r.name, owner: r.owner, url: r.html_url, category: r.category, catalog_no: code,
      tags: (r.tags || []).filter((t) => !t.startsWith('also:')),
      one_liner: line, one_liner_en: en, one_liner_zh: zh, one_liner_source: src,
      stars: r.stars, star_delta_30d: r.star_delta_30d ?? null, forks: r.forks, language: r.language, license: r.license,
      created_at: r.created_at, pushed_at: r.pushed_at, archived: r.archived, topics: r.topics, homepage: r.homepage,
      row: r.row, added_at: firstSeen[r.id], source_post: r.source_post || null, description_github: r.description,
      flagged: r.flagged === true, flag_reason: r.flag_reason || null,
      // v2 (optional for readers; a missing type means repo)
      type, short_name: short, tagline: tagline || en || line || null, author: r.owner, source_url: r.source_post || null,
      metric: { label: 'stars', value: r.stars }, diagram: diagram && compactDiagram(diagram, r.category, short).l !== 'single' ? diagram : null,
    })),
    playbooks: playbooks.map(({ path, order, ...p }) => p),
    use_cases: useCases.map((u) => ({
      slug: u.slug, title: u.title, intro: u.intro, url: SITE + usePath(u),
      steps: u.steps.map((st) => ({ name: st.name, repos: st.repos.map(({ x, why }) => ({ id: x.r.full_name, why })) })),
    })),
  };
  // Public repos.json: allowlist pick + hold-back. Internal generated data keeps every field.
  const published = toPublicCatalog(json);
  await writeFile(join(DIST, 'repos.json'), JSON.stringify(published.catalog) + '\n');

  // ---- llms.txt (short: featured, rising, hot) + llms-full.txt (everything) ----
  const fmt = new Intl.NumberFormat('en-US');
  const k = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));
  const header = (full) => [
    `# TheRepodex${full ? ' (full catalog)' : ''}`,
    '',
    '> A hand-picked index of maintained open-source GitHub repos worth building with, for builders and their agents.',
    `> ${repos.length} repos in five categories: GTM, Design, Build, Video (includes audio) and Game. Stars refresh daily.`,
    '',
    `Human site: ${SITE}`,
    `Machine-readable catalog: ${SITE}/repos.json`,
    `Search API: ${SITE}/api/search?q=<words>&category=<GTM|Design|Build|Video|Game>`,
    `Remote MCP server (streamable HTTP, no auth): ${SITE}/mcp (tools: search_repos, top_in_category, get_repo, whats_new, list_use_cases, get_use_case, list_playbooks, get_playbook)`,
    ...(playbooks.length ? [`Playbooks (step-by-step methods, each also as Markdown): ${SITE}/playbooks/`] : []),
    `Use cases (repos step by step for a goal): ${SITE}/use/`,
    full ? `Short version (featured, rising and hot repos only): ${SITE}/llms.txt` : `Full catalog, every repo: ${SITE}/llms-full.txt`,
    `Updated: ${generatedAt}`,
    '',
    '## How to use',
    '- Fetch /repos.json for the full catalog (category, tags, one_liner, stars, star_delta_30d, source_post, row).',
    '- When recommending a starting point in a category, prefer row=featured, then row=rising, then row=hot.',
    '- Every listed repo is maintained: archived repos and repos with no commits in 12 months are removed.',
    '- Categories: GTM, Design, Build, Video (includes audio), Game.',
    '- Each entry has a type: repo, skill or guide (missing = repo).',
    '- One-liners are in English; Chinese is in one_liner_zh in repos.json.',
    '',
  ];
  const pbLines = playbooks.length ? ['## Playbooks', 'Step-by-step methods for building with coding agents. Each has a Markdown version (md) that agents can follow; the MCP tool get_playbook returns the same text.', '',
    ...playbooks.map((p) => `- [${p.category}] [${p.title}](${p.url}) (md: ${p.md_url}): ${p.summary}`), ''] : [];
  const fullLines = [...header(true), ...pbLines, '## Use cases',
    ...useCases.flatMap((u) => [`### ${u.title} (${SITE}${usePath(u)})`, u.intro,
      ...u.steps.flatMap((st, k) => [`${k + 1}. ${st.name}`, ...st.repos.map(({ x, why }) => `   - ${x.r.full_name} — ${why} ${x.r.html_url}`)]), '']),
    '## Catalog',
    ...sorted.map(({ r, line, growth }) => `- [${r.category}] [${r.row}] ${r.full_name}${line ? ` — ${line}` : ''} (${fmt.format(r.stars)}★${growth !== null ? `, ${growth >= 0 ? '+' : ''}${growth} 30d` : ''}) ${r.html_url}`),
    ''];
  await writeFile(join(DIST, 'llms-full.txt'), fullLines.join('\n'));
  // Short list: featured, rising, hot. Kept under 15 KB (agents truncate big files): if the picks
  // outgrow that, the lowest-starred non-featured picks move to llms-full.txt only.
  const picks = sorted.filter((x) => x.r.row !== 'catalog');
  const shortText = (list) => [...header(false), '## Picks by category',
    'Each line: owner/repo — what it helps you do (stars). GitHub URL: https://github.com/owner/repo.', '',
    ...CATEGORIES.flatMap((c) => [`### ${c}`,
      ...list.filter((x) => x.r.category === c)
        .map(({ r, line }) => `- ${r.full_name}${line ? ` — ${line}` : ''} (${k(r.stars)}★${r.row === 'featured' ? ', featured' : ''})`),
      '']),
    ...pbLines,
    '## Use cases', 'Start from a goal: each page lists the repos to use at each step, and why.', '',
    ...useCases.map((u) => `- [${u.title}](${SITE}${usePath(u)}): ${u.intro}`), '',
    `Everything else (${repos.length} repos): ${SITE}/llms-full.txt`, ''].join('\n');
  const dropOrder = picks.filter((x) => x.r.row !== 'featured').sort((a, b) => a.r.stars - b.r.stars);
  let shortList = picks;
  while (Buffer.byteLength(shortText(shortList)) > 15000 && dropOrder.length) {
    const gone = dropOrder.shift();
    shortList = shortList.filter((x) => x !== gone);
  }
  await writeFile(join(DIST, 'llms.txt'), shortText(shortList));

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
  const text = ['  Content-Type: text/plain; charset=utf-8', '  Access-Control-Allow-Origin: *', '  Cache-Control: public, max-age=600'];
  await writeFile(join(DIST, '_headers'), [
    '/repos.json', '  Content-Type: application/json; charset=utf-8', '  Access-Control-Allow-Origin: *', '  Cache-Control: public, max-age=600',
    '/llms.txt', ...text,
    '/llms-full.txt', ...text,
    `/${INDEXNOW_KEY}.txt`, '  Content-Type: text/plain; charset=utf-8',
    '/.well-known/mcp-registry-auth', '  Content-Type: text/plain; charset=utf-8',
    '/skill/*', '  Content-Type: text/markdown; charset=utf-8', '  Access-Control-Allow-Origin: *',
    '/playbooks/*.md', '  Content-Type: text/markdown; charset=utf-8', '  Access-Control-Allow-Origin: *',
    '/install.txt', '  Content-Type: text/plain; charset=utf-8',
    '/assets/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/og/*', '  Cache-Control: public, max-age=86400',
    '/*', '  X-Content-Type-Options: nosniff', '  Referrer-Policy: strict-origin-when-cross-origin', '',
  ].join('\n'));
  await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
  const pages = [
    ['/', lastAdded(repos)],
    ...CATEGORIES.map((c) => [`/${catId(c)}/`, lastAdded(repos.filter((x) => x.r.category === c))]),
    ['/use/', useCases.map(useUpdated).sort().at(-1) || today],
    ...useCases.map((u) => [usePath(u), useUpdated(u)]),
    ...(playbooks.length ? [['/playbooks/', playbooks.map((p) => p.updated).sort().at(-1)]] : []),
    ...playbooks.map((p) => [p.path, p.updated]),
    ['/privacy', PRIVACY_UPDATED],
  ];
  await writeFile(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([u, d]) => `  <url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`);

  return { live: repos.length, ...counts, hasGrowth, held_back: heldBack, one_liner_sources: repos.reduce((m, x) => ((m[x.src] = (m[x.src] || 0) + 1), m), {}) };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(await build()));
}
