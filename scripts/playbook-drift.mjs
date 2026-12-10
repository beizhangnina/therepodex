#!/usr/bin/env node
// Which public playbooks are behind their private originals?
//
// Each public playbook records `source_rev`: the commit of the local playbook-history repo
// (~/.local/share/therepodex/playbook-history, kept by scripts/snapshot-playbooks.sh) that it was
// written from. Which private file a slug comes from lives only in a local map, never in git:
//   ~/.config/therepodex/playbook-sources.json   {"board-and-card-games": "AI-Tools/Game-Playbooks/01-Board-and-Card-Games.md"}
// The private file changed after source_rev -> the public text needs a refresh: rewrite the changed
// parts in English, run the redaction check, show Bei, and only after Bei's OK bump source_rev,
// version and updated, and ship.
//
//   node scripts/playbook-drift.mjs          list stale playbooks (exit 1 if any)
//   node scripts/playbook-drift.mjs --diff   also print the private diff for each (local only; never paste it anywhere public)
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { frontMatter } from './lib/markdown.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const HIST = process.env.PLAYBOOK_HISTORY || join(homedir(), '.local/share/therepodex/playbook-history');
const MAP = process.env.PLAYBOOK_SOURCES || join(homedir(), '.config/therepodex/playbook-sources.json');
const git = (...a) => execFileSync('git', ['-C', HIST, ...a], { encoding: 'utf8' }).trim();

const map = JSON.parse(await readFile(MAP, 'utf8').catch(() => '{}'));
const stale = [];
for (const cat of await readdir(join(ROOT, 'playbooks'), { withFileTypes: true })) {
  if (!cat.isDirectory()) continue;
  for (const f of (await readdir(join(ROOT, 'playbooks', cat.name))).filter((x) => x.endsWith('.md'))) {
    const { meta } = frontMatter(await readFile(join(ROOT, 'playbooks', cat.name, f), 'utf8'));
    const src = map[meta.slug];
    if (!src || !meta.source_rev) { console.log(`?  ${meta.slug}: no source mapping or source_rev; cannot tell`); continue; }
    const log = git('log', '--format=%h %ad', '--date=short', `${meta.source_rev}..HEAD`, '--', src);
    if (!log) { console.log(`ok ${meta.slug} (up to date with ${meta.source_rev})`); continue; }
    stale.push(meta.slug);
    console.log(`!! ${meta.slug}: private original changed since ${meta.source_rev} (${git('diff', '--shortstat', meta.source_rev, 'HEAD', '--', src)})`);
    console.log(log.split('\n').map((l) => `     ${l}`).join('\n'));
    if (process.argv.includes('--diff')) console.log(git('diff', meta.source_rev, 'HEAD', '--', src));
  }
}
if (stale.length) { console.log(`\n${stale.length} public playbook(s) need a refresh: ${stale.join(', ')}`); process.exit(1); }
