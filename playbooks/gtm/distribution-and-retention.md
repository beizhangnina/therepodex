---
slug: distribution-and-retention
category: gtm
title: Distribution, lifecycle email and retention
summary: Pick three channels and go deep, get the first 100 users, then turn sign-ups into active users with a ten-day welcome window, referral and churn work. A playbook to run with a coding agent.
version: 1.0
order: 4
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a signpost with three arms, small figures walking a path to an open shop, envelopes flying to a mailbox, a ten-day calendar with one day circled, and a dashed arrow looping back to the signpost"
---

**Go deep on three channels, get each new user to their first win inside ten days, and only then add referral and community.** Distribution and retention are one system: the channels bring people in, and lifecycle work decides whether they stay long enough to tell anyone. An agent is good at the slow parts (finding the threads where your users ask questions, drafting replies, keeping the weekly log, writing email drafts). You stay the one who posts, sends and signs up.

One honest warning before you start: lifecycle email is for people you already have. If your product has no accounts and no mailing list yet, skip the lifecycle half of this page and work on channels until it does.

## Decide by stage first

![Decide by stage before you pick channels. Each stage has one thing to do first and one thing to skip](/playbooks/gtm/distribution-and-retention/stage.svg)

| Stage | Symptom | Do first | Don't |
| --- | --- | --- | --- |
| **0 to 100 users** | Nobody knows you exist | Three channels, done deeply (a community such as Reddit, X, directories or SEO pages). Copy where competitors get their links. Find threads where people complain about the problem you solve. | Paid ads. A full email system. |
| **100 to 1,000** | People visit, few stay | Activation (the first moment of value). A welcome sequence. A "how did you hear about us?" question at sign-up. | Opening six channels at once. |
| **1,000 and up** | Word of mouth starts, and so do leaks | Referral or affiliate program, community, churn prevention (cancel flow, health score, failed-payment recovery). | Chasing new users while ignoring retention. |
| **Any stage** | Agents can call your product | Open source, an MCP server and machine-readable discovery files are distribution in their own right. | Paying for an "official" badge. |

### Which channels

| Channel | Fits | How to work it |
| --- | --- | --- |
| **Reddit** | Products people research before buying; long-tail search traffic | Warm the account up for one to three weeks (30 to 50 karma). Keep four or five purely helpful comments for every one that mentions your product. No links in comments. Attribute by asking new users where they found you. |
| **Open source on GitHub** | Developer tools and agent tools | Make the README's first screen say what it does and for whom. Plan a launch week for stars: a write-up, and a list of the channels competitors launched on. A free skill or CLI is the new free trial; sell hosting, data or support. |
| **Directories and SEO pages** | Clear search intent | One page per feature, one comparison page per competitor, programmatic pages where the data supports them. |
| **Creators and UGC** | Visual products, short video | Start with three to five small creators on a small fixed fee plus a performance bonus. Scale only what converts. |
| **Discord or Telegram community** | Filtering early power users | A second stop after open source or Reddit, not a channel on its own. |
| **Weekly newsletter** | Products with a steady flow of content | One email a week on a fixed day. First readers come from your site and your social posts. |

## References worth studying

