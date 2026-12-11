---
slug: interactive-3d-and-motion-web
category: design
title: Interactive 3D and motion websites with AI agents
summary: Choose the lightest form that tells the story, then build a three.js or scroll-driven page with named cameras, a scroll timeline and a frame-time governor that keeps phones smooth.
version: 1.0
order: 2
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a browser window with a procedural hillside scene and a rust sun, a camera below a rail of camera marks, a scroll bar with chapter gates, and a phone with a frame-time meter"
---

**Only use real 3D when 3D is the subject.** If a layered image or a scroll-scrubbed video tells the story, use that. When you do need 3D, make it procedural (small files), give the camera named marks (so it stays under control), and adjust the pixel ratio from measured frame times (so phones stay smooth). This playbook covers 3D landing pages, scroll stories, virtual tours of a building, WebGL backgrounds and hero scenes.

## Pick a form first

![Pick the lightest form that carries the story. Procedural three.js is the default when visitors must interact](/playbooks/design/interactive-3d-and-motion-web/form.svg)

| Form | When to use it | Real cost | Evidence |
| --- | --- | --- | --- |
| **Layered transparent PNGs with parallax** | Atmosphere, an illustrated hero, phones must stay rock solid | Image generation; small files | ThreeUI's *Emberfall* paints the far city as layers projected from the main camera and uses true 3D only up close. |
| **Scroll-scrubbed video** | One continuous camera move through space (floor plan to room to sky) | One video generation call; large video files | A 30-second 2K shot that plays backward as you scroll. |
| **Procedural three.js scene** | Visitors interact, switch time of day, season or weather; total weight must stay small | Engine is free; 6 to 20 hours of agent steering | ThreeUI's *Seijaku* tour is all code and, by its author's account, under 1 MB before images. *Temple Night* and *Landscape* load no external assets. |
| **Baked GLB from Blender, scroll-driven camera** | A real building, floor-by-floor cutaways, you already have concept art | Blender is free; modeling time | Meng To turned five house concept images into a Blender model and then a scrollable, floor-by-floor tour. [Tutorial](https://youtu.be/mKpwAwg90Vc) |

Default: if it is not interactive, start with layers or video. If it is, use procedural three.js in a single HTML file.

**Time and size, as the authors report them (not re-measured):** a first prototype in 30 minutes and a finished piece in about 20 agent hours over four days (*Saltmere*); about six hours of steering to get fog, layout, scenes and animation working together (*Sylva*). A procedural three.js page often stays under 1 MB, while an animated video can reach 100 MB.

## References worth studying

ThreeUI ([source](https://github.com/MengTo/threeui), MIT for the Community items) is the best single shelf of agent-built three.js pages. Community items come with code and prompts; Pro items are paid, so treat them as screenshots only.

| Work | Tier | What to learn |
| --- | --- | --- |
| [Temple Night](https://threeui.com/three-js/temple-night) | Community | One procedural world engine reused for four places, HDR compositing, automatic pixel-ratio drop on touch screens, all textures drawn on a canvas. |
| [Landscape](https://threeui.com/three-js/landscape) | Community | Procedural terrain with light, sky, fog, stars, rain, lightning and snow switching between seven environment states (sunrise to snow). |
| [Kage](https://threeui.com/landing-pages/kage-landing-page) | Community | A full temple landing page with scroll scenes; Temple Night was extracted from it. |
| [Sylva Living World](https://threeui.com/three-js/sylva-living-world) | Community | Procedural plants and chapter-by-chapter lighting. |
| [Emberfall](https://threeui.com/emberfall) | Pro | Scrolling equals walking into a city; painted far layers plus 3D near field; the starting pixel ratio is computed from a pixel budget. |
| [Cloud Pass](https://threeui.com/cloud-pass) | Pro | A fisheye lens and a seamless looping parallax that also works for a scrolling landing page. |
| [Momiji Creek](https://threeui.com/three-js/momiji-creek) | Pro | Thirteen named camera marks, a 36 mm film gate, depth of field and water. |

Open-source pages and tours:

| Work | What to learn |
| --- | --- |
| [Seijaku](https://seijaku.mengto.here.now) ([source](https://github.com/MengTo/seijaku), [post](https://x.com/MengTo/status/2100254996654919897)) | A scroll tour of a Japanese house: room-to-room transitions, four seasons, light through the rooms, water. Built with a target-image loop; eight three.js skills were released with it. |
| [Sublevel Studio](https://mengto.github.io/sublevel-studio) ([source](https://github.com/MengTo/sublevel-studio)) | Tatami, sliding doors and procedural interiors for a themed studio site. |
| [Scroll World](https://github.com/oso95/scroll-world) | Turns a landing page into an immersive flying camera move driven by scroll. |
| [threejs-conference](https://github.com/ektogamat/threejs-conference) ([live](https://threejspunk.com)) | Anderson Mancini's open-source 3D conference site. |
| [A walkable apartment](https://x.com/MengTo/status/2120746846402564163) | Walk around in the browser and change lighting and render style live. |
| [KAIRO template on Aura](https://aura.build/templates/kairo-expedition) | GSAP plus Lenis smooth scroll, grain, marquee, an animated compass and a day/night switch, without any 3D. |

## Hard rules

![Text stays in the DOM. Under it, one world with a state table, named cameras and a scroll timeline feeds one HDR compositing pass](/playbooks/design/interactive-3d-and-motion-web/layers.svg)

1. **Text lives in the DOM, 3D lives in the canvas.** When you lower the pixel ratio the text stays sharp.
2. **Paint it before you model it.** Far scenery is a painted layer projected from the main camera, mirrored at the edges so pointer parallax never shows a seam. Only the near field is real 3D.
3. **Procedural first.** Draw textures (concrete, wet slate, cedar, roof tiles) with Canvas 2D instead of loading files; a ThreeUI component is often 100 to 200 KB. Do not let the agent "draw" houses or people in HTML. People and animals are still weak in code; use images or an image-to-3D tool.
4. **One world, several environment states.** Put light, sky, fog and glow strength in one parameter table and cross-fade between rows. Never rebuild the scene to change the time of day.
5. **Composite once, at the end.** Render to a half-float target, push emissive values above 1 into a four-level downsampled bloom, then do chromatic aberration, ACES tone mapping, a cool-shadow and warm-highlight grade, vignette and grain in one final pass. Fog color decides how dark the distance looks more than any material does.
6. **A named camera table.** Each mark is `{eye, aim, fov, focus}` and the camera interpolates between marks. Set focal length, focus distance and aperture separately, with `fov = 2*atan(sensorHeight/(2*focalLength))`. Never let the agent place the camera ad hoc.
7. **Scroll is the timeline.** Lenis for smooth scroll, GSAP ScrollTrigger for chapters. Chapter cameras follow scroll progress with damping. Preload the next chapter, and if it is not ready, hold the scroll at the chapter gate.
8. **Govern the frame time on phones.** See the loop below.
9. **Six checks for every 3D piece:** resize, mobile, reduced motion, visibility (pause when hidden), teardown (dispose on unmount) and console health.
10. **Respect `prefers-reduced-motion`.** No scrubbing; the hero is one screen tall with a still frame and the headline; chapter changes become simple cuts.
11. **Drive it with a target image.** Generate the finished shot first, then have a separate critic compare the live render against it, round after round ([dream-loop](https://github.com/achimala/dream-loop) works this way).
12. **Respect licenses.** MIT Community code can go into `reference/threeui/<name>/` with a prompt that says to reuse lighting, materials and UI treatment while keeping your own layout and copy. Paid items you have not bought are screenshots only: do not scrape or copy their source. Free templates marked personal use only are not for shipping.

![The frame-time governor: measure about 40 frames, lower the render scale when slow, raise it slowly when fast](/playbooks/design/interactive-3d-and-motion-web/governor.svg)

The governor in numbers: touch devices start on a low tier with the pixel ratio capped at 1.4 (1.8 on the high tier) and shadows off. Average about 40 frames. Above 23 ms, lower the render scale (never below 0.55); below 13.8 ms, raise it back step by step. Or compute the starting ratio from a pixel budget, `sqrt(budget / (width * height))`, with about 1.4M pixels for low-end devices and 2.6M for the rest. Use 4x antialiasing at 1:1 pixels and 2x on high-density screens, phones and tablets.

## What you need

- **Rendering**: [three.js](https://github.com/mrdoob/three.js). Most ThreeUI items are plain three.js in a single HTML file. Add [React Three Fiber](https://github.com/pmndrs/react-three-fiber) only if your site is already React.
- **Motion**: GSAP with the official [gsap-skills](https://github.com/greensock/gsap-skills) for ScrollTrigger and timelines, and [Lenis](https://github.com/darkroomengineering/lenis) for smooth scroll.
- **Post-processing**: [postprocessing](https://github.com/pmndrs/postprocessing) or [react-postprocessing](https://github.com/pmndrs/react-postprocessing) for bloom and depth of field.
- **Particles and effects**: [three.quarks](https://github.com/Alchemist0823/three.quarks), [tsParticles](https://github.com/tsparticles/tsparticles), [shaders](https://github.com/shader-effects-inc/shaders). For a light globe, [cobe](https://github.com/shuding/cobe).
- **Modeling and baking**: Blender with [Blender MCP](https://github.com/ahujasid/mcp-for-blender), so the agent can drive it. For characters and props, an image-to-3D service such as Tripo or Meshy.
- **Agent skills** from [MengTo/Skills](https://github.com/MengTo/Skills), under `agent-skills/`:
  - `3d/`: `scroll-fisheye-dolly-zoom`, `endless-riding-parallax`, `ride-particles-and-clouds`, `hover-particle-dissolve`, `3d-feature-objects`, `interactive-topography`, `woodland-chapter-cameras`, `control-camera-lenses`, `3d-ultra-realistic-water`, `animate-procedural-birds`, `3d-virtual-tour`, `scroll-3d-scene-tour`, plus the Seijaku set (sky rays, sky background, falling leaves, four seasons, high-resolution textures, high-poly models, retina rendering).
  - `web-design/`: `cinematic-gsap-lenis-motion-system`, `build-threejs-scroll-worlds`, `gsap-scrolltrigger-storytelling`, `scroll-mesh-survey`, `sylva-field-guide-layout`, `gradient-border-flashlight`.
  - `workflow/`: `workflow-score-to-target` for scored rounds against the target image.
- **Leads to try** (small personal projects, test before relying on them): [blueprint](https://github.com/Nyxera0x/blueprint) (sketch to 3D house), [inkworks-skill](https://github.com/Moh4696/inkworks-skill) (rotating 3D schematics), [ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) (scroll-driven pages).
- **Devices**: a real phone and tablet for testing. Pixel ratio and frame time are only trustworthy on real hardware.
- **Budget**: the libraries are free. The real cost is agent time.

## The brief to hand your agent

```yaml
# brief.web3d.yaml
project: "<site name>"
role_of_3d: hero-atmosphere   # hero-atmosphere | chapter-story | space-tour | background
form: procedural-threejs      # layered-png | scroll-video | procedural-threejs | baked-glb
visual_anchor:
  threeui: "<Community item URL, or a Pro item as screenshot only>"
  template: "<optional motion template for layout and rhythm>"
  target_images: ["reference/target-1.png", "reference/target-2.png", "reference/target-3.png"]
world:
  states: [day, dusk, night]  # one world, several environment states, cross-faded
  cameras:
    opening: {eye: [0, 4, 18], aim: [0, 1, 0], focal_mm: 35, focus_m: 12}
    closeup: {eye: "<...>", aim: "<...>", focal_mm: 85, focus_m: 2}
    interior: {eye: "<...>", aim: "<...>", focal_mm: 24, focus_m: 4}
scroll:
  chapters: ["arrival 0-25%", "the house 25-60%", "night 60-100%"]
  smoothing: lenis
  gates: "hold at a chapter gate until the next chapter's assets are loaded"
perf:
  devices: [phone, tablet, desktop]
  dpr_cap_touch: 1.4
  pixel_budget_low_end: 1400000
  frame_ms_down: 23
  frame_ms_up: 13.8
  render_scale_floor: 0.55
  total_weight: "under 1 MB of code, images excluded"
a11y: {reduced_motion: static-still, text_in_dom: true}
forbidden: ["exact street addresses", "internal code names", "anything the site must keep private"]
done:
  - "named camera table complete and interpolating"
  - "six checks pass: resize, mobile, reduced motion, visibility, teardown, console"
  - "real-device frame report: median under 23 ms, scale recovers after a drop"
  - "same-camera comparison against the target images"
  - "blind review by a fresh session scores 8/10 or better"
```

## Step by step

![Seven phases with gates. A slow phone sends you back to lighting; drift from the target image sends you back to the anchor](/playbooks/design/interactive-3d-and-motion-web/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Pick the form** | Use the table above. Is 3D the subject? If not, build a regular landing page with motion instead. | `form` set in the brief |
| **P1 Anchor and target images** | Pick the closest ThreeUI Community item and read its prompt and skill file. Generate three "finished screenshot" target images. Get a static design comp signed off before code. | Target images plus a note on what to borrow; comp approved |
| **P2 World and cameras** | Graybox first: ground, masses, one environment state. Write the `{eye, aim, fov, focus}` camera table before any polish. | A walkable or scrollable graybox; the camera table |
| **P3 Light and compositing** | Drive light, sky, fog and glow from the state table. One HDR compositing pass. Judge color by comparing same-camera screenshots with the target images. | Before and after screenshots next to the targets |
| **P4 Scroll choreography** | Lenis plus GSAP; chapter cameras; preload the next chapter. For scrubbed video, see the video prompt below. | Full scroll with no jumps; chapter gates hold |
| **P5 Performance and fallbacks** | Frame-time governor, low tier on touch, pause when hidden, dispose on teardown, reduced-motion still. Hero video `preload="auto"`, others `metadata`, always `muted playsinline` with a poster. | Real-device frame report; all six checks green |
| **P6 Review and ship** | Blind review in a fresh session with no stated expectations, target 8/10. Check privacy rules and total weight. Move into your site's stack and deploy. | Live URL plus real-device screenshots |

## Prompts and pitfalls

**Build from the real source, not the preview.** Ask the agent to implement only from the listed files in `reference/threeui/<name>`, never redraw from a preview, screenshot or description, and stop and report if the source is missing. Tell it to keep your layout and copy and reuse the lighting, materials and UI treatment.

**Cameras and chapters:**

```text
Define named camera marks as {eye, aim, fov, focus}. Derive fov from sensor height
and focal length: 2*atan(sensorHeight/(2*focalLength)). Interpolate between marks.
Drive chapter cameras from scroll progress with damping. Preload the next chapter's
assets; if they are not ready, hold the scroll at the chapter gate.
```

**Mobile governor:**

```text
Cap the pixel ratio at 1.4 on touch devices and turn shadows off. Average about 40 frames:
above 23 ms lower the render scale (floor 0.55); below 13.8 ms raise it back step by step.
Pause rendering when the tab or canvas is hidden and dispose everything on teardown.
Report measured frame times on a real phone and tablet.
```

**Scroll-scrubbed video that plays backward:**

```text
The hero is a sticky full-screen video inside a section 520vh tall. Map scroll progress 0 to 1
onto film time from end to start. Each frame, ease the shown time toward the target (lerp 0.14),
and only set currentTime after the previous seek has fired "seeked". Never call play().
Encode with short keyframe intervals. On phones use a 960-wide version. Always muted,
playsinline, with a poster. Under prefers-reduced-motion: no scrubbing, a one-screen still hero.
```

**Writing the video shot itself:** describe it in time slices (0 to 4 seconds, 4 to 10 seconds, and so on). Open by stating it is one continuous shot with no cuts and naming the camera body and lens (for example a 24 mm prime). Close with constraints: the camera never passes through walls, the layout does not change, no people, no logos or text.

**Pitfalls**

1. **Starting with 3D.** Ask first whether layers or a video would do.
2. **Letting the agent place the camera.** Write the camera table first.
3. **Tuning materials on a fill-bound scene.** Large transparent fog sheets plus a bloom chain cost pixels; the pixel count is the knob that matters.
4. **Full pixel ratio on phones.** Frames drop at once. Cap it and govern it.
5. **Scroll stories with no load gates.** Visitors scroll into a blank chapter.
6. **Scrubbed video with no mobile version and no poster.**
7. **Scraping paid items or shipping personal-use templates.**
8. **Expecting one prompt to finish it.** Even strong models need hours of steering; that is why skills exist. A strict reviewer often gives a first demo 5 or 6 out of 10. A demo is not a finished page.
9. **Copying a whole template library into the project.** Copy only the item you use into `reference/threeui/<name>/`.
10. **Putting a real map, route or address on a site that must keep its location private.** Keep spatial storytelling abstract.
