#!/usr/bin/env node
// Decide each repo's category by what it is actually for, using this Mac's logged-in Claude Code CLI.
// Writes data/categories.generated.yaml (id: Category). assign-rows.mjs applies it:
// overrides.category_overrides > this file > the vault folder the repo was saved in.
//   --force   reclassify every repo     --limit N   only N new repos
import { execFile } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';
import { DATA, readJSON, readYAML } from './lib/io.mjs';
import { CATEGORIES } from './lib/vault.mjs';

const OUT = join(DATA, 'categories.generated.yaml');
const BATCH = 25;
const PARALLEL = 3;
const arg = (n) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : null; };
const FORCE = process.argv.includes('--force');
const LIMIT = Number(arg('--limit')) || Infinity;

const PROMPT = `Put each open-source GitHub repo below into exactly one category, by the main job a builder would use it for.

Categories:
- GTM: getting users and revenue. Marketing, SEO/GEO, ads, social media publishing or research, outreach and sales, CRM, email, growth analytics, content operations, competitor and market research.
- Design: how products look. UI/UX, design systems, component libraries, icons, fonts, color, design tools and canvases, diagrams and visual docs, image generation and editing for visuals, agent skills about visual taste.
- Build: making software work. Coding agents and agent frameworks, coding skills and workflows, MCP servers, dev tools, browsers/automation, LLM infrastructure, databases and backends, security and reverse engineering, knowledge and productivity tools for builders.
- Video: video and audio. Video generation and editing, motion graphics and programmatic video, animation for video, streaming/recording, speech (TTS, ASR, voice cloning), music and sound.
- Game: making games. Game engines, game frameworks, game assets and sprites, game physics, level and world tools, agent tools for building games, 3D content made mainly for games.

Rules: pick the category for the repo's primary use, not where it was mentioned. A general 3D or graphics library goes to Design unless it is mainly for games or video. A general-purpose AI agent or agent framework goes to Build.

Reply with ONLY a JSON object mapping each id to one of: GTM, Design, Build, Video, Game.

Repos:
`;

function claude(prompt) {
  return new Promise((resolve) => {
    const child = execFile('claude', ['-p', '--output-format', 'text', '--model', 'sonnet'],
      { timeout: 300000, maxBuffer: 4 << 20 }, (err, stdout) => resolve(err ? null : stdout));
    child.stdin.end(prompt);
  });
}
const parse = (t) => { const m = t && t.match(/\{[\s\S]*\}/); try { return m ? JSON.parse(m[0]) : null; } catch { return null; } };

const repos = (await readJSON(join(DATA, 'repos.generated.json'), [])).filter((r) => !r.missing);
const oneLiners = (await readYAML(join(DATA, 'one_liners.generated.yaml'), {})) || {};
const existing = FORCE ? {} : (await readYAML(OUT, {})) || {};
const todo = repos.filter((r) => !existing[r.id]).slice(0, LIMIT);
const batches = [];
for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));
console.log(`${repos.length} repos, ${Object.keys(existing).length} cached, ${todo.length} to classify`);

const out = { ...existing };
let next = 0, done = 0, failed = 0;
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  while (next < batches.length) {
    const batch = batches[next++];
    const items = batch.map((r) => ({
      id: r.id, what_it_does: oneLiners[r.id] || r.vault_one_liner || '', github_description: (r.description || '').slice(0, 300),
      topics: (r.topics || []).slice(0, 8), language: r.language || '',
    }));
    let got = parse(await claude(PROMPT + JSON.stringify(items, null, 1)));
    if (!got) got = parse(await claude(PROMPT + JSON.stringify(items, null, 1)));
    const low = Object.fromEntries(Object.entries(got || {}).map(([k, v]) => [k.toLowerCase(), v]));
    for (const r of batch) {
      if (CATEGORIES.includes(low[r.id])) { out[r.id] = low[r.id]; done++; } else failed++;
    }
    console.log(`  ${done} classified, ${failed} left on the vault category`);
  }
}));

const ids = new Set(repos.map((r) => r.id));
const sorted = Object.fromEntries(Object.keys(out).filter((k) => ids.has(k)).sort().map((k) => [k, out[k]]));
await writeFile(OUT, '# Written by classify-categories.mjs. Do not edit; use category_overrides in overrides.yaml.\n' + yaml.dump(sorted, { lineWidth: -1 }));
console.log(JSON.stringify({ classified: done, failed, total: Object.keys(sorted).length }));
