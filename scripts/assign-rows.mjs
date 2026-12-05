#!/usr/bin/env node
// Assign featured / hot / rising / catalog / retired rows in data/repos.generated.json.
import { join } from 'node:path';
import { DATA, readJSON, writeJSON, loadOverrides } from './lib/io.mjs';
import { assignRows } from './lib/rows.mjs';

const path = join(DATA, 'repos.generated.json');
const repos = await readJSON(path, []);
const out = assignRows(repos, await loadOverrides());
await writeJSON(path, out);
const tally = {};
for (const r of out) tally[`${r.category}:${r.row}`] = (tally[`${r.category}:${r.row}`] || 0) + 1;
console.log(JSON.stringify(tally));
