---
slug: landing-pages-and-design-md
category: design
title: Landing pages and DESIGN.md with AI agents
summary: Pick a visual anchor, write its tokens into DESIGN.md, get a comp approved, then build. A step-by-step playbook for landing pages, marketing sites and catalog sites made with coding agents.
version: 1.0
order: 1
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a DESIGN.md sheet with color swatches and a type scale feeding a browser window with a pill nav, a big headline and one rust button, plus a phone frame of the same page"
---

**Anchor first, rules second, comp before code.** "Make me a nice landing page" gets you the same template face every time. What changes the result is what you hand the agent before it writes a line: one or two reference pages, a `DESIGN.md` file that pins down colors, type, spacing and motion as numbers, and a design comp that someone has approved. Templates teach technique; you rewrite everything in your own code.

## Pick a starting point

![Pick the starting point by what the hero has to do. A free template plus DESIGN.md is the default](/playbooks/design/landing-pages-and-design-md/start.svg)

| Start from | When | Real cost | Evidence |
| --- | --- | --- | --- |
| **A free Aura template plus its DESIGN.md** (default) | You want a mature visual anchor fast | $0. The free library (about 5,300 templates and 725 DESIGN.md files in December 2026) can be browsed without an account; free component code and DESIGN.md sections can be copied section by section | [Aura free templates](https://aura.build/browse/components/free-templates), [Aura DESIGN.md library](https://aura.build/design-systems) |
| **Reverse a DESIGN.md from an existing page** | The brand already has a page and the new one must match | $0 | Design+Code's method: export the page's HTML, then ask the agent to turn it into a design system file covering type, color, spacing and motion. [Channel](https://www.youtube.com/@DesignCodeTeam) |
| **Image to code** (generate hero concepts, split into layers, then code) | The hero needs atmosphere and must not look AI-made | Image generation, billed per image | Meng To: "Image-to-code is kind of a cheat code for anti-slop landing pages." [Post](https://x.com/MengTo/status/2128144151061639516) |
| **Scroll-scrubbed video hero** (one continuous shot, played as you scroll) | Architecture, spaces or products you want visitors to "walk into" | One video generation call; the page template is free | Meng To's free template: floor plan, to white model, to finished building, to interior, to sky. [Post](https://x.com/MengTo/status/2120896116711727557) |
| **A three.js scene page** | 3D is the main character | $0 engine, many hours of tuning | Use a dedicated 3D and motion playbook instead |
| Paid templates or paid AI generation | Not as a starting point | Free tiers include no AI generation; trials ask for a card | Learn from screenshots only |

**Is this the right playbook for your page?**

- The page has **one action** (book, enquire, browse a catalog, install) and eight sections or fewer: yes.
- It needs scroll storytelling, a 3D hero or a virtual tour: run phases P0 to P3 here to set the look, then switch to a 3D and motion workflow.
- The brand, logo or icon system is not settled yet: settle those first, then come back.

## References worth studying

**Visual anchors.** All four are free Aura templates by Meng To or the Aura community. Open the live preview and scroll it end to end before you take notes.

| Template | What to learn |
| --- | --- |
| [Substance Lab](https://aura.build/templates/substance-lab) ([preview](https://substance-lab.aura.build)) | Warm white ground (`#FBFAF7`), deep green text, one green accent. A sans headline that ends on a single italic serif word. A floating pill nav. Numbered sections 01 to 04. Suits a quiet editorial brand or a catalog. |
| [Northline](https://aura.build/templates/northline-creative) ([preview](https://northline-creative.aura.build)) | Full-screen cinematic photo hero, a single orange-red accent (`#f04a23`), a three-column process where each column ends on an "Output" line, a black quote band. Good for any "how it works" section. |
| [Aura AI Landing](https://aura.build/templates/aura-ai-landing-29) ([preview](https://aura-ai-landing-29.aura.build)) | Paper-white ground, a centered serif hero, and the product workflow shown as one interface card under the hero. A large manifesto paragraph. Suits a directory or a tool. |
| [KAIRO Expedition](https://aura.build/templates/kairo-expedition) ([preview](https://kairo-expedition.aura.build)) | Oversized serif type behind a floating 3D island, a day and night toggle, a story told by day ("Day 1, Dusk"), GSAP plus Lenis scrolling. Suits travel, hospitality and events. |

**Method references.**

| Reference | What to learn |
| --- | --- |
| [Meng To, image-to-code prompt list](https://x.com/MengTo/status/2128144151061639516) | Minimum font size 11px, avoid the two typefaces models reach for by default, oversized hero and footer headings, three hero concepts from an image model, transparent foreground, middle and background layers, word-by-word entrances, one named icon set. |
| [Meng To, scroll-scrubbed world page](https://x.com/MengTo/status/2120896116711727557) | A 30-second single-shot video played backwards and forwards by scroll position. The post includes the template and the page prompt. |
| [Meng To, generate images first, then design](https://x.com/MengTo/status/2125524721760657518) | A 22-minute walk-through of a long scrolling landing page built from generated images to avoid the AI look. |
| [Zachary Zhang, five front-end rules for AI](https://zacharyzhang.com/blog/ai-frontend-design-rules) ([post](https://x.com/zacharyzhang/status/2125643199158817074)) | Replace "clean" and "premium" with numbers, ratios and bans, and keep them in DESIGN.md: a 90/10 color split, a 4px grid, two text grays, a type floor. |
| [Aura, Lesson 12 on DESIGN.md](https://aura.build/learn/design-md-file-ai-design-better) | The order of work: a generic baseline, style exploration, DESIGN.md, targeted edits, component swaps, full-page polish. |
| [Design+Code videos](https://www.youtube.com/@DesignCodeTeam) | Mood board, prompt, an "AI look" checklist, a pre-launch check. |

**Inspiration and DESIGN.md sources.**

- Whole pages: [Lapa Ninja](https://lapa.ninja), [Landingfolio](https://landingfolio.com), [One Page Love](https://onepagelove.com), [SaaS Landing Page](https://saaslandingpage.com), [Curated](https://curated.design), [dark.design](https://dark.design), [ThreeUI](https://threeui.com).
- Single sections: [Navbar Gallery](https://navbar.gallery/), [Footer Design](https://footer.design/), [CTA Gallery](https://cta.gallery/), [Scrolltide](https://scrolltide.co/), [Refero Styles](https://styles.refero.design/).
- Broader: [Mobbin](https://mobbin.com), [Awwwards](https://awwwards.com), [CollectUI](https://collectui.com).
- Ready DESIGN.md files: the [Aura library](https://aura.build/design-systems), [GradientDeck](https://ui.gradientdeck.com) (one per well-known site), [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md), and Google's format spec at [google-labs-code/design.md](https://github.com/google-labs-code/design.md).

## Hard rules for landing pages

![DESIGN.md sits between your anchors and everything the agent makes: the comp, the code and the review all read from it](/playbooks/design/landing-pages-and-design-md/design-md.svg)

1. **One accent on a neutral ground.** The accent goes on the call to action, small dots and one italic keyword, nothing else. As a number: 90% black, white and gray, 10% one accent.
2. **Fix the typefaces in DESIGN.md, once.** Experts disagree on which faces to avoid; they agree you must not leave it to the model, which falls back to its defaults. Pick one pairing and never change it across the site.
3. **A number grid.** Every spacing value is a multiple of 4px. Padding inside and around components is about 1.5 times what feels normal. No text below 11px. Headings 18px at weight 600 to 700, body 16 or 14px, main text `#181818`, secondary `#6A6A6A` (Zachary's numbers; adjust, but keep them numbers).
4. **No cards inside cards, no explaining copy.** Ban nested frames, extra dividers and a tagline under every heading. Group with alignment and white space.
5. **Numbered story and eyebrows.** Number sections (01 to 04, Day 1 to 3) to turn a long page into a sequence. Eyebrow labels are small caps with wide tracking (around 0.22em) and only state category, place or year.
6. **A floating pill nav**, centered, fully rounded, semi-transparent with a backdrop blur. It takes no layout space.
7. **Name the icon set; never let the model draw icons.** Iconify Solar (Linear or Duotone) or Reicon, 18px glyphs with a 1.5px stroke in a 24 by 24 box. One SVG logo file.
8. **Real photos or short video in the hero.** No AI illustration as filler, little flat color, no stray gradients or glow blobs. Never draw complex objects (buildings, people) in HTML. Purple gradients and random glows date a page instantly.
9. **Layered shadows.** Go past the single default shadow. Hover, selected and scroll-in states all exist.
10. **Hero first, then sections.** Lock the hero style before adding sections. Change one thing per turn. Re-run a full-page pass only when motion is inconsistent, and check tablet and phone at the same time.
11. **License.** Free Aura templates are marked personal use only. Learn the technique and rewrite it in your own code; do not ship the template. Placeholder award badges and press logos in templates are fake; never copy them. Paid templates you have not bought are screenshots to look at, nothing more.
12. **A fact allowlist.** Every number, price, review and capacity on the page must come from the brief's `facts_allowed`. If it is not there, it does not go on the page. Never invent facts, rates, reviews or metrics.
13. **The rendered page is the truth.** Judge alignment, wrapping, spacing and overlap in a real browser screenshot, not from the CSS values. A button label wrapping onto two lines is a bug.
14. **Comp before code.** Make a design comp first (OpenDesign or any design tool) and get the site owner's approval. No page HTML or CSS lands in the repo before that.

## What you need

- **Visual anchor**: the free Aura library. Live previews, free component code and DESIGN.md sections need no account; "use for free", "copy prompt" and DESIGN.md downloads need a free login. Do not plan on exporting a whole template; treat it as technique plus snippets.
- **Design comps**: [OpenDesign](https://github.com/nexu-io/open-design) (Apache-2.0, [site](https://open-design.ai/)). The desktop app runs through the Claude Code or Codex you are already signed in to, so you do not need its credit packs.
- **Coding agent**: Claude Code or Codex with a browser it can drive, running with high effort. Low or medium effort does less research and drifts toward templates.
- **Stack**: start as **one HTML file** (easy to change, easy to point at an old page), then move to your real stack ([Astro](https://github.com/withastro/astro), Next.js or plain static) once the look is approved. Style with [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss): most templates are a single HTML file with the Tailwind CDN; production uses a real build, not the CDN. Deploy anywhere static, for example Cloudflare Pages.
- **Icons**: [Iconify](https://github.com/iconify/iconify) (Solar set) or [Reicon](https://reicon.dev/docs). Name it at the start.
- **Anti-slop skills, pick two or three** (more than that and their rules fight): [Impeccable](https://github.com/pbakaus/impeccable) (polish, bolder and critique commands), [unslop](https://github.com/heydamir/unslop), [Hallmark](https://github.com/Nutlope/hallmark), [Emil Kowalski's skills](https://github.com/emilkowalski/skills), [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) (interface checklists).
- **Landing-page skills**: [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) (its landing-page skill covers intake, structure, conversion copy and a visual system), and the `web-design` group in [MengTo/Skills](https://github.com/MengTo/Skills) (for example `animate-ink-landscapes`, `reveal-ink-on-hover`, `design-neoclassical-pages`, `cinematic-scroll-storytelling`).
- **Fake product stills and demos**: the `stageshow` skill in [benjitaylor/skills](https://github.com/benjitaylor/skills).
- **Budget**: $0 for anchors, comps and code if you already pay for an agent. Image or video generation for the hero is the only per-use cost.

### A DESIGN.md skeleton

Copy it, then replace every bracket with a number or a name.

```markdown
# DESIGN.md · <site name>

## 0. Tone
- One line: <e.g. quiet, editorial, like a set of drawings>. Anchor: <template slug>
- Banned: gradients, neon, heavy card shadows, cards in cards, explaining subtitles, AI illustration

## 1. Color (90/10)
- Background #...; main text #181818; secondary text #6A6A6A; hairline rgba(..., .14)
- One accent #... (calls to action, small dots, one italic keyword only)

## 2. Type
- Display: <face> · clamp(56px, 12vw, 188px) · 500 · tracking -0.05em · leading 0.88
- Body: <face> · 17px/1.55. Label: 12px uppercase, tracking 0.12em
- Optional: one italic serif word at the end of a headline

## 3. Grid and spacing
- Multiples of 4px; 12 columns, 24px gutter, max width 1440, page margin 40px (20px on phones)
- Section spacing 1.5x normal; radius 2px (editorial) or 8-40px (by level)

## 4. Components
- Nav: centered floating pill, rounded-full, bg-white/90, backdrop-blur
- Buttons, eyebrows, numbering (01, 02), forms, FAQ (<details>)

## 5. Motion
- Entrances: IntersectionObserver plus a reveal class; word by word or element by element
- prefers-reduced-motion turns all of it off
- Video: muted, playsinline, always a poster image

## 6. Acceptance
- Real render screenshots at phone, tablet and desktop: alignment, wrapping, overlap
```

The display size, max width and margin values come from the page prompt in Meng To's scroll template; treat them as a starting example, not a rule.

## The brief to hand your agent

```yaml
# brief.landing.yaml
project: "<site name>"
audience: "<who arrives, with what question>"
one_action: "<the single thing the page must get done: book, send an enquiry, search the catalog>"
tone_words: [quiet, editorial, warm]       # three at most
visual_anchor:
  template: substance-lab                  # technique only, never shipped
  second_anchor: northline-creative        # optional
  steal: [accent usage, eyebrow tracking, numbered story, pill nav]
design_md:
  source: "<library entry | written by hand | reversed from a reference URL>"
  accent: "#xxxxxx"
  fonts: {display: "<face>", body: "<face>"}
  grid: 4px
sections: [header, hero, "<3-5 sections>", faq, footer]
facts_allowed:                             # the only facts the page may state
  - "<verifiable fact from the product page or booking platform>"
forbidden:                                 # checked one by one before launch
  - "invented prices, reviews or numbers"
  - "<site-specific red lines, e.g. no street address or map pin>"
assets: {photos: "assets/photos/", logo_svg: "assets/logo.svg", video: null}
motion: {level: light, reduced_motion: true}   # none | light | scroll-story
comp: {required: true, approver: "<site owner>", frames: ["1440 desktop", "phone"]}
stack: single-html                         # single-html | astro | nextjs
done:
  - "the owner approved the comp before any page code"
  - "blind review scores >= 8/10 in a fresh session with no expectations given"
  - "phone, tablet and desktop screenshots pass the acceptance checklist"
```

## Step by step

![Seven phases, each with a gate. A rejected comp goes back to DESIGN.md; a blind score under 8 goes back to the build](/playbooks/design/landing-pages-and-design-md/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Brief and red lines** | Fill in the YAML brief. List `facts_allowed` and `forbidden`. | A one-page brief; every red line written down |
| **P1 Anchors and tokens** | Pick one or two free templates. Scroll each live preview end to end. Note hex values, the font pairing, eyebrow tracking, nav and numbering. Copy the Colors, Typography and Spacing sections from a DESIGN.md entry and any free component code you need. | A token table. No account needed for any of it |
| **P2 Write DESIGN.md** | Merge the skeleton above, the token table and the number rules. Or point the agent at a reference page and ask it to produce the design system file. | `DESIGN.md` at the project root, with fonts and the accent fixed |
| **P3 Comp (gate)** | Give the brief, DESIGN.md and anchor screenshots to OpenDesign. Ask for the landing page plus one representative inner page, at 1440px desktop and in a phone frame, with states (empty, search results, collapsed). If the hero needs atmosphere, generate three hero concepts first. | A comp. **No page code until the owner approves it** |
| **P4 One-file build** | Open by asking the agent to recreate the approved comp in a single HTML file and to check its own work in the browser until it matches. Hero first, then sections. One change per turn. Name the icon set and logo file up front. | An HTML file that opens locally; the hero passes a blind review |
| **P5 Motion and layers** | IntersectionObserver reveals, word-by-word or element-by-element entrances, transparent PNG layers for parallax. For a scroll-scrubbed video hero, follow a dedicated motion workflow. Every effect has a reduced-motion fallback. | Smooth on a phone; motion consistent across sections |
| **P6 Check and launch** | Run the acceptance checklist. Move to the project stack, deploy, credit your references, and fold reusable techniques back into DESIGN.md or a skill. | Live URL; zero red-line hits |

![The quality loop: screenshot the real render, have a fresh session score it, fix the lowest item, repeat until 8/10 or a plateau](/playbooks/design/landing-pages-and-design-md/review-loop.svg)

**The quality loop.** At the end of each key phase, open a **fresh session** to score the page blind: no expectations, no earlier scores. Use two judges and keep the lower score. The target is 8 out of 10. Below that, fix the lowest-scoring item first, one screenshot per round. If the score stops moving, stop and write down why instead of looping. The `workflow-score-to-target` skill in [MengTo/Skills](https://github.com/MengTo/Skills) automates this.

## Prompts and pitfalls

**Start from a reference (to learn, not to ship):**

```text
Recreate this page in a single HTML file: <reference URL or screenshot>.
Check the result in the browser and keep fixing it until it matches.
Then adapt it for <your brand>: replace all text, names and numbers, and switch
to the palette and fonts in DESIGN.md. Nothing of the original brand may remain.
```

**Build from DESIGN.md:**

```text
Read DESIGN.md first. Install the fonts and the icon library it names before writing page code.
Build the hero only. Use Iconify Solar icons and the one SVG logo in assets/; draw no icons yourself.
Open the page in the browser, screenshot desktop and phone, and fix anything that breaks the 4px grid,
nests cards or wraps a button label. Show me the screenshots.
```

**Meng To's image-to-code checklist, in short:** keep text at 11px or larger; avoid the model's default typefaces; add more space between sections; use oversized headings in the hero and footer; ask an image model for three hero concepts; then have it produce transparent foreground, middle and background layers in one drawing style; animate each section word by word and element by element; use one named icon set throughout. See [the original post](https://x.com/MengTo/status/2128144151061639516).

**One change per turn, stated as an edit, not a mood:**

```text
Add a pricing section. Increase spacing between sections. Add the footer.
No illustrations: use photos in the hero and the third section.
Give the second section a dark background in the alternate color.
Keep going until a fresh review scores it at least 8 out of 10.
```

**Acceptance checklist** (each item needs a screenshot or a number):

- [ ] The owner approved the comp; comp and build compared at the same viewport
- [ ] Real screenshots at phone, tablet and desktop; no wrapped button labels; no covered text
- [ ] Every spacing value is a multiple of 4; no text under 11px; exactly one accent color
- [ ] No cards in cards, no explaining subtitles, no gradients or glow blobs
- [ ] Hover, selected and scroll-in states exist; all motion stops under reduced motion
- [ ] Every icon comes from the named set; one SVG logo; template placeholder logos replaced
- [ ] Hero image or video has a poster and a mobile version, sharp on high-density screens
- [ ] Every number and fact on the page appears in `facts_allowed`
- [ ] Site-specific red lines checked one by one, zero hits
- [ ] References credited; no personal-use or unpaid template content shipped
- [ ] Blind review at 8/10 or higher

**Neutral examples of site-specific red lines:**

- *A venue or shop page*: no street address, no coordinates or map pin, location at neighborhood or city level at most. If a video hero shows a generated building, it is mood only and must never pass as a photo of the real place.
- *A page that sends bookings to a third-party platform*: no payment on your own site, no wording that suggests direct booking, one trust line saying where payment happens, group sizes and claims no larger than the platform listing.
- *A catalog or directory site*: an editorial index, not a SaaS landing page. Warm paper ground, near-black text, one restrained accent used only for growth numbers, focus rings and "featured" marks. No hero illustration, no fake avatars, no testimonial wall, no pricing, no sign-up form. Category buttons look like index tabs, not app-store tiles.

**Pitfalls**

1. **"Make a nice dark landing page."** Too vague; you get the template face. Give references, DESIGN.md and numbers.
2. **A 500-word prompt.** Change one thing at a time.
3. **Five anti-slop skills at once.** Their rules contradict each other. Pick two or three.
4. **Letting the model pick fonts and icons.** It falls back to its default sans and default icon set every time.
5. **AI illustration instead of real photos**, a page that is both crowded and empty, a background louder than the headline.
6. **Shipping a personal-use template as your site.** Learn the technique only. Template award badges and press logos are placeholders.
7. **Code before the comp.** You will rebuild it after the review.
8. **Trusting the CSS instead of the render.** 40px in code can still let a label wrap and push out of its frame.
9. **Planning around a whole-template export on a free plan.** Free-plan export terms are unclear; design the workflow around technique and snippets.
10. **Starting from paid AI generation.** Free tiers include none, and trials ask for a card. Start from free templates.
