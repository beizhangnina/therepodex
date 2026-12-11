---
slug: seo-and-geo
category: gtm
title: "SEO and GEO: get found in search and AI answers"
summary: Lay the search foundation once, then each week do one to three things that move pages already close to page one and get you named in AI answers. A playbook for running SEO and GEO with a coding agent.
version: 1.0
order: 2
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a web page with its sitemap and llms.txt in the middle, a search results page on the left and an AI chat answer citing the page on the right"
---

**Foundation first, then one to three moves a week.** Get indexing, analytics and structured data right once. After that, every Monday: push the queries that already rank just off page one, ask AI assistants the questions your buyers ask and see who they name, and only then write new pages. Use numbers your tools return, never numbers from memory.

SEO is how Google and Bing rank your pages. GEO (also called AEO) is how ChatGPT, Perplexity, Gemini, Claude and AI Overviews pick which sites to name and cite. They share a foundation and differ in how you win and how you check.

## Pick your play

![SEO and GEO share one foundation, then split: different wins, different checks](/playbooks/gtm/seo-and-geo/split.svg)

| | SEO (Google, Bing) | GEO (AI assistants and AI Overviews) |
| --- | --- | --- |
| Foundation | Sitemap of real pages, canonical tags, titles and descriptions, internal links, analytics | `/llms.txt` (short, under 15 KB) plus `/llms-full.txt`, AI crawlers allowed, structured data, the answer in the first lines |
| Where you win | Queries at position 11 to 20, comparison pages, free tools, replacing dead links others point to | The third-party lists AI cites most: get onto them, and publish your own honest "best [category]" list |
| How you check | Search Console, rank tracking | Ask four assistants buyer-style questions; record whether you are named, in what position, and which pages are cited |
| Cost | Search Console and Bing are free; rank tracking costs credits | AI visibility runs cost credits; estimate first |

Then pick the first job by the kind of site:

| Site type | Target queries | Do first |
| --- | --- | --- |
| **Directory or catalog** with many generated pages | Category terms in the site's language ("mcp servers", "best open-source CRM") | The foundation in one PR, then one page per item, keyword landing pages and topic pages |
| **Product or brand site** | Problem and comparison queries ("X alternatives", "X vs Y") | Pages already at 11 to 20 in Search Console, then comparison pages and a free tool |
| **Local or lodging site** (a shop, a clinic, a guesthouse) | The specific need, not the generic head term | Check real search demand first. People type the need ("hotels near the convention center"), not your own label for it. Then a fair comparison page (hotel block vs private home) |

## References worth studying

