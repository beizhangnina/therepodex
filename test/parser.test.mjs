import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { parseVault } from '../scripts/parse-vault.mjs';
import { ROOT } from '../scripts/lib/io.mjs';

const VAULT = join(ROOT, 'data/fixtures/vault');
const overrides = { aliases: { 'toyxyz3/RGBMocap': 'toyxyz/toyxyz_RGBMocap' } };
const records = await parseVault(VAULT, { overrides });
const get = (id) => records.find((r) => r.id === id.toLowerCase());

test('A: repo: sub-bullets share the parent post; list title is context, not a one-liner', () => {
  for (const id of ['Vincentwei1021/video-talkcraft', 'Vincentwei1021/video-shotcraft']) {
    const r = get(id);
    assert.ok(r, id);
    assert.equal(r.source_post, 'https://x.com/awe0_io/status/2115276620265320847');
    assert.equal(r.vault_one_liner, null);
    assert.match(r.list_context, /talkcraft \+ shotcraft/);
    assert.equal(r.category, 'Video');
  }
});

test('B: Name（desc）: url gives a per-repo one-liner', () => {
  assert.equal(get('motion-canvas/motion-canvas').vault_one_liner, 'Motion Canvas（代码写动画）');
  assert.equal(get('tsparticles/tsparticles').vault_one_liner, 'tsParticles（彩纸/火花/雪）');
});

test('C: one-liner comes from text before the colon, not the list title; gaming → Game', () => {
  const r = get('htdt/godogen');
  assert.match(r.vault_one_liner, /^Godogen（给 Claude Code/);
  assert.doesNotMatch(r.vault_one_liner, /20 个免费开源仓库/);
  assert.equal(r.category, 'Game');
  assert.equal(r.source_post, 'https://x.com/double_burger_2/status/2128762823241277481');
});

test('D: bare URLs dedupe; a name equal to the slug is not a one-liner', () => {
  const r = get('Albert-Weasker/niubigeo');
  assert.ok(r);
  assert.equal(r.vault_one_liner, null);
  assert.equal(records.filter((x) => x.id === 'albert-weasker/niubigeo').length, 1);
  assert.ok(get('vercel-labs/agent-browser'));
});

test('E: http:// URL in a blockquote; previous quote line is the one-liner', () => {
  const r = get('kubai087/kubai-icons');
  assert.equal(r.vault_one_liner, 'Kubai Icons → animated icons that all match one style');
});

test('F: top-level Repo: line; source_post from the Post: line', () => {
  const r = get('WoYun520/gif-factory');
  assert.equal(r.source_post, 'https://x.com/ganfanren_ai/status/2119633063902880065');
  assert.equal(r.vault_one_liner, null);
});

test('G: inline markdown link; label equal to the slug is not used', () => {
  const r = get('heygen-com/hyperframes');
  assert.ok(r);
  assert.equal(r.vault_one_liner, null);
});

test('H: Library 描述 and 标签', () => {
  const r = get('calesthio/OpenMontage');
  assert.equal(r.vault_one_liner, '首个开源的 Agentic 视频制作系统，11 条管道，49 个工具');
  assert.deepEqual(r.tags.filter((t) => !t.startsWith('also:')), ['video', 'ai', 'production', 'automation']);
  assert.equal(r.category, 'Video');
});

test('I: typo URL aliases to the real repo; one card', () => {
  assert.ok(get('toyxyz/toyxyz_RGBMocap'));
  assert.equal(get('toyxyz3/RGBMocap'), undefined);
  assert.equal(get('toyxyz/toyxyz_RGBMocap').url, 'https://github.com/toyxyz/toyxyz_RGBMocap');
});

test('J: 主笔记在 Design pointer wins over the path category', () => {
  const r = get('meta/astryx');
  assert.equal(r.category, 'Design');
  assert.match(r.vault_one_liner, /Astryx/);
});

test('K: scheme-less mention in prose', () => {
  assert.ok(get('YeJe-cpu/easy-jianying'));
});

test('vendor copies and false positives are excluded; /tree/ counts as the parent repo', () => {
  assert.equal(get('yourorg/yourrepo'), undefined);
  for (const id of ['en/account-and-profile', 'features/copilot', 'JoshSmith/2041454', 'github/roadmap']) {
    assert.equal(get(id), undefined, id);
  }
  const c = get('cockroachdb/cockroach');
  assert.ok(c);
  assert.equal(c.category, 'GTM');
});

test('every record has a valid category', () => {
  for (const r of records) assert.ok(['GTM', 'Design', 'Build', 'Video', 'Game'].includes(r.category), r.id);
});

test('weekly candidates: only ticked lines enter the catalog', () => {
  assert.ok(get('acme/ticked-video-tool'));
  assert.equal(get('acme/unticked-tool'), undefined);
});
