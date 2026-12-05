// Vault parser core. Read-only: it only reads markdown text it is given.
// Categories: GTM, Design, Build, Video, Game.

export const CATEGORIES = ['GTM', 'Design', 'Build', 'Video', 'Game'];

const GH_RE = /(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)/g;
const STATUS_RE = /https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)/;

const OWNER_DENY = new Set(`topics features marketplace about sponsors settings login join pricing enterprise security orgs search explore collections apps customer-stories solutions education events readme git-guides open-source site new notifications issues pulls codespaces account organizations teams dashboard trending en es ja zh pt fr de ko ru docs help github www raw gist developer`.split(/\s+/));
const REPO_DENY = new Set(`issues pulls projects discussions actions wiki security pulse graphs network settings packages people about`.split(/\s+/));
const PLACEHOLDER_OWNERS = new Set(['yourorg', 'your-org', 'username', 'yourusername']);

// Names that label a URL instead of describing the repo.
const LABEL_WORDS = /^(?:repo|repos|repository|github|git|url|link|source|code|源码|仓库|代码|地址|项目|链接|开源地址|github\s*地址|post|原帖)(?:$|[\s（(:：,，])/i;
const LIST_LIKE = /\d+\s*个|合集|清单|roundup|\btop\s*\d+|\d+\s*(?:repos?|tools?|skills?|projects?|libraries|resources)\b|个(?:仓库|项目|工具|开源)/i;

export function normalizeRepo(owner, repo) {
  repo = repo.replace(/[.,;:!?)\]}'"]+$/, '').replace(/\.git$/i, '').replace(/[.,;:!?)\]}'"]+$/, '');
  if (!owner || !repo) return null;
  const lo = owner.toLowerCase();
  const lr = repo.toLowerCase();
  if (OWNER_DENY.has(lo)) return null;
  if (REPO_DENY.has(lr)) return null;
  if (PLACEHOLDER_OWNERS.has(lo)) return null;
  if (lo === 'yourorg' && lr === 'yourrepo') return null;
  if (!/[A-Za-z]/.test(repo)) return null;
  return `${owner}/${repo}`;
}

/** All normalized github repo refs on a line, with their match index. */
export function extractRepos(line) {
  const out = [];
  for (const m of line.matchAll(GH_RE)) {
    const id = normalizeRepo(m[1], m[2]);
    if (id) out.push({ id, index: m.index, raw: m[0] });
  }
  return out;
}

export function statusUrl(text) {
  const m = text && text.match(STATUS_RE);
  return m ? `https://x.com/${m[1]}/status/${m[2]}` : null;
}

// ---------- path → category ----------

const GAME_NOTES = new Set([
  '03-Knowledge/AI-Tools/Gaming.md',
  '03-Knowledge/AI-Tools/X-beyondtheboxcn-claude-blender-game-asset-pipeline.md',
  '03-Knowledge/AI-Tools/X-tuturetom-opengame.md',
  '03-Knowledge/AI-Tools/X-wquguru-fable52-fps-tutorial.md',
  '03-Knowledge/AI-Tools/X-mengto-blender-claude-harness.md',
]);

const INDEX_NOTES = new Set(['GTM.md', 'SEO-GEO.md', 'Growth-Playbooks.md', 'Social-and-Content.md', 'Launch-and-Directories.md', 'Design.md', 'Video-Content.md', 'Gaming.md', 'Dev-and-Agent-Tools.md', 'AI-Tools.md', 'Grok-Bot.md', 'Startup-Methods.md', 'AI-Research.md']);

export function isExcluded(rel, { includeNewsletters = true } = {}) {
  const base = rel.split('/').pop();
  if (!rel.endsWith('.md')) return true;
  if (base.includes('.bak-')) return true;
  if (rel.startsWith('03-Knowledge/_Bases/')) return true;
  if (rel === '03-Knowledge/README.md') return true;
  if (rel.startsWith('01-Projects/Dormy/GTM/Playbooks/product-launch/sources/')) return true;
  if (rel.startsWith('01-Projects/Dormy/GTM/Playbooks/PR/Chuwu-PR-OS/')) return true;
  if (rel.startsWith('01-Projects/Dormy/GTM/')) {
    const sub = rel.split('/')[3];
    if (!['Playbooks', 'Product', 'Case-Studies', 'Newsletters'].includes(sub)) return true;
    if (sub === 'Newsletters' && !includeNewsletters) return true;
  }
  return false;
}

