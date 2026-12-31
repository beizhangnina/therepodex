// Request caps and /api/search cache-key normalization. Shared by the Worker and tests.
export const MAX_Q = 200;
export const MAX_LIMIT = 50;
export const DEFAULT_LIMIT = 20;
export const MAX_BATCH = 10;
export const MAX_BODY = 64 * 1024;

export function normalizeSearchParams(url) {
  const q = String(url.searchParams.get('q') || '').trim();
  if (q.length > MAX_Q) return { error: `q must be at most ${MAX_Q} characters` };
  const category = String(url.searchParams.get('category') || '').trim() || undefined;
  const type = String(url.searchParams.get('type') || '').trim() || undefined;
  const sort = String(url.searchParams.get('sort') || 'featured').trim() || 'featured';
  const rawLimit = Number(url.searchParams.get('limit'));
  const limit = Math.min(Math.max(Number.isFinite(rawLimit) && rawLimit > 0 ? Math.trunc(rawLimit) : DEFAULT_LIMIT, 1), MAX_LIMIT);
  return { q, category, type, sort, limit };
}

/** Cache key uses only the normalized search fields. Other query params are ignored. */
export function searchCacheRequest(params) {
  const u = new URL('https://therepodex.com/api/search');
  u.searchParams.set('q', params.q || '');
  if (params.category) u.searchParams.set('category', params.category);
  if (params.type) u.searchParams.set('type', params.type);
  u.searchParams.set('limit', String(params.limit));
  u.searchParams.set('sort', params.sort || 'featured');
  return new Request(u.toString(), { method: 'GET' });
}

export function dynamicOff(env) {
  return String(env?.DYNAMIC_OFF || '') === '1';
}
