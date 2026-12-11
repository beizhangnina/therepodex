---
slug: souls-like-and-action
category: game
title: 3D souls-like and action games with AI agents
summary: Make one boss fight playable first, then raise the look with a target screenshot and blind scoring. A step-by-step playbook for souls-likes, action RPGs and first-person action games built with coding agents.
version: 1.0
order: 2
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a knight dodges as a horned boss raises a glowing greatsword over a rust impact zone, with health bars and a scoring sheet"
---

**One boss fight you can play, then a look you can measure.** Get a small fight working with plain shapes first. Then pull the visuals up by chasing a fake "finished" screenshot and letting a fresh agent judge every change. Models come from image-to-3D; combat comes from explicit state machines. This is the genre with the most public, step-by-step evidence of agents building real games.

## Pick an engine

![Pick the engine by what the game needs. three.js is the default](/playbooks/game/souls-like-and-action/engine.svg)

| Use | When | Real cost | Evidence |
| --- | --- | --- | --- |
| **three.js** (default) | Playable in a browser from a link; a single HTML file or a Vite project; one level and one boss | $0 (MIT) | Meng To's Dark Souls-style browser game took three days. [Thread](https://x.com/MengTo/status/2121896633848017145). Kevin Ngo's *Evensong* boss fight runs in the browser too. [Post](https://x.com/kevin_t_ngo/status/2120238844754923874) |
| Unreal Engine 5 | Console-grade lighting, Niagara effects, animation blueprints; you accept a big project | Free; 5% royalty on a game's lifetime gross above $1M (Epic store sales exempt) | A souls-like boss prototype in 72 hours with Claude Code and an Unreal MCP: boss AI, dodge, combos, dynamic camera. [Post](https://x.com/jurlycat/status/2100468376082809072) |
| Unity | You know Unity and want phones or consoles | Personal is free up to $200K revenue plus funding in the last 12 months; Pro after that; no runtime fee | Three Unity MCP servers, listed below |
| Godot 4 | You want open source and text scene files an agent can read and edit | Free, MIT, no royalty | Godot MCP servers, listed below |
| Native C++ | A technical experiment only | $0 | A souls-like prototype in about an hour. [Post](https://x.com/TokenGremlin/status/2087789526345273533) |

Default: three.js. The best agent-built souls-like demos so far run in the browser, and a link is the fastest way to get someone to play. Move to Unreal only when you are sure you need console-grade visuals on Steam.

## References worth studying

The most complete public workflow is Meng To's three-day Dark Souls-style browser game, posted as a ten-part thread. His stack: Fable 5.2 and Opus 5.5 in Claude Code, Seedream 5.0 Pro for images, Tripo for 3D, no build step. There is also a [19-minute video walkthrough](https://www.youtube.com/watch?v=znEcf7Mxt7U).

| Step | What he did |
| --- | --- |
| [1. Playable first](https://x.com/MengTo/status/2121896684653576574) | One prompt to Fable 5.2 with [dream-loop](https://github.com/achimala/dream-loop) plus his `workflow-score-to-target` and `design-action-combat` skills. Six hours and 12 prompts gave a playable level with a boss. |
| [2. Split across agents](https://x.com/MengTo/status/2121896696108200213) | Fable 5.2 coordinated Opus 5.5 sub-agents, one per domain: lighting, effects, characters, props, UI, sound. Up to nine at once, each owning its own files. Sound used [earshot](https://github.com/Leonxlnx/earshot). |
| [3. Models](https://x.com/MengTo/status/2121896705679638593) | Strict A-pose concept art on plain grey, turned into 29 GLB models by Tripo. The models had no skeletons; the agent wrote bones and animation in code. Prompts and assets live on a [Fil](https://fil.design) canvas. |
| [4. Dream loop](https://x.com/MengTo/status/2121896725501919348) | Repaint a game screenshot into a better-rendered target with the exact same camera, framing and pose, then have the agent chase it. Rocks, pots and stone came from [Poly Haven](https://polyhaven.com) CC0 scans. |
| [5. UI](https://x.com/MengTo/status/2121896773111456024) | A full UI concept first, then transparent PNG icons from the image model. |
| [6. Blind scoring](https://x.com/MengTo/status/2121896794456228186) | Every change got same-camera 4K before and after captures. A fresh judge saw them shuffled as X and Y; only wins or ties stayed. Full rounds used two judges and a 10-point rubric, taking the lower score, aiming for 9. |
| [7. Not perfect](https://x.com/MengTo/status/2121896852497039431) | The video shows a scripted bot playing a staged scene. Strict judges mostly gave 5 to 6. Loading took over 10 seconds. The walk cycle was rejected four times. |
| [8. Tools](https://x.com/MengTo/status/2121896861015658865) | Fil, [ThreeUI](https://threeui.com), dream-loop, earshot, [MengTo/Skills](https://github.com/MengTo/Skills). |

Other work worth studying:

| Work | What to learn |
| --- | --- |
| [Kevin Ngo, *Evensong*](https://x.com/kevin_t_ngo/status/2120238844754923874) | A dark-fantasy boss fight in a flooded cathedral, made with Fable 5.2. Scope control: one place, one boss, strong environmental story. |
| [Meng To, Dark Souls meets Diablo in one shot](https://x.com/MengTo/status/2095762901781090432) | 222 KB of code, zero asset files, 7 KB of Web Audio sound. The prompt named only the mechanics: stamina, roll, barbarian skills, a boss. |
| [Meng To, a gothic night hunt](https://x.com/MengTo/status/2096857658515169635) | Asked for console-grade visuals up front, then pushed one thing at a time: textures, light, moonlit sky, rain, wet reflections, water. Characters and boss from image-to-3D. |
| [Meng To, *Cinderkeep*](https://x.com/MengTo/status/2123355714693521766) | Turn-based, but the same method: fake screenshot first, characters generated through an image-to-3D MCP, a fresh agent scoring each round (3.8 to 7.6 over ten rounds on day one). [All 78 prompts](https://fil.design/d/ce4c0f0c-89ad-40c9-abd9-d899eaca7486/cinderkeep-prompts.md). |
| [An indie souls-like demo](https://x.com/RagerrrYT/status/2130231423080534191) | Assets from Tripo, rigging and animation done by the agent inside Blender. Players found the hero slow and heavy, but the multi-move boss had real tension. |
| [Meng To, a first-person shooter in a cherry-blossom valley](https://x.com/MengTo/status/2121139143615074501) | The first-person variant: under 10 MB of HTML, no image or model files. |
| [0xKense1, fixing hands and sword grips](https://x.com/0xKense1/status/2131034023019303040) | Twelve open-source mesh and rigging tools, and a step-by-step Blender Python job for hands that hold a weapon properly. |

![A Dark Souls-style browser game built in three days with coding agents and image-to-3D models. Image: [Meng To on X](https://x.com/MengTo/status/2121896633848017145)](/playbooks/game/souls-like-and-action/ref-mengto-souls-bridge.jpg)
![The dream-loop target: the same shot repainted with better light and atmosphere, for the agent to chase. Image: [Meng To on X](https://x.com/MengTo/status/2121896725501919348)](/playbooks/game/souls-like-and-action/ref-mengto-dream-loop-target.jpg)
![A boss fight capture from the blind scoring step, where each change is judged as a shuffled X/Y pair. Image: [Meng To on X](https://x.com/MengTo/status/2121896794456228186)](/playbooks/game/souls-like-and-action/ref-mengto-boss-fight.jpg)
![*Evensong*, a single-boss browser fight in a flooded cathedral. Image: [Kevin Ngo on X](https://x.com/kevin_t_ngo/status/2120238844754923874)](/playbooks/game/souls-like-and-action/ref-kevinngo-evensong.jpg)

## Hard rules for this genre

![One attack as a state machine: startup, active, recovery. A collision event decides the hit; feedback follows the result](/playbooks/game/souls-like-and-action/combat-state.svg)

1. **Combat is a state machine, not an animation.** For every action write down startup, active window, recovery, cancel rules, stamina cost, hit shape, damage or poise result, cooldown and feedback. A collision event decides hit, block and parry. Visuals play after the result, never before it.
2. **Add one kind of pressure at a time.** An encounter is a decision, not a head count. Cap how many enemies attack at once. No damage from off screen.
3. **Readable camera first, cinematic second.** Lock-on, occlusion handling and shake are layers on top. Walls and props must never hide the player.
4. **The input image makes the model.** A-pose with arms out, flat light, plain grey background, empty hands. Meng To packaged these steps as the [game-dev-character-model](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/game-dev-character-model) skill.
5. **Rig cloth on its own.** Skirts and cloaks get their own bone chains with follow physics.
6. **Spend effort where the player looks.** Detail the landmarks, keep the rest low-poly, and let lighting carry the scene.
7. **Whoever made the change does not score it.** Judging happens in a fresh session or sub-agent, with a rubric and the lower of two scores.
8. **Borrow mechanics, make it original.** Claude Code builds original games and games in a genre. A recent Claude Code update lets you name a game to describe the mechanics you want, but a request to copy it gets steered toward an original version. [Addy Osmani explains the change](https://x.com/addyosmani/status/2117848568535106001).

## What you need

**Engine MCP servers and plugins** (all free and open source):

| Engine | Options | Notes |
| --- | --- | --- |
| three.js | No MCP needed; use browser automation for screenshots | [Three.js Game Skills](https://github.com/majidmanzarpour/threejs-game-skills): ten skills for web 3D games, with an effects starter kit and auto-play |
| Unity | [unity-mcp](https://github.com/CoplayDev/unity-mcp) (about 50 tools), [unity-cli-loop](https://github.com/hatayama/unity-cli-loop) (Play Mode hot reload, breakpoints, simulated input, captures; the most useful for tuning feel), [Unity-MCP](https://github.com/IvanMurzak/Unity-MCP) (expose your own C# methods with one attribute) | A [list of engine MCPs](https://x.com/BeyondTheBoxCN/status/2130626011460931750) |
| Unreal 5 | [Unreal_mcp](https://github.com/ChiR24/Unreal_mcp) (UE 5.0 to 5.8, 400+ operations behind one tool: blueprints, UMG, materials, Niagara, play-in-editor input and screenshots), Epic's [Claude Code plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) | Keep the plugin and npm package versions in step when you upgrade |
| Godot 4 | [godot-mcp by tomyud1](https://github.com/tomyud1/godot-mcp) (undo through its own `mcp_undo`), [godot-mcp by tugcantopaloglu](https://github.com/tugcantopaloglu/godot-mcp) (162 tools, a compact mode that saves tokens), [Godot-MCP-Native](https://github.com/yurineko73/Godot-MCP-Native) (no Node.js), [godot-ai](https://github.com/hi-godot/godot-ai) (Godot 4.7+) | Effects: [maneki-vfx](https://github.com/francosae/maneki-vfx) |
| Cross-engine | [ohmygame](https://github.com/WhiteTowerAI/ohmygame) (beta), [genex-desktop](https://github.com/genex-games/genex-desktop) | Genex cloud tools use credits and are optional |

**Agent skills**

- [MengTo/Skills](https://github.com/MengTo/Skills): `build-isometric-arpg`, `design-action-combat`, `design-game-encounters`, `build-threejs-enemy-systems`, `build-game-monster-system`, `tune-enemy-ai`, `build-game-camera-controls`, `create-game-vfx`, `build-game-audio-feedback`, `game-dev-character-model`, `image-to-rigged-character`, `test-playable-web-games`, `optimize-threejs-games`, `ship-web-games`, `workflow-score-to-target`. For first-person: `build-first-person-spellblade` and `build-wayfinder-hud`.
- [dream-loop](https://github.com/achimala/dream-loop): target image plus an independent review loop.
- [Experience Engine](https://github.com/Justin-sky/experience-engine-skill): design review, run in a fresh session.
- [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills): a collection with an engine router.
- [Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) and [godogen](https://github.com/htdt/godogen), when you want a studio-style split of roles.
- [guizang-game-skill](https://github.com/op7418/guizang-game-skill), [reported](https://x.com/0xqyzo/status/2129023294984860085) as the skill behind a 3D action game made in about six hours (not tested here), and [world-taste](https://github.com/StarKnightt/world-taste), 20 art directions that keep worlds from looking flat and plastic.

**Models, rigging and animation**

![From one picture to a rigged, game-ready model. A messy mesh usually means the picture needs redoing](/playbooks/game/souls-like-and-action/asset-pipeline.svg)

- **Image to 3D**: Tripo, Meshy or [Hi3D](https://hi3d.ai) (has an MCP, so the agent can run it end to end). Free and local: [TRELLIS](https://github.com/microsoft/TRELLIS) (needs about 16 GB of VRAM), [TRELLIS.2](https://github.com/microsoft/TRELLIS.2), [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2), [Modly](https://github.com/lightningpixel/modly).
- **Clean-up and rigging in Blender** (a free chain [shared by 0x_kern](https://x.com/0x_kern/status/2130652546700025999)): drive Blender through [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) or [blender-mcp-bridge](https://github.com/seehiong/blender-mcp-bridge); retopologize with [QRemeshify](https://github.com/ksami/QRemeshify); unwrap with [UVgami](https://github.com/danielboxer/UVgami); bake and paint with [TexTools](https://github.com/franMarz/TexTools-Blender) or [Ucupaint](https://github.com/ucupumar/ucupaint); rig and weight with [UniRig](https://github.com/VAST-AI-Research/UniRig) or [Puppeteer](https://github.com/Seed3D/Puppeteer); add cloak, rope and chain physics with [Wiggle 2](https://github.com/shteeve3d/blender-wiggle-2); merge materials into atlases with [Material Combiner](https://github.com/Grim-es/material-combiner-addon); export for Unreal with [PSK/PSA](https://github.com/DarklightGames/io_scene_psk_psa). His example: a 395K-face model cut to 80K faces with 129 bones, 78 of them for a torn cloak, with the agent writing all the Python.
- **Hands and mesh repair**: [PyMeshLab](https://github.com/cnr-isti-vclab/PyMeshLab) (fill holes, remove bad faces), [libigl-python-bindings](https://github.com/libigl/libigl-python-bindings) (smooth a cut after removing extra fingers), [Instant Meshes](https://github.com/wjakob/instant-meshes) (clean quads that bend without tearing; no longer updated), [RobustSkinWeightsTransferCode](https://github.com/rin-23/RobustSkinWeightsTransferCode) (move skin weights from an old body to a new one), [BakeLab 2](https://github.com/specoolar/Blender-BakeLab2) (one-click baking).
- **Animation**: [Mixamo](https://www.mixamo.com) for free motions; [RGB MoCap](https://github.com/toyxyz/toyxyz_RGBMocap) for motion capture from video (Windows and Nvidia; its model is non-commercial); a [Blender procedural animation skill](https://github.com/remi-kailli/blender-procedural-animation-skill).
- **Environment and physics**: [Poly Haven](https://polyhaven.com) CC0 scans; [Rapier](https://github.com/dimforge/rapier) or [Jolt](https://github.com/jrouwe/JoltPhysics) for physics; [Recast](https://github.com/recastnavigation/recastnavigation) for navigation meshes.
- **Sound**: [earshot](https://github.com/Leonxlnx/earshot); [plinkfx](https://github.com/maximilianfeix/plinkfx) (274 code-generated CC0 sounds); music from ElevenLabs, Higgsfield or local [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5).

**Budget for one level and one boss**: engine and MCPs $0. 15 to 30 characters, bosses and weapons from Tripo or Meshy cost roughly $5 to $20 (or $0 with local models and a GPU). 50 to 100 concept and target images cost roughly $5 to $20. Sound can be free with earshot, plinkfx and Web Audio. Use the agent subscription you already have.

## The brief to hand your agent

```yaml
# brief.souls.yaml. Fill it all in. The agent must ask about any empty field, never invent it.
project: "<name>"
one_liner: "<who, where, fighting what>"
genre_refs: ["Dark Souls (mechanics only, original game)", "Diablo IV (UI direction)"]
engine: three.js            # three.js | unreal5 | unity | godot4
delivery: "single HTML or a Vite project, playable in a browser, no build step preferred"
scope:
  levels: 1
  bosses: 1
  regular_enemy_types: 2
  playtime_min: 10
core_loop: "explore -> fight minor enemies -> rest at a checkpoint -> boss -> reward"
player:
  camera: third-person, lock-on        # third-person | first-person | isometric
  controls: {pc: "WASD + mouse, Space to roll, Shift to sprint", gamepad: optional, mobile: no}
  verbs:                                # every action needs its timing
    - {name: light_attack, startup_ms: 250, active_ms: 120, recovery_ms: 400, stamina: 15}
    - {name: dodge_roll, iframes_ms: 300, stamina: 20}
    - {name: block_parry, parry_window_ms: 150}
  resources: [health, stamina, flasks]
boss:
  name: "<name>"
  phases: 2
  moves: ["<move 1: what warns the player, how to avoid it>", "<move 2>"]
  telegraph_rule: "every attack has a light or sound warning first"
art_anchor:
  refs: ["<3 to 5 reference images or URLs>", "<a ThreeUI template, optional>"]
  palette: "<e.g. charcoal, blood red, old gold>"
  lighting: "<e.g. rainy night, moonlight, torches>"
  character_input_rule: "A-pose, flat light, plain grey, limbs apart, empty hands"
level_spec:
  layout: "<text or a sketch: entrance -> bridge -> cathedral -> boss arena>"
  landmarks: ["<what the player sees first>"]
feel_targets:
  hit_feedback: ["hitstop 60-80 ms", "white hit flash", "light camera shake", "hit sound"]
  difficulty: "a first-timer dies 3 to 5 times before winning"
win_loss: {win: "beat the boss and collect the reward", loss: "respawn at the checkpoint, boss back to full health"}
budget: {assets_usd: 30, agent_hours: 24}
done:
  - "new game -> beat the boss -> victory screen, with no console errors"
  - "death, restart and continue from a save all work"
  - "two blind judges score every rubric item 8/10 or higher (lower score counts)"
  - "50+ fps at 1080p on a mid-range laptop; first load under 10 seconds"
  - "every combat action has deterministic tests: early and late input, wrong direction, out of bounds, interrupts, phase change"
do_not_change: ["<parts you are already happy with>"]
```

## Step by step

![Seven phases, each with a gate. Bad combat feel goes back to the graybox; visual drift goes back to the look](/playbooks/game/souls-like-and-action/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Design and review** | Turn the brief into a PRD. Review it in a **fresh session** with Experience Engine: core loop, difficulty curve, emotional pacing. | `PRD.md` plus review notes; you approve before moving on |
| **P1 Visual anchor** | Generate 3 to 6 fake finished screenshots from the same camera (mid-fight, the boss, the UI). Pick one. Also make A-pose, grey-background character images. Write the scoring rubric. | `reference/target-*.png`, `qa/rubric.md` |
| **P2 Graybox and core loop** | Boxes and a capsule player: movement, camera, lock-on, one attack, a roll, death and restart. Then one minor enemy with a telegraph and the boss state machine. Follow the vertical-slice order in `build-isometric-arpg`. | A playable URL; deterministic core-loop tests |
| **P3 Assets, rigs, motion** | Image to 3D, clean-up in Blender, rig (UniRig, Mixamo or code), cloak on its own chain, export GLB. Give every monster sockets, colliders and LOD with `build-game-monster-system`. | `assets/*.glb` plus a source and license list |
| **P4 Light, shaders, UI, sound** | Split into sub-agents (lighting, effects, UI, sound), each owning its own files. UI from transparent PNG icons and border gradients; sound from earshot plus music. | Before and after captures for each area |
| **P5 Playtest and visual QA loop** | Run the dream loop and blind X/Y judging on every change; full rounds with two judges. Have a scripted bot play a whole run and list problems before fixing anything. | `qa/<area>/README.md` with scores per round, for example a boss area going 3, 6, 8 |
| **P6 Package and ship** | `optimize-threejs-games` (measure before changing), `build-mobile-threejs-games` if needed, `ship-web-games` (publish an exact commit, then check the live page). | Live link, version, changelog |

Commit after every playable step in P2 to P5. If two attempts at a fix fail, roll back and split the task smaller.

![The scoring loop: capture, target, one change, a shuffled pair, a fresh judge. Keep wins and ties, revert the rest](/playbooks/game/souls-like-and-action/score-loop.svg)

## Prompts and pitfalls

A starting prompt for P2:

```text
Read brief.souls.yaml first and ask me about anything missing.
Build a playable third-person boss fight in three.js, single HTML, no build step.
Mechanics in the spirit of a souls-like (stamina, roll, lock-on, telegraphed boss moves)
with the action-RPG feel of an isometric dungeon crawler. Original world, characters and names.
Use the skills dream-loop, workflow-score-to-target and design-action-combat.
Write combat as state machines with the timings from the brief; physics decides hits.
Verify in the browser until a full run works: new game -> boss -> win or lose -> retry.
```

Short follow-ups in the style Meng To used, paraphrased:

- Keep iterating until the rubric score reaches 8 out of 10.
- Show before and after screenshots for every change, and before and after video for animation.
- Design the whole game UI, including the bottom bars, as one concept before building it.
- Make the frames less generic: uneven, shadowy, noisy border gradients; generate the icons as transparent PNGs.

The dream-loop target, in short: give the image model a game screenshot and ask for a better-rendered version with exactly the same camera, framing, layout and pose; only materials, light, atmosphere and detail may change.

A blind judge prompt:

```text
Start a fresh judge sub-agent that did not do this work. Give it only qa/rubric.md,
the target image, and two shuffled 4K captures from the same camera, labelled X and Y.
Ask which is better and why. Keep the change only if it wins or ties.
For a full round, use two judges, score each rubric item out of 10, and keep the lower score.
Never round up.
```

**Hand and weapon-grip checklist.** When a rigged hero needs to hold a sword and shield properly, ask the agent to work through Blender Python in small saved versions and show frames before each next step:

| Step | Check | Evidence |
| --- | --- | --- |
| Versions | Each step saves a new version; old ones stay | You can roll back one step at a time |
| Hands | Clean quads, five real fingers, knuckle loops; open hand, half fist and full fist without tearing or fingers passing through each other | One frame per pose |
| Size | Fist and fingers match a reference character, measured against body height, within 5% | The ratio as a number |
| Grip | Every finger touches the handle, none inside it, no visible gap; the shield hand closes on a real handle | Close-up frames and the gap in millimeters |
| Motion | Swing and guard idle retargeted by bone direction, same camera and timing as the reference video | Side-by-side frames |
| Every frame | Blade and shield never pass through the body; the fist never reads as a loose stack of fingers | Frame numbers of any problems |
| Hand-off | The agent looks at every frame itself before showing you | A short looping clip that opens on a strike |

**Pitfalls**

1. **"Recreate game X."** The agent will refuse or rewrite it. Describe the mechanics and use your own theme.
2. **Screenshots that look live but are frozen on frame one.** An unfocused Unity editor does this. Verify with the plugin's play-mode loop.
3. **The same agent builds and scores.** Scores inflate. Always use a fresh session or sub-agent.
4. **Two agents editing one scene file.** Conflicts. Split files by domain and commit each round.
5. **Image-to-3D characters without bones, or clothes that stretch.** Write bones in code or label parts before rigging; give cloaks their own chain.
6. **"Make it more realistic."** It does nothing. Ask for one concrete change per round.
7. **"Add effects."** The agent piles on meaningless particles ([example](https://x.com/optimus_a1/status/2128863246937702868)). Effects must serve a telegraph, a hit or feedback.
8. **A demo is not a game.** Even the strongest public example scored 5 to 6 with strict judges and loaded in over 10 seconds. Budget time for P5.
9. **Blender MCP has no guardrails.** Run it where there is no sensitive data. Some Godot MCPs change files on disk outside the editor's undo; use their own undo tool.
10. **Unreviewed third-party zips and installers.** Don't install them. Check the repo, the license and the activity first.