/** Weekly scout lists. Only ticked lines (`- [x]`) count; the rest are proposals waiting for review. */
export const CANDIDATES_DIR = '01-Projects/Repo-Directory/Candidates/';
const TICKED = /^\s*[-*+]\s+\[[xX]\]\s/;

/** Raw category for a vault-relative path: one of CATEGORIES, 'Library', 'Inbox', or null. */
export function rawCategory(rel) {
  if (rel.startsWith(CANDIDATES_DIR)) return 'Build'; // placeholder; classify-categories.mjs decides by use
  if (rel.startsWith('03-Knowledge/GTM/')) return 'GTM';
  if (rel.startsWith('01-Projects/Dormy/GTM/')) return 'GTM';
  if (rel.startsWith('03-Knowledge/Design/')) return 'Design';
  if (rel === '03-Knowledge/AI-Tools/Claude-Code/02-Skills/Design related.md') return 'Design';
  if (rel.startsWith('03-Knowledge/Video-Content/')) return 'Video';
  if (GAME_NOTES.has(rel)) return 'Game';
  if (rel.startsWith('03-Knowledge/AI-Tools/')) return 'Build';
  if (rel.startsWith('03-Knowledge/AI-Research/')) return 'Build';
  if (rel.startsWith('03-Knowledge/Startup-Methods/')) return 'Build';
  if (rel.startsWith('03-Knowledge/Library/')) return 'Library';
  if (rel.startsWith('03-Knowledge/_Inbox/')) return 'Inbox';
  return null;
}

export function sourceRank(rel) {
  const base = rel.split('/').pop();
  if (rel.startsWith(CANDIDATES_DIR)) return 2;
  if (rel.startsWith('03-Knowledge/_Inbox/')) return 0;
  if (rel.startsWith('03-Knowledge/Library/')) return 1;
  if (rel.startsWith('01-Projects/Dormy/GTM/Newsletters/')) return 1;
  if (rel.startsWith('01-Projects/Dormy/GTM/')) return 2;
  if (INDEX_NOTES.has(base)) return 5;
  if (base.startsWith('X-')) return 4;
  return 3;
}