| Source | What to learn |
| --- | --- |
| [askOkara, ten tactics for the first 100 users](https://x.com/askOkara/status/2109962352695431603) | List on every relevant directory, work your network, reply to complaint threads on Reddit, pay small UGC creators, go where your ideal customer already is, copy competitors' backlinks, post demo videos, follow weekly X trends, build in public three or four times a day, and leave useful replies under viral posts. |
| [askOkara, Reddit without getting banned](https://x.com/askOkara/status/2078039416233500934) | Pick subreddits of 10,000 to 50,000 members, warm the account, keep a 4 or 5 to 1 ratio of help to mentions, never link in comments, and attribute through a source question, branded search growth and referrer data. |
| [askOkara, from zero to 300,000 monthly visitors](https://x.com/askOkara/status/2079843634686631948) | Three channels, a defined content type per channel, ship and post often, one SEO page per feature, comparison pages, paid creators, and a review every 30 to 60 days. |
| [JRNY PPL, the 10-day window](https://scalingcrm.substack.com/p/lifecycle-signal-the-10-day-window) | The first ten days after sign-up matter most. Touch new users often in week one, but watch clicks and complaints so you don't burn your sending domain. Credit an SMS only if the conversion happens within about 12 hours. |
| [JRNY PPL, the distance between knowing and doing](https://scalingcrm.substack.com/p/the-distance-between-knowing-and) | Activation is a user reaching value, not finishing a product tour. Measure experiments all the way to activation, payment and retention. |
| [Elena Verna, how Lovable grew so fast](https://www.elenaverna.com/p/how-did-lovable-grow-so-fast) | A framework of seven parts (product, a culture of trust, shipping speed, AI automation, a small team, personal social presence, big bets). Word of mouth for an AI product only keeps going if you keep shipping things worth talking about. Use it to spot the missing part, not as a checklist. |
| [Greg Isenberg on open-sourcing your SaaS](https://x.com/gregisenberg/status/2122420795716653204) | A free skill does the job once; the paid product does it every week. Every new skill is a launch. One install puts your name inside someone's agent. |
| [Postiz](https://github.com/gitroomhq/postiz-app) | An open-source social scheduler that pairs open-source acquisition with a CLI sold to agents and programmatic SEO. Revenue figures for it circulate from third-party leaderboards and are not verified; borrow the method, not the number. |
| [marketingskills by Corey Haines](https://github.com/coreyhaines31/marketingskills) | Ready-made agent skills for this work: `emails`, `onboarding`, `community-marketing`, `referrals`, `churn-prevention`, `signup`, `attribution`. Each starts from a product marketing context file and asks for what is missing. |

## Hard rules

![The channel loop: pick three, run weekly, attribute, review every 30 to 60 days, keep what works and cut the rest](/playbooks/gtm/distribution-and-retention/channel-loop.svg)

1. **No lifecycle system before there are users.** Email tooling serves people you already have. Find them first.
2. **Three channels at most.** Review every 30 to 60 days and cut the one that brought nobody.
3. **On Reddit, warm up before you mention anything.** One to three weeks and 30 to 50 karma. Four or five helpful comments for every product mention. No links in comments, except in threads that explicitly ask people to share what they built. Read each subreddit's self-promotion rules.
4. **Attribute with a question.** Ask "how did you hear about us?" at sign-up or first contact. Back it up with branded search queries in Search Console and referrers in your analytics (look for reddit, chatgpt, perplexity). Always state the sample size.
5. **Define activation as one concrete action.** For example "the user runs a first search and opens a result" or "an agent calls your MCP tool for the first time". Never use tour completion rate as activation.
6. **Ten-day welcome window, three or more touches, with brakes.** Every email has an unsubscribe link and a frequency cap. Set a complaint and unsubscribe threshold; above it, send less. Aggressive sequences burn your sending domain and raise churn.
7. **Short attribution windows for SMS and push.** Do not let a message take credit for a conversion 30 days later. If nothing happens within about 12 hours, it did not convert.
8. **Referral needs a product people already share.** First ask: what is the current referral rate, is there organic word of mouth, what incentive makes sense? No natural word of mouth, no referral program yet.
9. **Incentives attract abuse.** Before launching invites, free credits or free trials, add rate limits and anomaly alerts.
10. **Decide the business model before you open source.** What the free part does, and what you sell (hosting, data, support).
11. **Every outward action needs a human.** Creating accounts, sending email, cold outreach, posting, paid promotion: the agent drafts, you approve and send.
12. **Respect where the relationship lives.** If customers reach you through a marketplace or a third-party platform, don't collect their emails for marketing unless they clearly opted in.

## What you need

- **Acquisition**: a Reddit account you warm up yourself; a GitHub repo with a clear README; Google Search Console and an analytics tool such as GA4; a source question in your sign-up or first-contact form.
- **Open-source distribution**: a LICENSE file, a strong README first screen, star tracking with [star-history](https://github.com/star-history/star-history) or [OSS Insight](https://github.com/pingcap/ossinsight), and an MCP server plus an `llms.txt` file so agents can find you.
- **Lifecycle, once you have users**: an email tool. [listmonk](https://github.com/knadh/listmonk) is a self-hosted open-source newsletter and list manager; [Resend](https://github.com/resend/resend-node) is an email API with a Node SDK. You also need behavior data for segments, three to five welcome email drafts, and a cancel and save page.
- **Referral and affiliate, once you have word of mouth**: read the `referrals` skill in [marketingskills](https://github.com/coreyhaines31/marketingskills) first; price any tool before you turn it on.
- **Agent skills**: [marketingskills](https://github.com/coreyhaines31/marketingskills) for email sequences, onboarding, community, referral and churn.
- **Budget**: the channel work is $0. Price email, referral and creator spend before you approve it.

## The brief to hand your agent

```yaml
# brief.distribution.yaml
product: "<name>"
stage: 0-100            # 0-100 | 100-1000 | 1000+
icp: "<who the first users are and where they already talk>"
channels: ["<at most 3>"]
activation_event: "<one concrete action, e.g. first search with a result opened>"
attribution:
  signup_question: "How did you hear about us?"
  sources_to_watch: ["branded queries in Search Console", "analytics referrers: reddit, chatgpt, perplexity"]
reddit:
  enabled: false
  subs: ["<relevant subreddits of 10k to 50k members>"]
  account_warmup: "1-3 weeks, 30-50 karma; 4-5 helpful comments per mention"
  links_in_comments: false
open_source:
  license: "MIT"         # MIT | Apache-2.0
  readme_first_screen: "<what it does and who it is for>"
  business_model: "<what is free, what is paid>"
lifecycle:
  enabled: false          # true only once you have accounts or a mailing list
  welcome: {days: 10, touches: "3+", unsubscribe: true, complaint_alarm: true}
  segments: ["quiet", "activity dropping", "high intent"]
  referral: {enabled: false}
  churn: {cancel_flow: false, health_score: false}
constraints:
  - "no marketing email to people who did not opt in"
  - "every outward action is approved by a human"
done:
  - evidence: "one log line per channel action: date, action, visits or sign-ups it brought"
  - evidence: "source survey breakdown, with sample size"
  - evidence: "activation rate: people who did the activation event / sign-ups"
kill_criteria: "cut any channel that brought no users in 30 to 60 days"
```

## Step by step

![Seven phases, each with a gate. Review loops back to picking channels; no signal in attribution loops back to running](/playbooks/gtm/distribution-and-retention/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Stage and channels** | Decide the stage. Pick at most three channels. Write down the activation event. | `brief.distribution.yaml`, approved by you |
| **P1 Channel materials** | Reddit: choose three to five subreddits, read their rules, write a warm-up plan. Open source: README first screen, a launch write-up draft, a list of channels competitors launched on. Creators: list three to five candidates (list only, no contact). | A materials pack; nothing goes out until you approve it |
| **P2 Run, every week** | Helpful Reddit comments, the week's social posts, directory submissions and SEO pages. Log every action. | Weekly log: date, channel, action, result |
| **P3 Attribute** | Source question at sign-up, branded queries, analytics referrers. Sum it up once a week. | A source table with sample sizes |
| **P4 Activate** (once you have users) | Map the path from sign-up to first value and cut steps that don't help. Draft a ten-day welcome sequence of three to five emails. | Activation path, sequence drafts; nothing is sent until you approve |
| **P5 Retain and refer** (once there is word of mouth) | Behavior segments, a cancel and save flow, a referral or affiliate program (priced first), community as the second stop after open source. | A one-page plan for each; rate limits and abuse checks before launch |
| **P6 Review** | Every 30 to 60 days: keep or cut each channel, check activation and retention numbers, write down what you learned. | One changelog line and an updated brief |

![P4 in detail: four emails across ten days aimed at one activation event, with unsubscribe, a frequency cap and a complaint alarm on all of them](/playbooks/gtm/distribution-and-retention/welcome-window.svg)

## Prompts and pitfalls

Each prompt prepares work; none of them posts, signs up or sends.

```text
# Channel plan (plan only)
Read brief.distribution.yaml. Pick at most 3 channels for stage <stage> and justify each with a cited source.
For each: the first 7 days of actions, what it costs, what I must approve, and one number that tells us
to keep or kill it after 30 days. Do not post, sign up or contact anyone.
```

```text
# Reddit plan (prepare only)
List 5 subreddits of 10k to 50k members where <icp> asks questions. For each: the self-promotion rule,
the 3 most common question types, and a 2-week warm-up plan (10 to 15 genuinely helpful comments,
30 to 50 karma before any product mention). No links in comments. Drafts only.
```

```text
# Ten-day welcome sequence (drafts, do not send)
The activation event is "<event>". Draft 4 emails over days 0 to 10 that move a new user to that event.
Each email has one job, one call to action and plain language. Include an unsubscribe link, a complaint-rate
threshold I can set, and what to cut first if complaints rise. Output drafts only.
```

**Checks before you call it done**

| Check | Pass |
| --- | --- |
| Channels | Three or fewer, each with a keep-or-kill number for 30 to 60 days |
| Reddit | First mention only after 1 to 3 weeks and 30 to 50 karma; 4 or 5 to 1; no links in comments |
| Attribution | Source question at sign-up; sample size stated |
| Activation | One concrete action with a current activation rate |
| Welcome sequence | Three or more touches in ten days; unsubscribe and a complaint alarm |
| Safety | Rate limits and anomaly alerts on anything with an incentive |
| Approval | No outward action went out without a human approving it |

**Pitfalls**

1. **Building an email system before you have anyone to email.** Find people first.
2. **Spreading across every channel.** Three at most, then review and cut.
3. **Posting your product from a brand-new account.** Reddit will ban it. Warming the account up is the step most people skip.
4. **Links in comments.** Easy to get removed or banned. Ask new users where they found you instead.
5. **Tour completion as activation.** A finished product tour does not mean the user got value.
6. **A frequent welcome sequence nobody watches.** It burns the sending domain and pushes people to leave.
7. **One 30-day attribution window for everything.** SMS and push get credit only for fast conversions.
8. **A referral program with no word of mouth behind it.** Find the people who already recommend you first.
9. **Open source with no business model.** Decide what you sell before you publish.
10. **Copying someone's revenue number as your target.** Numbers from third-party leaderboards are snapshots and often unverified. Take the method.
11. **Treating a growth framework as a to-do list.** The seven-part framework above helps you see which part is missing; it doesn't give you steps.
12. **Marketing to people who only reached you through someone else's platform.** Without a clear opt-in, keep the conversation where it started.
