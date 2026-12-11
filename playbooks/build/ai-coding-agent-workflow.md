---
slug: ai-coding-agent-workflow
category: build
title: "Working with AI coding agents: spec, plan, verify, ship"
summary: A step-by-step method for shipping with Claude Code or Codex. Write a five-line brief, define done as checks you can rerun, commit in small steps, and have a fresh session review the work.
version: 1.0
order: 1
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a short brief card, a terminal with a red check turning green, a row of small commits, and a magnifier held over the green check"
---

**The bottleneck is no longer writing code. It is knowing you are right.** A coding agent will produce more code than you can read. So the workflow is not about better prompts. It is about big goals, hard checks, and small steps you can undo. Hand this page to Claude Code or Codex along with your brief, and hold it to the gates below.

## Pick a workflow

![Pick the workflow by the size of the job. A single session is the default](/playbooks/build/ai-coding-agent-workflow/workflow-choice.svg)

| Workflow | When | How it works | Evidence |
| --- | --- | --- | --- |
| **A. Five-line brief, one session** (default) | One feature, one bug, one small page | The brief fixes the scope. The agent restates the goal in plain words before it touches code. Every commit comes with the command it ran and the output. | Prompting advice from [poteto](https://x.com/suoha_ai/status/2127087567157841982) |
| **B. gstack: Think, Plan, Build, Review, Test, Ship** | Several features or branches in parallel | Roles written as Markdown slash commands: one that sends the request back to be rethought, a staff-engineer style `/review`, and a `/qa` that clicks through a real browser, fixes what it finds and adds a regression test. The author reports going from 6 to 12 parallel agents once `/qa` existed (his claim, not verified). | [garrytan/gstack](https://github.com/garrytan/gstack), [breakdown](https://x.com/tvytlx/status/2034480427759792570) |
| **C. Four roles plus `QUEUE.md`** | Large jobs, or an unattended overnight run | A director plans and reviews but never edits; a builder writes; a specialist handles assets or UI; a tester reports and never fixes. Every queue item has one numeric check. A person approves screenshots at each look gate. | [0xKense1, Unreal workflow](https://x.com/0xKense1/status/2121711055118213154), [Unity workflow](https://x.com/0xKense1/status/2112557260375298530) |
| **D. Minimal harness** | You need determinism: tools, prompts and behavior must not shift between releases | Four tools (read, write, edit, bash) and a system prompt reported at under about 1,000 tokens, against more than 10,000 for a full-featured agent. | [Pi](https://github.com/earendil-works/pi) |
| **E. Two models, one task** | Important work where neither agent clearly leads | Give the same task to Claude Code and Codex, keep the better result. You can also call Codex from inside Claude Code for an outside review. | [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) |
| **F. Small, narrow loops** | Operations: monitoring, cleanup, security sweeps | Each loop does one small thing. A dozen small loops back each other up. Do not hand product or growth judgment to a loop. | |
| **G. Cloud sandbox** | Small front-end changes and bug fixes you don't want to run locally | The pull request carries a sandbox link anyone can click and test. | |

Default: A. Move to C for parallel or overnight work. If the job has a UI, get a design comp approved before any UI code (see the hard rules).

## References worth studying

| Source | What to learn |
| --- | --- |
| [Addy Osmani, *Your ambition is your agent's bottleneck*](https://x.com/addyosmani/status/2128026328871952420) | Set goals 10 to 100 times larger than feels reasonable; both you and the model underrate the model. The real limits are verifying, deciding and cutting. Keep an `IMPOSSIBLE.md` of failed tasks. Watch three numbers. |
| [Addy Osmani, *Critical thinking when agents do the work*](https://x.com/addyosmani/status/2117512471930167377) | Treat verification as a habit: decide what "verified" means before you start, ask what each green check proves and what it does not, use a fresh-context sub-agent to critique, and finish by asking what was missed. |
| [Addy Osmani, *Good writing, with or without an agent*](https://x.com/addyosmani/status/2130198795678015606) | How to write briefs, READMEs and PR descriptions that are useful, clear and in your own voice. |
| [Garry Tan, gstack](https://github.com/garrytan/gstack) ([breakdown](https://x.com/tvytlx/status/2034480427759792570)) | A fixed process for many agents at once. Without one, ten agents just make ten separate messes. |
| [poteto's prompting tips](https://x.com/suoha_ai/status/2127087567157841982) | Wild goals; quick patches are harmful; restate first; let the AI interview you; let tasks go deep; run bare before you add structure. |
| [poteto, *Automate anything*](https://x.com/poteto/status/2123159537016533493) | Goal plus process; confirm by restating; have the agent ask you questions; revise the process against the goal; tie data together with one shared ID. |
| [poteto.fyi](https://poteto.fyi/) ([shared here](https://x.com/boss_leo_liu/status/2130583850753601869)) | A handbook of fixes by symptom, a short list of principles to name when an agent drifts, an overnight-run contract, and an audit that turns agent-facing prose into code, types, lints and tests. |
| [mattpocock/skills](https://github.com/mattpocock/skills) ([post](https://x.com/themianoo/status/2122293999096779181)) | `grill-me`: the agent questions your requirements one by one before any work starts. |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) ([post](https://x.com/akshay_pachaar/status/2043374229199151351)) | A ready-made rule set that keeps coding agents from common mistakes. |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) ([post](https://x.com/gittrend0x/status/2122487437200970173)) | Quality checks for skills: deterministic checks that need no API key, then a run with and without the skill to compare. |
| [kyy-logs/code-review-gate-skill](https://github.com/kyy-logs/code-review-gate-skill) ([post](https://x.com/GitTrend0x/status/2119392023291523423)) | An auditable code review: four probes and a JSON gate. |
| [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) ([list](https://x.com/0x_kern/status/2131021068747841637)) | Call Codex from Claude Code for an outside review, an adversarial review, or a delegated task. |
| [Aaryan1524/Visualize](https://github.com/Aaryan1524/Visualize) ([post](https://x.com/fhwofjow51260/status/2129189223148421129)) | A verification example: the model under test has tests, runs in headless Chrome, and two independent reviewers check it. |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) ([post](https://x.com/mingzi206/status/2124437302068011026)) | Optimize only the slowest 5%, replay real calls to prove the output is unchanged, keep a one-step rollback. The headline speedup is the project's own benchmark, not verified. |
| [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) ([post](https://x.com/tom_doerr/status/2121290353730883747)) | Learn harness engineering by building: environment, state, verification, control. |
| [Guillermo Flor, *The Agent Builder's Playbook*](https://www.productmarketfit.tech/p/the-agent-builders-playbook-8-lessons) | From the free preview: a gather, act, verify loop; filter work by how easy it is to verify and to reverse; read the transcripts every time; treat code as disposable. |
| [Claude Code in Action](https://anthropic.skilljar.com/claude-code-in-action) | The official starter course. |

## Hard rules

![The verify loop: write a failing check, build until it passes, ask what the green proves, then send it to a fresh reviewer. Two failed fixes means revert](/playbooks/build/ai-coding-agent-workflow/verify-loop.svg)

1. **Brief before code.** Five lines: who it is for, what it does, **what it will not do**, what done means, and the risks. The scope is fixed; the agent does not add features on its own.
2. **Restate, then act.** Before any work, ask the agent to explain your goal and its plan in plain English and to wait for your confirmation. The most common rework comes from a goal it misread.
3. **Big goals, loose steps.** Give a large goal, guardrails and a clear done, then let real checks decide. Don't cut the work into intern-sized pieces. Don't ask for "the smallest or fastest change": quick patches become the template the next agent copies.
4. **Done is a check you can run.** Decide what "verified" means before you start, or you will explain away any result afterwards. Done ends in passing tests, a screenshot, a log or a trace. When the agent says it is finished, **read the commands it ran and their output before its summary.**
5. **Question every green.** A test can be as wrong as the code and still pass. For each green check ask: what does this prove, and what does it not? If you can't say what it would miss, do a real review.
6. **The writer does not grade the work.** Review and QA run in a fresh session or sub-agent. The tester reports and does not fix. End with "did I miss anything?"
7. **One step, one commit.** Commit before each task. If the same fix fails twice, revert to the last commit, shrink the problem and ask again.
8. **UI: comp first.** For anything with an interface, make a design comp (for example in [Open Design](https://github.com/nexu-io/open-design)), get it approved, and only then write UI code. Git history should show that order.
9. **Every experiment has a keep metric and a kill date.** For example: if weekly active use is under 15% after 30 days, cut it. On the date, the default is to cut.
10. **Keep a record of failures.** An `IMPOSSIBLE.md` in the repo lists tasks the agent failed, with the prompt, context and the check that did not pass. Rerun it when a new model ships.
11. **Pin versions.** Agent CLIs change their system prompts and tools between releases; what worked in the morning can break by afternoon. Pin the CLI version and run a regression task before you upgrade.
12. **Least privilege.** Don't skip permission prompts while experimental plugins are loaded. Bind MCP servers to localhost. Keep secrets outside the agent's environment.
13. **When the agent drifts, name the principle. The second time, encode it.** One line such as "prove it works" or "fix the root cause" beats rewriting a long prompt. If you say the same correction twice, turn it into a lint, a type, a test or a script, not more Markdown.

![Who does what: you decide and approve, the builder writes, a fresh session reviews and only reports](/playbooks/build/ai-coding-agent-workflow/roles.svg)

## What you need

- **An agent**: Claude Code (`npm install -g @anthropic-ai/claude-code`, then `claude login`, and check with `claude --version`) and the Codex CLI (`@openai/codex`). Use the subscription you already have.
- **Skills, optional**: run bare first and add a skill only when the same mistake repeats. Candidates: [mattpocock/skills](https://github.com/mattpocock/skills) (`grill-me`), [garrytan/gstack](https://github.com/garrytan/gstack), [anthropics/skills](https://github.com/anthropics/skills), [obra/superpowers](https://github.com/obra/superpowers), [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files), [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem).
- **Verification tools**: `git`, the project's own test and build commands, `curl`, a headless browser for screenshots such as [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser), and [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) for skills you write.
- **Security review**: [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) (maps the project, splits the hunt across agents, hands each finding to a fresh agent to refute, and sorts results into confirmed, needs checking and ruled out) and [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review).
- **UI comps**: [Open Design](https://github.com/nexu-io/open-design), driven by the agent you already use.
- **Budget**: no extra cost beyond your agent subscription. Price any cloud sandbox, API or credit-based tool before you turn it on.

## The brief to hand your agent

```yaml
# brief.build.yaml  (the five-line brief, expanded; one line per field is enough)
project: "<name>"
for_whom: "<the first user: you, a small team, other developers and their agents>"
what: "<what it does, one sentence>"
not_doing:
  - "<out of scope: accounts, comments, payments, detail pages ...>"
done:                         # every item must be a check you can rerun
  - cmd: "npm run build"                      # exit code 0
  - cmd: "curl -sI https://<your-domain> | head -1"   # HTTP 200
  - metric: "<a number: frame rate, response time, search result in under 10 s>"
  - evidence: "<screenshot or log path>"
risks: ["<outside dependencies, permissions, cost>"]
ui:
  needs_comp: true            # if true, step one is a design comp; no UI code before approval
  comp_approved: false
agent:
  primary: "claude-code"      # claude-code | codex | both
  roles: [director, builder, tester]   # only for large jobs
  pinned_version: "<CLI version>"
workflow: A                   # A single session | B gstack | C four roles + QUEUE.md
kill_criteria: "<keep metric + kill date>"
rollback: "commit before each task; revert after two failed fixes"
secrets: "outside the agent environment; never in the repo"
```

## Step by step

![Seven phases, each with a gate. Review findings go back to the build; a failed acceptance goes back to the plan](/playbooks/build/ai-coding-agent-workflow/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Align** | Write the five-line brief. Have the agent restate the goal and process in plain words. Fill gaps with `grill-me`, or ask it to interview you one question at a time. Estimate the time, divide by 30, and list what would have to be true to go that fast. | `brief.build.yaml` v1; you decide what is in and out |
| **P1 Spec and plan** | The director writes `PLAN.md`: each task has an owner, the files it may touch and **one numeric check**. For UI work, get the comp approved first. For large jobs, write `QUEUE.md`. | `PLAN.md`, plus the comp approval if there is a UI |
| **P2 Checks first** | Write the checks before the fix: a test that reproduces the bug, a smoke script, a screenshot script, a `curl` check. Show it failing. | One red check |
| **P3 Build in small steps** | One task at a time. Commit before each. Paste the command and output when done. Two failed fixes: revert and shrink. | A series of small commits, each with its check output |
| **P4 Independent review and QA** | In a fresh session or sub-agent: review for bugs that pass CI but break production; click through in a real browser; run a security audit for anything exposed; ask what was missed. | A review report: confirmed, needs checking, ruled out |
| **P5 Accept against done** | Go through the brief's `done` list item by item. Look at the final result and the UI yourself. If anything fails, send it back with the evidence. | A checklist: pass or fail per item, with evidence |
| **P6 Ship and review** | Rerun the checks against the live deploy. Set the kill date. Add failed tasks to `IMPOSSIBLE.md`. If a mistake repeated, encode it as a skill, rule or test. | A release note plus three numbers (below) |

**Overnight runs (workflow C).** Give the agent a goal such as: every item in `QUEUE.md` is ticked and committed, or stop after 40 turns. For each item: tick it, commit, write a five-line status, and start the next one in the same turn. Make heavy tasks resumable scripts. Stop at every look gate and wait for a person to approve the screenshot.

![An overnight run: the agent takes items from QUEUE.md, checks and commits each one, and stops at look gates for a person](/playbooks/build/ai-coding-agent-workflow/overnight-queue.svg)

**Three numbers to watch** (from Addy Osmani): how often work is redone or reverted, the time from having evidence to making a decision, and whether expired experiments were cut on time.

### Examples of checks that count as done

| Kind | Example |
| --- | --- |
| Live | `curl -sI https://<your-domain>` returns 200 with valid TLS; `/llms.txt` and `/sitemap.xml` load |
| Freshness | A new record appears on the site within 24 hours, in the next successful deploy |
| Experience | Searching a known name shows the first matching card in under 10 seconds; target under 100 ms |
| Design order | No UI code in git history older than the comp approval |
| Performance | A steady 30 fps or more on a tablet from the last three years |
| Team health | Redo and revert rate; evidence-to-decision time; experiments cut on schedule |

## Prompts and pitfalls

Short prompt patterns. Write them in your own words; the point is what each one asks for.

```text
# Restate (before any work)
Explain my goal and your planned process back to me in plain English so I can
correct it. Do not start working yet.
```

```text
# Reverse interview (when you can't say it clearly yet)
Interview me about how I make decisions, where my information comes from, how I
check the work and when you should ask me for help. One question at a time,
then walk me through a few examples.
```

```text
# Big goal, hard checks
Read brief.build.yaml. Goal: <big goal>. Don't script the steps; you own the plan.
Done is the `done:` list, and every item must be a command I can rerun.
Write the failing check first and show it red, then implement.
Commit before each task. If a fix fails twice, revert to the last commit and
shrink the problem. Paste the command and its output, not a summary.
```

```text
# Review (fresh session, report only)
You did not write this code. Review the diff for bugs that pass CI but break
production. For each finding: file:line, how to reproduce, severity.
Then list what the existing checks would not catch. Do not edit files.
```

```text
# Wrap-up
Did I miss anything? List what is unverified and what each green check does not prove.
```

```text
# Prove it
Prove it works with real output, not the build log. In your reply, name each
principle behind a decision and the specific choice it changed.
```

```text
# Overnight contract
I'm away until morning. Do <task> in a fresh worktree off <base branch>.
Done means <checks>. Keep a decision log. Commit without asking.
Loop until done. If you are truly stuck after a few hours, stop and write up why.
```

```text
# Clean up agent-facing text (when AGENTS.md and skills keep growing)
Audit the prose written for agents in this repo (AGENTS.md, skills, rules, spec
docs). Replace as much as you can with code, types, lints and tests, then show
with real runs which remaining text actually earns its place in context.
```

**Pitfalls**

1. **Giving the agent only small tasks, then deciding it is only good at small tasks.** The tasks you give set the ceiling you can discover.
2. **Asking for the smallest or fastest change.** You get bandage code, and the next agent copies it.
3. **Treating green as the answer.** A wrong test passes a wrong implementation. Define "verified" before you start.
4. **Reading only the agent's summary.** Read the commands and outputs first.
5. **Letting the writing session review itself.** Use a fresh context.
6. **"Build the whole thing" in one go, with no commits.** When it breaks there is nowhere to roll back to.
7. **Too much scaffolding.** Most features of a large harness go unused, and its prompts change every release. Run bare, and add structure only for repeated mistakes.
8. **Loops making product or growth calls.** Loops suit small, well-defined jobs such as operations and security.
9. **UI code with no comp.** Redesigning in code costs more than drawing first.
10. **Experiments with no end date.** Without a kill date nothing gets cut.
11. **Skipping permission prompts in a session with experimental MCP servers loaded.**
12. **Unverified numbers written down as fact.** A project's own benchmark or an author's self-reported figure is a claim until you check it.
13. **Opening with your own root-cause guess.** It narrows where the agent looks. Have it restate the problem first, then share your hunch.
14. **Spending tokens on abstract adversarial reviews.** Paper reviews invent risks that aren't there. Spend those tokens on real runs and real verification instead.
