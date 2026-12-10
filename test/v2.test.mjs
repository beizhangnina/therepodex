import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validDiagram, compactDiagram } from '../scripts/lib/cover.mjs';
import { searchRepos, topInCategory, whatsNew } from '../worker/catalog.mjs';

test('cover diagrams: 3 nodes (4 for hub), short labels, real icons; anything else falls back to one disc', () => {
  const ok = { layout: 'io', core: 1, nodes: [{ label: 'In', icon: 'file' }, { label: 'Tool', icon: 'box' }, { label: 'Out', icon: 'image' }] };
  assert.ok(validDiagram(ok));
  assert.ok(!validDiagram({ ...ok, layout: 'hub' }));
  assert.ok(!validDiagram({ ...ok, core: 3 }));
  assert.ok(!validDiagram({ ...ok, nodes: [...ok.nodes.slice(0, 2), { label: 'x', icon: 'no-such-icon' }] }));
  assert.ok(!validDiagram({ ...ok, nodes: [...ok.nodes.slice(0, 2), { label: 'seventeen chars!!', icon: 'box' }] }));
  assert.deepEqual(compactDiagram(null, 'Game', 'Godot'), { l: 'single', c: 0, n: [['Godot', 'gamepad-2']] });
});

test('MCP: optional type filter; a missing type means repo; unknown type is an error', () => {
  const catalog = { generated_at: 'x', repos: [
    { id: 'a/tool', name: 'tool', owner: 'a', category: 'Build', row: 'hot', stars: 10, added_at: new Date().toISOString() },
    { id: 'b/skill', name: 'skill', owner: 'b', category: 'Build', row: 'hot', stars: 5, type: 'skill', added_at: new Date().toISOString() },
  ] };
  assert.equal(searchRepos(catalog, 'tool skill', {}).total, 2);
  assert.deepEqual(searchRepos(catalog, 'skill', { type: 'skill' }).results.map((r) => r.id), ['b/skill']);
  assert.deepEqual(topInCategory(catalog, 'Build', { type: 'repo' }).results.map((r) => [r.id, r.type]), [['a/tool', 'repo']]);
  assert.equal(whatsNew(catalog, { type: 'all' }).total, 2);
  assert.throws(() => searchRepos(catalog, 'x', { type: 'video' }), /Unknown type/);
});
