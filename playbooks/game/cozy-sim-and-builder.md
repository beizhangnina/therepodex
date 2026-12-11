---
slug: cozy-sim-and-builder
category: game
title: Cozy sims, farming and builder games with AI agents
summary: Build one complete gather, process, get-faster chain before anything else, then grow the menu. A step-by-step playbook for village builders, city builders, farming, fishing and cozy exploration games made with coding agents.
version: 1.0
order: 6
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a villager fishes from a river bank, fish grill over a fire, a second villager walks up a path to a cottage door past rows of crops, under a glass toolbar"
---

**Build one complete chain first, then grow the menu.** Gather something, turn it into something better, and watch a villager get faster because of it. Agents are good at this genre: the author of the city builder *Floodplain* says Claude got the simulation itself right. What agents get wrong is difficulty and whether it is fun. A human has to judge that.

## Pick an engine

![Pick the engine by what you are making. three.js is the default for a cozy village in the browser](/playbooks/game/cozy-sim-and-builder/engine.svg)

| Use | When | Real cost | Evidence |
| --- | --- | --- | --- |
| **three.js** (default) | Browser, a small town or village, procedural houses | $0 | Meng To built a cozy village builder in three days: hunting, farming, resource management and castle building. Code by the agent, characters from an image-to-3D service, music and sound effects generated. [Post](https://x.com/MengTo/status/2127674297443623209) |
| three.js, large city builder | Deep simulation: water levels, dikes, delivery carts | $0, months of evenings | *Floodplain*, a Dutch lowlands city builder in the spirit of *Pharaoh*, in JS and three.js, free in the browser. [Post](https://x.com/RoundtableSpace/status/2106244100303270276), [play](https://arcadesquirrel.itch.io/floodplain) |
| three.js plus your own GLSL, no engine | A stylized town to stroll through, with quests | $0 | A cel-shaded Japanese town with quests, a train and collectibles, in vanilla JS, three.js and custom shaders, built with Claude Code. [Post](https://x.com/SanChanRun/status/2103396137931866126) |
| Godot 4 or Unity | Steam, consoles, a game you will run for years | Godot is free; Unity Personal is free under its revenue cap | Pair either with an engine MCP server so the agent can drive the editor |

Default: three.js for anything played from a link. Move to Godot or Unity when you know you are shipping to a store.

## References worth studying

| Work | What to learn |
| --- | --- |
| [Meng To, cozy village builder in three days](https://x.com/MengTo/status/2127674297443623209) | He published the three skills behind it: [site-3d-game-structures](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/site-3d-game-structures), [design-glass-game-hud](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/design-glass-game-hud) and [animate-3d-construction](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/animate-3d-construction). |
| Meng To's system skills, tuned on his game *Bellwater* | [build-game-fishing](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/build-game-fishing), [build-game-farming](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/build-game-farming), [build-game-cooking](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/build-game-cooking), [author-game-foley](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/author-game-foley). Together they wire fishing to cooking to villagers who work faster: one chain, end to end. |
| [*Floodplain*](https://x.com/RoundtableSpace/status/2106244100303270276) | An honest account of both sides. Worked: the simulation, procedural models for every house, mill, church and boat, and a **headless bot player that plays and reports where it got stuck**. Failed: the campaign map took four attempts with an image model, until it was rendered by the game's own engine. The first chapter asked for 300 people and a cathedral, which was far too hard, and only a human noticed. Making warnings bigger also took a human. |
| [SanChanRun, a cel-shaded dog town](https://x.com/SanChanRun/status/2103396137931866126) | Cel shading, quests and a train with no engine at all. |
| [Lummox_eth, a Japanese castle with 7,648 roof tiles](https://x.com/Lummox_eth/status/2129552749599567921) | The first pass looked like a toy, so he had the agent lay every tile. Landmark buildings deserve real detail. Toolchain: Codex and Python drive Blender through [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender), export with [glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO), load in Godot or three.js. |
| [ThreeUI](https://threeui.com) free community scenes | Living-world vegetation through the seasons, landscapes with several weather states, a temple at night. Good references for season, weather and day-night switches. Source: [MengTo/threeui](https://github.com/MengTo/threeui). |
| [ThreeUI, Corvane Vault](https://threeui.com/landing-pages/corvane-vault-landing-page) | UI texture for a fantasy village: illustrated castle, embers, firelight. |
| [HaileyAILabs, a miniature garden 3D adventure](https://x.com/haileyailabs/status/2130582602247737400) ([play](https://playminiature3d.com)) | Fourteen days with Codex, an image-to-3D service and three.js: five garden zones where you ride a snail, fix a windmill, glide on a dandelion and cross a pond on a leaf. The full cozy-exploration process: story, then what you do in each zone, then an asset list, all before code. Buildings that sit in the ground, and a separate agent for building and for review. |

![A cozy village builder made with an agent in three days: river, cherry tree, mine entrance, a resource bar and a build toolbar. Image: [Meng To on X](https://x.com/MengTo/status/2127674297443623209)](/playbooks/game/cozy-sim-and-builder/ref-mengto-cozy-village.jpg)

## Hard rules for this genre

![The first chain: gather, process, feed a villager, and see them get faster. One data row drives each step](/playbooks/game/cozy-sim-and-builder/first-chain.svg)

1. **Start with one complete chain.** Catch two fish, grill them, feed one villager, and see that villager fish faster next time. That is the example the cooking skill uses. Fishing itself starts with one shore, two kinds of fish and one decision worth making.
2. **Recipes and crops are data.** One row drives the menu, cost, props in the scene, countdown, servings and effect. When the player is blocked, say exactly what is missing ("1 more cabbage").
3. **Crops need a real choice.** A fast one, a high-yield one, and a fruit tree that keeps producing. Before planting, show the first harvest time, the yield, the water it needs and the dishes it makes.
4. **A villager must be able to walk in.** Fix the camera, unit scale, character height and door clearance before adding detail. On slopes, sample several ground points so the base sits flat. Upgrades may never block the door. Place each building flat, rotated and on a slope, walk a villager from the street to the door, then save, reload and walk again.
5. **Build animations end in a playable state.** One normalized build clock drives every stage. Jumping to any time equals playing to that time. The last frame must match the building as it loads normally, including shadows, clicking and walkable area.
6. **Test the glass HUD on three backgrounds:** bright grass or snow, dark water, and busy rooftops. Pick the text color before adding blur. Keep the upgrade panel open after a purchase so the player sees the new state.
7. **Fishing time is real play time.** The bite window counts in actual seconds of play, freezes on pause, and ignores the village fast-forward.
8. **A bot tests the economy, a human judges difficulty.** A headless bot plays, logs resources and reports where it gets stuck. A person decides whether chapter one is fair and the hints are big enough.
9. **Story, then zone play, then assets, then code.** The story decides the play; the play decides the assets. For each zone write the entrance, the obstacle, what the player does, what changes when it is solved, and where to go next. A level is more than a building: it includes moving parts, linkages and residents.
10. **Ground every building.** The base sits in the ground, steps meet the path, and gravel, plants and soil blend the edge. Give vegetation separate rules for rock cracks, slope feet, wall bases and water edges; vary the density and keep the main path clear. In the garden adventure, a first pass placed 46 of 99 candidate spots; after the rules were rewritten, 74.
11. **Split the builder and the reviewer.** One agent only changes the agreed scope. A second agent writes the plan, plays the game, and compares screenshots from the same camera. Anything it did not actually test must be marked as untested, never as passed. A spinning mechanism is not a finished level: walk the whole quest chain and check the player can find the parts and the world changes. Whether to tear something down and redo it is your call.

![The walk-in check: scale, three placements, a villager walks to the door, save and reload, then the build animation](/playbooks/game/cozy-sim-and-builder/build-check.svg)

## What you need

- **Agent skills** from [MengTo/Skills](https://github.com/MengTo/Skills) (MIT): the seven above, plus `build-game-inventory`, `build-game-camera-controls`, `texture-3d-game-landscapes`, `image-to-3d-character`, `character-turnaround-sheet`, `build-mobile-threejs-games`, `test-playable-web-games`, `ship-web-games` and `workflow-score-to-target`.
- **Design review**: [Experience Engine](https://github.com/Justin-sky/experience-engine-skill), run in a fresh session. **Art direction**: [world-taste](https://github.com/StarKnightt/world-taste).
- **Buildings and props**: generate them with Blender Python scripts, or start from a low-poly library such as [Polyfork](https://github.com/lucas-martinic/polyfork-catalog). Drive Blender with [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) and export with [glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO). Run Blender MCP on a machine with no sensitive data; it has no guardrails.
- **Characters**: an image-to-3D service, or local [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2), then an auto-rigger for idle, walk and work animations.
- **Pathfinding** for villagers and delivery carts: [Recast](https://github.com/recastnavigation/recastnavigation), or [recast-navigation-js](https://github.com/isaac-mason/recast-navigation-js) in the browser.
- **Sound**: generated music, [earshot](https://github.com/Leonxlnx/earshot) for effects, and `author-game-foley` so building, harvest and mining sounds land on the action.
- **Godot route**: [godot-mcp](https://github.com/tomyud1/godot-mcp). **itch.io publishing**: [butler](https://github.com/itchio/butler).
- **Budget**: $0 to $20 in assets (mostly characters), one month of a music generator, and the agent subscription you already have.

## The brief to hand your agent

```yaml
# brief.cozy.yaml
project: "<name>"
one_liner: "<where it is, what you run, why it feels calm>"
genre: village-builder        # village-builder | city-builder | life-sim | cozy-explore
engine: three.js
session_minutes: 20
first_chain: "catch 2 fish -> grill at the campfire -> feed 1 villager -> their next fishing job is 25% faster"   # required
systems:                      # only what v1 needs
  - {name: fishing, data: data/fish.json}
  - {name: farming, crops: ["fast", "high yield", "fruit tree"]}
  - {name: cooking, stations: ["campfire", "hanging pot", "clay oven"]}
  - {name: building, kit: ["house", "storehouse", "wall", "bridge"], upgrades: 2}
villagers: {count: 6, jobs: [fish, farm, build], pathfinding: recast}
time: {day_length_s: 300, pause: true, fast_forward: [1, 2, 4]}
camera_controls: {view: "rotatable 3/4 top-down, zoom limits", touch: true}
story_zones:                  # cozy-explore only: one line each, before any code
  - {zone: "<name>", entrance: "", obstacle: "", player_action: "", world_change: "", next: ""}
art_anchor:
  refs: ["<3-5 reference images>", "<a ThreeUI community scene, optional>"]
  palette: "<warm, soft light>"
  seasons_weather: ["spring", "autumn", "rain"]
hud: "glass HUD: a fixed toolbar plus an inspector panel for the selected object"
difficulty: "chapter one finishes within 10 minutes; no large one-off resource demands"
done:
  - "first_chain plays start to finish and its effect is visible in the UI"
  - "each building placed flat, rotated and on a slope; a villager walks from street to door; still walkable after save and reload"
  - "build animation at 1/4, 1/2 and the last frame has no floating parts; the end state equals the finished building"
  - "a headless bot plays 30 in-game minutes with no stalls and reports the resource curve"
  - "human playtest: chapter one does not block, hints are big enough"
  - "HUD readable on bright, dark and busy backgrounds"
```

## Step by step

![Seven phases, each with a gate. A stuck bot or a too-hard chapter goes back to the graybox; visual drift goes back to the look](/playbooks/game/cozy-sim-and-builder/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Design and review** | Turn the brief into a PRD. Write the first chain and the resource loop. For exploration games, write story, zone play and the asset list here. Review in a fresh session with Experience Engine: are there meaningful choices, is the pace too slow? | PRD plus a rough economy sheet |
| **P1 Visual anchor** | Three to five fake finished screenshots from the same camera: the village at dawn, a building going up, the HUD open. Use ThreeUI scenes as season and weather references. | `reference/` plus `qa/rubric.md` |
| **P2 Graybox and core loop** | Box villagers and box buildings run the first chain. Recipes and crops are data. Clock, pause, fast-forward and saves work. Write the headless bot now. | A playable URL; the bot's resource curve for one run |
| **P3 Assets and motion** | A building kit whose silhouettes and upgrades read at a glance, grounded on slopes. Characters: image-to-3D, rig, then idle, walk and work. Build animation in stages. Every building passes the walk-in check. | Assets plus a source list |
| **P4 Light, shaders, UI, audio** | Day and night, seasons, weather. Glass HUD. Foley lined up with actions. Music. | Before and after screenshots |
| **P5 Playtest and QA** | The bot tests the economy and finds stalls. **A human tests difficulty.** Blind visual scoring from the same camera by a fresh agent; take the lower of two scores. | `qa/` report |
| **P6 Package and ship** | Optimize with the three.js skills, then `ship-web-games`; itch.io through butler. | Link plus changelog |

## Prompts and pitfalls

Start with the chain:

```text
Read brief.cozy.yaml. Build ONE complete chain first: catch two fish, grill them,
feed one villager, and show their next fishing job finish sooner. Connect it to the
inventory, job scheduler and save clock before adding anything else.
Recipes, crops and fish are data rows that drive the menu, costs, props, countdown,
servings and effects. When something is blocked, say exactly what is missing.
Use the skills build-game-fishing, build-game-cooking, build-game-farming,
site-3d-game-structures, design-glass-game-hud and animate-3d-construction.
```

Then the bot:

```text
Write a headless bot player that plays 30 in-game minutes, logs resources every
minute, and reports where it got stuck. Do not tune difficulty yourself; give me
the curve and your suggestions.
```

When the town looks like a toy:

```text
The first pass looks like a toy. Pick the one landmark building and give it real
construction detail (lay every roof tile). Keep the rest simple.
```

For review, run a second session with a narrow job: read the plan, play the build, compare screenshots from the same camera with the target shots, list what it actually tested and what it did not, and never mark an untested item as passed.

**Pitfalls**

1. **Every system at once.** You get half of each. Finish one chain, then widen.
2. **Letting the agent set difficulty.** *Floodplain*'s first chapter asked for 300 people and a cathedral. A human must playtest it.
3. **Drawing maps with an image model.** *Floodplain* failed four times. Render maps with the game's own engine.
4. **The building looks solid but villagers can't get in.** Run the placement check from `site-3d-game-structures`.
5. **Fast-forward speeds up the fishing bite window.** Count it in real play seconds.
6. **Hints and warnings too small.** Make goals and warnings big; players miss small ones.
7. **Imported character models with the wrong axis or origin.** Check the up axis, a ground-level origin and real-world size on import; use simple shapes for collision.
8. **Buildings that float like ornaments.** Ground them with steps, gravel and plants, and give vegetation placement rules instead of random scatter.
