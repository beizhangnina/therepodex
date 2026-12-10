import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { scanText, svgText } from '../scripts/check-redaction.mjs';
import { frontMatter, render, githubRepos, sourceLinks } from '../scripts/lib/markdown.mjs';

const rules = (t, terms) => [...new Set(scanText(t, terms).map((f) => f.rule))].sort();

test('redaction: catches private content', () => {
  assert.deepEqual(rules('see /Users/someone/Documents/x.md'), ['local-path']);
  assert.deepEqual(rules('from ~/.claude/skills/foo'), ['local-path', 'local-skill']);
  assert.deepEqual(rules('in Bei_Brain/03-Knowledge/AI-Tools'), ['vault']);
  assert.deepEqual(rules('ticked in Repodex/Candidates/2026-W50.md'), ['vault']);
  assert.deepEqual(rules('see [[00-INDEX]] and ![[img.png]]'), ['wikilink']);
  assert.deepEqual(rules("Bei's default"), ['identity']);
  assert.deepEqual(rules('mail me at a.person@example.com'), ['email']);
  assert.deepEqual(rules('call (415) 555-0134'), ['phone']);
  assert.deepEqual(rules('at 1200 Market Street'), ['address']);
  assert.deepEqual(rules('key sk-abcdefghijklmnopqrstuv'), ['secret']);
  assert.deepEqual(rules('the mortgage payment'), ['real-estate']);
  assert.deepEqual(rules('默认用 three.js'), ['cjk']);
  assert.deepEqual(rules('working on Secret Project X', ['Secret Project X']), ['private-term']);
});

test('redaction: clean English text with public links passes', () => {
  const t = 'Use [unity-mcp](https://github.com/CoplayDev/unity-mcp) and [the post](https://x.com/MengTo/status/2097291240672993773). Budget $0 to $30, 4,000 games, 2d6.';
  assert.deepEqual(scanText(t, ['Secret Project X']), []);
});

test('published playbooks pass the redaction rules', async () => {
  const src = await readFile(new URL('../playbooks/game/board-and-card-games.md', import.meta.url), 'utf8');
  assert.deepEqual(scanText(src), []);
});

test('markdown: front matter, headings, tables, lists, code, inline', () => {
  const { meta, body } = frontMatter('---\nslug: x\ntitle: T\n---\n## A **b**\n\n| h1 | h2 |\n| --- | --- |\n| [l](https://github.com/o/r) | `c<d>` |\n\n- one *em*\n- two\n\n```yaml\nk: <v>\n```\npara\nline');
  assert.equal(meta.slug, 'x');
  const { html, toc } = render(body);
  assert.deepEqual(toc, [{ id: 'a-b', text: 'A **b**' }]);
  assert.match(html, /<h2 id="a-b">A <strong>b<\/strong><\/h2>/);
  assert.match(html, /<td><a href="https:\/\/github.com\/o\/r" target="_blank" rel="noopener">l<\/a><\/td><td><code>c&lt;d&gt;<\/code><\/td>/);
  assert.match(html, /<ul><li>one <em>em<\/em><\/li><li>two<\/li><\/ul>/);
  assert.match(html, /<pre class="code" data-lang="yaml"><code>k: &lt;v&gt;<\/code><\/pre>/);
  assert.match(html, /<p>para line<\/p>/);
  assert.deepEqual(githubRepos(body), ['o/r']);
  assert.deepEqual(sourceLinks('[a](https://x.com/a/status/1) [b](https://github.com/o/r)'), ['https://x.com/a/status/1']);
});

test('redaction: SVGs are scanned by their text, not path numbers', () => {
  const svg = '<svg><title>Board</title><!-- note from Bei --><path d="M1060 250C1100 200 1140 190 1176 206"/><text>默认</text></svg>';
  assert.deepEqual(rules(svgText(svg)), ['cjk', 'identity']);
});

test('markdown: image lines become figures; a run of them becomes a gallery with linked credits', () => {
  const one = render('![A loop](/p/a.svg)').html;
  assert.equal(one, '<figure class="pb-figure"><img src="/p/a.svg" alt="A loop" loading="lazy" /><figcaption>A loop</figcaption></figure>');
  const two = render('![Board. Image: [@x on X](https://x.com/x/status/1)](/p/a.jpg)\n![B](/p/b.jpg)').html;
  assert.match(two, /^<div class="pb-gallery">/);
  assert.match(two, /alt="Board. Image: @x on X"/);
  assert.match(two, /<figcaption>Board. Image: <a href="https:\/\/x.com\/x\/status\/1" target="_blank" rel="noopener">@x on X<\/a><\/figcaption>/);
});
