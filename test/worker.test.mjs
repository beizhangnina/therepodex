import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchRepos, topInCategory, getRepo, whatsNew, listUseCases, getUseCase, listPlaybooks, findPlaybook } from '../worker/catalog.mjs';

const day = (n) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
const cat = {
  generated_at: 'x',
  repos: [
    { id: 'a/whisper-subs', name: 'whisper-subs', owner: 'a', url: 'u', category: 'Video', row: 'catalog', one_liner: 'Auto subtitles from speech', stars: 100, star_delta_30d: null, added_at: day(1) },
    { id: 'b/big-editor', name: 'big-editor', owner: 'b', url: 'u', category: 'Video', row: 'hot', one_liner: 'Video editor', stars: 90000, star_delta_30d: 50, added_at: day(40) },
    { id: 'c/pick', name: 'pick', owner: 'c', url: 'u', category: 'Video', row: 'featured', one_liner: 'Hand-picked editor', stars: 10, star_delta_30d: null, added_at: day(3) },
    { id: 'd/seo', name: 'seo', owner: 'd', url: 'u', category: 'GTM', row: 'rising', one_liner: 'SEO audit', stars: 500, star_delta_30d: 300, added_at: day(2) },
  ],
  playbooks: [{ slug: 'board-and-card-games', category: 'Game', title: 'Board games', summary: 's', version: '1.0', updated: '2026-12-09', url: 'https://therepodex.com/playbooks/game/board-and-card-games/', md_url: 'https://therepodex.com/playbooks/game/board-and-card-games.md', repos: ['a/b', 'c/d'] }],
  use_cases: [{ slug: 'promo', title: 'Make a promo', intro: 'i', url: 'https://therepodex.com/use/promo/',
    steps: [{ name: 'Edit', repos: [{ id: 'b/big-editor', why: 'cuts' }, { id: 'gone/repo', why: 'x' }, { id: 'c/pick', why: 'picks' }] }] }],
};

test('search: every term must match; name hits rank first; category filter is case-insensitive', () => {
  const r = searchRepos(cat, 'subtitles', {});
  assert.deepEqual(r.results.map((x) => x.id), ['a/whisper-subs']);
  assert.equal(searchRepos(cat, 'editor', { category: 'video' }).results.length, 2);
  assert.equal(searchRepos(cat, 'editor zzz qqq', {}).total, 0);
  assert.equal(searchRepos(cat, 'video subtitles', {}).results[0].id, 'a/whisper-subs'); // partial matches fill in after full ones
  assert.throws(() => searchRepos(cat, 'x', { category: 'Others' }));
});

test('top_in_category: featured first, hot by stars', () => {
  assert.equal(topInCategory(cat, 'Video', {}).results[0].id, 'c/pick');
  assert.equal(topInCategory(cat, 'Video', { sort: 'hot' }).results[0].id, 'b/big-editor');
});

test('get_repo accepts owner/repo or a GitHub URL', () => {
  assert.equal(getRepo(cat, 'https://github.com/D/SEO/tree/main').repo.id, 'd/seo');
  assert.equal(getRepo(cat, 'nobody/none').found, false);
});

test('whats_new: window and newest first', () => {
  assert.deepEqual(whatsNew(cat, { days: 14 }).results.map((x) => x.id), ['a/whisper-subs', 'd/seo', 'c/pick']);
});

test('use cases: list, get by slug or URL, unknown repos skipped with the right why', () => {
  assert.deepEqual(listUseCases(cat).results[0], { slug: 'promo', title: 'Make a promo', intro: 'i', url: 'https://therepodex.com/use/promo/', steps: ['Edit'], repos: 3 });
  const u = getUseCase(cat, 'https://therepodex.com/use/promo/');
  assert.equal(u.found, true);
  assert.deepEqual(u.steps[0].repos.map((r) => [r.id, r.why]), [['b/big-editor', 'cuts'], ['c/pick', 'picks']]);
  assert.equal(getUseCase(cat, 'nope').found, false);
});

test('playbooks: list by category, find by slug or URL', () => {
  assert.equal(listPlaybooks(cat).total, 1);
  assert.equal(listPlaybooks(cat, 'game').results[0].repos, 2);
  assert.equal(listPlaybooks(cat, 'Video').total, 0);
  assert.equal(findPlaybook(cat, 'board-and-card-games').playbook.category, 'Game');
  assert.equal(findPlaybook(cat, 'https://therepodex.com/playbooks/game/board-and-card-games.md').found, true);
  assert.match(findPlaybook(cat, 'nope').note, /board-and-card-games/);
});
