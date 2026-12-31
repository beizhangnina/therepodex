import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_BATCH, MAX_BODY, MAX_LIMIT, MAX_Q, dynamicOff, normalizeSearchParams, searchCacheRequest } from '../worker/limits.mjs';

test('search params: clamp limit, reject long q, ignore nothing in the normalized object', () => {
  const ok = normalizeSearchParams(new URL('https://therepodex.com/api/search?q=seo&limit=999&category=Build&type=repo&sort=hot&utm=1'));
  assert.equal(ok.q, 'seo');
  assert.equal(ok.limit, MAX_LIMIT);
  assert.equal(ok.category, 'Build');
  assert.equal(ok.type, 'repo');
  assert.equal(ok.sort, 'hot');
  const long = normalizeSearchParams(new URL(`https://therepodex.com/api/search?q=${'a'.repeat(MAX_Q + 1)}`));
  assert.match(long.error, /q must be at most 200/);
  const exact = normalizeSearchParams(new URL(`https://therepodex.com/api/search?q=${'a'.repeat(MAX_Q)}`));
  assert.equal(exact.q.length, MAX_Q);
});

test('search cache key ignores extra params and uses normalized fields only', () => {
  const a = normalizeSearchParams(new URL('https://therepodex.com/api/search?q=seo&limit=3&foo=1'));
  const b = normalizeSearchParams(new URL('https://therepodex.com/api/search?q=seo&limit=3&bar=2'));
  assert.equal(searchCacheRequest(a).url, searchCacheRequest(b).url);
  assert.equal(new URL(searchCacheRequest(a).url).searchParams.get('foo'), null);
});

test('kill switch and hard caps', () => {
  assert.equal(dynamicOff({ DYNAMIC_OFF: '1' }), true);
  assert.equal(dynamicOff({ DYNAMIC_OFF: '0' }), false);
  assert.equal(dynamicOff({}), false);
  assert.equal(MAX_BATCH, 10);
  assert.equal(MAX_BODY, 65536);
});
