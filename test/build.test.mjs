import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { build, oneLiner, oneLinerZh } from '../scripts/build.mjs';
import { ROOT, readJSON } from '../scripts/lib/io.mjs';

test('one-liner priority: override, generated, vault; GitHub description is never a public line', () => {
  const r = { id: 'a/b', vault_one_liner: 'vault', description: 'gh' };
  assert.deepEqual(oneLiner(r, { one_liners: { 'A/B': 'mine' } }, { 'a/b': 'gen' }), ['mine', 'override']);
  assert.deepEqual(oneLiner(r, {}, { 'a/b': 'gen' }), ['gen', 'generated']);
  assert.deepEqual(oneLiner(r, {}, {}), ['vault', 'vault']);
  assert.deepEqual(oneLiner({ id: 'a/b', description: 'gh' }, {}, {}), [null, 'github']);
});

test('one-liner: the first English line wins over a Chinese one; Chinese only when nothing else exists', () => {
  assert.deepEqual(oneLiner({ id: 'a/b', vault_one_liner: '中文', description: 'gh' }, {}, {}), ['中文', 'vault']);
  assert.deepEqual(oneLiner({ id: 'a/b', description: 'gh' }, { one_liners: { 'a/b': '中文' } }, { 'a/b': 'gen' }), ['gen', 'generated']);
  assert.deepEqual(oneLiner({ id: 'a/b', description: '只有中文' }, {}, {}), [null, 'github']);
  assert.equal(oneLinerZh({ id: 'a/b', description: 'gh' }, {}, { 'a/b': '中文' }), '中文');
  assert.equal(oneLinerZh({ id: 'a/b', description: '只有中文' }, {}, {}), null);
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

  // SEO: every page has analytics, share tags, icons and JSON-LD; nothing Chinese in meta or JSON-LD.
  for (const f of ['index.html', 'gtm/index.html', 'design/index.html', 'build/index.html', 'video/index.html', 'game/index.html', 'privacy.html']) {
    const html = await readFile(join(ROOT, 'dist', f), 'utf8');
    for (const needle of ['G-XJN5TYC12E', '0ef7cd363ea04152ac3e91729a913ded', 'og:title', 'twitter:card', 'rel="icon"', 'rel="canonical"']) assert.ok(html.includes(needle), `${f} ${needle}`);
    assert.doesNotMatch(html, /\{\{\w+\}\}/, f);
    const title = html.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&');
    const desc = html.match(/name="description" content="(.*?)"/)[1];
    assert.ok(title.length <= 60 && desc.length <= 160, f);
    const lds = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    if (f !== 'privacy.html') assert.equal(lds.length, 1, f);
    assert.doesNotMatch([...html.matchAll(/<meta[^>]*>/g)].join('') + JSON.stringify(lds), /[\u3400-\u9fff]/, f);
  }
  // English one-liners everywhere, Chinese kept in one_liner_zh.
  assert.ok(json.repos.filter((r) => !r.one_liner_en).length < json.repos.length * 0.05);
  // llms.txt short, llms-full.txt complete; sitemap has pages only; IndexNow key file is exactly the key.
  const full = await readFile(join(ROOT, 'dist/llms-full.txt'), 'utf8');
  assert.ok(Buffer.byteLength(llms) < 15360, `llms.txt is ${Buffer.byteLength(llms)} bytes`);
  assert.ok(llms.includes('/llms-full.txt'));
  for (const r of json.repos) assert.ok(full.includes(r.url), r.id);
  const sitemap = await readFile(join(ROOT, 'dist/sitemap.xml'), 'utf8');
  assert.doesNotMatch(sitemap, /\.(txt|json)</);
  for (const m of sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) assert.match(m[1], /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(await readFile(join(ROOT, 'dist/ed2596b420ed43e29d8cb0e25ff0c138.txt'), 'utf8'), 'ed2596b420ed43e29d8cb0e25ff0c138');
  assert.equal(await readFile(join(ROOT, 'dist/robots.txt'), 'utf8'), 'User-agent: *\nAllow: /\n\nSitemap: https://therepodex.com/sitemap.xml\n');
});

test('v2 build: repos.json keeps every v1 field, adds type; category pages have big cards, no Featured shelf', async () => {
  const json = JSON.parse(await readFile(join(ROOT, 'dist/repos.json'), 'utf8'));
  assert.equal(json.version, 2);
  for (const k of ['version', 'generated_at', 'site', 'categories', 'counts', 'repos', 'playbooks', 'use_cases']) assert.ok(k in json, k);
  const publicFields = ['id', 'name', 'owner', 'url', 'category', 'catalog_no', 'tags', 'one_liner', 'one_liner_en', 'one_liner_zh', 'stars', 'star_delta_30d', 'forks', 'language', 'license', 'created_at', 'pushed_at', 'archived', 'row', 'added_at', 'source_post'];
  const neverPublic = ['description_github', 'topics', 'homepage', 'one_liner_source', 'flagged', 'flag_reason'];
  for (const r of json.repos) {
    for (const k of publicFields) assert.ok(k in r, `${r.id} ${k}`);
    for (const k of neverPublic) assert.equal(k in r, false, `${r.id} ${k}`);
    assert.ok(['repo', 'skill', 'guide'].includes(r.type), r.id);
    assert.ok(r.short_name, r.id);
  }
  assert.equal(Object.values(json.counts_by_type).reduce((a, b) => a + b, 0), json.repos.length);
  assert.ok(json.repos.some((r) => r.row === 'featured')); // the data keeps featured; only the UI drops the shelf
  for (const slug of ['gtm', 'design', 'build', 'video', 'game']) {
    const html = await readFile(join(ROOT, `dist/${slug}/index.html`), 'utf8');
    assert.doesNotMatch(html, /shelf-featured|>Featured</, slug);
    assert.doesNotMatch(html, /od-truncate|od-clamp/, slug);
    assert.match(html, /class="card card-big"/, slug);
    for (const m of html.matchAll(/<use href="#(i-[a-z0-9-]+)"/g)) assert.ok(html.includes(`<symbol id="${m[1]}"`), `${slug} ${m[1]}`);
  }
});

