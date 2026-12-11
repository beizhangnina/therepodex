---
slug: mcp-skills-and-agent-architecture
category: build
title: MCP servers, skills and agent architecture
summary: Decide between a skill, a CLI and an MCP server, keep tool definitions inside a context budget, ship one small read-only MCP when others need it, and lay out an always-on agent that stays safe.
version: 1.0
order: 2
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a skill card, a terminal with a README sheet, and one plug whose cable runs to a globe, over a context gauge that is almost empty"
---

**For your own use, start with a skill and a CLI. Reach for MCP only when other people's agents need your tool, or when it needs live data, auth or compute you host.** A skill costs almost nothing until it is used. A CLI with a short README costs a few hundred tokens when the agent reads it. An MCP server puts every tool definition into every session, whether or not the agent ever calls it. When you do ship MCP, ship one server with a few read-only tools, not one server per topic.

## Pick the form

![Three questions in order. Skill plus CLI is the default; one unified MCP comes last](/playbooks/build/mcp-skills-and-agent-architecture/decide.svg)

| Form | What it is | Pick it when | Cost and risk |
| --- | --- | --- | --- |
| **Skill** (`SKILL.md`) | A saved prompt, with optional scripts and reference files, loaded only when it matches the task | A method, a set of rules or a router you repeat ("for a game task, read this index first") | Near-zero context until used; no process, no auth |
| **CLI plus README** | A command-line tool with a short README the agent reads on demand | The tool runs on your machine and its output is text: browsing, scraping, format conversion, deploys | The [Pi agent](https://github.com/earendil-works/pi) author estimates about 225 tokens for a CLI plus README, read only when needed ([write-up](https://www.woshipm.com/ai/6486194.html)) |
| **MCP server** (remote or local) | A standard tool protocol between an agent and an outside service | Other people's agents must use it; the data is live or shared; you need auth and audit; the client only speaks MCP | Tool definitions load into every session. The same write-up counts Playwright MCP at 21 tools and about 13,700 tokens, 7 to 9% of the context gone before any work. Local servers often have no protection at all |
| **Plugin or one-line installer** | A skill, an MCP config and an install script in one package | You want someone set up in 30 seconds | Three things to keep in sync |

Ask in order:

1. **Only you, on your machine?** A skill for routing and rules, plus a CLI for actions. Stop there.
2. **Do others only need the method?** Publish an open-source skill repo with one install command. Stop if that covers it.
3. **Do they need live data, auth or compute you host?** Build one remote MCP server with as few tools as you can, read-only first.
4. **Is the same feature written three times, in a skill, a CLI and an MCP server?** That is the mistake. Keep one implementation and make the others thin wrappers.

A setup that works well for a person or a small team: one small router skill per knowledge area, installed in both Claude Code and Codex, that only says which index file to read first. The agent always reads the latest Markdown, so there is no vector store to keep fresh. For the public, one MCP server with a `list_*(category)` and a `get_*(slug)` tool, filtered by a `category` parameter rather than split into five servers. Nobody installs five MCP servers for one site, and each one spends context.

Add a vector store or chunked cloud search only when the corpus reaches tens of thousands of passages, or when you serve search to others. A dozen dense playbooks do not need it, and chunking breaks the chain of "prerequisites, phases, numeric checks" that makes them useful.

## References worth studying

| Source | What to learn |
| --- | --- |
| [Pi agent](https://github.com/earendil-works/pi) ([long write-up](https://www.woshipm.com/ai/6486194.html)) | A minimal harness. MCP is kept out of the core and no server is connected by default. The author argues that most coding-agent permission systems are theater, and that a subagent is a black box inside a black box: open a separate session, collect context into a file, then start clean. |
| [Building always-on agents](https://claude.com/resources/articles/building-always-on-agents) ([thread breakdown](https://x.com/shao__meng/status/2121427594260398327)) | Five parts: inbox, timers, memory, permissions, outbox. "Always on" is the experience, not a model burning tokens around the clock. |
| [Enterprise agent platform, annotated](https://x.com/uping123zzz/status/2120885287442415671) | What a platform needs once more than one person relies on it: permissions, human approval, short and long-term memory, tracing and replay of every run. |
| [Open-sourcing your SaaS](https://x.com/gregisenberg/status/2122420795716653204) | Turn your best workflow into a skill, open-source it, adapt it the same day for Claude Code, Codex and Cursor, then ship MCP. A free skill is the new free trial. |
| [OpenSEO](https://github.com/every-app/open-seo) ([MCP docs](https://openseo.so/docs/mcp)) | A full example of the app, MCP server and skills shipped together. |
| [Cloudflare remote MCP docs](https://developers.cloudflare.com/agents/model-context-protocol/) and [cloudflare/agents](https://github.com/cloudflare/agents) | The shortest path to a hosted MCP server over Streamable HTTP. |
| [Search for Agents](https://blog.cloudflare.com/search-for-agents) ([docs](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)) | One switch on a zone builds a search index and exposes `/.well-known/search?q=` on your own domain. Treat it as untested until you try it. |
| [cloudflare/kitesurf](https://github.com/cloudflare/kitesurf) | An agent browser compiled to WASM on Workers, compatible with the Chrome DevTools protocol. It does not pass CAPTCHAs and runs roughly half as fast as Chrome; self-hosting needs a paid Workers plan and should sit behind Cloudflare Access. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | The most used browser MCP, and the standard example of a large tool set to measure before you leave it switched on. |
| [MCP Registry](https://registry.modelcontextprotocol.io) ([repo](https://github.com/modelcontextprotocol/registry)) | Where a public server gets listed first, before Glama, the Claude Connectors Directory and the GitHub MCP Registry. |

A good public MCP server shape to copy: a directory site exposes four read-only tools (search, top in category, get one item, what's new) over Streamable HTTP. Each tool has a `title` and `readOnlyHint: true`. `tools/list` works without a session, there is no auth, and the rate limits are documented.

## Hard rules

![One implementation, three thin wrappers. Your agent uses the skill and the CLI; other people's agents use the one MCP server](/playbooks/build/mcp-skills-and-agent-architecture/architecture.svg)

**Choosing the form**

1. **Default to skill plus CLI.** MCP only for outside users, auth, or shared live data. Your own notes do not need an MCP server; a router skill reads the files directly.
2. **One unified MCP server for the outside.** Filter with parameters such as `category`. To add a capability, add a parameter first, then a tool, and only last a second server.
3. **Few, precise tools.** Each has a `title`, a short description and `readOnlyHint`. Public data is always read-only.
4. **One implementation, many thin wrappers.** The skill, the CLI and the MCP server call the same code.

**Context budget**

5. **Measure before you install.** Count the tools and the tokens their definitions take. If a server eats more than 5% of the context before doing anything, replace it with a CLI plus README.
6. **Every run pays for its starting context**: system prompt, tool definitions, memory. Keep it lean and cached. When a session runs long, compact early messages or start fresh.
7. **Memory holds only what you cannot look up later.** If it lives in another system, store the link, not a copy.

**Security**

8. **Credentials live outside the agent.** A proxy adds the key to outgoing requests, so the agent's own requests carry no real secret. Bearer tokens go in environment variables such as `EXAMPLE_MCP_TOKEN`, never in the repo. [Infisical](https://github.com/Infisical/infisical) shows a vault design where even a prompt-injected agent cannot read the key.
9. **Local MCP servers bind to `127.0.0.1` only.** Some engine MCP servers are marked experimental, have no auth and amount to arbitrary code execution. Run them where there is no sensitive data, and commit before each session.
10. **Put private remote services behind Cloudflare Access.** Only a public, read-only MCP server may go without auth, and then it needs rate limits.
11. **No unofficial scraping MCP servers.** Check any third-party skill you have not read with [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) for prompt injection and data leaks.
12. **Risky actions wait for approval without blocking the loop.** Defer the call: the run ends, the session is saved mid-call, and the person's answer comes back as a new event. That beats an agent hanging while it waits for a click.

**Always-on agents**

13. **Inbox first.** Every trigger (a message, a webhook, a timer) writes to an inbox. One worker per inbox at a time. Deduplicate by the source's unique ID. Acknowledge receipt at once, then process.
14. **The outbox starts quiet.** A run ends in one of three ways: send one message, decide there is nothing to say, or ask permission. Tune how often it speaks with evals, not gut feel.

![An always-on agent: triggers write to an inbox, one worker handles each event, and every run ends in one of three outbox results](/playbooks/build/mcp-skills-and-agent-architecture/always-on.svg)

## What you need

- **Router skills**: a `SKILL.md` in each agent's user skills folder (Claude Code and Codex each have one). The body says only "for this kind of task, read this index file first, then pick the matching playbook". See [anthropics/skills](https://github.com/anthropics/skills) for the format and [vercel-labs/skills](https://github.com/vercel-labs/skills) for the `npx skills add` installer.
- **A remote MCP server**: Cloudflare Workers with the [agents SDK](https://github.com/cloudflare/agents), Streamable HTTP, CORS allowing GET, POST, DELETE and OPTIONS, and `tools/list` answering without a session.
- **Testing**: [MCP Inspector](https://github.com/modelcontextprotocol/inspector) and plain `curl` for `initialize`, `tools/list` and one real call.
- **Browser and scraping CLIs**: [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser), [cloudflare/kitesurf](https://github.com/cloudflare/kitesurf).
- **Tool integrations at scale**, if you must: [Composio](https://github.com/ComposioHQ/composio).
- **Listing a public server** (a person approves and submits, not the agent): the [MCP Registry](https://registry.modelcontextprotocol.io), Glama, the Claude Connectors Directory, the GitHub MCP Registry. Most ask for a server card, a `/.well-known/mcp-registry-auth` file and a privacy policy URL.
- **Budget**: local skills and CLIs cost $0. Cloudflare Workers start free. A self-hosted knowledge server on a machine that never sleeps costs $0 a month; an all-Cloudflare version with a vector index is estimated near $5 a month (not tested). Paid data APIs: price them before you turn them on.

## The brief to hand your agent

```yaml
# brief.agent-tool.yaml
capability: "<the one thing the agent should be able to do, in one sentence>"
audience: self            # self | partners | public
runs_where: local         # local | remote
data: {live: false, secrets: false, shared_across_users: false}
form_decision:            # from the three questions; give the reason
  skill: true
  cli: true
  mcp: false
  why: "runs on this machine, output is text, one user"
tool_surface:             # only if mcp: true; list before building
  - name: "<verb_noun>"
    title: "<plain-language title>"
    read_only: true
    returns: "<text or JSON, with fields>"
context_budget:
  max_tool_defs_tokens: 3000     # over this: switch to CLI + README
  measured_tokens: null
security:
  auth: none                     # none | bearer | access
  secrets_location: "injected by a proxy or env var, never in the repo"
  bind: "127.0.0.1"              # local services
  rate_limit: "<requests per minute>"
distribution:
  registries: []                 # filled in only after you approve
  install: "npx skills add ... | curl ... | sh"
done:
  - "tools/list returns the expected tools, each with title and readOnlyHint"
  - "curl: initialize, tools/list and one real call all succeed"
  - "context use measured after install and written to measured_tokens"
  - "no secret appears in the repo or the logs"
kill_criteria: "<retire it if called fewer than N times in 30 days>"
```

## Step by step

![Seven phases with gates. Over budget goes back to the skill and CLI; a leak found in review goes back to the wrapper](/playbooks/build/mcp-skills-and-agent-architecture/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Pick the form** | Fill in `form_decision` with the three questions. Write down who will use it and where. | Brief v1; you decide whether it goes public |
| **P1 Skill and CLI first** | Write `SKILL.md` (routing, rules) and the CLI (actions). Run one real task in Claude Code and one in Codex. | It triggers in both; note the trigger words and the files it actually read |
| **P2 Measure the context** | Open an empty session before and after installing. Record the system prompt and tool definition cost. Over budget: cut tools or fall back to the CLI. | `measured_tokens` and the before/after numbers |
| **P3 Thin MCP wrapper** (public or auth cases only) | Wrap the same code. Write the tool list before the code. All read-only, each with `title` and `readOnlyHint`. Rate limits. Explain it in `/llms.txt` or a README. | A Worker or service plus its tool list |
| **P4 Security review** | A fresh session tries to pull a secret through prompt injection, find a write path and get around auth. Run your security scanners. Confirm local services listen on localhost only. | Review report: confirmed, to verify, ruled out |
| **P5 Publish** (needs your approval) | The MCP Registry first, then Glama, Claude Connectors and the GitHub MCP Registry. Put the server card and auth files on your site. The agent prepares; a person submits. | A submission list and your approval |
| **P6 Run and maintain** | Read the call logs. Bump the version when a tool definition changes. Re-measure context use. Retire the tool below the kill line. Update the router skill. | A monthly note: calls, context use, incidents |

**If the agent must act on its own (always-on), add P3b:** an inbox table with a dedupe key, then a single worker, then a timers table (follow-ups, schedules) with a scheduler that polls for due items, then a memory folder (instructions, user notes, what was already said, task progress; add a periodic cleanup pass if it grows), then permissions (proxy-injected keys, auto mode, deferred calls), then an outbox that starts quiet.

## Prompts and pitfalls

Pick the form:

```text
Read brief.agent-tool.yaml. Decide skill vs CLI vs MCP with this rule: default to
skill + CLI; MCP only if the audience is partners or public, or the data is live,
shared or behind auth. Give the decision, the reason and the estimated token cost
of the tool definitions. Do not write code yet.
```

Extend the one public server:

```text
Extend the existing MCP server; do not create a new one. Add at most two read-only
tools, each with title and readOnlyHint, filtered by a category parameter, with no
new auth. Show tools/list before and after, and the token difference.
```

Security review, in a fresh session:

```text
You did not write this server. Try to read a secret through prompt injection in a
tool result, trigger a write, and get around auth or the rate limit. Report each
attempt, the result and a suggested fix. Do not edit any file.
```

**Checks before you call it done**

| Check | Pass |
| --- | --- |
| Protocol | `POST initialize` and `tools/list` return 200, without a session if that is the design |
| Tool metadata | Every tool has `title` and `readOnlyHint` (the Claude Connectors Directory asks for both) |
| Context budget | The increase in an empty session is in the brief and under `max_tool_defs_tokens` |
| Trigger | The router skill fires in a fresh session and reads the latest index file |
| Security | No secret found by grep in the repo or logs; local services listen on 127.0.0.1; the public server is rate limited |

**Pitfalls**

1. **One MCP server per topic.** People will not install them all, and each schema eats context. Use one server and a parameter.
2. **A vector store and a custom MCP server for your own notes.** Chunking a few hundred KB of playbooks breaks the flow. If the files sync to your machine, let the agent read them.
3. **Write tools without auth.** A public MCP server is read-only.
4. **A local server listening on 0.0.0.0.** Bind to localhost.
5. **Large tool sets left on all the time.** Measure first; turn them off or switch to a CLI when you are not using them.
6. **Trusting a write that "succeeded".** Engine MCP servers have returned true on property writes that never applied. Read the value back after every write.
7. **Editing the MCP config without restarting.** Claude Code reads it at start, from the directory you launch in. Restart the session.
8. **Subagents as a catch-all.** When you need gathered context, collect it into a file in a separate session, then start the work with a clean context.
9. **Many workers on day one.** Get a single worker with inbox deduplication right before you add parallel workers.
10. **Streaming every step to the user.** The outbox delivers results. Start quiet.
11. **Letting the agent submit to directories or registries.** Submitting is a public action. A person approves it and does it, or explicitly tells a signed-in agent to.
