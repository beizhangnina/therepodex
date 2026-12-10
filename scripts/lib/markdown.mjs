// Small Markdown renderer for playbook source files: front matter, ## / ### headings,
// paragraphs, - and 1. lists, pipe tables, fenced code, and inline `code`, **bold**, *em*, [links](url).
// Enough for playbooks/*.md; anything else renders as a plain paragraph.
import yaml from 'js-yaml';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Split "---\nyaml\n---\nbody" into { meta, body }. */
export function frontMatter(src) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(src);
  return m ? { meta: yaml.load(m[1]) || {}, body: src.slice(m[0].length) } : { meta: {}, body: src };
}

export function inline(s) {
  const codes = [];
  let out = esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  out = out
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, '$1<em>$2</em>');
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

const IMG = /^!\[(.*)\]\((\S+?)\)\s*$/;
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

/** Render a Markdown body. Returns { html, toc: [{id, text}] } (toc = ## headings). */
export function render(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [], toc = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = /^```(\w*)/.exec(line))) {
      const buf = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) buf.push(lines[i]);
      i++;
      html.push(`<pre class="code"${m[1] ? ` data-lang="${esc(m[1])}"` : ''}><code>${esc(buf.join('\n'))}</code></pre>`);
    } else if (IMG.test(line)) {
      // Images on their own lines become figures; several in a row become a gallery.
      // The caption may hold Markdown links (e.g. credit to the original post); the alt text is the caption without them.
      const figs = [];
      for (; i < lines.length && IMG.test(lines[i]); i++) {
        const [, cap, src] = IMG.exec(lines[i]);
        const alt = cap.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
        figs.push(`<figure class="pb-figure"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" /><figcaption>${inline(cap)}</figcaption></figure>`);
      }
      html.push(figs.length > 1 ? `<div class="pb-gallery">${figs.join('')}</div>` : figs[0]);
    } else if ((m = /^(#{2,3})\s+(.*)$/.exec(line))) {
      const text = m[2].trim(), id = slugify(text), lvl = m[1].length;
      if (lvl === 2) toc.push({ id, text });
      html.push(`<h${lvl} id="${id}">${inline(text)}</h${lvl}>`);
      i++;
    } else if (/^\|/.test(line) && /^\|?\s*:?-{3,}/.test(lines[i + 1] || '')) {
      const head = cells(line);
      const rows = [];
      for (i += 2; i < lines.length && /^\|/.test(lines[i]); i++) rows.push(cells(lines[i]));
      html.push(`<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead>`
        + `<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^(\s*)([-*]|\d+\.)\s+/.test(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const items = [];
      for (; i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i]); i++) items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, ''));
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
    } else {
      const buf = [];
      for (; i < lines.length && lines[i].trim() && !/^(#{2,3}\s|```|\||!\[|\s*([-*]|\d+\.)\s)/.test(lines[i]); i++) buf.push(lines[i].trim());
      html.push(`<p>${inline(buf.join(' '))}</p>`);
    }
  }
  return { html: html.join('\n'), toc };
}

/** Unique GitHub repos linked in the text, as "owner/repo" in first-seen order. */
export function githubRepos(md) {
  const seen = new Map();
  for (const m of md.matchAll(/https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?=[)\s/#]|$)/g)) {
    const id = `${m[1]}/${m[2]}`;
    if (!seen.has(id.toLowerCase())) seen.set(id.toLowerCase(), id);
  }
  return [...seen.values()];
}

/** Unique source links (X posts and articles) that are not GitHub. */
export function sourceLinks(md) {
  return [...new Set([...md.matchAll(/\((https?:\/\/(?!github\.com)[^)\s]+)\)/g)].map((m) => m[1]))];
}
