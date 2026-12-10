#!/usr/bin/env node
// Redaction gate for public playbook source files (playbooks/<category>/<slug>.md).
// Scans .md and .svg (titles, descriptions and labels). Fails loudly (exit 1) when a file carries anything that must stay private:
// local paths, vault paths and wikilinks, local skills, personal names and accounts,
// emails, phone numbers, street addresses, secrets, real-estate terms, or untranslated Chinese text.
//
// Private project names are NOT listed here (this repo is public). They live in a local
// denylist, one term per line, outside the repo:
//   ~/.config/therepodex/redaction-denylist.txt   (override with REDACTION_DENYLIST=/path)
// Without that file the gate refuses to pass, unless REDACTION_ALLOW_NO_DENYLIST=1.
//
// Usage: node scripts/check-redaction.mjs [file-or-dir ...]   (default: playbooks/)
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { homedir } from 'node:os';
import { ROOT } from './lib/io.mjs';

export const DEFAULT_DENYLIST = join(homedir(), '.config', 'therepodex', 'redaction-denylist.txt');

/** Built-in rules: [id, regex, why]. Every regex is global so all hits are reported. */
export const RULES = [
  ['local-path', /(?:\/Users\/|\/home\/|\/private\/tmp|\/workspace\/|[A-Z]:\\Users\\|~\/)/g, 'local file path'],
  ['vault', /Bei_Brain|\b0[0-9]-(?:Knowledge|Projects|Areas|Resources|Archive)\b|(?:Repo-Directory|Repodex)\/Candidates|Candidates\/\d{4}/g, 'vault path'],
  ['wikilink', /!?\[\[[^\]]*\]\]/g, 'Obsidian wikilink or embed'],
  ['local-skill', /\.claude\/skills|\.codex\/(?:skills|AGENTS)|\bbei-[a-z]+-playbooks\b/g, 'local skill'],
  ['identity', /\bBei\b|beizhang\w*|\bNina\b|贝/gi, 'personal name or account'],
  ['email', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, 'email address'],
  ['phone', /(?<![\w/.-])(?:\+?\d{1,3}[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w/])/g, 'phone number'],
  ['address', /\b\d{1,5}\s+(?:[A-Z][a-z]+\s){1,3}(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Way)\b/g, 'street address'],
  ['secret', /\b(?:sk-[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abpr]-[\w-]{10,})|-----BEGIN [A-Z ]*PRIVATE KEY-----/g, 'secret or API key'],
  ['real-estate', /\b(?:mortgage|escrow|HOA|property tax|landlord|tenant|down payment|closing costs?|listing agent|MLS)\b|房产|房贷|买房|租房|房东/gi, 'real-estate or personal finance'],
  ['cjk', /[　-〿㐀-鿿＀-￯]+/g, 'untranslated Chinese text (public version is English)'],
];

const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Read the private denylist. Returns null when the file is missing. */
export async function loadDenylist(path = process.env.REDACTION_DENYLIST || DEFAULT_DENYLIST) {
  try {
    return (await readFile(path, 'utf8')).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  } catch { return null; }
}

/** Scan one text. Returns [{rule, why, line, col, match, context}]. */
export function scanText(text, privateTerms = []) {
  const rules = [...RULES];
  if (privateTerms.length) {
    // Word boundaries only where the term starts/ends with a word character (CJK terms match anywhere).
    const alt = privateTerms.map((t) => `${/^\w/.test(t) ? '\\b' : ''}${escRe(t)}${/\w$/.test(t) ? '\\b' : ''}`).join('|');
    rules.push(['private-term', new RegExp(alt, 'gi'), 'private project or personal term (local denylist)']);
  }
  const findings = [];
  text.split('\n').forEach((lineText, i) => {
    for (const [rule, re, why] of rules) {
      for (const m of lineText.matchAll(new RegExp(re.source, re.flags))) {
        findings.push({ rule, why, line: i + 1, col: m.index + 1, match: m[0], context: lineText.trim().slice(0, 140) });
      }
    }
  });
  return findings;
}

/** Human-readable parts of an SVG (text nodes, comments, alt-like attributes), one per line.
 *  Path coordinates are skipped: they are numbers, not content, and look like phone numbers. */
export function svgText(svg) {
  const parts = [...svg.matchAll(/<!--([\s\S]*?)-->|>([^<>]+)<|\b(?:aria-label|alt|title)="([^"]*)"/g)].map((m) => (m[1] ?? m[2] ?? m[3]).trim()).filter(Boolean);
  return parts.join('\n');
}

async function collect(target) {
  const s = await stat(target);
  if (s.isFile()) return /\.(md|svg)$/.test(target) ? [target] : [];
  const out = [];
  for (const e of await readdir(target, { withFileTypes: true })) out.push(...(await collect(join(target, e.name))));
  return out;
}

/** Scan files or folders. Throws an Error listing every finding (the gate used by the build). */
export async function checkRedaction(targets = [join(ROOT, 'playbooks')], { log = console.error } = {}) {
  const terms = await loadDenylist();
  if (!terms) {
    const msg = `Redaction denylist not found at ${process.env.REDACTION_DENYLIST || DEFAULT_DENYLIST}. Private project names cannot be checked.`;
    if (process.env.REDACTION_ALLOW_NO_DENYLIST !== '1') throw new Error(`${msg} Create it (one term per line) or set REDACTION_ALLOW_NO_DENYLIST=1.`);
    log(`WARNING: ${msg}`);
  }
  const files = (await Promise.all(targets.map((t) => collect(t).catch(() => [])))).flat();
  const bad = [];
  for (const f of files) {
    const raw = await readFile(f, 'utf8');
    for (const x of scanText(f.endsWith('.svg') ? svgText(raw) : raw, terms || [])) bad.push({ file: relative(ROOT, f), ...x });
  }
  if (bad.length) {
    const lines = bad.map((b) => `  ${b.file}:${b.line}:${b.col}  [${b.rule}] ${b.why}: "${b.match}"\n      ${b.context}`);
    throw new Error(`REDACTION CHECK FAILED: ${bad.length} finding(s) in ${new Set(bad.map((b) => b.file)).size} file(s). Nothing may be published.\n${lines.join('\n')}`);
  }
  return { files: files.length, terms: terms ? terms.length : 0 };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const targets = process.argv.slice(2);
  try {
    const r = await checkRedaction(targets.length ? targets : undefined);
    console.log(`Redaction check passed: ${r.files} file(s), ${RULES.length} built-in rules + ${r.terms} private terms.`);
  } catch (e) {
    console.error(`\n${'!'.repeat(72)}\n${e.message}\n${'!'.repeat(72)}\n`);
    process.exit(1);
  }
}
