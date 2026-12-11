#!/usr/bin/env node
// Write data/covers.generated.yaml: for each live repo, the v2 card fields short_name and diagram
// (2-4 steps, each a short label and a Lucide icon), via this Mac's logged-in Claude Code CLI.
// Hand-written entries in data/index-extras.yaml win and are never regenerated. Never calls a paid API.
// Invalid replies are dropped; the build then falls back to the default cover.
//   --force       regenerate every entry
//   --limit N     only generate N new entries
import { execFile } from 'node:child_process';
import { writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import yaml from 'js-yaml';
import { ROOT, DATA, readJSON, readYAML } from './lib/io.mjs';
import { validDiagram } from './lib/cover.mjs';

const OUT = join(DATA, 'covers.generated.yaml');
const EXTRAS = join(DATA, 'index-extras.yaml');
const BATCH = 15;
const PARALLEL = 3;
const arg = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : null; };
const FORCE = process.argv.includes('--force');
const LIMIT = Number(arg('--limit')) || Infinity;
const STRICT = `

A previous reply for these repos broke a rule. Check every node before you answer:
- each label is 14 characters or fewer (count them; "Verified findings" is too long, "Findings" is fine)
- io and pipeline have exactly 3 nodes, hub has exactly 4 with core 0
- every icon is a real Lucide icon name`;

const ICONS = new Set((await readdir(join(ROOT, 'node_modules/lucide-static/icons'))).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)));

function prompt(examples, items) {
  return `You design tiny cover diagrams for cards in a directory of open-source GitHub repos for builders.
Each cover shows what the repo does in 3 steps (or a hub of 1 + 3), drawn as icons in circles with a short label under each.
One node is the repo itself ("core"); the others are what goes in, what comes out, or what it contains.

For each repo, return:
- short_name: the clean name people call it, no owner, proper casing (e.g. "Godot", "yt-dlp", "UI UX Pro Max"). At most 24 characters.
- diagram.layout: "io" (input -> the tool -> output), "pipeline" (3 steps of a workflow), "hub" (the repo + 3 things it contains or does; core must be 0).
- diagram.core: index of the node that is the repo itself (usually 1 for io/pipeline, 0 for hub).
- diagram.nodes: exactly 3 nodes (io, pipeline) or 4 (hub). Each { "label", "icon" }.
  label: plain English, at most 14 characters, Title-free sentence case ("Phone alert", "Short video", "2D / 3D game"). The core label is usually short_name.
  icon: a Lucide icon name (lucide.dev), lowercase-kebab, e.g. bot, file-code, gamepad-2, clapperboard, mic, image, search, globe, terminal, workflow, brain, shield-check, chart-line, rss, link, download, database, server, layout-template, palette, pen-tool, sparkles, users, box, code, film, music, captions, wand-sparkles, scan-search, mail, megaphone, key-round, cpu, layers, puzzle, plug.
Use facts from the description only. Prefer concrete nouns. No hype words.

Examples (approved by the editor):
${JSON.stringify(examples)}

Reply with ONLY a JSON object mapping each id to { "short_name", "diagram" }, nothing else.

Repos:
${JSON.stringify(items, null, 1)}`;
}

function claude(p) {
  return new Promise((resolve) => {
    const child = execFile('claude', ['-p', '--output-format', 'text', '--model', 'sonnet'],
      { timeout: 300000, maxBuffer: 4 << 20 }, (err, stdout) => resolve(err ? null : stdout));
    child.stdin.end(p);
  });
}
function parseReply(text) {
  const m = text && text.match(/\{[\s\S]*\}/);
  try { return m ? JSON.parse(m[0]) : null; } catch { return null; }
}

/** Keep only well-formed entries; unknown icons become "box". */
export function cleanEntry(v) {
  if (!v || typeof v !== 'object') return null;
  const short = String(v.short_name || '').trim();
  const d = v.diagram;
  if (!short || short.length > 28 || !d) return null;
  const diagram = {
    layout: d.layout, core: Number(d.core),
    nodes: (d.nodes || []).map((n) => ({ label: String(n.label || '').trim(), icon: ICONS.has(n.icon) ? n.icon : 'box' })),
  };
  return validDiagram(diagram) ? { short_name: short, diagram } : null;
}

async function main() {
  const repos = (await readJSON(join(DATA, 'repos.generated.json'), [])).filter((r) => r.row !== 'retired');
  const extras = (await readYAML(EXTRAS, {})) || {};
  const extraIds = new Set(Object.keys(extras).map((k) => k.toLowerCase()));
  const existing = FORCE ? {} : (await readYAML(OUT, {})) || {};
  const lines = (await readYAML(join(DATA, 'one_liners.generated.yaml'), {})) || {};
  const examples = Object.entries(extras).slice(0, 12).map(([id, v]) => ({ id, short_name: v.short_name, diagram: v.diagram }));

  const todo = repos.filter((r) => !extraIds.has(r.id.toLowerCase()) && !existing[r.id]).slice(0, LIMIT);
  const batches = [];
  for (let i = 0; i < todo.length; i += BATCH) batches.push(todo.slice(i, i + BATCH));
  console.log(`${repos.length} live, ${extraIds.size} hand-written, ${Object.keys(existing).length} cached, ${todo.length} to generate in ${batches.length} batches`);

  const out = { ...existing };
  const toItem = (r) => ({ id: r.id, name: r.name, category: r.category, what_it_does: lines[r.id] || '', github_description: (r.description || '').slice(0, 300), topics: (r.topics || []).slice(0, 8) });
  const missed = [];
  let done = 0, failed = 0, next = 0;
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    while (next < batches.length) {
      const batch = batches[next++];
      const items = batch.map(toItem);
      let got = parseReply(await claude(prompt(examples, items)));
      if (!got) got = parseReply(await claude(prompt(examples, items)));
      const lower = Object.fromEntries(Object.entries(got || {}).map(([k, v]) => [k.toLowerCase(), v]));
      for (const r of batch) {
        const e = cleanEntry(lower[r.id.toLowerCase()]);
        if (e) { out[r.id] = e; done++; } else missed.push(r);
      }
      console.log(`  ${done} written, ${missed.length} to retry`);
    }
  }));

  // One stricter pass for replies that broke a rule (usually a label over 16 characters).
  for (let i = 0; i < missed.length; i += BATCH) {
    const batch = missed.slice(i, i + BATCH);
    const got = parseReply(await claude(prompt(examples, batch.map(toItem)) + STRICT));
    const lower = Object.fromEntries(Object.entries(got || {}).map(([k, v]) => [k.toLowerCase(), v]));
    for (const r of batch) {
      const e = cleanEntry(lower[r.id.toLowerCase()]);
      if (e) { out[r.id] = e; done++; } else failed++;
    }
  }

  const live = new Set(repos.map((r) => r.id));
  const sorted = Object.fromEntries(Object.keys(out).filter((k) => live.has(k)).sort().map((k) => [k, out[k]]));
  await writeFile(OUT, '# Written by generate-covers.mjs. Do not edit; put hand-written covers in index-extras.yaml.\n' + yaml.dump(sorted, { lineWidth: -1 }));
  console.log(JSON.stringify({ generated: done, fallback: failed, total: Object.keys(sorted).length }));
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
