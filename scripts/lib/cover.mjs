// v2 card covers ("icon specimen", approved by Bei 2026-12-10). The drawing itself lives in
// site/assets/card.js (shared by the build and the browser); this file checks diagram data and
// builds the one hidden SVG sprite per page: the dot-grid pattern and every Lucide icon the covers use.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './io.mjs';

const ICON_DIR = join(ROOT, 'node_modules/lucide-static/icons');
const CAT_ICON = { GTM: 'megaphone', Design: 'palette', Build: 'code', Video: 'clapperboard', Game: 'gamepad-2' };

export const LAYOUTS = ['io', 'pipeline', 'stack', 'hub'];
export const iconExists = (name) => /^[a-z0-9-]+$/.test(name) && existsSync(join(ICON_DIR, `${name}.svg`));

/** 3 nodes for io/pipeline/stack, 4 for hub; labels 1-16 chars; core in range; real icons. */
export function validDiagram(d) {
  if (!d || !LAYOUTS.includes(d.layout) || !Array.isArray(d.nodes)) return false;
  const n = d.nodes.length;
  if (d.layout === 'hub' ? n !== 4 : n !== 3) return false;
  if (!Number.isInteger(d.core) || d.core < 0 || d.core >= n) return false;
  return d.nodes.every((x) => x && typeof x.label === 'string' && x.label.trim().length >= 1 && x.label.length <= 16 && iconExists(x.icon));
}

/** Compact form for the page data: { l: layout, c: core, n: [[label, icon], ...] }.
    No valid diagram: one ink disc with the category icon and the short name. */
export function compactDiagram(d, category, short) {
  if (validDiagram(d)) return { l: d.layout, c: d.core, n: d.nodes.map((x) => [x.label.trim(), x.icon]) };
  return { l: 'single', c: 0, n: [[short, CAT_ICON[category] || 'box']] };
}

/** Hidden sprite: <symbol id="i-NAME"> per icon plus the dot-grid pattern the covers fill with. */
export function spriteSvg(iconNames) {
  const symbols = [...new Set(iconNames)].sort().map((name) => {
    const src = readFileSync(join(ICON_DIR, `${iconExists(name) ? name : 'box'}.svg`), 'utf8');
    const inner = src.replace(/<!--[\s\S]*?-->/, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*\n\s*/g, '');
    return `<symbol id="i-${name}" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`;
  }).join('');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><pattern id="cv-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="0.8" fill="#D3CCBC"/></pattern>${symbols}</defs></svg>`;
}
