import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { build, oneLiner } from '../scripts/build.mjs';
import { ROOT, readJSON } from '../scripts/lib/io.mjs';

test('one-liner priority: override, generated, vault, GitHub description', () => {
  const r = { id: 'a/b', vault_one_liner: 'vault', description: 'gh' };
  assert.deepEqual(oneLiner(r, { one_liners: { 'A/B': 'mine' } }, { 'a/b': 'gen' }), ['mine', 'override']);
  assert.deepEqual(oneLiner(r, {}, { 'a/b': 'gen' }), ['gen', 'generated']);
  assert.deepEqual(oneLiner(r, {}, {}), ['vault', 'vault']);
  assert.deepEqual(oneLiner({ id: 'a/b', description: 'gh' }, {}, {}), ['gh', 'github']);
});

test('build: retired repos are nowhere; repos.json has the required fields; pages exist', async () => {
  await build();
  const all = await readJSON(join(ROOT, 'data/repos.generated.json'));
  const retired = all.filter((r) => r.row === 'retired').map((r) => r.full_name || r.id);
  const json = JSON.parse(await readFile(join(ROOT, 'dist/repos.json'), 'utf8'));
  const llms = await readFile(join(ROOT, 'dist/llms.txt'), 'utf8');
  assert.ok(retired.length > 0);
  for (const id of retired) {
    assert.ok(!json.repos.some((r) => r.id.toLowerCase() === id.toLowerCase()), id);
    assert.ok(!llms.includes(`github.com/${id} `) && !llms.endsWith(`github.com/${id}`), id);
  }
  for (const r of json.repos) {
    for (const k of ['id', 'name', 'owner', 'url', 'category', 'stars', 'row']) assert.ok(r[k] !== undefined && r[k] !== null, `${r.id} ${k}`);
    assert.notEqual(r.row, 'retired');
    assert.equal(r.source_notes, undefined); // vault paths stay private
  }
  assert.equal(json.counts.total, json.repos.length);
  for (const slug of ['gtm', 'design', 'build', 'video', 'game']) {
    const html = await readFile(join(ROOT, `dist/${slug}/index.html`), 'utf8');
    assert.doesNotMatch(html, /\{\{\w+\}\}/);
    assert.doesNotMatch(html, /\bBei\b/);
  }
  const home = await readFile(join(ROOT, 'dist/index.html'), 'utf8');
  assert.doesNotMatch(home, /\{\{\w+\}\}|\bBei\b/);
  assert.ok(Buffer.byteLength(llms) < 1e6);
});
