---
slug: meng-to-skills-and-threeui
category: game
title: Building games with Meng To's skills, ThreeUI and MCP
summary: "A guide to three related resources for agent-built web games: the open MengTo/Skills repo for method, ThreeUI templates for the look, and the DesignCode MCP for the original lessons. What each does and how to combine them."
version: 1.0
order: 5
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a drawer of skill cards, a monitor showing a three.js scene with a figure and health bars, a lesson book with a plug, and a scorecard whose bars climb to a rust target line"
---

**Three resources from one designer, three different jobs.** Meng To has published a lot of material on building three.js games with coding agents. It comes in three forms that are easy to confuse. [MengTo/Skills](https://github.com/MengTo/Skills) is an open repo of agent skills: the *method* for each game system. [ThreeUI](https://threeui.com) is a library of three.js templates and components: the *look* to aim for. The [DesignCode MCP](https://designcode.io/mcp) lets an agent search and read DesignCode course material: the *lessons and prompts* behind a technique. This playbook is a cross-cutting guide. Use it with the genre playbooks, not instead of them.

## Pick the right resource

![Match the resource to what you need right now. The open skills repo is the default starting point](/playbooks/game/meng-to-skills-and-threeui/decision.svg)

| Resource | What it is | What it is not | Access |
| --- | --- | --- | --- |
| **[MengTo/Skills](https://github.com/MengTo/Skills)** (default) | Agent skills, one `SKILL.md` per task, that you hand to Claude Code, Codex or Cursor. Folders for `game-development`, `game-combat`, `3d`, `workflow` and more. | A game engine or an asset pack. | Open source, MIT |
| **[ThreeUI](https://threeui.com)** | three.js templates, full landing pages, backgrounds, hero sections and scene variants. A free Community subset is published as [MengTo/threeui](https://github.com/MengTo/threeui) and the npm package `@designcodeio/threeui`. | Game logic. It shows how a finished scene looks and is lit. | Community items under MIT; other items are a separate paid tier (check each item's label on the site) |
| **[DesignCode MCP](https://designcode.io/mcp)** | A remote MCP server that searches the DesignCode library and reads lesson notes, transcripts, course prompts, shared source and webinar notes, with links back to each source. | A generator. It does not make models, shaders or games. | Needs a DesignCode access key; see the MCP page for which accounts include it |

Default: start from the skills repo, which is free and covers most of what you can execute. Use a ThreeUI template as the visual anchor. Add the MCP when you want the original lesson behind a technique and you have access.

## What each one gives you

### MengTo/Skills: the method

The README describes the repo as skills open-sourced from his landing pages, games and films, meant to be handed to an agent as a linked `SKILL.md`. The game folders as of December 2026:

| Job | Skills (in `agent-skills/game-development/` unless noted) | What they insist on |
| --- | --- | --- |
| A whole vertical slice | `build-isometric-arpg` | One complete playable loop first: title, character select, movement, one fight, reward, progression, continue. |
| Combat verbs | `design-action-combat` | Every action specifies windup, active frames, recovery, cancel rules, cost, hit shape, damage, cooldown and feedback. Collision events settle hits. |
| Encounters | `design-game-encounters` | An encounter is a decision, not a monster count. Add one pressure source at a time. |
| Enemies | `build-threejs-enemy-systems`, `build-game-monster-system`, `tune-enemy-ai` | A content contract per enemy; skeleton, sockets, colliders and LOD kept consistent; perception, intent and spacing. |
| Camera | `build-game-camera-controls` | Lock-on, occlusion and shake are temporary modifiers on top of a base camera. |
| Levels | `author-game-levels`, `build-game-map-editor` | Keep collision, navigation and visuals as separate layers. Every light has a source. |
| Driving and cities | `build-japanese-driving-towns`, `model-procedural-3d-cars`, `build-custom-car-garages`, `build-retrofuturistic-3d-worlds` | Plan the route before the facades; build cars from measured cross-sections; build the city around a drivable route. |
| First person | `build-first-person-spellblade`, `build-wayfinder-hud` | Sword hand and casting hand; compass, portrait and skill slots. |
| Life sim | `build-game-farming`, `build-game-fishing`, `build-game-cooking` | Each ships a small JavaScript example with tests. |
| Building | `site-3d-game-structures`, `animate-3d-construction`, `texture-3d-game-landscapes` | Modular houses fitted to terrain; staged construction; blended slope, shore and snow materials. |
| UI | `design-glass-game-hud`, `build-3d-character-selector`, `build-game-inventory` | A HUD that stays readable over a moving scene; atomic inventory and saves. |
| Characters | `character-turnaround-sheet`, `image-to-3d-character`, `image-to-rigged-character`, `game-dev-character-model`, `build-rigged-game-assets` | Turnaround sheet first, then image-to-3D, rigging and idle. Concept art in A-pose. |
| Asset choice | `build-hybrid-game-assets` | Choose imported, procedural, generated or 2D per asset, and record source, scale, sockets and budget. |
| Feedback | `create-game-vfx`, `build-game-audio-feedback`, `author-game-foley` | Readable, capped, pooled, and respects reduced-motion settings. |
| Quality and release | `optimize-threejs-games`, `build-mobile-threejs-games`, `test-playable-web-games`, `ship-web-games`, `build-game-changelog` | Measure before optimizing; mobile is first class; deterministic tests plus a real browser; ship an exact commit and read the live build back. |
| Combat polish (`game-combat/`) | `build-elemental-spells`, `game-dev-combat-animation`, `game-dev-combat-skill-polish`, four spell-VFX styles | Spells traced from cast to impact to ground reaction; attack animation checked frame by frame on the real mesh; skills scored blind and the weakest raised first. |
| Look (`3d/`) | Water, sky, god rays, seasons, falling leaves, modular buildings, high-resolution textures, lens and camera control | Shader and atmosphere recipes. |
| Quality loop (`workflow/`) | `workflow-score-to-target`, `workflow-progress-screenshots`, `workflow-ship-change`, `workflow-threads-manager` | See the hard rules below. |

For photoreal 3D, `mac-development/3d-realism-with-dream-loop` builds on Anshu Chimala's [dream-loop](https://github.com/achimala/dream-loop): one scorecard per part, a target image, blind review, scanned assets, and an honest stop when progress stalls.

### ThreeUI: the look

[ThreeUI](https://threeui.com) collects three.js components and templates; browse the newest at [threeui.com/browse](https://threeui.com/browse?sort=recent). Meng To lists it alongside Fil, dream-loop, earshot and his skills repo as the tools behind his games ([post](https://x.com/MengTo/status/2121896861015658865)). Items useful as a starting point for a game:

| Template | What it shows | Useful for |
| --- | --- | --- |
| [Emberfall](https://threeui.com/emberfall) | A dark-fantasy action RPG site with a walkable 3D scene. Its [75 prompts](https://fil.design/d/935c43fe-80d2-4d3b-9314-8e23ac898638/emberfall-prompts.md) are published, and the method is walked through in a [video](https://www.youtube.com/watch?v=1TVq4MMySik). | Title screen or game site for an action game |
| [The Hunt](https://threeui.com/landing-pages/card-game-landing-page) | Floating collectible cards, elemental weather, three factions, an interactive card inspector | Card display and inspection UI |
| [Ashforge](https://threeui.com/landing-pages/ashforge-landing-page) | A pixel-style forge with an interactive CRT terminal and shader-lit buttons | Pixel art with light, menu screens |
| [Cathode Console](https://threeui.com/backgrounds/cathode/console) | A living-room console with a side-scrolling screen and a glowing controller | Title or menu background for a 2D game |
| [Corvane Vault](https://threeui.com/landing-pages/corvane-vault-landing-page) | Illustrated castle, rising embers, pointer-driven firelight, a wax-sealed invitation | Fantasy UI texture |
| [Cloud Pass](https://threeui.com/cloud-pass) | Endless motorbike ride with fisheye and parallax depth | Racing and riding |
| [Sakura River Valley](https://threeui.com/three-js/sakura-river-valley) | A cherry-blossom river valley; Meng To's Japanese-style FPS was built on it ([post](https://x.com/MengTo/status/2121139143615074501)) | First-person scenes and exploration |

Which of these are Community (MIT) and which are in the paid tier can change, so check the label on each item before you plan to reuse its code.

### The DesignCode MCP: the lessons

The [MCP page](https://designcode.io/mcp) lists four tools and one prompt:

| Tool | What it does |
| --- | --- |
| `search_library` | Short keyword search across titles, descriptions and tags, with an optional category and paging. |
| `list_lessons` | Lists lessons in course order, or finds an exact phrase across lesson notes and transcripts. |
| `read_reference` | Reads the lesson notes, transcript, course prompt, shared source, skill instructions or webinar notes for a result. The most useful tool for game work. |
| `my_homework` | Reads your own saved assignment and the practice prompt for a lesson. |
| `designcode_project` (prompt) | Takes a project question and returns references, a next step and a short exercise. |

Two public DesignCode courses relate directly to games:

- [Build a Three.js Game with Fable 5.1](https://designcode.io/courses/build-a-threejs-game-with-fable-5-1): ten lessons that take a one-shot three.js action RPG and refine it: interface, inventory, audio, environment, class mechanics, a boss, then a move to React with parallel work. The first lesson is public. Its project keeps class definitions in one engine file, the HUD in one component, procedural characters in a rigs module, and a batch script where each UI asset is a short description plus one shared style prefix. That last pattern is worth copying in any genre.
- [Build three.js landing pages, games and apps with AI](https://designcode.io/courses/threejs-landing-pages): nineteen lessons with chapters on 3D characters, Blender with an agent, game development, shaders, performance, mobile and shipping. The course's method in four steps: make the page as an image first, perfect one hero object, refine with short prompts one at a time, then let the agent generate its own images and video. The lesson also makes a cost point: throwing away five of six concept images is cheap, throwing away five of six built sections is slow. In a game, that means fake screenshots first, code second.

![Three resources feed one coding agent. A fresh reviewer scores the result and sends the weakest item back](/playbooks/game/meng-to-skills-and-threeui/stack.svg)

## Games worth studying

All from Meng To's own posts. Each genre playbook covers its game in more depth.

| Game | What to learn |
| --- | --- |
| [Dark Souls-style browser game, 3 days](https://x.com/MengTo/status/2121896633848017145) | A ten-part thread. One prompt plus dream-loop, `workflow-score-to-target` and `design-action-combat` gave a playable level and boss in six hours and twelve prompts. One lead agent with up to nine sub-agents, each owning light, VFX, characters, props, UI or sound. A-pose concept art on gray became 29 GLB models through an image-to-3D service. |
| [Catan-style board game](https://x.com/MengTo/status/2097291240672993773) | The agent reused UI, models, pages and sound from his earlier games. Keep a reuse library. |
| [*Cinderkeep*, turn-based, 2 days](https://x.com/MengTo/status/2123355714693521766) | Start from a fake finished screenshot. Characters came from an image-to-3D MCP. Day one went from 3.8 to 7.6 over ten scored rounds. [All 78 prompts](https://fil.design/d/ce4c0f0c-89ad-40c9-abd9-d899eaca7486/cinderkeep-prompts.md). |
| [Cyberpunk driving, 3 days](https://x.com/MengTo/status/2126904192682033293) | Cars and city all in code; only the characters were generated models. |
| [Cozy village builder, 3 days](https://x.com/MengTo/status/2127674297443623209) | Generated characters, generated music and [earshot](https://github.com/Leonxlnx/earshot) for sound effects. |
| [Souls-meets-Diablo one-shot](https://x.com/MengTo/status/2095762901781090432) | Entirely code, about 222 KB and no asset files, with a 7 KB Web Audio sound system. Mechanics named in text: stamina, roll, boss. |
| [Bloodborne-style scene](https://x.com/MengTo/status/2096857658515169635) | Asked for a very high visual bar up front, then kept pushing on textures, light, rain, wet reflections and water. |
| [Japanese-style FPS](https://x.com/MengTo/status/2121139143615074501) | Built on an existing ThreeUI scene; under 10 MB of HTML with no image or model files. |

He also notes that some models are far cheaper and faster at 3D scenes but weaker at layout ([post](https://x.com/MengTo/status/2123079701384269871)), and that he runs Blender on a rented remote machine so the laptop stays responsive ([post](https://x.com/MengTo/status/2121614786245104107)).

## Hard rules

![The score-to-target loop: rubric, before shot, one change, after shot, two blind judges, and a stop rule for plateaus](/playbooks/game/meng-to-skills-and-threeui/score-loop.svg)

1. **Skills for method, templates for the look, the MCP for the lesson.** Do not expect the MCP to produce game components. The components and methods live in the skills repo.
2. **Hand the agent a `SKILL.md` link, not a summary.** Name the exact files for the system you are building, and tell the agent to follow them.
3. **The builder never scores its own work.** Follow `workflow-score-to-target`: an anchored rubric scored out of 10 by a fresh sub-agent that has not seen your expectations or earlier scores. Use two judges and keep the lower score. A 7.5 does not pass an 8. Fix the lowest item first. Take screenshots before and after every round. Turn anything a machine can check into a test. Keep the rubric in `qa/<area>/README.md`.
4. **Stop at a plateau.** When scores stall for several rounds and the judges keep asking for rebuild-level work, stop, report why, and rebuild one thing at a time. The dream-loop skill gives an example: a whole-room view stuck between 5.5 and 5.9 for three rounds.
5. **Respect licenses.** Community ThreeUI items and the skills repo are MIT. Paid ThreeUI items you have not bought are screenshot references only: do not scrape or copy their source. Each ThreeUI item's own `SKILL.md` asks for the exact source; if you cannot get it, the agent should stop and say so.
6. **Use only the official MCP server.** Unofficial servers that scrape paid course content exist. Do not install them.
7. **Keep keys out of the repo and the chat.** Set the access key as an environment variable in your own shell.
8. **Model names age.** The skills name the models current in late 2026. Swap in the best model available when you read this.
9. **A demo is not a finished game.** In his Souls thread, Meng To is open about the limits: a scripted bot plays in the video, scenes are staged, strict judges mostly gave 5 to 6, loading takes over 10 seconds, and he rejected the walk animation four times.

## What you need

- **The skills repo**: link files from [MengTo/Skills](https://github.com/MengTo/Skills) directly, or clone it next to your project.
- **A visual anchor**: a ThreeUI item close to your target, or a generated fake screenshot. Put Community source in `reference/threeui/<name>/`.
- **The quality loop**: `workflow-score-to-target` and [dream-loop](https://github.com/achimala/dream-loop).
- **Sound**: [earshot](https://github.com/Leonxlnx/earshot).
- **Optional, the DesignCode MCP.** It is a Streamable HTTP server with a bearer token. The official setup, with your key in `DESIGNCODE_MCP_TOKEN`:

```bash
# Claude Code, project scope; then run /mcp inside Claude Code to check the connection
claude mcp add --scope project --transport http designcode \
  https://us-central1-designcodeio.cloudfunctions.net/designcodeMcp \
  --header 'Authorization: Bearer ${DESIGNCODE_MCP_TOKEN}'

# Codex
codex mcp add designcode \
  --url https://us-central1-designcodeio.cloudfunctions.net/designcodeMcp \
  --bearer-token-env-var DESIGNCODE_MCP_TOKEN
```

Or in Codex's TOML config:

```toml
[mcp_servers.designcode]
url = "https://us-central1-designcodeio.cloudfunctions.net/designcodeMcp"
bearer_token_env_var = "DESIGNCODE_MCP_TOKEN"
```

In Claude Code Desktop, add a custom web connector with the same URL and an `Authorization: Bearer` request header, then enable it for the session. The key is shown once when you create it on the MCP page.

## The brief to hand your agent

```yaml
# brief.resources.yaml  (add to your genre brief)
project: "<name>"
genre_playbook: "<board-and-card | souls-like | racing | 2d-pixel | cozy-sim>"
visual_anchor:
  threeui_item: "<template name and URL, or none>"
  license: community-mit     # community-mit | bought | reference-only
  local_copy: reference/threeui/<name>/   # only for community-mit or bought
  target_shot: reference/target.png
skills:                      # exact SKILL.md files, by system
  slice: agent-skills/game-development/build-isometric-arpg
  combat: agent-skills/game-development/design-action-combat
  assets: agent-skills/game-development/build-hybrid-game-assets
  test: agent-skills/game-development/test-playable-web-games
  ship: agent-skills/game-development/ship-web-games
  quality: agent-skills/workflow/workflow-score-to-target
designcode_mcp: false        # true only if connected; then read lessons before P1
agents:
  lead: "one lead agent owns the brief and the merge"
  helpers: ["light", "vfx", "characters", "props", "ui", "sound"]   # each owns its own files
quality:
  rubric: qa/<area>/README.md
  target: 8                  # out of 10, every item
  judges: 2                  # fresh, blind; keep the lower score
  stop_rule: "3 flat rounds -> stop and report"
done:
  - "one complete playable loop, no console errors"
  - "every rubric item at or above target from two blind judges"
  - "deterministic tests pass and the game runs in a real browser and on mobile"
  - "reused code listed with its source and license"
  - "the live build matches the shipped commit"
```

## Step by step

![Six phases, each with a gate. A broken loop goes back to the graybox; visual drift goes back to the anchor](/playbooks/game/meng-to-skills-and-threeui/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Anchor** | Pick the closest ThreeUI item, or generate a fake finished screenshot from the game camera. Check its license label. With the MCP: search the library for your genre and read the most relevant lesson notes and course prompts. | `reference/target.png`, license noted |
| **P1 Skills** | List the `SKILL.md` files for each system in the brief. Have the agent read them and restate the rules it will follow. | Skills list in the brief, approved by you |
| **P2 Graybox** | Build one complete playable loop with plain shapes. Commit at every step; if a fix fails twice, roll back and split the task. | The loop plays end to end |
| **P3 Assets** | Use `build-hybrid-game-assets` to pick a source per asset. For characters: turnaround sheet, then image-to-3D, then rigging. | Assets plus a source and license list |
| **P4 Polish** | Run score-to-target rounds per area, with helper agents each owning one area. Compare to the anchor from the same camera. | Every rubric item at target, before and after shots |
| **P5 Test and ship** | `test-playable-web-games` for deterministic tests plus a real browser, `build-mobile-threejs-games`, then `ship-web-games` and read the live build back. | Link plus changelog |

## Prompts and pitfalls

With the MCP connected, before P1:

```text
Use the DesignCode MCP. Search the library for "<genre keyword, e.g. boss, driving, card game, pixel>"
and read the most relevant lesson notes, course prompts and shared source.
Summarize the exact prompts and file structure used, with a link to each source.
Then suggest the first step for this project: <one-line project>.
```

Without the MCP, hand over the skills directly:

```text
Read https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/design-action-combat/SKILL.md
and https://github.com/MengTo/Skills/blob/main/agent-skills/workflow/workflow-score-to-target/SKILL.md.
Follow them for this game. Do not install anything without asking me.
```

Reusing a Community template:

```text
Reuse the lighting, materials and UI treatment from reference/threeui/<name>/.
Keep our game's layout, copy and mechanics. List every file you borrowed from.
```

The official starter prompt on the MCP page asks the agent, in short, to guide setup if needed, search and read the relevant sources, link what it used, suggest a next step and give one short exercise.

**Pitfalls**

1. **Treating the MCP as a component library.** It reads course material. The building blocks are in the skills repo.
2. **Summarizing a skill instead of linking it.** The value is in the exact rules. Give the agent the file.
3. **Copying paid template source.** Use bought or Community items only. Everything else is a picture to look at.
4. **Self-scoring.** An agent grading its own work drifts upward. Use fresh, blind judges and the lower score.
5. **Polishing before the loop works.** Skills like `build-isometric-arpg` exist to force one full loop first.
6. **No reuse library.** Every finished game leaves UI, models and sounds for the next one. Keep them in `reference/`.
7. **Mistaking a demo for a game.** Budget for loading time, animation rework and real play, not a staged video.
8. **Installing an unofficial MCP.** Only the server listed on the DesignCode MCP page is official.
