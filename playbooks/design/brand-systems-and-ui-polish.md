---
slug: brand-systems-and-ui-polish
category: design
title: Brand visual systems and UI polish with AI agents
summary: Turn a brand into a file an agent can read, then polish the UI against real renders and blind scores. Covers tone, logo, type, color, icons, DESIGN.md and the polish loop.
version: 1.0
order: 3
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a logo drawn at three sizes down to a favicon, a pinned DESIGN.md sheet with a type scale, neutral swatches and one rust accent, and a browser page under a magnifier next to an 8/10 review card"
---

**A brand is a file an agent can read, not a picture.** Decide the tone and the references first. Then write the logo, type, color ratio and icon rules into `DESIGN.md`, so every page the agent builds starts from the same numbers. Judge the result on real renders, scored blind. UI polish starts only after the first version is clean.

## Pick a route

![Pick the route by what you are starting from](/playbooks/design/brand-systems-and-ui-polish/route.svg)

| You are starting from | Default route | Cost | Evidence |
| --- | --- | --- | --- |
| **A new brand or sub-brand** | Tone and three references, SVG logo options, then `DESIGN.md`, then a brand guide | $0 plus image generation | In a long tutorial, Meng To had the model produce a brand guide, logo explorations and ad assets in one pass. [Post](https://x.com/MengTo/status/2103491024287084744) |
| **A site that exists but has no written rules** | Export the HTML, ask the agent to turn it into a `DESIGN.md`, then ask for a brand guide in a new thread | $0 | The same Design+Code method: extract the system first, then generate the guide from it |
| **Product UI or admin screens** | [shadcn/ui](https://github.com/shadcn-ui/ui) or [Astryx](https://github.com/meta/astryx) (Meta, MIT, beta, 150+ components, CLI and MCP), plus five clean-UI rules in `DESIGN.md` | $0 | [Astryx announcement](https://x.com/awe0_io/status/2119354093458395284); [Zachary Zhang's rules](https://zacharyzhang.com/blog/ai-frontend-design-rules) |
| **UI that works but looks generic** | An anti-slop pass with [unslop](https://github.com/heydamir/unslop) or [Impeccable](https://github.com/pbakaus/impeccable), then name parts to fix by hand | $0 | [unslop post](https://x.com/gkxspace/status/2116367454557655359) |
| **Many people making brand assets** | The design team builds a tool that only makes assets inside brand limits, wraps it in an internal API, and gives that to a team chat bot | Build time | Benji Taylor, head of design at X: [post](https://x.com/benjitaylor/status/2112986857474585048), [how it was built](https://x.com/benjitaylor/status/2112992793786220941) |
| **Diagrams and doc figures** | [diagram-design](https://github.com/cathrynlavery/diagram-design), [Excalidraw](https://github.com/excalidraw/excalidraw), [effective-html](https://github.com/plannotator/effective-html), [archify](https://github.com/tt-a1i/archify) | $0 | Repos |
| **A floor plan or room layout for a venue page** | [Floorplan 3D](https://github.com/wy51ai/floorplan-3d) in the browser; for build-level plans, [house-plan-designer](https://github.com/ZWD11/house-plan-designer) | $0 | [Floorplan 3D post](https://x.com/ggboy16888/status/2129541361774858345) |

Default for most builders: write `DESIGN.md` from five numeric rules, build on shadcn/ui, and run one anti-slop skill at the end.

## References worth studying

**Brand and design systems**

| Work | What to learn |
| --- | --- |
| [Astryx](https://github.com/meta/astryx) | A design system refined inside a large company for years and now open. The CLI and MCP let the agent read component docs and templates instead of guessing. Still beta, so check the repo's state before you commit. |
| [Benji Taylor's brand bot](https://x.com/benjitaylor/status/2112986857474585048) | The design team sets the limits once, as a tool. After that, anyone can ask for a deck and nobody uses the wrong font. |
| [Stageshow](https://x.com/benjitaylor/status/2116593247854453244) in [benjitaylor/skills](https://github.com/benjitaylor/skills) | Restrained fake-UI stills, motion and bento grids for showing a product. |
| [Google DESIGN.md](https://github.com/google-labs-code/design.md) | A format for writing a visual style for agents to read. |
| [GradientDeck](https://ui.gradientdeck.com) | A `DESIGN.md` for each of about 1,270 well-known sites: color, type, spacing, components, layout. Good for studying, not for copying. |
| [theme-factory](https://github.com/anthropics/skills/tree/main/skills/theme-factory) | Ten ready themes for slides, docs and landing pages. |
| [Adobe Leonardo](https://github.com/adobe/leonardo) | Generates color scales from target contrast ratios. |
| [Cult UI](https://github.com/nolly-studio/cult-ui), [Magic UI](https://github.com/magicuidesign/magicui) | Animated React components on shadcn/ui, Tailwind and Motion. Use a few, not a page full. |

**Type, color, icons and UI rules**

- **Five clean-UI rules** by [Zachary Zhang](https://x.com/zacharyzhang/status/2125643199158817074) ([blog version](https://zacharyzhang.com/blog/ai-frontend-design-rules)): layout and hierarchy; color and white space; type, grid and icon numbers; interaction and desktop menus; judge the render. He offers the merged rules as a file you can save as `DESIGN.md`. The hard rules below are built on them.
- **Icons**: [Kubai Icons](https://github.com/kubai087/kubai-icons) (nearly 5,000 animated icons in four styles, with a skill for generating matching sets), [Reicon](https://reicon.dev/docs), Iconify Solar, [Lucide](https://github.com/lucide-icons/lucide). Lucide is fine, but it is what every model picks by default, so choose on purpose.
- **Logo into a 3D icon**: [Vitrum](https://usevitrum.com) turns an SVG or PNG into PNG, GLB or STL locally, with several materials.
- **Logo and SVG skills**: [logo-designer-skill](https://github.com/neonwatty/logo-designer-skill), [svg-logo-designer](https://github.com/rknall/claude-skills/tree/main/svg-logo-designer), [logo-generator](https://github.com/frankdierolf/logo-generator). Not all tested; try one on a throwaway brand first.
- **Breaking down a reference image**: [image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse) splits a picture into composition, light, color, lens and material, and writes a prompt. The author says it cannot reproduce an image one to one; treat it as an analysis tool.
- **Style libraries**: [handraw-style](https://github.com/yang0/handraw-style) (365 visual styles) and [vane-gpt-image-skills](https://github.com/VaneAi888/vane-gpt-image-skills) (99 cover styles).
- **Micro-interactions**: Emil Kowalski's [skills](https://github.com/emilkowalski/skills) and [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better).

## Hard rules

![The numbers that go into DESIGN.md: 90/10 color, a fixed type scale on a 4px grid, and one icon spec](/playbooks/design/brand-systems-and-ui-polish/tokens.svg)

1. **Tone before visuals.** Write why the brand exists and who it is for, then pick at most three tone words, then collect references. Not the other way round.
2. **Don't copy taste, and don't hand it to the model.** The most likely choice is the most ordinary one. Credit your references and never ship them as your own.
3. **Color 90/10.** 90% of the surface is black, white and gray. 10% is one accent color, for the main action or the key number. No gradients, high saturation, neon or heavy shadowed cards. Titles heavier and darker, body lighter.
4. **Fix the type scale and spacing in numbers.** For example: title 18px at weight 600 to 700; body 16 or 14px at 400 to 500; primary text `#181818`, secondary `#6A6A6A`; nothing under 11px; every spacing value a multiple of 4px; corner radius between 8 and 40px by component size. Write these once.
5. **One icon spec.** An 18px icon, 1.5px stroke, inside a transparent 24x24 frame, all from one library. The logo lives in one SVG file.
6. **Hierarchy comes from layout, not explanation.** No boxes inside boxes, no nested cards, no extra dividers, no slogan-style subtitles under every heading.
7. **Show controls by intent.** Hide secondary actions until hover, focus or the pointer comes near. Desktop menus with submenus need open and close delays and a "safe triangle" so a diagonal mouse move does not close the submenu.
8. **The render is the truth, not the code.** A label that wraps to two lines or a play icon that looks off-center only shows up on screen. Check screenshots.
9. **Clean first version, then polish.** The five rules only make the first version not ugly. After that, study real sites for ideas and tune by hand. Zachary goes further and says skip UI skills entirely; that is his view. Either way, pick two or three rule sets or skills at most. Stacking five or ten makes them fight.
10. **"It's ugly" is not an instruction.** Turn every complaint into a concrete change: which part, which property, which value.
11. **Public pages carry no private details.** No street address, no internal code names. Floor plans and space diagrams show the interior layout only: no map, coordinates or house numbers.
12. **AI portraits need some imperfection.** Too-perfect people read as fake. If a generated person looks off, use illustration instead.

## What you need

- **Spec files**: `DESIGN.md` at the project root. Keep standing rules in `AGENTS.md` or `CLAUDE.md` short: which browser to test in, the style, and which `DESIGN.md` to read.
- **Component base**: [shadcn/ui](https://github.com/shadcn-ui/ui) with Tailwind, or [Astryx](https://github.com/meta/astryx) when you want the agent to read docs through its MCP.
- **Anti-slop checks**: [Impeccable](https://github.com/pbakaus/impeccable) (commands like polish and critique plus deterministic checks), [unslop](https://github.com/heydamir/unslop), or [Hallmark](https://github.com/Nutlope/hallmark). Pick two or three at most.
- **Scoring**: [replica](https://github.com/albertirgi/replica) scores how close a UI is to a target; `workflow-score-to-target` in [MengTo/Skills](https://github.com/MengTo/Skills) runs a blind score loop.
- **Design comps** (optional): [Open Design](https://github.com/nexu-io/open-design) runs on top of the coding agent you already have.
- **Images**: any image model for mood boards and reference shots. Check prices before batch runs.
- **Icons and fonts**: from the lists above. Check each license in its README.
- **Devices**: a desktop browser and a real phone.

## The brief to hand your agent

```yaml
# brief.brand.yaml
brand: "<public name only, no internal code names>"
why_and_for_whom: "<why it exists, who it is for>"
tone_words: ["<up to 3>"]
references: ["<3 URLs or screenshots, per section: hero, nav, pricing, footer>"]
do_not_copy: "<which elements of the references must not be reused>"
logo:
  wordmark_only: true
  format: svg
  tests: ["readable at 16px favicon", "works inverted (white on black)", "works in one color"]
color:
  neutral: ["#FFFFFF", "#181818", "#6A6A6A"]
  accent: "#xxxxxx"          # the only accent color
  ratio: "90/10"
type:
  display: "<font>"
  body: "<font>"
  scale: {title: "18 / 600-700", body: "16 or 14 / 400-500", min: 11}
spacing: {grid: 4, radius: "8-40 by component size"}
icons: {library: "<one library>", size: 18, stroke: 1.5, frame: 24}
system: {base: "shadcn | astryx | none", design_md: true}
deliverables: [DESIGN.md, "brand guide (new thread)", logo.svg, favicon, component list, sample page]
forbidden: ["street address", "internal code names", "made-up data", "gradients", "neon", "cards inside cards"]
qa:
  render: "real browser screenshots, desktop and phone"
  blind_score: ">= 8/10 from a fresh session; two judges, keep the lower score"
done:
  - "you approve the brand board or comp"
  - "every item in the acceptance checklist passes"
```

## Step by step

![Seven phases, each with a gate. A stalled score goes back to the tokens; a generic look goes back to the references](/playbooks/design/brand-systems-and-ui-polish/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Tone** | Why, for whom, three tone words. If a site exists, export its HTML for reference. | First four lines of the brief; you agree on the direction |
| **P1 References** | Collect screenshots by section (hero, nav, pricing, footer), not whole pages, from sites like Mobbin or Refero. Break down key images with image-prompt-reverse if useful. Mark what to learn and what to skip from each. | Reference board with notes |
| **P2 Logo** | Wordmark first. Have a logo skill produce several SVG options. Test each at 16px, inverted and in one color. Make a 3D version with Vitrum only if you need one. | One to three candidates with test screenshots; you pick one |
| **P3 Tokens** | Write the 90/10 colors, type scale, 4px grid and icon spec. Check contrast with Leonardo if you like. Write them once. | Color, type and icon sections of `DESIGN.md` |
| **P4 System and guide** | Add components, motion and the forbidden list to `DESIGN.md`. In a new thread, ask for a brand guide with all assets and the system. If many people will make assets, build the bounded asset tool now. | `DESIGN.md` plus brand guide; the agent can build a page from it alone |
| **P5 Polish** | Build the first version with the five rules. Then refine one named part at a time: states, micro-interactions, the safe triangle, intent-based controls. One anti-slop skill pass. | Before and after screenshots |
| **P6 Review and ship** | Real screenshots on desktop and phone. Blind score in a fresh session. Check the public-page rules. Write any reusable trick back into `DESIGN.md`. | Blind score at least 8/10; checklist passes |

![The polish loop: change one named part, render it, score it blind; the lowest item becomes the next change](/playbooks/design/brand-systems-and-ui-polish/review-loop.svg)

**Floor plan track** (for a venue, office or shop page): decide the use first (show guests the layout, nothing more). Draw the plan in Floorplan 3D and switch to 3D. If you want a scroll-through web experience, move to a three.js or Blender route. Export only interior views and check every image for addresses, maps, coordinates and house numbers before it goes public.

## Prompts and pitfalls

These follow the Design+Code method and Zachary's rules, in our own words.

**Turn an existing page into a spec**

```text
Turn this page into a DESIGN.md: typography, colors, spacing and motion.
Keep it short. End with a list of forbidden patterns.
```

**Brand guide in a new thread**

```text
Create a brand guide for this site, with all assets and the design system on one page.
Use only the tokens in DESIGN.md. Do not add new colors or fonts.
```

**First version from the rules**

```text
Read DESIGN.md first. Install the font and icon library it names, then build the page.
Open it in the browser, take screenshots, and fix anything that breaks the 4px grid,
nests cards or wraps text badly. Judge by what is rendered, not by computed values.
```

**Complaints turned into changes**

```text
Make the title inside the ring smaller and change its weight from extra bold to medium. Add padding on all sides.
Use three close light tones for the blocks, outline the front one in the accent color, and frost the rest.
Split the heading into two lines at the comma.
```

**Blind review**

```text
You are a new reviewer with no context. Score this screenshot from 1 to 10 on hierarchy,
color ratio, type scale, icon consistency and polish. List the lowest item first and say
what you would change. Do not be generous.
```

**Acceptance checklist**

- [ ] `DESIGN.md` exists and fixes the fonts, accent, grid and icon spec; pages the agent builds from it match the comp
- [ ] 90/10 holds; one accent across the whole site; no gradients, neon or cards in cards
- [ ] All spacing is a multiple of 4; no text under 11px; every icon from one library at one spec
- [ ] Logo is an SVG, readable at 16px and inverted; placeholder logos are gone
- [ ] Real renders show no bad wraps or overlaps; hover, selected and focus states exist
- [ ] Desktop submenus have delays and a safe triangle (if you have submenus)
- [ ] Public pages: no street address, no internal code names; space diagrams have no address, map or coordinates
- [ ] Blind score at least 8/10, lower of two judges; if the score stalls, stop and say why
- [ ] Only two or three design skills installed, and their rules do not conflict

**Pitfalls**

1. **"Make it cleaner."** The agent cannot act on that. Give numbers, ratios and bans.
2. **Five to ten anti-slop skills at once.** Their rules collide. Pick two or three.
3. **Letting the model choose fonts and icons.** You get Inter and Lucide every time. Name them in `DESIGN.md`.
4. **Reading code instead of looking at the screen.** That is why rule 8 exists.
5. **Generated people as brand photos.** They look fake. Use illustration or a different image model.
6. **Brand rules that live only in chat.** Put the limits in `DESIGN.md` or a tool, not in what you happen to say each time.
7. **Addresses, maps or coordinates on a floor plan.** Check every exported image.
8. **Shipping paid or personal-use template content as your own.** Use it as a reference only, and rewrite.
9. **Installing skill archives without looking.** A zip from a personal site, not from GitHub, gets opened and read before it gets installed.