const POINTER_MAP = [
  [/主笔记在\s*(?:\[\[)?\s*Video-Content|主笔记在\s*Video/i, 'Video'],
  [/主笔记在\s*(?:\[\[)?\s*Design/i, 'Design'],
  [/主笔记在\s*(?:\[\[)?\s*GTM/i, 'GTM'],
  [/主笔记在\s*(?:\[\[)?\s*Gaming/i, 'Game'],
  [/主笔记在\s*(?:\[\[)?\s*(?:AI-Tools|Dev-and-Agent-Tools|Claude-Code)/i, 'Build'],
];
export function pointerCategory(text) {
  if (!text || !text.includes('主笔记在')) return null;
  for (const [re, cat] of POINTER_MAP) if (re.test(text)) return cat;
  return null;
}

// ---------- line structure helpers ----------

const indentOf = (line) => line.match(/^[ \t]*/)[0].replace(/\t/g, '  ').length;
const isBlank = (line) => !line.trim();
const stripBullet = (s) => s.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '').replace(/^\s*>\s?/, '').trim();

function cleanText(s) {
  return s
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => b || a)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/[（(]@[A-Za-z0-9_]+[)）]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/[\s:：—–\-→·|]+$/, '')
    .trim();
}

function isWeakName(text, id) {
  const [owner, repo] = id.toLowerCase().split('/');
  const t = text.toLowerCase().replace(/[`*]/g, '').trim();
  if (!t) return true;
  if (t === repo || t === `${owner}/${repo}` || t === owner) return true;
  if (t.replace(/[\s_-]/g, '') === repo.replace(/[\s_-]/g, '')) return true;
  if (LABEL_WORDS.test(t)) return true;
  return false;
}

/** Text before the URL on the same line, when it reads as "Name: url". */
function sameLineName(line, match, id) {
  const before = line.slice(0, match.index);
  // markdown link around the URL: use its label
  const link = before.match(/\[([^\]]+)\]\($/);
  if (link) {
    const label = link[1].trim();
    if (isWeakName(label, id) || /github\.com/.test(label)) return null;
    return label;
  }
  const trimmed = stripBullet(before).replace(/\s+$/, '');
  if (!/[:：—–→\-]$/.test(trimmed)) return null; // must be "Name: url", not prose
  const name = cleanText(trimmed);
  if (!name || isWeakName(name, id)) return null;
  if (name.length > 160) return null;
  return name;
}

function parentIndex(lines, i) {
  const ind = indentOf(lines[i]);
  if (ind === 0) return -1;
  for (let j = i - 1; j >= 0; j--) {
    if (isBlank(lines[j])) continue;
    if (indentOf(lines[j]) < ind) return j;
  }
  return -1;
}

function blockEnd(lines, p) {
  const ind = indentOf(lines[p]);
  let k = p + 1;
  for (; k < lines.length; k++) {
    if (isBlank(lines[k])) {
      // a blank line ends the block unless the next non-blank is still indented deeper
      let n = k + 1;
      while (n < lines.length && isBlank(lines[n])) n++;
      if (n >= lines.length || indentOf(lines[n]) <= ind) break;
      continue;
    }
    if (indentOf(lines[k]) <= ind) break;
  }
  return k;
}

// Text that can carry a "主笔记在 X" pointer for the repo on line i:
// the repo line and its trailing non-repo sibling lines, plus the parent when it holds only this repo.
function pointerScope(lines, i, p, childRepoLines) {
  const parts = [lines[i]];
  const end = p >= 0 ? blockEnd(lines, p) : Math.min(lines.length, i + 3);
  for (let k = i + 1; k < end; k++) {
    if (isBlank(lines[k]) || extractRepos(lines[k]).length) break;
    parts.push(lines[k]);
  }
  if (p >= 0 && childRepoLines === 1) parts.push(lines[p]);
  return parts.join('\n');
}

function noteLevelPost(lines) {
  for (const l of lines) {
    if (/(?:^|\s|\*\*)(?:post|原帖|source|来源|tweet)\s*(?:\*\*)?\s*[:：]/i.test(l)) {
      const u = statusUrl(l);
      if (u) return u;
    }
  }
  const fm = lines.slice(0, 40).join('\n').match(/^---\n([\s\S]*?)\n---/);
  if (fm) {
    const u = statusUrl(fm[1]);
    if (u) return u;
  }
  return null;
}

function libraryBlock(lines, i) {
  // Library archive: ### Name / **描述**: ... / **URL**: ... / **标签**: ...
  let start = i;
  while (start > 0 && !/^#{2,4}\s/.test(lines[start]) && i - start < 12) start--;
  let end = i + 1;
  while (end < lines.length && !/^#{1,4}\s/.test(lines[end]) && end - i < 12) end++;
  let desc = null, tags = [], heading = null;
  if (/^#{2,4}\s/.test(lines[start])) heading = lines[start].replace(/^#+\s*/, '').trim();
  for (let k = start; k < end; k++) {
    const d = lines[k].match(/\*\*描述\*\*\s*[:：]\s*(.+)$/);
    if (d) desc = cleanText(d[1]);
    const t = lines[k].match(/\*\*标签\*\*\s*[:：]\s*(.+)$/);
    if (t) tags = [...t[1].matchAll(/#([\p{L}\p{N}_-]+)/gu)].map((x) => x[1].toLowerCase());
  }
  return { desc, tags, heading };
}

/**
 * Parse one markdown file. Returns occurrences:
 * { id, rel, rawCategory, rank, source_post, vault_one_liner, list_context, tags, pointer, explicit, sectionText }
 */
export function parseNote(rel, text) {
  let lines = text.split(/\r?\n/);
  if (rel.startsWith(CANDIDATES_DIR)) lines = lines.map((l) => (TICKED.test(l) ? l : ''));
  const isXNote = rel.split('/').pop().startsWith('X-');
  const notePost = isXNote ? noteLevelPost(lines) : null;
  const raw = rawCategory(rel);
  const rank = sourceRank(rel);
  const occ = [];
  let lastHeading = '';
  const fileRepoCount = new Set(lines.flatMap((l) => extractRepos(l).map((r) => r.id.toLowerCase()))).size;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^#{1,6}\s/.test(line)) lastHeading = line.replace(/^#+\s*/, '');
    const refs = extractRepos(line);
    if (!refs.length) continue;

    const p = parentIndex(lines, i);
    const parent = p >= 0 ? lines[p] : null;
    const blockText = p >= 0 ? lines.slice(p, blockEnd(lines, p)).join('\n') : line;
    const childRepoLines = p >= 0
      ? lines.slice(p + 1, blockEnd(lines, p)).filter((l) => extractRepos(l).length).length
      : 0;

    for (const ref of refs) {
      let oneLiner = sameLineName(line, ref, ref.id);
      let tags = [];
      let listContext = null;

      // Library **URL** block
      if (/\*\*URL\*\*/.test(line)) {
        const lib = libraryBlock(lines, i);
        if (lib.desc) oneLiner = lib.desc;
        tags = lib.tags;
        if (!oneLiner && lib.heading && !isWeakName(lib.heading, ref.id)) listContext = lib.heading;
      }

      // Blockquote list: previous quote line describes the repo
      if (!oneLiner && /^\s*>/.test(line) && !cleanText(stripBullet(line.slice(0, ref.index)))) {
        for (let j = i - 1; j >= 0 && /^\s*>/.test(lines[j]); j--) {
          const prev = stripBullet(lines[j]);
          if (!prev) continue;
          if (extractRepos(lines[j]).length) break;
          const c = cleanText(prev);
          if (c && !isWeakName(c, ref.id)) oneLiner = c;
          break;
        }
      }

      // Parent bullet
      if (parent) {
        const ptext = cleanText(stripBullet(parent));
        const listy = LIST_LIKE.test(ptext);
        const lineIsLabelled = /^\s*(?:[-*+]\s+)?(?:repo|repository|github|仓库)\s*[:：]/i.test(line) || !cleanText(stripBullet(line.slice(0, ref.index)));
        if (!oneLiner && lineIsLabelled && childRepoLines === 1 && !listy && /[—：:]/.test(stripBullet(parent)) && ptext && !isWeakName(ptext, ref.id)) {
          oneLiner = ptext;
        } else if (ptext && ptext !== oneLiner) {
          listContext = listContext || ptext;
        }
      }
      if (!oneLiner && !listContext && lastHeading && !isWeakName(cleanText(lastHeading), ref.id)) {
        listContext = cleanText(lastHeading);
      }

      const source_post = statusUrl(line) || (parent && statusUrl(parent)) || notePost || null;
      const explicit = /^\s*(?:[-*+]\s+)?(?:\*\*)?(?:repo|repository|github|仓库|url)/i.test(line) || /\]\(/.test(line);

      occ.push({
        id: ref.id,
        rel,
        rawCategory: raw,
        rank,
        source_post,
        vault_one_liner: oneLiner ? oneLiner.slice(0, 200) : null,
        list_context: listContext ? listContext.slice(0, 200) : null,
        tags,
        pointer: pointerCategory(pointerScope(lines, i, p, childRepoLines)),
        explicit,
        sectionText: (lastHeading + ' ' + blockText).slice(0, 2000),
        context: (isXNote && fileRepoCount <= 3 ? text : blockText).slice(0, 2500),
      });
    }
  }
  return occ;
}

const TIE_ORDER = ['GTM', 'Design', 'Video', 'Build', 'Game'];
const VIDEO_HINT = /#video|video|视频|audio|音频|avatar|数字人|talking|剪辑|字幕|配音/i;

/** Merge occurrences into one record per lower(owner/repo) and resolve the primary category. */
export function mergeOccurrences(all, overrides = {}, { keepContext = false } = {}) {
  const aliases = Object.fromEntries(
    Object.entries(overrides.aliases || {}).map(([k, v]) => [k.toLowerCase(), v]),
  );
  const hide = new Set((overrides.hide || []).map((s) => s.toLowerCase()));
  const catOverride = Object.fromEntries(
    Object.entries(overrides.category_overrides || {}).map(([k, v]) => [k.toLowerCase(), v]),
  );

  // Repos added by hand in overrides.yaml (`add`), e.g. your own repos that no vault note links.
  const added = Object.entries(overrides.add || {}).map(([id, cat]) => ({
    id, explicit: true, rawCategory: cat, pointer: CATEGORIES.includes(cat) ? cat : null, rank: 3,
    rel: 'overrides.yaml', tags: [], sectionText: '', context: '',
  }));
  const groups = new Map();
  for (const o of [...all, ...added]) {
    let id = o.id;
    if (aliases[id.toLowerCase()]) id = aliases[id.toLowerCase()];
    const key = id.toLowerCase();
    if (hide.has(key)) continue;
    if (!groups.has(key)) groups.set(key, { id, occ: [] });
    const g = groups.get(key);
    // prefer the casing of an explicit, non-aliased mention
    if (o.id.toLowerCase() === key && o.explicit) g.id = o.id;
    g.occ.push(o);
  }

  const records = [];
  for (const [key, { id, occ }] of groups) {
    const category = resolveCategory(key, occ, catOverride);
    if (!category) continue;
    const byRank = [...occ].sort((a, b) => b.rank - a.rank || Number(b.explicit) - Number(a.explicit));
    const one = byRank.find((o) => o.vault_one_liner)?.vault_one_liner || null;
    const post = byRank.find((o) => o.source_post)?.source_post || null;
    const ctx = byRank.find((o) => o.list_context)?.list_context || null;
    const tags = [...new Set(occ.flatMap((o) => o.tags))];
    const cats = new Set(occ.map((o) => o.rawCategory).filter((c) => CATEGORIES.includes(c)));
    for (const c of cats) if (c !== category) tags.push(`also:${c.toLowerCase()}`);
    records.push({
      id: key,
      url: `https://github.com/${id}`,
      category,
      source_notes: [...new Set(occ.map((o) => o.rel))],
      source_post: post,
      vault_one_liner: one,
      list_context: ctx,
      tags,
      ...(keepContext ? { _context: [...new Set(byRank.map((o) => o.context))].join('\n---\n').slice(0, 4000) } : {}),
    });
  }
  records.sort((a, b) => a.id.localeCompare(b.id));
  return records;
}

function resolveCategory(key, occ, catOverride) {
  if (catOverride[key]) return catOverride[key];
  for (const o of occ) if (o.pointer) return o.pointer;
  const real = occ.filter((o) => CATEGORIES.includes(o.rawCategory));
  if (real.length) {
    const top = Math.max(...real.map((o) => o.rank));
    const best = real.filter((o) => o.rank === top);
    const cats = new Set(best.map((o) => o.rawCategory));
    if (cats.size === 1) return [...cats][0];
    if (best.some((o) => o.rawCategory === 'Game')) return 'Game';
    return TIE_ORDER.find((c) => cats.has(c));
  }
  // Library / Inbox leftovers. The Library archive is a video-tool index (see SPEC 4.5 rule 6).
  if (occ.some((o) => o.rawCategory === 'Library')) return 'Video';
  const text = occ.map((o) => o.sectionText + ' ' + (o.tags || []).join(' ')).join(' ');
  return VIDEO_HINT.test(text) ? 'Video' : 'Build';
}
