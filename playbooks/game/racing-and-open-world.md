---
slug: racing-and-open-world
category: game
title: 3D racing and open-world exploration with AI agents
summary: Lay the route before the facades, make cars and cities in code, and check every round against a fixed reference shot. A playbook for driving, racing and explore-on-foot games built with coding agents.
version: 1.0
order: 3
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a chase-camera view of a car on a road curving into a small city, with a landmark tower visible well before the turn and a route map card in the corner"
---

**Route first, facades later.** Cars and whole cities can be generated in code: two of the best recent driving demos shipped with no model files for the cars at all. Only characters need image-to-3D. And the core of an exploration game is not combat. It is whether a player who just drove or walked one lap can tell you the route.

The running example in this playbook is a small city explorer: one main street, six to eight landmarks, a stamp to collect at each, playable on a tablet in the browser. Swap in your own street, track or valley.

## Pick an engine

![Pick the engine by where the game will run. three.js with Rapier is the default](/playbooks/game/racing-and-open-world/engine.svg)

| Use | When | Real cost | Evidence |
| --- | --- | --- | --- |
| **three.js + Rapier** (default) | Plays in a browser or on a tablet; streets, cars and landmarks can be procedural | $0 (MIT and Apache-2.0) | A 1:64 die-cast racer with no models or textures took 42 minutes and 46.75M tokens and a bit over $26. [Post](https://x.com/itsfazley/status/2122938632508240288) |
| Your own WebGL2 renderer | Smallest possible download, or a tech showcase | $0 | An open-world 1986 Miami drive with a hand-written renderer: city, cars and sound all in code. [Post](https://x.com/sousa_brothers/status/2122364817516200431) |
| Godot 4 + an MCP server | You want a native build and Godot physics | Free | A night-city drift racer in 72 hours with Claude Code driving Godot 4 through MCP. [Post](https://x.com/JellyfishA11755/status/2106942253398987201) |
| Unreal Engine 5 | Photoreal open world, console-grade look | Free; 5% royalty after $1M gross per game | Two agents got the same prompt and references in UE 5.8 with an image-to-3D plugin; the author reports about $300 spent. [Post](https://x.com/Enzoxbt01/status/2112572342639656970) |

Default: three.js with [Rapier](https://github.com/dimforge/rapier.js) physics and a toon shader, streets from OpenStreetMap or OpenGeoWorld, characters from image-to-3D plus Mixamo animation.

## References worth studying

**Driving and racing**

| Work | What to learn |
| --- | --- |
| [Meng To, cyberpunk driving game *Tideworks*](https://x.com/MengTo/status/2126904192682033293) | Every car and the whole city are code; only the characters came from image-to-3D. Three days of agent time. He open-sourced the method as three skills: [image-to-3d-character](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/image-to-3d-character), [model-procedural-3d-cars](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/model-procedural-3d-cars) and [build-retrofuturistic-3d-worlds](https://github.com/MengTo/Skills/tree/main/agent-skills/game-development/build-retrofuturistic-3d-worlds). |
| [itsfazley, 1:64 die-cast desk racing](https://x.com/itsfazley/status/2122938632508240288) | Coffee-mug corners, book-stack jumps, slipstream overtakes, no models or textures. A tabletop scale is a great theme: the furniture is the track. |
| [marginsystems, rainy neon city drift](https://x.com/marginsystems/status/2119980191720395079) | A strong look from one session of about two hours, with the car built in Blender. |
| [PhookyCom, a kart racer in about 8 hours](https://x.com/PhookyCom/status/2094756425696161894) | A loop of build, test, critique, improve, repeat, run per feature until each one is good enough. |
| [Open-world 1986 Miami drive](https://x.com/sousa_brothers/status/2122364817516200431) | The minimal-size route: no engine at all. |

![*Tideworks*: a procedural cyberpunk driving game whose crew screen shows the only image-to-3D models in it. Image: [Meng To on X](https://x.com/MengTo/status/2126904192682033293)](/playbooks/game/racing-and-open-world/ref-mengto-cyberpunk-driving.jpg)
![A 1:64 die-cast racer on a cluttered desk, built with no model files or textures. Image: [itsfazley on X](https://x.com/itsfazley/status/2122938632508240288)](/playbooks/game/racing-and-open-world/ref-itsfazley-diecast-racing.jpg)
![A first-person game built on top of a ready-made three.js sakura valley scene. Image: [Meng To on X](https://x.com/MengTo/status/2121139143615074501)](/playbooks/game/racing-and-open-world/ref-mengto-sakura-valley.jpg)

**Open exploration and walkable scenes**

| Work | What to learn |
| --- | --- |
| [Saccc, video to game](https://x.com/Saccc_c/status/2130119428226568567) | Generate one continuous route video first and use it as the benchmark. Pull frames to build the three.js scene, and turn a phone video of a real person into skeletal animation. Every reference comes from the same clip, so scale and light stay consistent. Each round, compare a same-angle screenshot to the original frame. |
| [Meng To, *Cloud Pass* endless ride](https://x.com/MengTo/status/2125995984400654658) ([play](https://threeui.com/cloud-pass)) | Fisheye plus parallax make a simple scene feel fast. Camera language does a lot of the work. |
| [Meng To, first-person game on a sakura valley scene](https://x.com/MengTo/status/2121139143615074501) ([scene](https://threeui.com/three-js/sakura-river-valley)) | Start from a good scene, then put the gameplay in it. |
| [Meng To, walkable apartment in three.js](https://x.com/MengTo/status/2120746846402564163) | A full tutorial for indoor walking; the pattern for "enter the shop" moments. |
| [OpenGeoWorld](https://github.com/perezjoan/opengeoworld) ([post](https://x.com/dextune/status/2129176457549058230)) | Turns any place on Earth into a walkable 3D city (three.js plus Rapier, MIT) and exports GLB, GeoJSON or 3D Tiles. One export covers a radius of up to 1 km, so stitch longer routes from tiles. |
| [Vibe-coding an open world, day 5](https://x.com/ACutiePie1/status/2092365200825651495) | Bridges, a waterfall, fog: add environment pieces one at a time. |
| [HaileyAILabs, a miniature-world adventure](https://x.com/haileyailabs/status/2130582602247737400) ([play](https://playminiature3d.com)) | 14 days with Codex, an image-to-3D service and three.js, Vite and TypeScript: a third-person adventure with about a hundred 3D assets across five zones. Story, zone gameplay and the asset list came before any code. The heroine is about 18.9K triangles. One agent builds, a second one tests and reviews. |

## Hard rules for this genre

Most of these come from the driving and world skills in [MengTo/Skills](https://github.com/MengTo/Skills).

![Route first: one station system shared by road, curbs, colliders and buildings, and each landmark read at least three seconds before its turn](/playbooks/game/racing-and-open-world/route-first.svg)

1. **Route before facades.** Lay the route out at real vehicle scale and drive it at normal cruising speed with the normal chase camera. A landmark must be visible before the turn it marks, not at it. At 40 km/h a sign 33 m before the junction gives the driver only about 3 seconds (`build-japanese-driving-towns`).
2. **One station system.** Road surface, colliders, curbs, buildings and landmarks all use distance along the centerline, side offset and height. Tires, collision and curbs share one road-height query (`build-japanese-driving-towns`, `build-retrofuturistic-3d-worlds`).
3. **One job per district.** Decide what the driver reads first, then put the detail at the stopping points. Instance repeated parts; spend unique geometry only on silhouettes a player could name.
4. **Cars start from hard points.** Metres, +Y up, +Z toward the nose. Record length, track, axle centers, tire radius and width, and roof height. One steering value drives the wheels, the steering wheel and the hands. Traffic cars share the same dimensions and drop detail with distance, but keep the roofline, wheel arches and headlamp signature (`model-procedural-3d-cars`).
5. **Readable camera before cinematic camera.** Smooth the position and the look-at point separately. On touch screens, keep the camera gesture zone apart from the move and action buttons (`build-game-camera-controls`). On a tablet this is not optional.
6. **Compare against the reference from the same shot.** Fix one route station, camera and time of day. Capture the game at the same crop as the reference, list the biggest differences in framing, light, materials and detail, and fix the top one (the reference loop in `build-retrofuturistic-3d-worlds`; Saccc does the same with original video frames).
7. **Count runtime size by category before release.** Procedural geometry still ships textures, baked light, reflection data, characters and audio.

![Car hard points come before the body: length, wheelbase, tire radius and roof height in metres, and one steering value for everything that turns](/playbooks/game/racing-and-open-world/car-hardpoints.svg)

## What you need

**Engine, physics, map**

- three.js plus [Rapier](https://github.com/dimforge/rapier) (the [JavaScript bindings](https://github.com/dimforge/rapier.js) ship as `@dimforge/rapier3d-compat`); [Jolt](https://github.com/jrouwe/JoltPhysics) as an alternative.
- Pathfinding for traffic and characters: [Recast](https://github.com/recastnavigation/recastnavigation).
- Street base: [OpenGeoWorld](https://github.com/perezjoan/opengeoworld), or OpenStreetMap outlines plus a Python script the agent writes to build the buildings in Blender.
- Engine MCP servers: [godot-mcp](https://github.com/tomyud1/godot-mcp) for Godot, [Unreal_mcp](https://github.com/ChiR24/Unreal_mcp) for Unreal.
- Low-poly props: [Polyfork](https://github.com/lucas-martinic/polyfork-catalog) (about 2,800 models, with an MCP server). CC0 scans: [Poly Haven](https://polyhaven.com).

**Agent skills**

- From [MengTo/Skills](https://github.com/MengTo/Skills): `model-procedural-3d-cars`, `build-retrofuturistic-3d-worlds`, `build-japanese-driving-towns`, `image-to-3d-character`, `site-3d-game-structures`, `texture-3d-game-landscapes`, `author-game-levels`, `build-game-camera-controls`, `build-wayfinder-hud`, `design-glass-game-hud`, `build-mobile-threejs-games`, `optimize-threejs-games`, `test-playable-web-games`, `ship-web-games`.
- [Three.js Game Skills](https://github.com/majidmanzarpour/threejs-game-skills): ten skills with an effects starter pack and automated playtesting.
- [world-taste](https://github.com/StarKnightt/world-taste): 20 art directions with real sun angles, fog and palettes.
- [papercraft](https://github.com/xikhar/papercraft): a pop-up-book paper style, a good alternative look.
- [dream-loop](https://github.com/achimala/dream-loop) to chase a target screenshot, and [Experience Engine](https://github.com/Justin-sky/experience-engine-skill) for a design review in a fresh session.

**Assets and motion**

- Characters: an image-to-3D service (multi-view, well under a dollar each) or free local models, [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) and [TRELLIS.2](https://github.com/microsoft/TRELLIS.2). Clean up and rig in Blender, then animate with Mixamo.
- Custom motion: film it on a phone and convert with [RGB MoCap](https://github.com/toyxyz/toyxyz_RGBMocap). Its model is non-commercial, so use it for personal projects only.
- Cars and buildings: generate them in code first (`model-procedural-3d-cars`, Blender Python). For procedural scenes and buildings in Blender: [infinigen](https://github.com/princeton-vl/infinigen) (procedural nature, interiors and objects), [BlenderProc](https://github.com/DLR-RM/BlenderProc) (scripted rendering pipeline, GPL), [building_tools](https://github.com/ranjian0/building_tools) (parametric floors, doors, windows), [sdf](https://github.com/fogleman/sdf) (meshes from signed distance functions), and [future-city-walk](https://github.com/awesomeguy2323/future-city-walk) (a procedural city with zero external models, prompt included).
- Scene and mood references: [ThreeUI](https://threeui.com) scenes such as Sakura River Valley and Cloud Pass. Its free community scenes have MIT source in [MengTo/threeui](https://github.com/MengTo/threeui), including named camera tables and dynamic pixel ratio for mobile.
- Sound: [earshot](https://github.com/Leonxlnx/earshot) and [plinkfx](https://github.com/maximilianfeix/plinkfx) for UI and pickups; record or generate engine, footsteps and ambience.

**Budget for one route or one district**

| Item | Free | Paid |
| --- | --- | --- |
| Cars, buildings, roads | Code or Blender Python, $0 | none |
| 1 to 3 characters | Hunyuan3D or TRELLIS locally | Image-to-3D service, $1 to $2 |
| Reference images or route video | A local image model | Image or video model, pay per use |
| Agent | The Claude Code or Codex subscription you have | A long run costs around $20 to $30 |

## The brief to hand your agent

```yaml
# brief.explore.yaml
project: "<name>"
one_liner: "<who, where, drives/walks/flies, looking for what>"
mode: drive               # drive | walk | ride | fly | mixed
engine: three.js+rapier
platforms: [tablet-safari, desktop-chrome]   # phones and tablets need a touch plan
core_loop: "follow the route -> spot a landmark -> arrive -> collect or interact -> next landmark"
route:
  source: "OpenStreetMap / OpenGeoWorld export / hand-drawn path / reference video"
  length_minutes: 4        # one lap at normal speed
  landmarks:               # in order; say what the player reads first
    - {name: "<landmark 1>", first_read: "<silhouette or light seen from far>", stop_detail: "<what you see once stopped>"}
  district_changes: ["<how district A looks different from B>"]
camera_controls:
  camera: "third-person chase with damping"   # chase | third-person | first-person | fisheye-parallax
  pc: "WASD / arrow keys"
  touch: "virtual stick bottom left, jump/action on the right, separate camera gesture zone"
  gamepad: optional
vehicle_or_avatar:
  type: "<car model / character>"
  hard_points: {length_m: 4.2, wheelbase_m: 2.6, tire_radius_m: 0.33}   # driving only
  character_input: "A-pose, flat light, gray background"
art_anchor:
  refs: ["<3 to 5 reference images or video frames>", "<a ThreeUI scene, optional>"]
  style: "<e.g. toon with outlines; rainy neon night; pop-up paper>"
  time_of_day: [day, night]
collectibles: {type: "<stamps / coins / photos>", count: 8, celebration: "<completion animation>"}
feel_targets:
  speed_sense: "<e.g. fisheye + parallax + speed lines>"
  readability: "landmarks visible before the turn; nobody gets lost"
win_loss: {win: "<collect all / reach the end / time>", loss: "<none, or time out>"}
privacy: "no real home addresses, private names or trademark logos in a public build"
done:
  - "new game -> full route -> end screen, no console errors"
  - "fully playable by touch on a tablet at >= 30 fps; desktop >= 60 fps"
  - "every landmark visible before its junction (screen recording as proof)"
  - "same shot vs reference: two blind judges each score >= 8/10 (take the lower)"
  - "runtime size listed by category; first load <= 10 seconds"
```

## Step by step

![Seven phases, each with a gate. Getting lost in playtest sends you back to the route; drift from the reference sends you back to the look](/playbooks/game/racing-and-open-world/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Design and review** | Turn the brief into a short design doc. Review it in a fresh session with Experience Engine: is the core loop strong enough that someone wants another lap? | Design doc and review; you decide ship or kill |
| **P1 Visual anchor** | Either generate a top-down route map, key frames and a four-view of the main character, then one continuous route video (the Saccc method); or pick 3 to 5 ThreeUI scenes or photos. Fix one route station, camera and time of day as the comparison point. | `reference/route-video.mp4` or `reference/*.png`; `qa/rubric.md` |
| **P2 Graybox and core loop** | Route first: road height, colliders and curbs on the station system. Box landmarks placed where they read before each turn. A capsule character or box car that drives and walks. Collecting and a counter. Touch joystick. | Playable URL; a recorded lap; can you name the route afterwards? |
| **P3 Assets, rigging, motion** | Car: hard-point table, then a procedural body. Buildings: OpenGeoWorld GLB or Blender Python. Characters: image-to-3D, rig, Mixamo or phone motion capture. Traffic shares the car dimensions and drops detail with distance. | `assets/` plus a source and license list |
| **P4 Light, shaders, UI, audio** | Toon, rainy night, day and night. Wet-road reflections keyed to road coordinates; emissive signs with pools of light at doorways. Fisheye, parallax, speed lines. A HUD with `design-glass-game-hud` or `build-wayfinder-hud`. Engine, footsteps, ambience. | Before and after screenshots from the same shot |
| **P5 Playtest and visual QA** | A full lap in each direction, a slow approach to every stop, a lap in rain at night. Side-by-side with the reference or original video frame. Blind scoring, lower score wins. A scripted bot drives laps to find places it gets stuck. | `qa/` scores and an issue list |
| **P6 Package and ship** | `optimize-threejs-games`, `build-mobile-threejs-games`, size count by category, `ship-web-games`. Share a private link before a public one. | Live link, version and changelog |

![The same-shot loop: capture, rank the gaps, fix only the biggest one, capture again until both judges reach 8 of 10](/playbooks/game/racing-and-open-world/review-loop.svg)

## Prompts and pitfalls

A starting prompt for P2:

```text
Read brief.explore.yaml. Build the route first, not the facades.
Lay out the route in metres on one station system (distance along the centerline,
side offset, height) shared by road surface, colliders, curbs, buildings and landmarks.
Block each landmark as a box and place it where it is visible before the turn it marks,
at normal speed with the normal chase camera.
Make it playable in tablet Safari with a virtual joystick.
Self-test: drive one full lap in each direction and report every spot
where you could not see the next turn in time.
```

The car, for P3:

```text
Model the player car procedurally in three.js. Start from a hard-point table
in metres (+Y up, +Z toward the nose): length, track, axle centers,
tire radius and width, rocker height, windshield base, roof peak.
One steering value drives the wheels, uprights, steering wheel and hands.
Traffic cars share these dimensions and lose detail with distance,
but keep the roofline, wheel openings and headlamp signature.
```

The reference loop, for P4 and P5:

```text
Save one fixed route station, camera and time of day. Capture the game
at the same crop as reference/<file>. Rank the largest visible differences
in framing, lighting, materials and detail. Fix only the top one, then capture again.
Repeat until both judges score at least 8 of 10. Show me before and after screenshots each round.
```

Two more patterns, in short:

- *Route video (Saccc):* hand the video model the route key frames and the character image and ask for one continuous chase-camera shot, about 35 seconds, following the key frames in order, natural light, smooth motion, no cuts.
- *Builder and reviewer (HaileyAILabs):* the reviewer agent never edits the project. It reproduces the problem from screenshots and the running build, sorts the cause (shape, material, light, camera, interaction, performance), proposes a plan with priorities and acceptance checks, and waits for your OK. The builder changes only the agreed scope, keeps story, collision, saves and accepted features intact, and hands back a testable build. The reviewer then tests against the same checks with same-shot comparisons, and marks anything it could not actually test instead of passing it.

**Pitfalls**

1. **Pretty facades first, messy route later.** Everything gets redone. Settle the route and the station system first.
2. **"Make me a Porsche GT3 RS."** One builder spent $21 and 34 minutes and got a boxy go-kart ([post](https://x.com/axon_wire/status/2120510791224889651)). Give hard points and front, side and rear references, not a model name.
3. **Real trademarks.** Casino, car-maker or shop logos are fine for a private build; remove them before anything public. Claude Code turns requests to recreate a named game into original designs, so describe mechanics and use your own theme.
4. **OpenGeoWorld covers up to 1 km per export.** Stitch longer routes from tiles and hide each seam behind a landmark.
5. **Camera gestures and the joystick fight over touches.** Split the screen into zones (`build-game-camera-controls`).
6. **A modeled character that clashes with a code-built city.** Generate the character from the same style reference as the city.
7. **Size creep.** Procedural does not mean small. Count textures, lighting and audio; keep the first load under 10 seconds.
8. **Private places in public builds.** If a scene is based on a real home or neighborhood, leave out house numbers, street addresses and private names.
9. **Preloading later zones slows the start.** HaileyAILabs measured time to first control going from 4.28 s to 21.93 s, and P95 frame time in one zone from 62.9 ms to 92.2 ms. Get the player in first, prepare later zones in stages, and measure download, parse, texture decode, GPU upload and first render separately.
10. **Characters that float or slide.** Ground every building base, connect steps to the road, blend gravel, plants and dirt at the edges, and add contact shadows. Match footstep timing to movement speed so feet do not skate, and check riding or sitting poses from the player camera, not in a model viewer. For distance, layer a background that follows the camera, a simplified far-forest mesh and real 3D only up close.
11. **Frame drops on a tablet.** Keep silhouettes on the hero and near objects, share geometry and instance repeated plants (HaileyAILabs cut one fern from about 31K to 14K to 4K triangles across three LODs). When it stutters, turn off shadows, reflections, transparent foliage, particles and render scale one at a time to find the cost.
