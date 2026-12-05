import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assignRows } from '../scripts/lib/rows.mjs';

const NOW = Date.parse('2026-12-05T12:00:00Z');
const daysAgo = (n) => new Date(NOW - n * 86400000).toISOString();
const repo = (id, o = {}) => ({
  id, owner: id.split('/')[0], category: 'Design', stars: 100, star_delta_30d: null,
  created_at: daysAgo(1000), pushed_at: daysAgo(5), archived: false, ...o,
});
const rowOf = (out, id) => out.find((r) => r.id === id).row;

test('retired: archived, pushed_at > 365 days, missing, force_retire; never_retire wins', () => {
  const out = assignRows([
    repo('a/archived', { archived: true, stars: 9000 }),
    repo('a/stale', { pushed_at: daysAgo(400), stars: 9000 }),
    repo('a/missing', { missing: true }),
    repo('a/forced', { stars: 9000 }),
    repo('a/kept', { pushed_at: daysAgo(500) }),
  ], { force_retire: ['a/forced'], never_retire: ['a/kept'] }, NOW);
  assert.equal(rowOf(out, 'a/archived'), 'retired');
  assert.equal(rowOf(out, 'a/stale'), 'retired');
  assert.equal(rowOf(out, 'a/missing'), 'retired');
  assert.equal(rowOf(out, 'a/forced'), 'retired');
  assert.notEqual(rowOf(out, 'a/kept'), 'retired');
});

test('featured: owners first, then hand-picked; never also hot/rising; empty stays empty', () => {
  const out = assignRows([
    repo('me/tool', { stars: 20000 }),
    repo('x/picked', { stars: 50000 }),
    repo('y/big', { stars: 40000 }),
    repo('z/old', { archived: true }),
  ], { featured_owners: ['me'], featured: { Design: ['x/picked', 'z/old'] } }, NOW);
  assert.equal(rowOf(out, 'me/tool'), 'featured');
  assert.equal(rowOf(out, 'x/picked'), 'featured');
  assert.equal(out.find((r) => r.id === 'me/tool').featured_rank, 0);
  assert.equal(rowOf(out, 'z/old'), 'retired');
  assert.equal(rowOf(out, 'y/big'), 'hot');

  const none = assignRows([repo('y/big', { stars: 40000 })], {}, NOW);
  assert.equal(none.filter((r) => r.row === 'featured').length, 0);
});

test('hot: stars >= 500 or delta >= 80; capped at 12; null delta scores by stars', () => {
  const many = Array.from({ length: 15 }, (_, i) => repo(`h/r${i}`, { stars: 600 + i }));
  const out = assignRows([
    ...many,
    repo('h/small-fast', { stars: 120, star_delta_30d: 90 }),
    repo('h/small-slow', { stars: 499, star_delta_30d: 10 }),
  ], {}, NOW);
  const hot = out.filter((r) => r.row === 'hot');
  assert.equal(hot.length, 12);
  assert.equal(rowOf(out, 'h/small-fast'), 'hot'); // 90*8+120 = 840 beats 600-ish stars
  assert.notEqual(rowOf(out, 'h/small-slow'), 'hot');
});

test('rising: young and >= 10 stars, or fast relative growth; never also hot', () => {
  const out = assignRows([
    repo('r/young', { created_at: daysAgo(30), stars: 40 }),
    repo('r/young-tiny', { created_at: daysAgo(30), stars: 5 }),
    repo('r/fast', { stars: 300, star_delta_30d: 60 }),
    repo('r/slow', { stars: 1000, star_delta_30d: 25 }),
    repo('r/young-hot', { created_at: daysAgo(20), stars: 5000 }),
  ], {}, NOW);
  assert.equal(rowOf(out, 'r/young'), 'rising');
  assert.equal(rowOf(out, 'r/young-tiny'), 'catalog');
  assert.equal(rowOf(out, 'r/fast'), 'rising');
  assert.equal(rowOf(out, 'r/slow'), 'hot'); // 1000 stars >= 500
  assert.equal(rowOf(out, 'r/young-hot'), 'hot');
});

test('null delta on day one: rising only through the "young" branch', () => {
  const out = assignRows([repo('d/old-small', { stars: 50 })], {}, NOW);
  assert.equal(rowOf(out, 'd/old-small'), 'catalog');
});

test('category: override beats the generated label, which beats the vault folder', async () => {
  const { applyCategories } = await import('../scripts/assign-rows.mjs');
  const out = applyCategories(
    [repo('a/x', { category: 'GTM' }), repo('a/y', { category: 'GTM' }), repo('a/z', { category: 'Video' })],
    { category_overrides: { 'A/X': 'Game' } },
    { 'a/x': 'Build', 'a/y': 'Build', 'a/z': 'Nope' },
  );
  assert.deepEqual(out.map((r) => r.category), ['Game', 'Build', 'Video']);
  assert.equal(out[1].vault_category, 'GTM');
});
