# Radar prompt (public version)

The scout runs Mon / Wed / Fri around 09:00 PT as a scheduled agent (Grok Bot). Its live rules sit in a private file in the curator's Obsidian vault, `01-Projects/Repodex/Candidates/RADAR-SPEC.md`, which the agent reads at the start of every run; this page mirrors the parts that concern TheRepodex. It needs X search, web fetch, and write access to `01-Projects/Repodex/Candidates/`.

## 1. Health check (report only, change nothing)

- Fetch https://therepodex.com/repos.json. If `generated_at` is more than 36 hours old, say "Daily update has not run since <time>".
- POST `{"jsonrpc":"2.0","id":1,"method":"tools/list"}` to https://therepodex.com/mcp. If it does not return at least 6 tools, say so.

## 2. Find candidates

- Read https://therepodex.com/llms.txt first. Never propose a repo already listed there or already in this week's file.
- Look back to the previous run (2–3 days) on X (posts and quote-tweets sharing GitHub repos), GitHub Trending (daily and weekly), Show HN, OSS Insight, Trendshift and awesomerepos.com.
- A candidate must be a public GitHub repo, not archived, not a fork, with a README, a commit in the last 90 days and at least 200 stars, and help someone build, design, market, or ship software, video/audio or games.
- Skip: awesome-lists of jobs or places, personal-life tools, finance/trading, medical, dating/companion bots, adult content, crypto tokens.
- At most 5 per category per run, best first. Fewer is fine.

## 3. Write the file

`01-Projects/Repodex/Candidates/<YYYY>-W<ww>.md` (ISO week). The agent creates it on the week's first run and appends on later runs, without editing existing lines:

```
---
review: pending-claude-code
---
# Repodex candidates <YYYY>-W<ww>

Tick [x] to add a repo. Unticked lines are ignored.

## GTM
- [ ] https://github.com/owner/repo — what it helps you do, in one line. 1.2k stars. Source: <X post or page URL>

## Design
...
```

One repo per line, the GitHub URL right after `- [ ]`, never tick a box. At 10:00 PT `scripts/review-candidates.sh` reviews the new lines; the curator ticks; the 07:30 daily update publishes ticked repos.
