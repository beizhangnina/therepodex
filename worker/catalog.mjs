// Pure query functions over repos.json. Shared by the Worker (/mcp, /api/search) and tests.
import { pickPublic, publicEntry, toPublicCatalog } from '../lib/public-output.mjs';

export const CATEGORIES = ['GTM', 'Design', 'Build', 'Video', 'Game'];
const ROW_RANK = { featured: 0, rising: 1, hot: 2, catalog: 3 };

function canonCategory(c) {
  if (c === undefined || c === null || c === '') return undefined;
  const hit = CATEGORIES.find((x) => x.toLowerCase() === String(c).trim().toLowerCase());
  if (!hit) throw new Error(`Unknown category "${c}". Use one of: ${CATEGORIES.join(', ')}`);
  return hit;
}
export const TYPES = ['repo', 'skill', 'guide'];
/** Optional entry type filter; a missing type on an entry means repo. */
function canonType(t) {
  if (t === undefined || t === null || t === '' || String(t).toLowerCase() === 'all') return undefined;
  const hit = TYPES.find((x) => x === String(t).trim().toLowerCase());
  if (!hit) throw new Error(`Unknown type "${t}". Use one of: ${TYPES.join(', ')}`);
  return hit;
}
const typeOf = (r) => r.type || 'repo';
const clampLimit = (n, d = 10) => Math.min(Math.max(Number.isInteger(n) ? n : Number(n) || d, 1), 50);

const publicRepos = (catalog) => toPublicCatalog(catalog).catalog.repos;

/** The shape agents get back: small, link-first, always through the public allowlist. */
export function brief(r) {
  return pickPublic({
    id: r.id, url: r.url, category: r.category, type: typeOf(r), row: r.row, one_liner: r.one_liner,
    stars: r.stars, star_delta_30d: r.star_delta_30d, language: r.language,
  });
}

const tokens = (s) => String(s || '').toLowerCase().split(/[\s,/]+/).filter(Boolean);

function score(r, terms) {
  const name = r.name.toLowerCase();
  const id = r.id.toLowerCase();
  const fields = {
    name: [name, 8], id: [id, 6], owner: [r.owner.toLowerCase(), 3],
    one_liner: [(r.one_liner || '').toLowerCase(), 4],
    zh: [(r.one_liner_zh || '').toLowerCase(), 2],
    tags: [(r.tags || []).join(' ').toLowerCase(), 3],
    lang: [(r.language || '').toLowerCase(), 1], cat: [r.category.toLowerCase(), 1],
  };
  let total = 0;
  let matched = 0;
  for (const t of terms) {
    let best = 0;
    for (const [text, w] of Object.values(fields)) if (text.includes(t)) best = Math.max(best, w);
    if (best) matched++;
    total += best;
  }
  // All terms match: full score. Otherwise keep it only if at least half the terms match, ranked below full matches.
  if (matched < terms.length) {
    if (matched === 0 || matched * 2 < terms.length) return 0;
    total -= 100;
  }
  if (terms.join(' ') === name || terms.join('/') === id) total += 20;
  return total + Math.log10((r.stars || 0) + 10) + (r.row === 'featured' ? 2 : 0);
}

export function searchRepos(catalog, query, { category, type, limit } = {}) {
  const cat = canonCategory(category), ty = canonType(type);
  const terms = tokens(query);
  if (!terms.length) throw new Error('query is empty');
  const hits = publicRepos(catalog)
    .filter((r) => (!cat || r.category === cat) && (!ty || typeOf(r) === ty))
    .map((r) => ({ r, s: score(r, terms) }))
    .filter((x) => x.s !== 0)
    .sort((a, b) => b.s - a.s);
  const full = hits.filter((x) => x.s > 0);
  if (full.length >= Math.min(clampLimit(limit), 3)) hits.splice(full.length);
  return { query, category: cat || null, ...(ty ? { type: ty } : {}), total: hits.length, results: hits.slice(0, clampLimit(limit)).map((x) => brief(x.r)), catalog_updated: catalog.generated_at };
}

