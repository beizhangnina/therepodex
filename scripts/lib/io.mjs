import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import yaml from 'js-yaml';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DATA = join(ROOT, 'data');

export async function readJSON(path, fallback = null) {
  try { return JSON.parse(await readFile(path, 'utf8')); } catch { return fallback; }
}
export async function writeJSON(path, value) {
  await writeFile(path, JSON.stringify(value, null, 2) + '\n');
}
export async function readYAML(path, fallback = null) {
  try { return yaml.load(await readFile(path, 'utf8')) ?? fallback; } catch { return fallback; }
}
export async function loadOverrides() {
  return (await readYAML(join(DATA, 'overrides.yaml'), {})) || {};
}

/** Token from env, else from the logged-in gh CLI (macOS keychain). Never written to disk. */
export function githubToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try { return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim(); } catch { return null; }
}

/** YYYY-MM-DD in America/Los_Angeles. */
export function laDate(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
