#!/usr/bin/env node
// Set each repo's category, then assign featured / hot / rising / catalog / retired rows
// in data/repos.generated.json.
// Category: overrides.category_overrides > data/categories.generated.yaml (by actual use) > vault folder.
import { join } from 'node:path';
import { DATA, readJSON, readYAML, writeJSON, loadOverrides } from './lib/io.mjs';
import { assignRows } from './lib/rows.mjs';
import { CATEGORIES } from './lib/vault.mjs';

export function applyCategories(repos, overrides = {}, generated = {}) {
  const forced = Object.fromEntries(Object.entries(overrides.category_overrides || {}).map(([k, v]) => [k.toLowerCase(), v]));
  return repos.map((r) => {
    const vault = r.vault_category || r.category;
    const pick = [forced[r.id], generated[r.id]].find((c) => CATEGORIES.includes(c)) || vault;
    return { ...r, vault_category: vault, category: pick };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const path = join(DATA, 'repos.generated.json');
  const overrides = await loadOverrides();
  const generated = (await readYAML(join(DATA, 'categories.generated.yaml'), {})) || {};
  const out = assignRows(applyCategories(await readJSON(path, []), overrides, generated), overrides);
  await writeJSON(path, out);
  const tally = {};
  for (const r of out) tally[`${r.category}:${r.row}`] = (tally[`${r.category}:${r.row}`] || 0) + 1;
  console.log(JSON.stringify(tally));
}