export function topInCategory(catalog, category, { sort = 'featured', type, limit } = {}) {
  const cat = canonCategory(category), ty = canonType(type);
  if (!cat) throw new Error('category is required');
  const list = publicRepos(catalog).filter((r) => r.category === cat && (!ty || typeOf(r) === ty));
  const growth = (r) => (r.star_delta_30d ?? -Infinity);
  const sorters = {
    featured: (a, b) => ROW_RANK[a.row] - ROW_RANK[b.row] || b.stars - a.stars,
    hot: (a, b) => b.stars - a.stars,
    rising: (a, b) => (ROW_RANK[a.row] === 1 ? 0 : 1) - (ROW_RANK[b.row] === 1 ? 0 : 1) || growth(b) - growth(a) || b.stars - a.stars,
  };
  if (!sorters[sort]) throw new Error('sort must be featured, hot or rising');
  return { category: cat, sort, ...(ty ? { type: ty } : {}), total: list.length, results: list.sort(sorters[sort]).slice(0, clampLimit(limit)).map(brief), catalog_updated: catalog.generated_at };
}

export function getRepo(catalog, id) {
  const key = String(id || '').trim().replace(/^https?:\/\/(www\.)?github\.com\//i, '').split(/[?#]/)[0]
    .split('/').slice(0, 2).join('/').replace(/\.git$/, '').toLowerCase();
  const r = publicRepos(catalog).find((x) => x.id.toLowerCase() === key);
  if (!r) return { found: false, id: key, note: 'Not in TheRepodex. It may be unlisted, archived or stale.' };
  return { found: true, repo: publicEntry(r) || r };
}

export function whatsNew(catalog, { days = 14, category, type, limit } = {}) {
  const cat = canonCategory(category), ty = canonType(type);
  const d = Math.min(Math.max(Number(days) || 14, 1), 90);
  const since = Date.now() - d * 86400000;
  const list = publicRepos(catalog)
    .filter((r) => (!cat || r.category === cat) && (!ty || typeOf(r) === ty) && r.added_at && Date.parse(r.added_at) >= since)
    .sort((a, b) => Date.parse(b.added_at) - Date.parse(a.added_at) || b.stars - a.stars);
  return { days: d, category: cat || null, ...(ty ? { type: ty } : {}), total: list.length, results: list.slice(0, clampLimit(limit, 20)).map((r) => ({ ...brief(r), added_at: r.added_at })), catalog_updated: catalog.generated_at };
}

export function listUseCases(catalog) {
  const list = catalog.use_cases || [];
  return { total: list.length, results: list.map((u) => ({ slug: u.slug, title: u.title, intro: u.intro, url: u.url, steps: u.steps.map((s) => s.name), repos: u.steps.reduce((n, s) => n + s.repos.length, 0) })), catalog_updated: catalog.generated_at };
}

export function getUseCase(catalog, slug) {
  const key = String(slug || '').trim().toLowerCase().replace(/^.*\/use\//, '').replace(/\/+$/, '');
  const list = catalog.use_cases || [];
  const u = list.find((x) => x.slug === key);
  if (!u) return { found: false, slug: key, note: `No such use case. Available: ${list.map((x) => x.slug).join(', ')}` };
  const byId = new Map(publicRepos(catalog).map((r) => [r.id.toLowerCase(), r]));
  return {
    found: true, slug: u.slug, title: u.title, intro: u.intro, url: u.url,
    steps: u.steps.map((s, i) => ({ step: i + 1, name: s.name, repos: s.repos.map((e) => [byId.get(e.id.toLowerCase()), e.why]).filter(([r]) => r).map(([r, why]) => ({ ...brief(r), why })) })),
    catalog_updated: catalog.generated_at,
  };
}

// ---- playbooks: metadata lives in repos.json; the full text is the public .md file ----
export function listPlaybooks(catalog, category) {
  const cat = canonCategory(category);
  const list = (catalog.playbooks || []).filter((p) => !cat || p.category === cat);
  return { category: cat || null, total: list.length, results: list.map(({ slug, category, title, summary, version, updated, url, md_url, repos }) => ({ slug, category, title, summary, version, updated, url, md_url, repos: repos.length })), catalog_updated: catalog.generated_at };
}

/** Find one playbook by slug (or its URL). Returns the metadata; the caller fetches md_url for the text. */
export function findPlaybook(catalog, slug) {
  const key = String(slug || '').trim().toLowerCase().replace(/\.md$/, '').replace(/\/+$/, '').split('/').pop();
  const list = catalog.playbooks || [];
  const p = list.find((x) => x.slug === key);
  if (!p) return { found: false, slug: key, note: list.length ? `No such playbook. Available: ${list.map((x) => x.slug).join(', ')}` : 'No public playbooks yet.' };
  return { found: true, playbook: p };
}