| Source | What to learn |
| --- | --- |
| [OpenSEO](https://github.com/every-app/open-seo) ([MCP docs](https://openseo.so/docs/mcp)) | Open-source alternative to paid SEO suites, MIT, self-hostable on Cloudflare or Docker. An MCP server plus agent skills: `npx skills add every-app/open-seo` for the full workflow set, and [seo-party-skills](https://github.com/every-app/seo-party-skills) for ten experimental extras. |
| [OpenSEO's play series on X](https://x.com/openseo) | Short plays: queries at 11 to 20, customer keywords, money pages, rank-on-AI, reverse-engineering a competitor's SEO and GEO, a free-tool page, reviving broken links. Their numbers are examples, not benchmarks. |
| [self-driving-seo](https://github.com/KylonAI/self-driving-seo) | A four-step loop (Find, Draft, You publish, Watch), a four-track weekly scoreboard, one rolling draft per day, and a 14-day watch after each release. Python, standard library only, MIT. |
| [Google's AI features guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) | What Google says about AI Overviews, and the basics your agent should not skip. |
| [A list of eight official docs](https://x.com/shenyuannext/status/2128661841849299290) | Google, Microsoft and Bing AI citation guidance, and the crawler docs from OpenAI, Anthropic and Perplexity, in one place. |
| [Chia Y's AEO guide](https://x.com/withchiay/status/2112431475089961244) | How to write pages that AI assistants recommend, with a checklist. |
| [Julian Goldie's weekly loop](https://x.com/JulianGoldieSEO/status/2115287849092477332) | Several agents running SEO, GEO and AEO on a weekly cycle. Traffic claims are his own. |
| [borja's ranked tactics](https://x.com/borjafat/status/2115050945746739607) | About two hundred tactics sorted S to D. Use it as a priority map; the post also promotes a product. |
| [Cloudflare on search for agents](https://x.com/cloudflare/status/2045126394418503846) | A switch that opens a site to agents, and an SEO audit entry point. |

## Hard rules

![The weekly loop: find, draft, a person publishes, then watch for 14 days and roll back on a drop](/playbooks/gtm/seo-and-geo/loop.svg)

1. **Foundation before content.** Analytics, Search Console, Bing, IndexNow, a sitemap of real pages with real `lastmod`, canonical tags and JSON-LD all in place before you write new pages.
2. **Write in the site's language.** Summaries, card text, meta tags, JSON-LD, MCP output and `llms.txt` all in the language of the site. A directory whose item blurbs are in another language looks off-topic to search and AI.
3. **Do not block AI crawlers.** If you want to be cited, `robots.txt` must not disallow GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot or Google-Extended.
4. **Split `llms.txt`.** A short version under 15 KB with only your best pages, and `/llms-full.txt` for everything. Agents cut off large files.
5. **Improve old pages before opening new ones.** One page per intent. Every page needs facts unique to it; a new title on copied text is not a page.
6. **Comparison pages are fair.** Say when the other option is the better choice. Take prices from the other side's own site, with a date. Never call yourself number one.
7. **No made-up numbers.** Search volume, rank, AI citations: if the tool did not return it, write `unknown`. Mark AI samples as samples; answers change day to day.
8. **At most two competitors per teardown.** Competitor data is billed per call. In OpenSEO, the same prompt asked again within seven days comes from cache.
9. **Outside actions wait for a person.** Claiming a business profile, creating a Google Business Profile, outreach, paid tracking and deploys: the agent drafts and estimates, a person acts. Claiming your ChatGPT business listing corrects facts; it does not buy more mentions.
10. **No map-grid tracking without a business profile.** If you list a lodging business, keep the profile consistent with what your site shows, including any choice not to publish an exact address in pages, structured data, image metadata or map embeds.
11. **A person verifies the Search Console domain property.** Submitting a sitemap before that stalls.
12. **Count brand and non-brand separately.** Keep one brand regex (site name, domain, common misspellings, product names). Only non-brand numbers tell you whether SEO works.
13. **One rolling draft per site, published by a person.** Merge mechanical fixes (titles and meta, canonical, FAQ and breadcrumb JSON-LD, internal links) into one diff. A person reads it once and clicks Publish once. The agent never edits `robots.txt` or `noindex`, never deletes or redirects a page with traffic, and never changes analytics or ad scripts.
14. **Watch every release for 14 days.** Record the date, pages and the 7-day clicks and impressions before release. For 14 days check the live page returns 200 with its tags intact; flag a rollback if traffic drops 25% or more. When Search Console has no data yet, write `waiting_for_data`, not 0.

## What you need

- **Accounts:** Google Search Console (domain property), Bing Webmaster Tools (import from Search Console), GA4 or Cloudflare Web Analytics.
- **OpenSEO:** the MCP server at `https://app.openseo.so/mcp` ([setup](https://openseo.so/docs/mcp)) or a self-hosted copy, loaded into Claude Code, Codex or Cursor. Useful tools: `get_suggested_keywords`, `get_backlinks_profile`, `get_local_rank_grid`, `submit_indexnow_urls`. Skills that ask AI assistants need a paid plan.
- **IndexNow:** put the key file at your site root and deploy it first, then push URLs with `submit_indexnow_urls` or a POST to `https://api.indexnow.org/indexnow`.
- **The loop scripts** from [self-driving-seo](https://github.com/KylonAI/self-driving-seo) (Python 3.10+): `python3 scripts/weekly_scoreboard.py --brand-regex "<brand|misspelling>" --weeks weeks.json` and `python3 scripts/watch_guardrail.py --baseline watch.json --dry-run`. Input formats are in its `tests/fixtures/`.
- **Long-tail mining:** in Search Console, filter queries with a custom regex such as `([^ ]+ ){7,}[^ ]+` to list questions of eight words or more.
- **Budget:** the foundation is $0. OpenSEO lists a rank-on-AI run at about 600 credits, and a full competitor teardown at under $0.30 for SEO and under $0.55 for GEO (their figures). Estimate before every paid run.

## The brief to hand your agent

```yaml
# brief.seo.yaml
site: "https://<domain>"
type: directory            # directory | brand-site | local-lodging
language: en
foundation:
  analytics: [GA4, Cloudflare Web Analytics]
  search_console: "sc-domain:<domain>  (verified by a person: true | false)"
  bing: "imported from Search Console"
  indexnow_key_file: "<live | not yet>"
  sitemap: "pages only, real lastmod"
  llms_txt: {short_kb_max: 15, full: "/llms-full.txt"}
  structured_data: [WebSite, CollectionPage, ItemList, BreadcrumbList]
targets:
  queries: ["<what buyers type>"]
  buyer_questions:
    - "<three questions without your brand name>"
    - "alternatives to <the competitor AI names most>"
brand_regex: "<site name|domain|misspellings>"
competitors: ["<3-4 of similar size>"]   # tear down at most 2 at a time
constraints:
  - "numbers only from tools; otherwise unknown"
  - "no 'best' or '#1' claims about ourselves"
budget:
  credits_cap: "<cap; ask before going over>"
approvals_needed: [business profile claims, outreach, paid tracking, deploy]
done:
  - cmd: "curl -sI https://<domain>/sitemap.xml | head -1"   # 200, and it lists pages
  - cmd: "curl -s https://<domain>/robots.txt"                # has a Sitemap line, no AI crawler Disallow
  - evidence: "Search Console: sitemap Success; discovered URLs reach the target within 7 days"
  - evidence: "weekly report: last 7 vs previous 7 days, clicks, impressions, average position"
  - evidence: "AI sample table: date, engine, named or not, position, cited pages"
  - evidence: "four-track scoreboard: non-brand clicks and impressions per track"
kill_criteria: "after 60 days no query moved from 11-20 into the top 10: change the play"
```

## Step by step

![Seven phases with gates. The weekly loop repeats; a 60-day review can send you back to change the play](/playbooks/gtm/seo-and-geo/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Foundation (one PR)** | Analytics, IndexNow key file, favicon and share image, title, description, canonical and Open Graph tags, a sitemap of real pages, JSON-LD, text in the site's language, split `llms.txt`, `robots.txt` | Each item checked with `curl`; an OpenSEO site audit shows no critical issues |
| **P1 Verify and submit** | A person verifies the Search Console domain property, then submit the sitemap, import into Bing and push the home and category pages through IndexNow | Sitemap shows Success; IndexNow returns success |
| **P2 Page expansion** (generated-page sites) | One page per item with an answer-first block, a facts table and six related items. Keyword landing pages with an 80 to 120 word hand-written intro over a generated list. Topic pages only when five or more items fit. | Page count matches the sitemap; pages without real text are not generated or are `noindex` |
| **P3 Baseline** | Search Console week over week, a rank-tracking start point, 3 to 4 buyer questions on 4 assistants, and the third-party lists they cite | One baseline table, including data sources not yet connected |
| **P4 Every Monday** | 1. Queries at 11 to 20 and 4 to 6. 2. Index health (report only). 3. AI sample. 4. Cited lists you are missing from: up to three to pitch. 5. Map grid spot check if you have a business profile. 6. Write the biggest change and one to three moves. | A weekly report. No deploys, paid runs or outreach unless a person asks |
| **P4b The loop** (optional, daily or weekly) | Find: non-brand queries and pages sorted into four tracks; pages at position 4 to 15 with rising impressions go first. Draft: safe fixes into the one rolling draft, checked on a preview for 200, title, meta, canonical and JSON-LD. A person publishes. Watch: run the guardrail for 14 days; run the scoreboard weekly over today minus 9 to minus 3 days against minus 16 to minus 10, which skips Search Console's lag. | One diff to publish, 14-day watch results, the four-track scoreboard |
| **P5 Quarterly, or when a clear rival appears** | Competitor strategy, an SEO and a GEO teardown (one rival each), customer-keyword intent gaps, a free-tool review, a broken-link scan | Estimate first; three to five actions small enough to do |
| **P6 Review** | At 60 days check the kill criteria; drop plays that did not move; add new sources | A one-line changelog entry |

The four tracks in the scoreboard: **category and competitor pages** (alternatives, vs, category hubs), **template and task pages** that match a job to be done, **named elsewhere** (third-party citations, referring domains, AI answers), and **pages already ranking** at position 4 to 15.

![Choosing this week's move: edit a near-miss page first, then get onto the lists AI cites, and only then write a new page](/playbooks/gtm/seo-and-geo/next-move.svg)

## Prompts and pitfalls

A Monday report (read only):

```text
Use the OpenSEO MCP. For <site>: (1) pull Search Console for the last 28 days and the
last 7 vs previous 7 days; list queries at position 11-20 and 4-6. (2) Check the sitemap,
whether key pages are indexed, and IndexNow status. (3) Ask ChatGPT, Perplexity, Gemini
and Claude three buyer-style questions without our brand name; record who is named and
which pages are cited. Output the biggest change, then one to three things to do this
week (prefer editing an existing page), then the data sources not connected.
Do not deploy, spend credits or contact anyone. If a number is unknown, say unknown.
```

An AI citation sample, estimate first:

```text
Estimate the credits for a rank-on-AI run on <site> with these questions: <list>.
Wait for my approval. After approval, run it once and list the third-party pages
cited most often that do not mention us.
```

A near-miss page rewrite:

```text
This page ranks 11-20 for "<query>". Rewrite only the first 150 words so the direct
answer comes first. Add one table or FAQ if it helps. Keep every fact checkable;
no "best" or "#1". Show me a diff, do not publish.
```

**Checks before you call it done**

| Check | Standard |
| --- | --- |
| Sitemap | Pages only; `lastmod` is the real change date; under 50,000 URLs per file |
| Indexing | Discovered URLs reach your target within 7 days of submitting |
| `llms.txt` | Short version under 15 KB, with a line pointing to the full version |
| Pages | Title 60 characters or less, description 160 or less; canonical, Open Graph and JSON-LD present |
| Analytics | You can see yourself in real time; outbound clicks you care about are key events |
| AI sample | 3 to 4 questions on 4 assistants, with the date and a note that it is a sample |
| Weekly report | The biggest change, one to three moves, and missing data sources named |
| 14 days after release | Changed pages return 200 with title, meta, canonical and JSON-LD; clicks and impressions have not fallen 25% from the baseline |

**Pitfalls**

1. **Item text in the wrong language.** Search and AI read most of the catalog as off-topic.
2. **`llms.txt` or JSON files in the sitemap, and every `lastmod` set to today.** Search engines cannot learn what really changed.
3. **An oversized `llms.txt`.** A 64 KB file gets cut off by agents. Split it.
4. **Blocking AI crawlers while hoping to be cited.** You cannot have both.
5. **Pushing IndexNow before the key file is live.** Deploy the key first.
6. **Submitting a sitemap before the property is verified.** It sits there.
7. **Pages for head terms nobody searches.** Check demand before you build.
8. **Tearing down too many competitors at once.** It is billed per call. Two at most.
9. **Calling yourself number one on a comparison page.** Say where the other option wins.
10. **Paid tracking on by default.** Reading the weekly report is free; tracking and AI samples need an estimate and a yes.
11. **Treating a claimed ChatGPT listing as a ranking switch.** It fixes facts, nothing more.
12. **Old AI samples quoted as today's truth.** Rerun before you cite them.
13. **Reading missing Search Console data as zero.** Before 7 full days plus about 3 days of lag, write `waiting_for_data` or you will raise false rollbacks.
14. **One PR per small fix.** A person ends up clicking all day. Use one rolling draft.
15. **Deferring analytics scripts to chase a speed score.** Look at real-user Core Web Vitals data first.
