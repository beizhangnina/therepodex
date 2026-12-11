---
slug: 2d-anime-hd2d-and-pixel
category: game
title: 2D, anime, HD-2D and pixel games with AI agents
summary: Put the pixel rules in the spec, lock one palette and one master reference, then pick a code or art route for sprites. A playbook for pixel platformers, metroidvanias, HD-2D RPGs and anime 2D games built with coding agents.
version: 1.0
order: 4
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a magnifier over a pixel hero on a grid, the same hero on a 3D diorama stage with a glowing lamp and blurred bands, and a locked palette beside a strip of animation frames"
---

**Blur and drifting faces are the two things that kill a pixel game.** Most blurry pixel art breaks one of eight simple rendering rules, and most "every frame looks like a different character" comes from generating frames without one fixed reference. So write the pixel rules into the spec before any code, then choose one asset route: everything drawn by code, or one approved piece of art turned into animation frames by a sprite tool. HD-2D is the same pixel sprites placed in a 3D world, finished with tilt-shift blur, bloom and dynamic light.

## Pick an engine

![Pick the engine by what you are making. Phaser 4 is the default for 2D on the web](/playbooks/game/2d-anime-hd2d-and-pixel/route.svg)

| Use | When | Real cost | Evidence |
| --- | --- | --- | --- |
| **[Phaser 4](https://github.com/phaserjs/phaser)** (default for 2D web) | Platformers, top-down RPGs, 2D action; you want steady 2D physics and a sprite pipeline | Free. A 345 KB bundle, a million sprites in one render, and a `skills/` folder for Claude Code and Codex in the repo | [Post](https://x.com/songsong/status/2128294268460728326) |
| Plain WebGL2 (procedural pixels) | No art files at all, pixel art with real-time light | $0 in assets | xikhar's *Emberwick*, a pixel metroidvania made in a day with no engine, no libraries and no sprite sheets; every pixel is computed and lit at runtime. [Post](https://x.com/xikhar/status/2127443467651747840) |
| three.js (HD-2D) | Pixel characters inside a 3D world | $0 | hakimieiqbal's HD-2D prototype: tilt-shift, bloom and dynamic light; pixel art and 3D models generated in code, only the music came from Suno. [Post](https://x.com/hakimieiqbal/status/2107804983416467598) |
| [Godot 4](https://github.com/godotengine/godot) | A native build for Steam; you want 2D nodes and TileMap | Free | A solo route: a coding agent plus a skill library, Godot or Phaser, ComfyUI for art and GitHub Actions for builds. [Post](https://x.com/cryy666666/status/2126868591614288359) |
| Unity | HD-2D with day, dusk and night lighting switches | Personal tier is free | Claude Code building an HD-2D seaside town in Unity (the skill was not released). [Post](https://x.com/spark_tron/status/2129589729599565835) |

Default: Phaser 4 for 2D action and platformers. Plain WebGL2 with [pixelcore](https://github.com/xikhar/pixelcore) when you want lit pixel art with no asset files. three.js or Unity for HD-2D.

## References worth studying

| Work | What to learn |
| --- | --- |
| [xikhar, *Emberwick*](https://x.com/xikhar/status/2127443467651747840) | Procedural pixels with real-time light. The author also released [pixelcore](https://github.com/xikhar/pixelcore), a zero-dependency WebGL2 engine packaged as an agent skill: light is computed first, then pressed back into a fixed palette. Meng To [singled it out](https://x.com/MengTo/status/2129251251632435594). |
| [hakimieiqbal, HD-2D with no asset files](https://x.com/hakimieiqbal/status/2107804983416467598) | The three HD-2D finishing effects in one scene: tilt-shift, bloom, dynamic light. Combat was still in alpha. |
| [AutoSprite with Claude Code, an HD-2D RPG](https://x.com/AutoSpriteio/status/2115429880045432946) ([second post](https://x.com/dyfwsammy/status/2119097108611387494)) | Scope for four heroes with 8-direction pixel animation, 3D stages and cinematic battles. This is a commercial tool's own post, so read it as a demo. |
| [zer0point, dark fantasy pixel game](https://x.com/zer0point_eth/status/2120512180466467101) | Gothic architecture with fog, real-time combat, moving light, and bridge, castle and dungeon levels. Useful for the order in which to prompt level mood. |
| [The eight pixel rules](https://x.com/froessell/status/2121532233345282058) | A short checklist credited to @asynkimo. Restated in the hard rules below; paste it into your spec. |
| [RealAstropulse on fake pixel art](https://x.com/RealAstropulse/status/2121275582185189564) | General image models produce art that only looks like pixels, and a coding model drawing a sprite pixel by pixel is slow. Use a tool built for game art, or procedural code. |
| [sprite-stacking](https://github.com/danielwh2/sprite-stacking) ([demo](https://x.com/dextune/status/2124933500784574832)) | Top, side, front and back views become a rotatable pseudo-3D sprite. Good for vehicles and props. |
| [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) ([demo](https://x.com/beyondtheboxcn/status/2127205973689311374)) | One piece of art becomes a full set of true pixel frames with a locked 16-color palette, flicker control and fringe cleanup. Exports for Godot 4, Aseprite, Tiled, LDtk and the web. |
| [Seven MIT tools for pixel games](https://x.com/beyondtheboxcn/status/2129208061566853513) | A quick map of the tool choices in "What you need". |
| [PixelFX](https://github.com/patch-gg/pixelfx) ([post](https://x.com/Tao_Builds/status/2128606924736544793)) | 244 real-time pixel effects in code, with a skill: explosions, lightning, fire, ice, portals. |
| [Ming-Image Design Layer](https://x.com/superalesha/status/2128153879548244334) | The route for anime 2D: one flat character image split into 35 RGBA layers with hidden pixels filled in, ready for Spine or Live2D rigging. Heavy: about 60.7 GB in BF16, one 24 GB card when quantized. |
| [papercraft](https://github.com/xikhar/papercraft) | A pop-up book paper style, an alternative 2.5D look. |
| ThreeUI [Ashforge](https://threeui.com/landing-pages/ashforge-landing-page) and [Cathode Console](https://threeui.com/backgrounds/cathode/console) | A visual bar for a pixel game's site and title screen: CRT terminals, embers, glowing controllers. |

![*Emberwick*, a pixel metroidvania where every pixel is procedural and lit in real time. Image: [xikhar on X](https://x.com/xikhar/status/2127443467651747840)](/playbooks/game/2d-anime-hd2d-and-pixel/ref-xikhar-emberwick.jpg)
![An HD-2D village gate: pixel characters in a 3D scene with tilt-shift, bloom and dynamic light. Image: [hakimieiqbal on X](https://x.com/hakimieiqbal/status/2107804983416467598)](/playbooks/game/2d-anime-hd2d-and-pixel/ref-hakimieiqbal-hd2d.jpg)
![A dark fantasy pixel level: a fog-covered bridge under a red moon. Image: [zer0point on X](https://x.com/zer0point_eth/status/2120512180466467101)](/playbooks/game/2d-anime-hd2d-and-pixel/ref-zer0point-dark-fantasy.jpg)
![A general image model's "pixel art": it looks right at a glance but sits off any real grid. Image: [RealAstropulse on X](https://x.com/RealAstropulse/status/2121275582185189564)](/playbooks/game/2d-anime-hd2d-and-pixel/ref-realastropulse-fake-pixels.jpg)

## Hard rules for this genre

**The eight pixel rules** (from @asynkimo, in our words). Paste them into your spec as written here, and check every screen against them.

1. Nearest-neighbor texture filtering. No mipmaps, no lossy compression.
2. One base resolution, scaled up by whole numbers only.
3. The camera and every sprite snap to whole pixels.
4. One pixel size across the whole game.
5. No free rotation at runtime. Use drawn rotation frames or 90 degree steps.
6. Pixel fonts at their native size, antialiasing off.
7. Particles live on the same pixel grid as sprites.
8. Check every new asset next to a tile at 1x.

**Four more from the tools in this playbook**

9. **Lock the palette.** One palette per game. Agent Sprite Forge locks 16 colors; pixelcore computes light and then presses it back into a fixed palette.
10. **One master reference per character.** Approve one image first and make every frame refer to it. This is what stops a face changing from frame to frame.
11. **Snap AI "pixel art" to a real grid.** Run it through [Pixel Snapper](https://github.com/Hugo-Dz/spritefusion-pixel-snapper) to align it to whole pixels and quantize the palette.
12. **HD-2D is finishing work.** Tilt-shift, bloom and dynamic light come late. Sprites only react to light if they have normal maps ([Sprite Normals](https://github.com/Hugo-Dz/spritefusion-sprite-normals)). To stop 3D-to-pixel rendering from shimmering, use [Texel Splatting](https://github.com/dylanebert/texel-splatting).

![HD-2D as five layers. The rust layer is the one people forget: sprites without normal maps stay flat under the lights](/playbooks/game/2d-anime-hd2d-and-pixel/hd2d-stack.svg)

Two rules shared with every game playbook apply here too: make it playable before you make it pretty, and the agent that built a round does not score it. Use a fresh session to review, two judges, and keep the lower score.

## What you need

| Need | Pick |
| --- | --- |
| Engine | [Phaser 4](https://github.com/phaserjs/phaser), [Godot](https://github.com/godotengine/godot), [three.js](https://github.com/mrdoob/three.js) or plain WebGL2 |
| 8-direction RPG characters | [SpriteKiln](https://github.com/LucasJRamos/spritekiln): define a 3D skeleton and moves in YAML, get 8-direction or side-view pixel animation with normal and glow layers, attach points and event frames, exported for Godot, Unity or Aseprite. Or [PerfectPixel Studio](https://github.com/gykim80/perfectpixel-studio), which needs your own image API key. Add Sprite Normals. |
| One piece of art to frames | [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) (MIT), [sprite-gen](https://github.com/aldegad/sprite-gen) |
| Vehicles and props at 360 degrees | [sprite-stacking](https://github.com/danielwh2/sprite-stacking), installed as a skill; needs Node 22.20 or newer |
| Procedural pixel scenes | [pixelcore](https://github.com/xikhar/pixelcore), installed as a skill |
| Pixel effects | [pixelfx](https://github.com/patch-gg/pixelfx); node-based [Pixel Composer](https://github.com/Ttanasart-pt/Pixel-Composer) |
| 3D to pixels without shimmer | [Texel Splatting](https://github.com/dylanebert/texel-splatting) (the demo needs WebGPU), [Surface Fleck Rendering](https://github.com/ycz15262746/Surface-Fleck-Rendering) (experimental) |
| Levels and tiles | [LDtk](https://github.com/deepnight/ldtk); pixel editing in [Pixelorama](https://github.com/Orama-Interactive/Pixelorama) ([source list](https://x.com/0xqyzo/status/2129023294984860085)) |
| Anime 2D rigging | Ming-Image Design Layer to split layers, then Spine or Live2D. GPU heavy, so use it only when you need it. |
| Godot effects and MCP | [maneki-vfx](https://github.com/francosae/maneki-vfx) (Godot 4.7+); [godot-mcp](https://github.com/tomyud1/godot-mcp) or [Godot-MCP-Native](https://github.com/yurineko73/Godot-MCP-Native) ([source](https://x.com/BeyondTheBoxCN/status/2130626011460931750)) |
| Agent skills | [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills), 70+ skills across Phaser, Godot, Unity and three.js ([recommended here](https://x.com/Voxyz_ai/status/2114099613808353561)); [MengTo/Skills](https://github.com/MengTo/Skills) for `ship-web-games` and `workflow-score-to-target`; [Experience Engine](https://github.com/Justin-sky/experience-engine-skill) for design review |
| Audio | Suno for music (the HD-2D example used it); [plinkfx](https://github.com/maximilianfeix/plinkfx) and [earshot](https://github.com/Leonxlnx/earshot) for code-made sound effects |
| Publishing | itch.io with [butler](https://github.com/itchio/butler); small web games also fit portals such as CrazyGames |

**Budget:** $0 in assets on the all-code route. On the art route, an image API for a handful of images per character. Use the agent subscription you already have.

## The brief to hand your agent

```yaml
# brief.2d.yaml
project: "<name>"
one_liner: "<who, in what world, doing what>"
style: pixel            # pixel | hd-2d | anime-2d | papercraft
genre: metroidvania     # platformer | metroidvania | top-down-rpg | jrpg | action-2d
engine: phaser4         # phaser4 | webgl2 | threejs | godot4 | unity
pixel_rules:            # required for pixel and hd-2d
  base_resolution: [320, 180]
  scale: integer-only
  palette: "<16 colors as hex, or a reference image>"
  pixel_size: 1
  filter: nearest
  rotation: "drawn frames or 90 degree steps only"
core_loop: "<e.g. explore -> gain an ability -> open a new area -> boss>"
camera_controls:
  camera: "side-scrolling follow, snapped to whole pixels"   # side | top-down | hd-2d-diorama
  pc: "arrows or WASD, J attack, K jump"
  gamepad: true
  touch: optional
characters:
  - {name: "<hero>", master_ref: "<one approved image>", directions: 8, anims: [idle, run, jump, attack, hurt, death]}
art_anchor:
  refs: ["<3 to 5 reference shots>"]
  lighting: "<e.g. moving torches with glow>"
  hd2d_post: {tilt_shift: true, bloom: true, dynamic_lights: true}   # hd-2d only
level_spec: {rooms: 12, tool: LDtk, biomes: ["<area 1>"]}
win_loss: {win: "<>", loss: "<>"}
audio: {music: "<music tool>", sfx: "plinkfx / earshot"}
done:
  - "a screenshot check for each of the 8 pixel rules, next to a 1x tile"
  - "every animation frame shares one face and one palette (side-by-side sheet as proof)"
  - "one full run from start to end with no errors; playable on a gamepad"
  - "blind review: two judges, each score >= 8/10, lower score counts"
  - "60 fps on desktop; first web download <= <N> MB"
```

## Step by step

![Seven phases, each with a gate. A failed pixel rule goes back to sprites; drift from the target shot goes back to the look](/playbooks/game/2d-anime-hd2d-and-pixel/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Design and spec review** | Turn the brief into a spec and paste the eight pixel rules into it unchanged. Review it in a fresh session with Experience Engine. For a metroidvania, check ability gates and backtracking routes; for an RPG, combat pacing. | Spec approved by you |
| **P1 Visual anchor** | Make 3 to 5 fake finished screenshots at the same resolution and palette. Approve one master image of the hero. For HD-2D, add one target shot of a pixel character standing in the 3D scene. | `reference/`, `qa/rubric.md` |
| **P2 Graybox and core loop** | Box characters and plain tiles. Tune movement feel (acceleration, coyote time, jump buffering), one attack, one enemy, one save point. Snap the camera to whole pixels from day one. | A playable URL and a table of feel values |
| **P3 Assets and animation** | Code route: pixelcore or procedural drawing, then palette quantizing. Art route: Agent Sprite Forge or SpriteKiln for frames, Pixel Snapper to fix the grid, Sprite Normals for light. Props through sprite-stacking. Anime portraits through Ming-Image layering into Spine or Live2D. | Sprite sheets plus a source list |
| **P4 Light, shaders, UI, audio** | Normal maps plus dynamic light. HD-2D finishing (tilt-shift, bloom). Effects from pixelfx on the same grid. Pixel fonts at native size. Music plus code-made sound effects. | Before and after shots, one at 1x and one scaled |
| **P5 Playtest and QA** | A screenshot check for each pixel rule. A side-by-side sheet of every frame to catch drift. A scripted run through each level. Blind review, lower score counts. | `qa/` score sheet |
| **P6 Package and ship** | Web with `ship-web-games`, itch.io with butler, or a Godot export. | Link plus changelog |

![P3 in detail: a code route, an art route and a props route, all ending in sprite sheets with a source list](/playbooks/game/2d-anime-hd2d-and-pixel/sprite-pipeline.svg)

## Prompts and pitfalls

Start every project by putting the rules in front of the agent:

```text
Before writing code, copy the eight pixel rules from this brief into SPEC.md and apply
them everywhere: nearest filtering with no mipmaps or lossy compression; one base
resolution scaled by whole numbers; camera and sprites snapped to whole pixels; one
pixel size; no free rotation (drawn frames or 90 degree steps); pixel fonts at native
size with antialiasing off; particles on the sprite grid; every new asset checked
beside a 1x tile.
```

A procedural pixel game in the browser:

```text
Read brief.2d.yaml. Build an original pixel metroidvania in the browser on plain WebGL2:
no engine, no libraries, no sprite files. Draw and light every pixel in code at runtime,
then quantize to the palette in the brief. Start with one room, the movement feel and
one enemy. Test it with a scripted run and send me screenshots at 1x and 4x.
```

Turning it into HD-2D:

```text
Switch to HD-2D: the pixel characters now stand in a 3D world. Add tilt-shift blur,
bloom and dynamic lights. Generate both the pixel art and the 3D models in code. Give
every sprite a normal map so it reacts to the lights. The pixel rules still apply to
sprites; the 3D world may use smooth shading.
```

**Pitfalls**

1. **The picture is blurry.** Almost always one of the eight rules is broken: linear filtering, a non-integer scale, or a camera between pixels.
2. **Asking a general image model for pixel art, or a coding model to place pixels one by one.** Slow, and the result is fake pixels. Use a dedicated sprite tool or procedural code.
3. **Faces and colors drift across frames.** One master reference, a locked palette, and Pixel Snapper on everything generated.
4. **HD-2D characters ignore the lights.** They have no normal maps.
5. **3D-to-pixel scenes shimmer when the camera turns.** Use Texel Splatting or Surface Fleck Rendering.
6. **Starting with account-gated tools.** AutoSprite and PerfectPixel need an account or an API key. Start with the free open-source route (Agent Sprite Forge, SpriteKiln, pixelcore), and never install an unreviewed third-party zip.
7. **Ming-Image needs a big GPU** (about 60.7 GB in BF16). Check your hardware or plan for a cloud GPU before you build the anime route around it.
8. **"Make me Octopath Traveler."** Ask for the mechanics and the HD-2D look with your own world and characters. Claude Code builds original games and games in a genre, not copies.
