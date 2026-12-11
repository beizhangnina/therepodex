---
slug: indie-full-stack-shipping
category: build
title: Shipping an indie full-stack product with AI agents
summary: Static first, one host, accounts and payments only when someone will pay. A playbook for taking a solo product from brief to a live, monitored site with a coding agent.
version: 1.0
order: 3
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a short brief on a clipboard, a laptop pushing to a cloud host, a live site with a check mark, and a row of small watch loops underneath"
---

**Static if you can, one host if you can, accounts and payments only when someone is ready to pay.** A solo builder does not have an on-call rotation. Every server, database and login you add is something you will maintain alone. The cheapest stack to run is the one with nothing running: pages built ahead of time, served from a CDN, rebuilt by a script when the data changes. This playbook takes you from a five-line brief to a live site that is measured, scanned and watched, and that you can leave alone for weeks.

A caveat up front: the static-plus-Cloudflare route below is proven on several real sites. The accounts-and-payments route is written as options with selection rules, not as a tested recipe. Prove it on your first paying project before you treat it as a default.

## Pick the shape first

![Pick the shape by what the product must do. Most indie products stop at the first two rows](/playbooks/build/indie-full-stack-shipping/shape.svg)

| Shape | Choose it when | Default stack |
| --- | --- | --- |
| **Static content or directory site** (default) | Content is the product, search can run in the browser, data changes on a schedule | A static site generator plus client-side search ([Fuse.js](https://github.com/krisk/Fuse) or similar) on Cloudflare Pages. Publish the data files (`/data.json`, `/llms.txt`) with the pages. A daily script rebuilds and pushes. |
| **Brand or conversion site** | It must be found by Google and AI search; the conversion happens elsewhere (a booking or checkout link) | [Astro](https://github.com/withastro/astro) on Cloudflare Pages |
| **Private web game or interactive 3D** | Only invited people play; it should open on a tablet with no install; the repo stays private | [three.js](https://github.com/mrdoob/three.js) plus [Rapier](https://github.com/dimforge/rapier) physics on Cloudflare Pages, behind Cloudflare Access with an email allowlist |
| **Remote MCP endpoint** | Other people's agents should query your data | A Cloudflare Worker with read-only tools |
| **Small app with accounts or payments** (option) | Real users will pay, and you need a database and sign-in | See the layer table below |

Before you pick the last row, ask once more: can this work without accounts? A directory, a calculator, a guide or a game for friends almost always can.

### If you really need accounts and payments

| Layer | Options | Rule for choosing |
| --- | --- | --- |
| Front end | Astro, Vite, or Next.js | Content site: Astro. Heavy interaction: Vite or Next.js. Running Next.js on Cloudflare needs its own check; do not fight the framework. |
| Hosting | Cloudflare Pages and Workers, or Vercel | One host by default. Add a second only for a feature the first cannot give you. |
| Database, auth, storage | [Supabase](https://github.com/supabase/supabase) (Postgres, auth, storage, edge functions, realtime, vector search) | Only when you need relational data plus sign-in. |
| Payments | Stripe, the common default | Add it when someone is ready to pay. Have the agent estimate the fees and show you before anything goes into the brief. |
| Email | Cloudflare Email Sending | On the Workers free plan it sends only to verified addresses in your account, which is enough for alerts and reports; sending to anyone needs Workers Paid ([changelog](https://developers.cloudflare.com/changelog/post/2026-11-24-email-sending-workers-free/)). |
| Analytics | GA4, Cloudflare Web Analytics and Google Search Console; [PostHog](https://github.com/PostHog/posthog) for product analytics | Start with the three free tools. Add product analytics when you have a funnel to read. |

## References worth studying

| Source | What to learn |
| --- | --- |
| [Pre-launch security repos for founders](https://www.linkedin.com/posts/yrebryk_12-github-repos-for-founders-to-ship-secure-share-7531386388663975936-agWC/) (yrebryk on LinkedIn) | A short list of open-source scanners that together cover your code, dependencies, secrets, servers, compliance and the coding agent itself. |
| [Cloudflare security-audit-skill](https://github.com/cloudflare/security-audit-skill) ([post](https://x.com/themianoo/status/2122293999096779181)) | An agent skill that maps the project first, sends several agents hunting for holes, then hands each finding to a fresh agent whose job is to refute it. Run it before launch. |
| [Cloudflare Email Sending on the free plan](https://developers.cloudflare.com/changelog/post/2026-11-24-email-sending-workers-free/) ([post](https://x.com/cloudflaredev/status/2125564566755291247)) | Alerts and daily reports from a Worker with an `env.EMAIL.send` binding, or over REST or SMTP. |
| [Postiz case study](https://www.toutiao.com/article/7703054627075326504/) (Chinese) on [Postiz](https://github.com/gitroomhq/postiz-app) | Open source as the acquisition channel, a CLI that agents can buy and use, and programmatic SEO pages (compare, alternatives, tools). Its revenue figure comes from a public revenue tracker snapshot, not from audited numbers. |
| [Interview with an agent-tools founder](https://finance.biggo.com.tw/news/41e8fa59207733bf) (BigGo, Chinese) | Anything that gives away value (invites, free credits, trials) gets attacked. One user woke up to $4,000 in stolen credits. Small monitoring loops caught the next ones. |
| [Felix Lee's brief for a design-engineer agent](https://x.com/felixleezd/status/2126009136550949009) | Read back the results 14 days after launch. Fix only the steepest drop in the funnel. Offer three versions and mark one as recommended. Stay quiet when nothing changed. |
| [Cloudflare Kitesurf](https://github.com/cloudflare/kitesurf) | A browser built for agents. Useful for checking how an agent sees your live site. |

## Hard rules

![The launch pipeline: one push to main rebuilds the site, its data files and the agent endpoints; a daily script pushes new data the same way](/playbooks/build/indie-full-stack-shipping/architecture.svg)

1. **Static first.** Add a runtime only for something that truly needs a server: sign-in, writes, payments. No server rendering and no per-request calls to third-party APIs for data that changes once a day.
2. **The brief says what you are not doing.** Accounts, comments, submissions, detail pages, paid tiers: if they are out of scope, list them. The agent will not add what is written down as excluded.
3. **Design before code.** Make a design comp first (for example in [Open Design](https://github.com/nexu-io/open-design), driven by the coding agent you already use) and approve it. No UI code lands in git before that approval.
4. **Deploy from git.** Connect the repo to Cloudflare Pages or Workers so a push to `main` deploys. Manual `wrangler` deploys are a fallback only. Then a scheduled script needs nothing more than `git push`.
5. **Never let the agent buy anything.** Put this line in every deploy task: do not register, transfer or pay for anything. You buy domains and paid plans yourself, and you check the auto-renew setting at each registrar.
6. **Private means private.** A private project gets a private repo and Cloudflare Access in front of the site. An unguessable link is not access control.
7. **Site-specific hard constraints go into the review checklist.** If a page must never show something (an exact street address, a promise you cannot keep, a name you do not use publicly), write it as a check the reviewer runs on pages, structured data, image metadata and map embeds.
8. **Secrets never enter the repo.** Tokens live in environment variables or a secrets manager. Run [TruffleHog](https://github.com/trufflesecurity/trufflehog) over the git history before launch.
9. **One independent security review before launch, in a fresh session.** The session that wrote the code does not grade it. Add dependency, configuration and secret scans.
10. **Incentives attract abuse.** Invites, free credits or trials need rate limits and anomaly monitoring before launch, not after the first incident.
11. **Monitor with small loops.** One loop watches one thing: uptime, security logs, dependency updates, the daily data run. Do not build one big loop that watches everything.
12. **Live is not done.** Done means the live `curl` checks pass, analytics are actually receiving hits, and search engines have been notified.

## What you need

- **Accounts:** a Cloudflare account, a GitHub account with `gh` signed in, and the Claude Code or Codex subscription you already have. A domain you already own.
- **Build and deploy:** a git-connected Cloudflare Pages project or Worker. Build command `npm run build`; take the output folder from `package.json` (often `dist`). Add the apex as the custom domain and 301 `www` to the apex. [Wrangler](https://github.com/cloudflare/workers-sdk) for local preview and fallback deploys.
- **Analytics and search:** GA4, Cloudflare Web Analytics, Google Search Console (you click once to verify the domain property), and IndexNow.
- **Security scanners**, all open source, pick what fits:
  - [Strix](https://github.com/usestrix/strix): attacks the running app and returns reproducible exploits.
  - [Trivy](https://github.com/aquasecurity/trivy): dependencies, containers, infrastructure files.
  - [TruffleHog](https://github.com/trufflesecurity/trufflehog): leaked keys, including in git history.
  - [Semgrep](https://github.com/semgrep/semgrep): unsafe patterns in pull requests.
  - [Nuclei](https://github.com/projectdiscovery/nuclei): template-based checks against the live site.
  - [Infisical](https://github.com/Infisical/infisical): secrets management.
  - [Claude Code Security Review](https://github.com/anthropics/claude-code-security-review): a security pass on each pull request.
  - [Cloudflare security-audit-skill](https://github.com/cloudflare/security-audit-skill): the find-then-refute audit described above.
  - [NVIDIA SkillSpector](https://github.com/NVIDIA/SkillSpector): prompt-injection checks on the agent skills you install.
- **Exposing a local service** (optional): run it on your own machine and let [cloudflared](https://github.com/cloudflare/cloudflared) publish it safely, with Access in front. No server bill. The machine must not sleep and must restart after a power cut.
- **Budget:** $0 beyond the domain for the static route. Price every paid item (Workers Paid, data APIs, SMS, anything billed per call) and look at the estimate before you switch it on.

## The brief to hand your agent

```yaml
# brief.ship.yaml
project: "<name>"
for_whom: "<the first user>"
what: "<what it does, one sentence>"
not_doing: ["accounts", "comments", "submissions", "detail pages", "paid features"]  # delete what you need
shape: static-site       # static-site | directory-pipeline | private-game | app-with-accounts | remote-mcp
stack:
  framework: "Astro | plain static | three.js"
  host: "Cloudflare Pages | Worker static assets"
  deploy: "git-connected, production branch main"
  domain: {name: "<domain you already own>", www: "301 to apex"}
  access: "public | Cloudflare Access (email allowlist)"
data:
  source: "<where the data comes from>"
  refresh: "daily script, ends with git push"
  agent_surface: ["/llms.txt", "/<data>.json", "/mcp (optional)"]
ui:
  needs_comp: true
  comp_approved: false      # no UI code until this is true
analytics: [GA4, Cloudflare Web Analytics, Search Console, IndexNow]
security:
  independent_review: true
  scans: [TruffleHog, Trivy, Semgrep]
  abuse_controls: "<rate limits and monitoring; required if there are invites, credits or trials>"
constraints:
  - "<things a page must never show or promise>"
purchases: "none; do not register, transfer or pay for anything"
done:
  - cmd: "curl -sI https://<domain> | head -1"              # 200
  - cmd: "curl -sI https://<domain>/llms.txt | head -1"     # 200
  - cmd: "curl -s https://<domain>/<data>.json | jq length" # matches the card count
  - evidence: "your own visit shows in the GA4 realtime view; Search Console property verified"
  - evidence: "security review report with no open high-severity findings"
kill_criteria: "<cut it if 30-day retention or traffic is below X>"
```

## Step by step

![Seven phases with a gate each. A failed launch check or security review sends you back to the code; the kill date or a new scope sends you back to the brief](/playbooks/build/indie-full-stack-shipping/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Brief and trade-offs** | Five lines: for whom, what, not doing, done, risks. Pick the `shape`. If accounts or payments come up, ask whether the product works without them. | `brief.ship.yaml`; your go or no-go |
| **P1 Design comp** | Produce a comp with the coding agent you already pay for, not a separate credit pack. Review it yourself. | Approval recorded; git history has no UI code before it |
| **P2 Scaffold and data** | Pick the framework. Write the data parsing or generation script. Emit `/llms.txt` and the data JSON. Preview locally. | Runs locally; data checks pass (for example, card count equals JSON entries) |
| **P3 UI** | Build from the approved comp, one page at a time, one commit per step. Screenshot each page next to the comp. | Side-by-side screenshots |
| **P4 Deploy and domain** | Create the GitHub repo (no tokens in it), connect it to Cloudflare, deploy once, add the custom domain and wait for it to show Active. Private project: add Access. | `curl` returns 200 with valid TLS |
| **P5 Analytics, search, security** | One pull request for all launch fixes: analytics snippets, IndexNow key file, favicon and share image, title, description, canonical and Open Graph tags, a sitemap of real pages, JSON-LD, English one-liners. Then the fresh-session security review and the scans. | Launch checklist all green; sitemap submitted after the domain property is verified |
| **P6 Run and review** | The daily script pushes. Each week: Search Console, index hygiene, a sample of AI answers. Read the results back 14 days after launch. At the kill date, cut by default. | Weekly report; failed tasks logged in `IMPOSSIBLE.md` |

### Launch checklist

- [ ] `curl -sI https://<domain>` returns 200 with valid TLS; `www` 301s to the apex; an unknown path returns a real 404.
- [ ] `/robots.txt`, `/sitemap.xml`, `/llms.txt` and the data JSON all return 200 with the right `Content-Type`.
- [ ] The sitemap lists pages, not `llms.txt` or JSON files, and `lastmod` is not today's date on every entry.
- [ ] Every page has a title, description, canonical, Open Graph and Twitter tags, and JSON-LD. `/favicon.ico` is not a 404.
- [ ] Category and list pages carry their content in the server HTML, readable with JavaScript off.
- [ ] Analytics are receiving data: you can see yourself in the GA4 realtime view. If the site runs as a Worker rather than Pages, the Cloudflare Web Analytics beacon is added by hand.
- [ ] The IndexNow key file is live before the first ping. The Search Console domain property is verified before the sitemap is submitted.
- [ ] No secrets in the repo or the logs; TruffleHog is clean.
- [ ] The independent security review passed. Anything with incentives has rate limits.
- [ ] The daily script last succeeded less than 24 hours ago.
- [ ] Every site-specific constraint is checked on pages, structured data, image metadata and map embeds.

![After launch: small loops, each watching one thing, feed one weekly review. The 14-day readback picks one fix; the kill date ends the project by default](/playbooks/build/indie-full-stack-shipping/loops.svg)

## Prompts and pitfalls

Launch from the brief, without widening it:

```text
Read brief.ship.yaml. Do not add accounts, comments, submissions, detail pages or paid features.
Do not register, transfer or pay for anything.
Milestone 0 is the design comp. Stop and wait for my approval before writing any UI, HTML or CSS.
After deploy, run every `done:` command and paste the raw output.
```

All launch fixes in one pull request:

```text
Read the SEO spec and implement every item under "Fix now" in ONE pull request: analytics,
IndexNow key file, favicon and share image, titles, descriptions, canonical and OG tags,
a sitemap of real pages, JSON-LD, English one-liners. Use the exact IDs and strings in the spec.
After deploy, verify each done criterion with curl and report the output.
```

Independent security review, in a new session, report only:

```text
You did not build this site. Map the project structure first, then look for vulnerabilities:
secrets in git history, vulnerable dependencies, missing rate limits on any incentive
(invites, credits, trials), open admin routes, injection through user-controlled input.
Give every finding a reproduction. Another agent will try to refute each one. Do not edit files.
```

### Acceptance numbers

| Check | Target |
| --- | --- |
| Live | Main domain returns 200 with valid TLS; `/llms.txt` and the data JSON return 200 with the right type |
| Data matches | Card count equals JSON entries; 10 random entries match the upstream source (for example GitHub star counts within 1) |
| Freshness | New data appears within 24 hours; the last script run is under 24 hours old |
| Search | A person finds a known name in under 10 seconds; the search itself answers in under 100 ms |
| Design order | The first UI commit is later than the comp approval |
| Game performance | A steady 30 fps or better on a tablet from the last three years; no falling through the floor or walking through walls |
| Private | Repo is private; the site sits behind Access |

**Pitfalls**

1. **Assuming the site is on Pages when it is a Worker serving static assets.** Cloudflare Web Analytics auto-injection then does nothing. Add the beacon by hand.
2. **A sitemap of `llms.txt` and JSON files instead of pages, with every `lastmod` set to today.** Search engines learn nothing about real updates.
3. **One-liners in the wrong language.** If you target English search, cards, meta tags, JSON-LD and MCP output all need the English text.
4. **Pinging IndexNow before the key file is live.** Ship the key file first, then ping.
5. **Submitting a sitemap before Search Console is verified.** Verification needs one click from you. Do it early so the agent does not stall on it.
6. **"While I'm at it" purchases.** The agent registers a domain or turns on a paid plan. The brief forbids all purchases.
7. **Expecting free-plan email to reach anyone.** On the Workers free plan it only reaches verified addresses.
8. **Invites or free credits with no rate limit.** They get drained overnight. Have the monitoring loop running before launch.
9. **The building session reviewing its own security.** Always use a fresh context.
10. **A page leaking something it must not show.** Check text, structured data, image EXIF and map embeds, not just the visible copy.
11. **A daily script that only runs on your laptop.** Sleep or a restart breaks it. Install it as a proper scheduled job (launchd, cron or CI) and watch the time of the last success.
12. **A local service that assumes the machine is always on.** Turn off sleep and enable restart after power loss before you rely on it.
