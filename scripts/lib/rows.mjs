// Row assignment (SPEC §5.4). Pure function so it can be unit-tested.
// Retired repos get row "retired"; the build drops them from the site and the public JSON.
import { CATEGORIES } from './vault.mjs';

const DAY = 86400000;

export function isRetired(r, { now, neverRetire, forceRetire }) {
  if (neverRetire.has(r.id)) return false;
  if (forceRetire.has(r.id)) return true;
  if (r.archived || r.disabled || r.missing) return true;
  if (r.pushed_at && now - Date.parse(r.pushed_at) > 365 * DAY) return true;
  return false;
}

export function assignRows(repos, overrides = {}, now = Date.now()) {
  const low = (xs) => new Set((xs || []).map((s) => s.toLowerCase()));
  const ctx = { now, neverRetire: low(overrides.never_retire), forceRetire: low(overrides.force_retire) };
  const featuredOwners = (overrides.featured_owners || []).map((s) => s.toLowerCase());
  const out = repos.map((r) => ({ ...r, row: isRetired(r, ctx) ? 'retired' : 'catalog' }));

  for (const cat of CATEGORIES) {
    const live = out.filter((r) => r.category === cat && r.row !== 'retired');
    const ownerOf = (r) => (r.owner || r.id.split('/')[0]).toLowerCase();

    // Featured: owners group first (in overrides order), then the hand-picked list order.
    const featured = [];
    for (const o of featuredOwners) for (const r of live) if (ownerOf(r) === o && !featured.includes(r)) featured.push(r);
    for (const id of (overrides.featured?.[cat] || []).map((s) => s.toLowerCase())) {
      const r = live.find((x) => x.id === id);
      if (r && !featured.includes(r)) featured.push(r);
    }
    featured.forEach((r, i) => { r.row = 'featured'; r.featured_rank = i; });

    // Hot
    const stars = (r) => (Number.isInteger(r.stars) ? r.stars : 0);
    const delta = (r) => r.star_delta_30d;
    const hot = live
      .filter((r) => r.row === 'catalog')
      .filter((r) => stars(r) >= 500 || (delta(r) !== null && delta(r) >= 80))
      .map((r) => ({ r, s: (delta(r) ?? 0) * 8 + stars(r) }))
      .sort((a, b) => b.s - a.s || stars(b.r) - stars(a.r) || a.r.id.localeCompare(b.r.id))
      .slice(0, 12);
    hot.forEach(({ r }) => { r.row = 'hot'; });

    // Rising
    const ageDays = (r) => (r.created_at ? Math.max(0, (now - Date.parse(r.created_at)) / DAY) : Infinity);
    const rising = live
      .filter((r) => r.row === 'catalog')
      .filter((r) => {
        const young = ageDays(r) <= 180 && stars(r) >= 10;
        const d = delta(r);
        const fast = d !== null && d >= 20 && stars(r) < 1500 && d >= 0.1 * stars(r);
        return young || fast;
      })
      .map((r) => {
        const d = delta(r);
        const a = ageDays(r);
        const s = d === null ? stars(r) / Math.max(a, 1) : d * 10 + (180 - Math.min(a, 180));
        return { r, s };
      })
      .sort((a, b) => b.s - a.s || (delta(b.r) ?? -Infinity) - (delta(a.r) ?? -Infinity) || a.r.id.localeCompare(b.r.id))
      .slice(0, 12);
    rising.forEach(({ r }) => { r.row = 'rising'; });
  }
  return out;
}
