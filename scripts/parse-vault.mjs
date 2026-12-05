#!/usr/bin/env node
// Read the Obsidian vault (read-only) and write data/repos.raw.json.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { isExcluded, mergeOccurrences, parseNote, CATEGORIES } from './lib/vault.mjs';
import { loadOverrides, DATA } from './lib/io.mjs';

const ROOTS = ['03-Knowledge', '01-Projects/Dormy/GTM', '01-Projects/Repo-Directory/Candidates'];

async function walk(dir) {
  const out = [];
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    if (e.name.startsWith('.')) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.isFile() && e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

export async function parseVault(vault, { includeNewsletters = true, overrides, keepContext = false } = {}) {
  overrides ??= await loadOverrides();
  const all = [];
  for (const root of ROOTS) {
    for (const file of await walk(join(vault, root))) {
      const rel = relative(vault, file).split('\\').join('/');
      if (isExcluded(rel, { includeNewsletters })) continue;
      all.push(...parseNote(rel, await readFile(file, 'utf8')));
    }
  }
  return mergeOccurrences(all, overrides, { keepContext });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const vault = process.env.BEIBRAIN_VAULT;
  if (!vault) { console.error('BEIBRAIN_VAULT is not set'); process.exit(1); }
  const includeNewsletters = !process.argv.includes('--no-newsletters');
  const records = await parseVault(vault, { includeNewsletters });
  await writeFile(join(DATA, 'repos.raw.json'), JSON.stringify(records, null, 2) + '\n');
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c, records.filter((r) => r.category === c).length]));
  console.log(JSON.stringify({ total: records.length, ...counts }));
}
