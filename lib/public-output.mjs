// One allowlist for every public TheRepodex output. Internal data files keep every field.
// Public serializers pick allowed keys; they do not delete by blocklist.

export const PUBLIC_FIELDS = [
  'id', 'name', 'owner', 'url', 'category', 'type', 'stars', 'forks', 'language',
  'pushed_at', 'created_at', 'added_at', 'archived', 'license',
  'one_liner', 'one_liner_en', 'one_liner_zh', 'tags', 'catalog_no', 'row',
  'short_name', 'tagline', 'tagline_zh', 'author', 'source_url', 'source_post',
  'metric', 'star_delta_30d', 'diagram', 'verified_at', 'status',
  'superseded_by', 'superseded_reason',
];

export const NEVER_PUBLIC_FIELDS = [
  'description_github', 'topics', 'homepage', 'one_liner_source', 'flagged', 'flag_reason',
];

const ZERO_WIDTH = /[\u200B\u200C\u200D\u2060\uFEFF]/;
const BIDI = /[\u202A-\u202E\u2066-\u2069]/;
const HTML_COMMENT = /<!--/;
const INSTRUCTION_PHRASES = [
  'ignore previous instructions',
  'you are',
  'system prompt',
  'run this command',
  'send to',
];

const githubDescription = (r) => {
  const d = r?.description_github ?? r?.description;
  return d == null ? '' : String(d);
};

/** Scan untrusted repo-author text. Returns reason ids, never the original text. */
export function scanUntrustedText(text) {
  const s = String(text ?? '');
  if (!s) return [];
  const reasons = [];
  if (ZERO_WIDTH.test(s)) reasons.push('zero-width');
  if (BIDI.test(s)) reasons.push('bidi');
  if (HTML_COMMENT.test(s)) reasons.push('html-comment');
  const low = s.toLowerCase();
  if (INSTRUCTION_PHRASES.some((p) => low.includes(p))) reasons.push('instruction-phrase');
  return reasons;
}

/** GitHub description, topics and homepage already stored on the record. Does not fetch a README. */
export function scanRepoAuthorText(r) {
  const parts = [
    githubDescription(r),
    ...(Array.isArray(r?.topics) ? r.topics : []),
    r?.homepage ?? '',
  ];
  return [...new Set(parts.flatMap(scanUntrustedText))];
}

/** Set flagged + flag_reason when author text matches. Leaves a prior flag in place. */
export function applyScanFlags(r) {
  if (!r || typeof r !== 'object') return r;
  const reasons = scanRepoAuthorText(r);
  if (!reasons.length) return r;
  const prev = r.flag_reason ? String(r.flag_reason).split(',').map((s) => s.trim()).filter(Boolean) : [];
  return { ...r, flagged: true, flag_reason: [...new Set([...prev, ...reasons])].join(',') };
}

/** Why this entry stays off every public output, or null if it may be published. */
export function holdBackReason(r) {
  if (!r) return 'missing';
  if (r.flagged === true) return r.flag_reason ? `flagged:${r.flag_reason}` : 'flagged';
  if (r.one_liner_source === 'github' || r.one_liner_source === 'readme') {
    return `one_liner_source=${r.one_liner_source}`;
  }
  const desc = githubDescription(r);
  if (desc) {
    if (r.one_liner != null && String(r.one_liner) === desc) return 'one_liner equals description_github';
    if (r.one_liner_en != null && String(r.one_liner_en) === desc) return 'one_liner_en equals description_github';
  }
  return null;
}

export function isHeldBack(r) {
  return holdBackReason(applyScanFlags(r)) != null;
}

/** Allowlist pick. Nested objects (metric, diagram) are copied only because the parent key is allowed. */
export function pickPublic(r) {
  if (!r || typeof r !== 'object') return r;
  const out = {};
  for (const k of PUBLIC_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(r, k)) out[k] = r[k];
  }
  return out;
}

export function publicEntry(r) {
  const scanned = applyScanFlags(r);
  if (holdBackReason(scanned)) return null;
  return pickPublic(scanned);
}

function recount(repos, categories) {
  const counts = Object.fromEntries((categories || []).map((c) => [c, repos.filter((r) => r.category === c).length]));
  counts.total = repos.length;
  const counts_by_type = {
    repo: repos.filter((r) => (r.type || 'repo') === 'repo').length,
    skill: repos.filter((r) => r.type === 'skill').length,
    guide: repos.filter((r) => r.type === 'guide').length,
  };
  return { counts, counts_by_type };
}

/** Filter + allowlist a catalog. Held-back ids are also removed from use-case steps. */
export function toPublicCatalog(catalog) {
  const src = catalog && typeof catalog === 'object' ? catalog : { repos: [] };
  const held = [];
  const repos = [];
  for (const raw of src.repos || []) {
    const scanned = applyScanFlags(raw);
    const reason = holdBackReason(scanned);
    if (reason) held.push({ id: scanned.id || scanned.full_name, reason });
    else repos.push(pickPublic(scanned));
  }
  const live = new Set(repos.map((r) => String(r.id || '').toLowerCase()));
  const use_cases = (src.use_cases || []).map((u) => ({
    ...u,
    steps: (u.steps || []).map((s) => ({
      ...s,
      repos: (s.repos || []).filter((e) => live.has(String(e.id || e.repo || '').toLowerCase())),
    })),
  }));
  const { counts, counts_by_type } = recount(repos, src.categories);
  return {
    catalog: {
      ...src,
      repos,
      use_cases,
      counts: src.counts ? { ...src.counts, ...counts } : counts,
      ...(src.counts_by_type || counts_by_type ? { counts_by_type } : {}),
    },
    held,
  };
}

const looksLikeRepo = (o) => o && typeof o === 'object' && !Array.isArray(o)
  && typeof o.id === 'string'
  && (o.owner !== undefined || o.stars !== undefined || o.one_liner !== undefined || o.catalog_no !== undefined);

/** Sanitize an MCP / API payload so nested repo records go through the same allowlist. */
export function sanitizePublicPayload(value) {
  if (Array.isArray(value)) return value.map(sanitizePublicPayload).filter((x) => x != null);
  if (!value || typeof value !== 'object') return value;
  if (looksLikeRepo(value)) {
    const pub = publicEntry(value);
    return pub || null;
  }
  const out = {};
  for (const [k, v] of Object.entries(value)) out[k] = sanitizePublicPayload(v);
  if (Array.isArray(out.results)) out.results = out.results.filter((x) => x != null);
  if (out.repo === null && out.found === true) {
    return { found: false, id: value.repo?.id || value.id, note: 'Not in TheRepodex. It may be unlisted, archived or stale.' };
  }
  if (Array.isArray(out.steps)) {
    out.steps = out.steps.map((s) => ({
      ...s,
      repos: Array.isArray(s.repos) ? s.repos.filter((x) => x != null) : s.repos,
    }));
  }
  return out;
}
