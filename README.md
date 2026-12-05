# TheRepodex

A hand-picked index of open-source GitHub repos worth building with, sorted into **GTM, Design, Build, Video** (includes audio) and **Game**. Each repo has a one-line note on what it helps you do. Stars refresh daily; archived repos and repos with no commits in 12 months are dropped.

**Site:** https://therepodex.com · **For agents:** [`/llms.txt`](https://therepodex.com/llms.txt) · [`/repos.json`](https://therepodex.com/repos.json) · MCP `https://therepodex.com/mcp`

## Use it from your agent

TheRepodex runs a public **remote MCP server** at `https://therepodex.com/mcp`. Transport: streamable HTTP. No API key, no account, free (120 requests per minute per IP).

Tools (all read-only): `search_repos`, `top_in_category`, `get_repo`, `whats_new`, `list_use_cases`, `get_use_case`. Categories: GTM, Design, Build, Video (includes audio), Game.

**One-liner** (Claude Code + Codex: adds the MCP server, plus the skill for Claude Code and a short rule for Codex):

```bash
curl -fsSL https://therepodex.com/install | sh
```

**Claude Code**

```bash
claude mcp add --transport http --scope user repodex https://therepodex.com/mcp
```

Or install the plugin (MCP server + skill):

```
/plugin marketplace add beizhangnina/therepodex
/plugin install repodex@therepodex
```

**Codex**

```bash
codex mcp add repodex --url https://therepodex.com/mcp
```

**Claude Desktop** — Settings → Connectors → Add custom connector → `https://therepodex.com/mcp`

**Cursor** — `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "repodex": {
      "url": "https://therepodex.com/mcp"
    }
  }
}
```

**VS Code** — `.vscode/mcp.json` (or run **MCP: Add Server** → HTTP):

```json
{
  "servers": {
    "repodex": {
      "type": "http",
      "url": "https://therepodex.com/mcp"
    }
  }
}
```

Other MCP clients: add `https://therepodex.com/mcp` as a remote streamable HTTP server. Agents without MCP can read [`/llms.txt`](https://therepodex.com/llms.txt), [`/llms-full.txt`](https://therepodex.com/llms-full.txt), [`/repos.json`](https://therepodex.com/repos.json) or `GET /api/search?q=<words>&category=<Category>`. Install notes for agents: [`llms-install.md`](llms-install.md).

Registry name: `com.therepodex/therepodex` ([`server.json`](server.json)). Privacy: https://therepodex.com/privacy. License: [MIT](LICENSE).

## The list

This list is generated from the catalog every day. One-liners are in English (Chinese originals are in `one_liner_zh` in repos.json).

<!-- catalog:start -->

389 repos, updated 2026-12-05. Browse and search at https://therepodex.com.

[GTM](#gtm) (52) · [Design](#design) (103) · [Build](#build) (114) · [Video](#video) (88) · [Game](#game) (32)

### GTM

| Repo | What it helps you do | Stars |
|---|---|---:|
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) ·&nbsp;Featured | Add Claude Code skills for CRO, copywriting, SEO, analytics and growth work | 64,421 |
| [every-app/open-seo](https://github.com/every-app/open-seo) ·&nbsp;Featured | Self-host keyword research, rank tracking, site audits and backlink analysis | 29,672 |
| [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) ·&nbsp;Featured | Audit a website for AI search visibility and SEO inside Claude Code | 12,129 |
| [beizhangnina/creator-finder](https://github.com/beizhangnina/creator-finder) ·&nbsp;Featured | Find creators worth pitching for a launch, scored and tiered, with LinkedIn and X lookup | 0 |
| [sansan0/TrendRadar](https://github.com/sansan0/TrendRadar) | Monitor trending topics and RSS feeds, with AI briefs pushed to your phone | 64,091 |
| [gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app) | Schedule and publish social media posts, with agent support | 43,088 |
| [FujiwaraChoki/MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2) | Automate making money online with scripted workflows | 32,665 |
| [yikart/AiToEarn](https://github.com/yikart/AiToEarn) | Use AI to produce content and turn it into income | 29,050 |
| [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) | Make Xiaohongshu image-and-text cards with a set of agent skills | 28,224 |
| [dreammis/social-auto-upload](https://github.com/dreammis/social-auto-upload) | Auto-upload videos to Douyin, Xiaohongshu, Channels, TikTok, YouTube and Bilibili | 17,257 |
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | Pull Hacker News, RSS, Reddit, Telegram and X into a daily English and Chinese news briefing | 15,685 |
| [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | Strip 20+ AI-slop patterns from any piece of writing | 14,017 |
| [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) | Audit and manage paid ads across 12 platforms from Claude Code | 11,544 |
| [Albert-Weasker/niubigeo](https://github.com/Albert-Weasker/niubigeo) | Self-host GEO research on how AI describes your domain and competitors | 10,530 |
| [larashero3-dotcom/lieflat-less-ai-tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone) | Detect and remove AI-sounding tone in Chinese text, with a report before any rewrite | 9,617 |
| [hieunc229/mailflare](https://github.com/hieunc229/mailflare) | Self-host an inbox for your custom domain, with Cloudflare, Resend or AWS SES | 8,704 |
| [yaojingang/GEOFlow](https://github.com/yaojingang/GEOFlow) | Produce GEO content and publish it across multiple sites with AI quality checks | 4,257 |
| [eracle/OpenOutreach](https://github.com/eracle/OpenOutreach) | Describe your product, find matching B2B leads and email them from your own mailbox | 3,946 |
| [langchain-ai/social-media-agent](https://github.com/langchain-ai/social-media-agent) | Turn links into X and LinkedIn post drafts, then review and schedule them | 3,078 |
| [yaojingang/yao-open-prompts](https://github.com/yaojingang/yao-open-prompts) | Pick from a bilingual prompt library for work, learning, content and marketing | 2,998 |
| [Xiangyu-CAS/xiaohongshu-ops-skill](https://github.com/Xiangyu-CAS/xiaohongshu-ops-skill) | Run Xiaohongshu operations with an agent: topic research, viral breakdowns, creation, review | 2,668 |
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | Run technical SEO audits, SERP workflows and GEO from Claude Code and other agents | 2,319 |
| [elvisun/newsjack](https://github.com/elvisun/newsjack) | Turn your agent into a PR team with skills for angles, headlines, fact-checks and crisis response | 1,745 |
| [ziguishian/xhs-visual-director-skill](https://github.com/ziguishian/xhs-visual-director-skill) | Plan Xiaohongshu image posts: pick a visual style, per-page layouts, image prompts and copy | 1,625 |
| [gooseworks-ai/goose-skills](https://github.com/gooseworks-ai/goose-skills) | Run ads, social, content, lead gen, SEO and scraping from Claude Code or Codex skills | 1,382 |
| [orbit-love/orbit-model](https://github.com/orbit-love/orbit-model) | Model and measure how a community grows, and segment members to engage them | 1,015 |
| [yaojingang/yao-geo-skills](https://github.com/yaojingang/yao-geo-skills) | Add reusable skills for GEO content and workflows to your agent | 941 |
| [flaqai/backlink_skills](https://github.com/flaqai/backlink_skills) | Submit your product to 743 directories to earn backlinks, filtering for quality first | 939 |
| [threerocks/article2media](https://github.com/threerocks/article2media) | Turn an article or video into Xiaohongshu posts, long images, and narrated short videos | 618 |
| [s87343472/backlink-pilot](https://github.com/s87343472/backlink-pilot) | Submit your product to directories and awesome lists at a paced rate for backlinks | 451 |
| [shawnpang/startup-founder-skills](https://github.com/shawnpang/startup-founder-skills) | Give your AI agent skills for fundraising, sales, hiring, legal and growth | 401 |
| [UnderleveledBuilder/awesome-social-media-skills](https://github.com/UnderleveledBuilder/awesome-social-media-skills) | Browse agent skills for writing, cover images and scheduled posting across social platforms | 365 |
| [aronhy/marketing-skill-hub](https://github.com/aronhy/marketing-skill-hub) | Run overseas marketing with skills for ads, ad copy and cold email | 282 |
| [aaron-he-zhu/seo-geo-claude-skills](https://github.com/aaron-he-zhu/seo-geo-claude-skills) | Run SEO and GEO tasks with a set of Claude agent skills | 261 |
| [WomenDefiningAI/claudecode-writer](https://github.com/WomenDefiningAI/claudecode-writer) | Turn an idea into research, a long-form article and platform-specific versions | 227 |
| [Affitor/open-affiliate](https://github.com/Affitor/open-affiliate) | Look up affiliate programs in an open registry built for developers and AI agents | 135 |
| [real-simple-labs/parker-brain](https://github.com/real-simple-labs/parker-brain) | Get the skills, swipe files and prompt system behind the Parker creative strategy course | 116 |
| [every-app/seo-party-skills](https://github.com/every-app/seo-party-skills) | Reverse-engineer how any site wins Google traffic and AI answers, using OpenSEO | 102 |
| [chuwu57/Chuwu-PR-OS](https://github.com/chuwu57/Chuwu-PR-OS) | Run 14 PR and research skills that produce evidence-based judgments from real material | 98 |
| [chainepic/gsc-bing-yandex-dashboard](https://github.com/chainepic/gsc-bing-yandex-dashboard) | Track Google, Bing and Yandex search data in one self-hosted dashboard | 87 |
| [YannisKiefer/grokbot-x](https://github.com/YannisKiefer/grokbot-x) | Run a Grok Bot growth agent on X that drafts posts for your approval | 86 |
| [timscheuerai/linkedin-funnel](https://github.com/timscheuerai/linkedin-funnel) | Run LinkedIn content, engagement and DM conversion with Claude skills | 74 |
| [matteotitta/repo-structure-in-house](https://github.com/matteotitta/repo-structure-in-house) | Set up a folder layout so Claude Code reads your company context when writing | 74 |
| [real-simple-labs/ai-creative-strategist-blueprint-ii](https://github.com/real-simple-labs/ai-creative-strategist-blueprint-ii) | Browse transcripts, recordings, slides and resources from an AI creative strategy course | 70 |
| [BeatAPI/BeatGEO](https://github.com/BeatAPI/BeatGEO) | Track brand mentions in AI answers and check AI crawler access | 63 |
| [matteotitta/genesys-skills](https://github.com/matteotitta/genesys-skills) | Build marketing context and plan content with 24 Claude Code skills for B2B SaaS | 58 |
| [mykemueller1-ctrl/grok-bot-restaurant-scout](https://github.com/mykemueller1-ctrl/grok-bot-restaurant-scout) | Find trending food creators, draft shoppable videos and feed a TikTok Shop catalog | 32 |
| [AdityaUmale/rea-brand](https://github.com/AdityaUmale/rea-brand) | Break down any creator's personal brand growth and get 10 plays to copy | 29 |
| [refined-so/awesome-backlinks](https://github.com/refined-so/awesome-backlinks) | Find 60+ free and paid sites for backlinks to raise your domain authority | 25 |
| [KylonAI/self-driving-growth](https://github.com/KylonAI/self-driving-growth) | Run marketing and growth workflows with agent-drafted work that a human approves | 22 |
| [freckle-io/deal-closed-analysis-skill](https://github.com/freckle-io/deal-closed-analysis-skill) | Analyse CRM data for closed-won deal patterns to sharpen your ICP | 9 |
| [real-simple-labs/parker-agent-skills](https://github.com/real-simple-labs/parker-agent-skills) | Run marketing research, ad analysis, customer insights and creative strategy with agent skills | 5 |

### Design

| Repo | What it helps you do | Stars |
|---|---|---:|
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ·&nbsp;Featured | Give your AI agent design knowledge to build professional UI/UX across platforms | 158,893 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) ·&nbsp;Featured | Give coding agents art direction and a browser check so pages look less generic | 125,711 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) ·&nbsp;Featured | Steer a coding agent's UI work with design commands and catch AI-looking output before it ships | 122,179 |
| [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Run diffusion models locally through a node-graph interface to generate images and video | 150,004 |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Browse brand DESIGN.md files so coding agents can generate matching UI | 133,783 |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | Build 3D scenes in the browser with JavaScript | 120,324 |
| [nexu-io/open-design](https://github.com/nexu-io/open-design) | Make prototypes, websites, decks and videos with AI agents in a local-first team workspace | 111,091 |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | Turn an idea, plan or codebase into an interactive diagram or one-page answer | 103,437 |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Style interfaces quickly with utility classes in a CSS framework | 99,142 |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | Turn long text and complex flows into clean HTML and SVG diagrams | 79,304 |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | Animate DOM elements, SVG and CSS properties with a lightweight JavaScript engine | 75,512 |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | Strip the generic AI look from interfaces in Claude Code, Cursor and Codex | 66,996 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Polish interface interactions and motion details, for designers and engineers | 62,832 |
| [tldraw/tldraw](https://github.com/tldraw/tldraw) | Embed an infinite canvas with drawing tools in a React app | 51,732 |
| [chenglou/pretext](https://github.com/chenglou/pretext) | Measure and lay out text quickly and accurately | 51,131 |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | Render fast GPU-accelerated 2D graphics and animations in the browser with WebGL | 49,030 |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | Control Blender 3D from any LLM of your choice | 37,301 |
| [motiondivision/motion](https://github.com/motiondivision/motion) | Add animations to React and JavaScript web apps | 36,097 |
| [meta/astryx](https://github.com/meta/astryx) | Build interfaces with a customizable design system that agents can use via CLI and MCP | 34,960 |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | Build 3D three.js scenes out of React components | 34,155 |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | Build web-based slide decks with a coding agent's frontend skills | 33,795 |
| [greensock/GSAP](https://github.com/greensock/GSAP) | Animate anything JavaScript can touch with a free, high-performance animation library | 31,834 |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | Turn machines and complex systems into interactive isometric SVG illustrations | 30,462 |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Describe your brand's visual identity to coding agents in a structured format | 29,502 |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | Add a consistent open-source SVG icon set to your projects | 26,291 |
| [heydamir/unslop](https://github.com/heydamir/unslop) | Turn AI-looking vibecoded UI into a properly designed interface with a Claude skill | 26,279 |
| [danielgatis/rembg](https://github.com/danielgatis/rembg) | Remove the background from an image with one line of code | 25,961 |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | Copy and paste animated UI components and effects into your app | 23,971 |
| [blender/blender](https://github.com/blender/blender) | Model, animate and render in the open-source 3D creation suite | 23,059 |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | Teach AI coding agents to write GSAP animations, easing and timelines correctly | 19,555 |
| [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) | Give Claude Code and Cursor a landing page design skill, from structure to copy | 17,243 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | Generate UI pages from prompts with agent skills built for the Stitch MCP server | 16,564 |
| [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | Feed Figma layout data to a coding agent so it can build the interface | 16,384 |
| [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills) | Add a set of Skills for web design, knowledge retrieval and image generation | 16,259 |
| [konvajs/konva](https://github.com/konvajs/konva) | Build interactive canvas graphics, whiteboards and design editors with drag, transforms and export | 15,097 |
| [microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | Generate 3D models with full lighting and materials from a single image | 13,434 |
| [openframeworks/openFrameworks](https://github.com/openframeworks/openFrameworks) | Build creative coding projects in C++ across platforms | 10,476 |
| [MengTo/Skills](https://github.com/MengTo/Skills) | Add agent skills for design and building with Codex, Claude and Cursor | 9,155 |
| [tsparticles/tsparticles](https://github.com/tsparticles/tsparticles) | Add particle effects, confetti and fireworks as animated website backgrounds | 9,149 |
| [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | Optimize, simplify and compress 3D meshes so they render faster | 9,083 |
| [jonobr1/two.js](https://github.com/jonobr1/two.js) | Draw 2D graphics on the web through one API across renderers | 8,843 |
| [yang0/handraw-style](https://github.com/yang0/handraw-style) | Pick a hand-drawn style from a numbered gallery and generate images with bilingual prompts | 8,550 |
| [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | Add 150+ animated React components to a shadcn/ui and Tailwind project | 7,864 |
| [superdesigndev/superdesign](https://github.com/superdesigndev/superdesign) | Generate UI mockups, components and wireframes from plain language inside your IDE | 7,669 |
| [MengTo/threeui](https://github.com/MengTo/threeui) | Browse a catalog of live interactive UI components with full source | 7,617 |
| [RodZill4/material-maker](https://github.com/RodZill4/material-maker) | Author procedural textures with nodes and paint directly on 3D models in Godot | 6,385 |
| [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders) | Pick shader effects for landing pages, with prompts for Claude and Codex | 6,131 |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | 28 Blender skills for modeling, UV, PBR, baking, rigging, animation, export and QA | 4,838 |
| [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | Polish interface details and interactions so AI-built web pages feel better to use | 4,464 |
| [benjitaylor/skills](https://github.com/benjitaylor/skills) | Make agents produce restrained faux UI stills, motion and bento grids | 4,452 |
| [plannotator/effective-html](https://github.com/plannotator/effective-html) | Generate usable HTML wireframes, interactive prototypes, plans and diagrams with agent skills | 4,383 |
| [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | Explore several UI directions, compare them side by side, and refine against real screenshots | 4,279 |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | Teach agents timing, easing and Disney principles for UI motion design | 4,148 |
| [axtonliu/axton-obsidian-visual-skills](https://github.com/axtonliu/axton-obsidian-visual-skills) | Turn text into Obsidian Canvas, Excalidraw and Mermaid diagrams with Claude Code | 3,700 |
| [patriciogonzalezvivo/lygia](https://github.com/patriciogonzalezvivo/lygia) | Reuse a granular shader library across GLSL, HLSL, Metal, WGSL and CUDA | 3,557 |
| [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | Rebuild any animation frame by frame and check that the copy moves the same | 3,243 |
| [oil-oil/oil-motion](https://github.com/oil-oil/oil-motion) | Build web animations that react to scroll and mouse movement in Claude Code and Codex | 3,213 |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Add post-processing effects like bloom and depth of field to three.js scenes | 3,025 |
| [hydra-synth/hydra](https://github.com/hydra-synth/hydra) | Livecode networked visuals in the browser, reacting to the beat | 2,783 |
| [showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt) | Browse 168 motion effects, each with a live preview and an AI prompt | 2,774 |
| [achimala/dream-loop](https://github.com/achimala/dream-loop) | Make 3D visuals for demos with Blender, image generation and a critic agent | 2,659 |
| [nortikin/sverchok](https://github.com/nortikin/sverchok) | Build parametric 3D models in Blender with node-based visual programming | 2,596 |
| [ucupumar/ucupaint](https://github.com/ucupumar/ucupaint) | Manage texture layers for Eevee and Cycles renders inside Blender | 2,358 |
| [deeplethe/solid-glass](https://github.com/deeplethe/solid-glass) | Give an AI app a tactile, material-style interface with a ready-made design system | 2,257 |
| [adobe/leonardo](https://github.com/adobe/leonardo) | Generate color palettes that meet a target contrast ratio | 2,211 |
| [WoYun520/gif-factory](https://github.com/WoYun520/gif-factory) | Make styled GIFs like stickers, lenticular cards and animated posters with Codex | 2,180 |
| [gkjohnson/three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) | Render three.js scenes with path tracing for motion and video work | 2,097 |
| [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) | Add realistic physics to react-three-fiber 3D scenes | 2,023 |
| [franciscop/ola](https://github.com/franciscop/ola) | Animate number changes smoothly with an interpolation library | 1,955 |
| [thorvg/thorvg](https://github.com/thorvg/thorvg) | Render SVG and Lottie vector graphics in C++ apps, with WebGPU and other backends | 1,952 |
| [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | Add post-processing effects like bloom and depth of field to react-three-fiber scenes | 1,903 |
| [VaneAi888/vane-gpt-image-skills](https://github.com/VaneAi888/vane-gpt-image-skills) | Turn photos into covers with 99 GPT Image styles for portraits, pets, travel and food | 1,788 |
| [kubai087/kubai-icons](https://github.com/kubai087/kubai-icons) | Draw animated icons in one consistent style, with 2,600+ ready icons for React, Vue and SVG | 1,754 |
| [scenario-labs/blender-plugin](https://github.com/scenario-labs/blender-plugin) | Generate AI images, video, 3D and PBR materials inside the Blender viewport | 1,709 |
| [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | Animate web elements and tween values with a fast TypeScript engine | 1,669 |
| [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | Animate hand-drawn line-art SVG characters and scenes with a day/night cycle | 1,534 |
| [finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) | Add anime-style smoke and impact effects to ordinary UI controls with one click | 1,466 |
| [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) | Add particle effects and VFX to three.js scenes | 1,412 |
| [LunarXuan/image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse) | Reverse a reference image into English and Chinese image-generation prompts with negative terms | 1,310 |
| [speridlabs/idol-sdk](https://github.com/speridlabs/idol-sdk) | Turn a single image into 3D Gaussians with an inference SDK and demo | 1,259 |
| [alessandro-zomparelli/tissue](https://github.com/alessandro-zomparelli/tissue) | Model procedural and computational designs in Blender with an add-on | 1,103 |
| [Moh4696/inkworks-skill](https://github.com/Moh4696/inkworks-skill) | Give an agent a skill for interactive 3D how-it-works pages styled like engineering sheets | 865 |
| [polygonjs/polygonjs](https://github.com/polygonjs/polygonjs) | Build WebGL scenes in a node-based design tool | 833 |
| [sleepy-zone/ai-ref-library-cn](https://github.com/sleepy-zone/ai-ref-library-cn) | Search AI image reference material by face, pose and clothing in a Chinese interface | 817 |
| [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills) | Give agents skills for three.js scenes, scroll films, exploded views and 3D websites | 674 |
| [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) | Build scroll-driven sites with scroll films, layered parallax and self-drawing paths | 608 |
| [elayadesign/redesign-skill](https://github.com/elayadesign/redesign-skill) | Upgrade an existing site by spotting generic template patterns and fixing them | 585 |
| [imraywang/ray-sticker-shop](https://github.com/imraywang/ray-sticker-shop) | Turn one photo or character image into a consistent animated sticker set for WeChat | 547 |
| [N8python/n8ao](https://github.com/N8python/n8ao) | Add SSAO ambient occlusion to 3D scenes with stable frames and artist controls | 529 |
| [leomoon-studios/leomoon-lightstudio](https://github.com/leomoon-studios/leomoon-lightstudio) | Set up lighting for characters and scenes in Blender | 431 |
| [Nyxera0x/blueprint](https://github.com/Nyxera0x/blueprint) | Turn a hand sketch or floor plan into a 3D house built as code in Blender | 399 |
| [sleepy-zone/char-db-cn](https://github.com/sleepy-zone/char-db-cn) | Search anime character hairstyles, outfits and poses in Chinese and assemble outfit changes | 386 |
| [danielboxer/UVgami](https://github.com/danielboxer/UVgami) | Unwrap UVs automatically inside Blender | 304 |
| [neonwatty/logo-designer-skill](https://github.com/neonwatty/logo-designer-skill) | Create and refine SVG logos through guided exploration and iteration with an agent | 219 |
| [ektogamat/threejs-conference](https://github.com/ektogamat/threejs-conference) | Study a WebGPU rainy cyberpunk alley 3D site built with Three.js | 198 |
| [motiondivision/ai-kit](https://github.com/motiondivision/ai-kit) | Add spring motion and motion checks to a Cursor workflow | 160 |
| [seehiong/blender-mcp-bridge](https://github.com/seehiong/blender-mcp-bridge) | Let AI agents model, sculpt and prepare 3D prints in Blender through MCP | 151 |
| [albertirgi/replica](https://github.com/albertirgi/replica) | Rebuild a UI from a site, screenshot or recording and score the clone | 144 |
| [ProfRino/Blender-MCP-Assembly-Skill](https://github.com/ProfRino/Blender-MCP-Assembly-Skill) | Assemble 3D models in Blender via MCP with checks on scale, rotation and overlaps | 114 |
| [MengTo/sublevel-studio](https://github.com/MengTo/sublevel-studio) | Build a single-file Three.js studio site with an interactive Kyoto-style lobby | 72 |
| [MengTo/seijaku](https://github.com/MengTo/seijaku) | Build a scroll-driven virtual house tour with procedural Three.js scenes and seasons | 51 |
| [cruzedevelopment/use-ui-libraries](https://github.com/cruzedevelopment/use-ui-libraries) | Make Claude reuse existing UI component libraries instead of writing components from scratch | 46 |
| [BlockRunAI/Claude-Code-GPT-IMAGE2-SeeDance-BlockRun](https://github.com/BlockRunAI/Claude-Code-GPT-IMAGE2-SeeDance-BlockRun) | Run GPT Image 2 and Seedance prompts as one-line Claude Code commands, paid per image in USDC | 7 |

### Build

| Repo | What it helps you do | Stars |
|---|---|---:|
| [garrytan/gstack](https://github.com/garrytan/gstack) ·&nbsp;Featured | Ship agent-written code with review, QA and checks so you can merge with confidence | 142,546 |
| [supabase/supabase](https://github.com/supabase/supabase) ·&nbsp;Featured | Get a dedicated Postgres database for web, mobile and AI apps | 115,870 |
| [usestrix/strix](https://github.com/usestrix/strix) ·&nbsp;Featured | Attack a running app with an AI pentester to find vulnerabilities with reproducible exploits | 79,167 |
| [morluto/rea](https://github.com/morluto/rea) | Reverse engineer software, from app behavior down to native binaries | 489,835 |
| [openclaw/openclaw](https://github.com/openclaw/openclaw) | Run an AI agent that gets things done on any OS and platform | 395,662 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Add AI agent skills from a working engineer, including one that grills your requirements first | 339,824 |
| [obra/superpowers](https://github.com/obra/superpowers) | Give coding agents a skills framework and development methodology | 332,983 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Tune AI coding agents with skills, memory and security checks for Claude Code, Codex and Cursor | 316,725 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Run an open-source AI agent that grows with you over time | 268,415 |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | Keep Claude Code on track with one CLAUDE.md built on Karpathy's LLM coding pitfalls | 238,617 |
| [anthropics/skills](https://github.com/anthropics/skills) | Install ready-made Agent Skills from Anthropic's official repository | 204,499 |
| [microsoft/markitdown](https://github.com/microsoft/markitdown) | Convert files and office documents to Markdown with Python | 199,838 |
| [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | Manage Claude Code, Codex and other coding tools from one desktop app | 159,238 |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | Run an agentic coding assistant in your terminal for code tasks and git workflows | 158,154 |
| [stablyai/orca](https://github.com/stablyai/orca) | Run a fleet of coding bots on your own Claude Code, Codex or Grok subscription | 157,050 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | Build AI agents with a unified LLM API, agent loop, terminal UI and coding CLI | 125,658 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Give AI coding agents a set of production-grade engineering skills | 122,732 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Capture and compress agent session activity, then inject relevant context into future sessions | 121,791 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | Let your AI agent search and read Twitter, Reddit, YouTube, Bilibili and Xiaohongshu from one CLI | 117,255 |
| [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | Scrape the web, from a single request to a full crawl | 108,085 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Test and automate Chromium, Firefox and WebKit with one API | 101,822 |
| [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | Turn any codebase into a knowledge graph you can explore, search and query | 95,498 |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Audit code for vulnerabilities with multiple agents and independently verify each finding | 82,396 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Find Claude skills to plug into a code review or other Claude workflow | 81,023 |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | Drive AI coding assistants with spec-driven development | 76,443 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Browse a curated list of Claude Code skills, agents, status lines and plugins | 59,407 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Let AI agents drive a browser from the command line | 55,568 |
| [JustVugg/colibri](https://github.com/JustVugg/colibri) | Run frontier MoE models locally, splitting experts across GPU, RAM and NVMe | 54,796 |
| [herdrdev/herdr](https://github.com/herdrdev/herdr) | Run coding agents in a dedicated runtime environment | 54,272 |
| [VoltAgent/awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills) | Browse 5,400+ OpenClaw skills sorted by category from the official registry | 54,114 |
| [QuantumNous/new-api](https://github.com/QuantumNous/new-api) | Self-host an LLM gateway with one API for many models, routing and usage billing | 53,026 |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Browse Anthropic-managed Claude Code plugins | 49,175 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | Black-box a website, app or small game, then rebuild it from scratch and diff against the original | 48,797 |
| [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat) | Self-host one chat platform for many AI models, with agents, MCP and artifacts | 47,851 |
| [luongnv89/claude-howto](https://github.com/luongnv89/claude-howto) | Learn Claude Code through visual examples and copy-paste templates | 47,824 |
| [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) | Generate an interactive classroom taught by multiple AI agents from one prompt | 45,770 |
| [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | Manage agent memory, knowledge and skills in one context database | 43,220 |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | Install and manage agent skills from the command line with npx | 42,410 |
| [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | Drop ready-made rules into Cursor to guide AI coding for your stack | 41,208 |
| [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | Clone a website with one command using an AI coding agent | 40,642 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | Scan containers, Kubernetes and Terraform for vulnerable dependencies and misconfigurations | 40,035 |
| [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) | Turn technical book PDFs into on-demand agent skills | 39,723 |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Add plugins for knowledge work in Claude Cowork | 37,615 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Give agents Vercel's official skills, including a UI review checklist | 35,466 |
| [garrytan/gbrain](https://github.com/garrytan/gbrain) | Give an agent a persistent knowledge-management brain it can keep using | 33,908 |
| [projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei) | Scan live apps, APIs and servers for known vulnerabilities with YAML templates | 33,572 |
| [cockroachdb/cockroach](https://github.com/cockroachdb/cockroach) | Run a distributed SQL database built for high availability and easy scaling | 32,658 |
| [Infisical/infisical](https://github.com/Infisical/infisical) | Manage API keys, secrets and certificates on an open-source platform | 31,511 |
| [milind-soni/OpenMausBot](https://github.com/milind-soni/OpenMausBot) | Run local Claude or Codex from a chat interface, with a virtual machine bots can use | 30,692 |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | Scan git history for leaked credentials and check which ones still work | 29,871 |
| [firecrawl/open-lovable](https://github.com/firecrawl/open-lovable) | Clone any website and recreate it as a modern React app | 29,000 |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | Scan AI agent skills for prompt injection and data exfiltration before installing them | 28,808 |
| [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Keep AI coding agent plans in markdown files that survive /clear and crashes | 28,366 |
| [vercel-labs/agent-desktop](https://github.com/vercel-labs/agent-desktop) | Let AI agents read and operate desktop apps through the accessibility tree | 28,126 |
| [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) | Learn harness engineering for AI coding agents, from environment to verification | 26,851 |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | Find insecure code patterns with rules that look like source code | 18,200 |
| [GoogleCloudPlatform/generative-ai](https://github.com/GoogleCloudPlatform/generative-ai) | Sample code and notebooks for building generative AI apps with Gemini on Google Cloud | 18,035 |
| [openai/codex-security](https://github.com/openai/codex-security) | Find, validate and fix security vulnerabilities in your code from a CLI or TypeScript SDK | 14,575 |
| [pollen-robotics/microduck](https://github.com/pollen-robotics/microduck) | Build a tiny biped duck robot | 14,291 |
| [jo-inc/camofox-browser](https://github.com/jo-inc/camofox-browser) | Browse with an AI agent past Cloudflare and bot detection using a stealth headless browser | 12,612 |
| [langchain-ai/open-swe](https://github.com/langchain-ai/open-swe) | Run an open-source asynchronous coding agent on software engineering tasks | 11,282 |
| [makecindy/cindy](https://github.com/makecindy/cindy) | Run an open-source AI agent that works out of the box | 10,996 |
| [superdesigndev/treg](https://github.com/superdesigndev/treg) | Call Seedance, Veo, Kling and other video models with one token and pay per finished clip | 10,343 |
| [ranxianglei/billion-context](https://github.com/ranxianglei/billion-context) | Compress context so one session can run for months or fit small context windows | 9,058 |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | Put OpenClaw to work as an AI coworker that completes paid tasks | 8,562 |
| [ringhyacinth/Star-Office-UI](https://github.com/ringhyacinth/Star-Office-UI) | Show OpenClaw work states as pixel office characters with daily notes | 7,604 |
| [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | Review every pull request for security vulnerabilities with Claude in GitHub Actions | 7,271 |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | Port only your slowest 5% of code to a faster language, with behavior checks and rollback | 6,523 |
| [deepseek-ai/chat-demo](https://github.com/deepseek-ai/chat-demo) | Run a chat page that thinks and searches the web, no code or server needed | 5,662 |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | Red team generative AI systems with automated scans and multi-turn attacks | 5,279 |
| [VectifyAI/OpenKB](https://github.com/VectifyAI/OpenKB) | Compile raw documents into a structured wiki searched by reasoning instead of a vector store | 5,051 |
| [cocopon/tweakpane](https://github.com/cocopon/tweakpane) | Tune parameters and watch value changes in a compact on-page control panel | 4,839 |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | Test AI agent skills for quality, security and real effect on agent behavior in CI | 4,812 |
| [kunchenguid/lavish-axi](https://github.com/kunchenguid/lavish-axi) | Edit and review HTML artifacts in a dedicated editor | 4,715 |
| [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) | Review code for SOLID, security, performance and error-handling issues with a Claude skill | 4,007 |
| [cloudflare/kitesurf](https://github.com/cloudflare/kitesurf) | Run agent browsing on Cloudflare Workers without Chromium, via the Chrome DevTools protocol | 2,773 |
| [yaojingang/yao-meta-skill](https://github.com/yaojingang/yao-meta-skill) | Build, evaluate and govern reusable agent skills so they port across tools | 2,743 |
| [openai/openai-apps-sdk-examples](https://github.com/openai/openai-apps-sdk-examples) | Start building an app on the Apps SDK from working examples | 2,409 |
| [aattaran/deepclaude](https://github.com/aattaran/deepclaude) | Run Claude Code's agent loop on DeepSeek V4 Pro, OpenRouter or other compatible backends | 2,289 |
| [trycompai/comp](https://github.com/trycompai/comp) | Prepare a company for compliance audits, as an open alternative to Vanta and Drata | 2,201 |
| [ai-evals-course/evals-skills](https://github.com/ai-evals-course/evals-skills) | Build product-specific AI evals with a coding agent, from error discovery to judge prompts | 1,887 |
| [petergyang/human-review](https://github.com/petergyang/human-review) | Edit HTML and Markdown, comment like a Google Doc, and send feedback to your AI agent | 1,491 |
| [cheeaun/awesome-hacker-news](https://github.com/cheeaun/awesome-hacker-news) | Find apps, libraries and resources built around Hacker News | 1,444 |
| [yaojingang/yao-open-skills](https://github.com/yaojingang/yao-open-skills) | Add reusable skills for business analysis, research and document generation | 1,332 |
| [A-EVO-Lab/a-evolve](https://github.com/A-EVO-Lab/a-evolve) | Study agentic evolution as a route to LLMs that keep improving themselves | 871 |
| [unicodef1wn/grokbot-field-notes](https://github.com/unicodef1wn/grokbot-field-notes) | Drop in agent rules, playbooks and bot roles from a 72-hour live build | 737 |
| [CommonstackAI/UncommonRoute](https://github.com/CommonstackAI/UncommonRoute) | Route LLM requests to cheaper models through a drop-in OpenAI proxy | 703 |
| [amanaiproduct/personal-os](https://github.com/amanaiproduct/personal-os) | Run local agent-powered task management | 581 |
| [kyy-logs/code-review-gate-skill](https://github.com/kyy-logs/code-review-gate-skill) | Run auditable code reviews with four independent probes and a JSON-based merge gate | 523 |
| [aiming-lab/AutoHarness](https://github.com/aiming-lab/AutoHarness) | Automate harness engineering for AI agents | 472 |
| [drost-ai/tinker-ai-skill](https://github.com/drost-ai/tinker-ai-skill) | Turn Claude Code sessions into fine-tuning data and train a LoRA or export GGUF | 340 |
| [traversaal-ai/agents-in-action](https://github.com/traversaal-ai/agents-in-action) | Build an agent that searches Airbnb listings from one plain-language request | 318 |
| [yaojingang/TokHub](https://github.com/yaojingang/TokHub) | Monitor AI API relay stations and self-host an OpenAI-compatible gateway with health scoring | 212 |
| [serenakeyitan/agent-org-chart](https://github.com/serenakeyitan/agent-org-chart) | Pick a ready-made agent org chart and paste it in to spawn a team | 194 |
| [cobusgreyling/grok-bot-templates](https://github.com/cobusgreyling/grok-bot-templates) | Paste ready-made team, skill and routine templates into Grok Bot | 163 |
| [yaojingang/yao-open-tools](https://github.com/yaojingang/yao-open-tools) | Local-first tools for AI coding, webpage screenshots, video transcription and disk analysis | 90 |
| [jaredtrichard/grok-factory](https://github.com/jaredtrichard/grok-factory) | Run a team of Grok Bots that split software, research and general tasks | 80 |
| [mKay00/grok-bot-second-brain](https://github.com/mKay00/grok-bot-second-brain) | Plan how to consolidate a personal second brain for a Grok Bot | 74 |
| [simo255/multiBot](https://github.com/simo255/multiBot) | Spawn CLI-delegated Grok Bot teammates (Cursor or grok-build) to form a team of bots | 72 |
| [Archive228/foreman](https://github.com/Archive228/foreman) | Run a Grok Bot crew under a harness that forbids guessing | 68 |
| [tiagovilasboas/grok-bot-architecture](https://github.com/tiagovilasboas/grok-bot-architecture) | Design a multi-agent bot team with desktop agents and human approval gates | 68 |
| [HAEGONG/grok-bot-profiles](https://github.com/HAEGONG/grok-bot-profiles) | Set up Grok Bot teams with separate specification, implementation and verification roles | 65 |
| [MrBekoX/root-agent-skill-framework](https://github.com/MrBekoX/root-agent-skill-framework) | Size the team a request needs, create Grok Bots and hand day-to-day work to Leads | 55 |
| [mandarwagh9/botroster](https://github.com/mandarwagh9/botroster) | Set up an open-source team of Grok Bot style agents as an alternative to Grok Bot | 52 |
| [function1st/PhoneZero](https://github.com/function1st/PhoneZero) | Give voice commands to Grok Bot and Cursor to run tasks hands-free | 49 |
| [jeremybrasher/grokbot-skills](https://github.com/jeremybrasher/grokbot-skills) | Add a collection of ready-made skills to a Grok Bot, adapted from awesome-claude-skills | 41 |
| [steve228uk/grok-bot-shopping](https://github.com/steve228uk/grok-bot-shopping) | Give Grok Bot shopping skills: merchant checkout, Shopify discount tests and Stripe Onelink | 38 |
| [mr-kelly/mato](https://github.com/mr-kelly/mato) | Run and manage multiple agents side by side in one terminal | 32 |
| [Luca-Blight/thin-grok-bot-deep-work-on-cli](https://github.com/Luca-Blight/thin-grok-bot-deep-work-on-cli) | Keep a Grok Bot thin and hand deep work to Cursor CLI or grok CLI | 31 |
| [dimpurr/grok-bot-gateway](https://github.com/dimpurr/grok-bot-gateway) | Route messages from outside channels into Grok Bot and choose where replies go | 29 |
| [ShuhangGe/grokbot-queue](https://github.com/ShuhangGe/grokbot-queue) | Run tasks on several Cursor Grok Bots in parallel in the cloud, keeping laptop memory flat | 29 |
| [jimmyslagle/skill-builder](https://github.com/jimmyslagle/skill-builder) | Build new skills for Claude Code and Codex | 15 |
| [zuocharles/openclaw-aws-secure-deploy](https://github.com/zuocharles/openclaw-aws-secure-deploy) | Deploy OpenClaw securely on AWS EC2 with hardening scripts for 10 known vulnerabilities | 5 |
| [LeoHChen/LeoSnap](https://github.com/LeoHChen/LeoSnap) | Capture a full webpage as a PNG or a PDF with selectable text | 1 |

### Video

| Repo | What it helps you do | Stars |
|---|---|---:|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) ·&nbsp;Featured | Write HTML and render it to MP4 video, driven by Claude Code or Codex agents | 95,979 |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) ·&nbsp;Featured | Make videos programmatically with React | 77,705 |
| [fishaudio/fish-speech](https://github.com/fishaudio/fish-speech) ·&nbsp;Featured | Turn text into natural-sounding speech with an open-source TTS model | 34,025 |
| [yt-dlp/yt-dlp](https://github.com/yt-dlp/yt-dlp) | Download audio and video from the command line, e.g. to pull B-roll | 212,982 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Generate an HD short video from a topic or keyword in one step | 147,594 |
| [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | Clone or design voices, dub videos, dictate and make audiobooks locally in 646 languages | 123,106 |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Turn your AI coding assistant into a video production studio with ready-made pipelines | 85,603 |
| [obsproject/obs-studio](https://github.com/obsproject/obs-studio) | Stream live and record your screen with free open-source software | 80,523 |
| [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) | Convert, edit and process audio and video files from the command line | 68,916 |
| [mifi/lossless-cut](https://github.com/mifi/lossless-cut) | Cut video and audio files quickly without re-encoding | 46,726 |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | Create mathematical animations with Python code | 43,488 |
| [hypit-ai/hypit](https://github.com/hypit-ai/hypit) | Clone a viral video with AI agents and ship 100 variants in one command | 32,429 |
| [ATH-MaaS/Pixelle-Video](https://github.com/ATH-MaaS/Pixelle-Video) | Generate short videos fully automatically with AI | 30,716 |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Transcribe speech to text faster using Whisper on CTranslate2, e.g. for subtitles | 27,236 |
| [m-bain/whisperX](https://github.com/m-bain/whisperX) | Transcribe speech with word-level timestamps and speaker labels | 26,507 |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Make editable cinematic product promo videos with shot recipes, beat sync and sound | 24,938 |
| [jub0t/Concat](https://github.com/jub0t/Concat) | Edit video locally with an open-source CapCut alternative that agents can drive over MCP | 24,723 |
| [QwenAudio/CosyVoice](https://github.com/QwenAudio/CosyVoice) | Generate multilingual speech, with inference, training and deployment support | 24,639 |
| [HBAI-Ltd/Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) | Make AI short dramas and motion comics from scripts, storyboards and an infinite canvas | 23,706 |
| [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | Write animations in code to visualize ideas | 20,758 |
| [KlingAIResearch/LivePortrait](https://github.com/KlingAIResearch/LivePortrait) | Animate a still portrait photo for AI video character motion | 19,678 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | Generate video frames with an open large-scale video generation model | 19,212 |
| [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | Turn a reference video into editable motion graphics and export MP4s for social platforms | 18,788 |
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | Browse viral Claude Opus 5.5 videos alongside the prompts behind them | 17,184 |
| [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | Break down a video shot by shot to tell if it was filmed, AI-made or coded, and how to remake it | 16,302 |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Generate music locally with AI on under 4GB of VRAM, including on Mac | 15,505 |
| [alphacep/vosk-api](https://github.com/alphacep/vosk-api) | Run offline speech recognition for subtitles on mobile, Raspberry Pi and servers | 15,310 |
| [krillinai/OpenCreator](https://github.com/krillinai/OpenCreator) | Dub and translate videos into 120+ languages, and make videos, images and audio with agents | 14,738 |
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | Let coding agents cut, caption, reframe and export video locally with FFmpeg tools | 14,348 |
| [HKUDS/ViMax](https://github.com/HKUDS/ViMax) | Generate a video end to end with agents acting as screenwriter, director and producer | 13,114 |
| [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) | Generate AI video footage, the picture-generation step of an AI video pipeline | 11,602 |
| [openfilm/openfilm](https://github.com/openfilm/openfilm) | Turn any coding agent into a video agent, with timeline editors to tweak what it makes | 10,349 |
| [librosa/librosa](https://github.com/librosa/librosa) | Analyze audio and music in Python | 9,584 |
| [storytold/effectcraft](https://github.com/storytold/effectcraft) | Build motion graphics and compositing effects with an open-source tool written in pure Rust | 9,553 |
| [getopenscreen/openscreen](https://github.com/getopenscreen/openscreen) | Record your screen and turn it into a polished product demo, free with no watermark | 8,828 |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | Give coding agents Remotion skills for making videos | 8,781 |
| [TMElyralab/MuseTalk](https://github.com/TMElyralab/MuseTalk) | Sync a character's lip movements to audio in real time for talking videos | 7,143 |
| [Anil-matcha/AI-Youtube-Shorts-Generator](https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator) | Cut long YouTube videos into vertical 9:16 shorts with auto highlights and captions | 6,711 |
| [modelscope/FunClip](https://github.com/modelscope/FunClip) | Transcribe videos locally, generate subtitles and clip with LLM help | 6,671 |
| [YILS-LIN/short-video-factory](https://github.com/YILS-LIN/short-video-factory) | Batch-generate marketing and general short videos from prompts and footage in a desktop app | 6,397 |
| [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor) | Cut silent and dull stretches out of a video automatically | 6,301 |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | Make animated story shorts with three.js and Remotion using a Claude skill | 6,246 |
| [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | Detect scene cuts and transitions in video with Python and OpenCV | 5,755 |
| [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | Have AI make videos, motion graphics, 3D and games in React and TypeScript on your GPU | 5,717 |
| [tixl3d/tixl](https://github.com/tixl3d/tixl) | Create realtime motion graphics with an open source editor | 5,220 |
| [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) | Generate and export Jianying video drafts from Python to automate video editing pipelines | 5,167 |
| [ACE-Music/ACE-Step](https://github.com/ACE-Music/ACE-Step) | Generate music from a foundation model, the predecessor to ACE-Step 1.5 | 5,163 |
| [feitangyuan/onetake](https://github.com/feitangyuan/onetake) | Make one-continuous-shot product launch films and feature demos with a coding agent | 4,841 |
| [toyxyz/toyxyz_RGBMocap](https://github.com/toyxyz/toyxyz_RGBMocap) | Turn ordinary video into 3D humanoid animation and export FBX, BVH or VMD on Windows | 4,698 |
| [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | Browse 15 motion design styles with their prompts and full source to copy | 4,519 |
| [Vincentwei1021/anything2explainer](https://github.com/Vincentwei1021/anything2explainer) | Turn any topic into a narrated motion-graphics explainer video with subtitles | 3,886 |
| [alchaincyf/huashu-motion](https://github.com/alchaincyf/huashu-motion) | Make cinematic product launch films with automatic music from a coding agent | 3,469 |
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | Edit videos, reels and Shorts with Codex or Claude Code using transcript-driven cuts | 3,387 |
| [jliljebl/flowblade](https://github.com/jliljebl/flowblade) | Edit video on Linux with a desktop video editor | 3,115 |
| [academa-labs/manimgx](https://github.com/academa-labs/manimgx) | Render Manim math animations and 3D videos on the GPU | 3,006 |
| [D3voz/openjutsu](https://github.com/D3voz/openjutsu) | Swap characters, outfits or backgrounds in a video locally with ComfyUI | 2,793 |
| [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) | Build voiceover-synced explainer videos with motion recipes and camera moves in Remotion | 2,686 |
| [hkchengrex/MMAudio](https://github.com/hkchengrex/MMAudio) | Generate sound effects that match the action in a video | 2,366 |
| [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) | Make reel animations with 11 Claude Code skills and no footage | 1,997 |
| [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | Make AI-generated videos move like they were made by a professional motion designer | 1,995 |
| [met4citizen/TalkingHead](https://github.com/met4citizen/TalkingHead) | Drive real-time lip-sync on full-body 3D avatars in JavaScript | 1,731 |
| [konlu/story-studio](https://github.com/konlu/story-studio) | Turn a topic into a short video draft for Jianying, with script, voiceover and images | 1,311 |
| [renezander030/capcut-cli](https://github.com/renezander030/capcut-cli) | Edit CapCut and JianYing projects from the command line: subtitles, speed, volume, cuts | 1,297 |
| [EatTheFuture/camera_shakify](https://github.com/EatTheFuture/camera_shakify) | Add handheld camera shake to Blender shots | 1,288 |
| [zhanghao123vip/ai-manju-skills](https://github.com/zhanghao123vip/ai-manju-skills) | Turn a one-line idea into an AI comic-drama plan, scripts, storyboards and video prompts | 1,106 |
| [artellblender/springbones](https://github.com/artellblender/springbones) | Add spring-like bouncy motion to bones in Blender | 835 |
| [petergyang/video-explainer](https://github.com/petergyang/video-explainer) | Turn a topic, doc, codebase or URL into a 1-minute narrated explainer video | 781 |
| [louisedesadeleer/clipify](https://github.com/louisedesadeleer/clipify) | Cut long videos into 9:16 social clips with face-tracking and burned-in captions | 716 |
| [Signalsmith-Audio/signalsmith-stretch](https://github.com/Signalsmith-Audio/signalsmith-stretch) | Shift pitch and stretch time in audio from C++ | 610 |
| [elemaudio/elementary](https://github.com/elemaudio/elementary) | Write digital audio signal processing in JavaScript | 526 |
| [blotato/contentskills](https://github.com/blotato/contentskills) | Create and edit videos, add effects and post to social media with agent skills | 499 |
| [geekjourneyx/hyperframes-motion-director](https://github.com/geekjourneyx/hyperframes-motion-director) | Turn an article, product or website into a Chinese motion promo video | 487 |
| [sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) | Direct Seedance 2.5 camera moves from a three.js reference clip, with 137 templates | 463 |
| [tkarabela/pysubs2](https://github.com/tkarabela/pysubs2) | Edit, shift and convert subtitle files from Python | 460 |
| [NatronGitHub/openfx-misc](https://github.com/NatronGitHub/openfx-misc) | Add miscellaneous OpenFX effect plugins to compositing and video apps | 348 |
| [petergyang/video-short](https://github.com/petergyang/video-short) | Turn a raw recording into a short video with B-roll, captions and music | 254 |
| [YeJe-cpu/easy-jianying](https://github.com/YeJe-cpu/easy-jianying) | Have AI build editable JianYing drafts on macOS, then keep editing in JianYing | 238 |
| [wenshui330/jy-draftc](https://github.com/wenshui330/jy-draftc) | Batch-process Jianying drafts: encrypt, decrypt, convert versions and export headless | 202 |
| [Arminando/ActionPoser](https://github.com/Arminando/ActionPoser) | Simplify action-based pose setups when rigging in Blender | 136 |
| [givemotion/givemotion](https://github.com/givemotion/givemotion) | Let an agent write HTML/CSS and render it to an MP4 video | 124 |
| [zmskill/zmcutskill](https://github.com/zmskill/zmcutskill) | Make beat-synced promo videos from a product and a song, or auto-match visuals to voiceover | 104 |
| [remi-kailli/blender-procedural-animation-skill](https://github.com/remi-kailli/blender-procedural-animation-skill) | Direct and animate short 3D films in Blender with Python agents, no hand keyframing | 39 |
| [dichenxiang/muse-video-prompt](https://github.com/dichenxiang/muse-video-prompt) | Plan shots, action continuity and video prompts for AI short dramas | 37 |
| [nigo-studio/ai-film-skills](https://github.com/nigo-studio/ai-film-skills) | Keep characters consistent and write video prompts for AI action short films | 32 |
| [mysteropodes/nemo](https://github.com/mysteropodes/nemo) | Make motion design and frame-by-frame 2D animation in one open-source app | 28 |
| [wquguru/cine-director](https://github.com/wquguru/cine-director) | Turn a video agent into a reliable creative director with reference-image and acting rules | 22 |
| [hechucaixuanzhi/character-anchor-skill](https://github.com/hechucaixuanzhi/character-anchor-skill) | Build character reference galleries to keep characters consistent in AI image and video | 12 |
| [Nagacash/character-continuity-skill](https://github.com/Nagacash/character-continuity-skill) | Check that a character looks the same across every shot of an AI short film and fix the drift | 7 |

### Game

| Repo | What it helps you do | Stars |
|---|---|---:|
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) ·&nbsp;Featured | Run game dev in Claude Code with 49 agents and 75 workflow skills | 42,095 |
| [htdt/godogen](https://github.com/htdt/godogen) ·&nbsp;Featured | Build games with Claude Code or Codex using engine skills and screenshot-based checks | 7,525 |
| [WhiteTowerAI/ohmygame](https://github.com/WhiteTowerAI/ohmygame) ·&nbsp;Featured | Make web games from a one-line idea, with AI handling design, assets and code | 5,373 |
| [godotengine/godot](https://github.com/godotengine/godot) | Build 2D and 3D games with an engine whose scenes and scripts are plain text | 121,505 |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | Build 2D HTML5 games for desktop and mobile browsers with Canvas or WebGL | 40,958 |
| [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) | Let an AI assistant manage assets, scenes and scripts in the Unity Editor | 16,440 |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Make games with an AI coding agent using skills for Godot, Unity, three.js and more | 13,392 |
| [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) | Add rigid body physics and collision detection to games and VR apps | 12,743 |
| [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | Add 244 code-driven pixel art effects to a game, plus a Claude Code skill to make your own | 11,256 |
| [rehan-remade/universal-modder](https://github.com/rehan-remade/universal-modder) | Mod almost any PC game you own with Claude Code, from recon to showcase video | 10,052 |
| [recastnavigation/recastnavigation](https://github.com/recastnavigation/recastnavigation) | Generate navigation meshes for game NPC pathfinding and crowd avoidance | 8,417 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | Turn one concept image into pixel sprite frames exported for Godot, Aseprite, Tiled and LDtk | 6,376 |
| [dimforge/rapier](https://github.com/dimforge/rapier) | Run 2D and 3D physics in Rust, with support for web, Godot and Bevy | 6,207 |
| [arjun988/blender-skills](https://github.com/arjun988/blender-skills) | Use 94 Blender skills to go from blockout to engine export | 5,961 |
| [ConfettiFX/The-Forge](https://github.com/ConfettiFX/The-Forge) | Build a cross-platform graphics base for a custom engine across PC, consoles and mobile | 5,876 |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | Turn a local coding agent into a game studio and publish to WeChat, Douyin and TikTok | 5,554 |
| [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) | Sculpt, paint and edit large terrains with vegetation LOD in Godot 4 | 5,027 |
| [aldegad/sprite-gen](https://github.com/aldegad/sprite-gen) | Generate 2D game sprites and animation atlases with a Codex or Claude skill | 4,477 |
| [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) | Build diggable, destructible voxel worlds and caves in Godot | 4,224 |
| [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) | Control the Godot editor from an AI client through an MCP server with 46 tools | 3,906 |
| [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | Build playable Three.js browser games with agent skills for gameplay, visuals, UI and QA | 3,414 |
| [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | Load, play and blend skeletal character animation in C++ games | 3,250 |
| [effekseer/Effekseer](https://github.com/effekseer/Effekseer) | Make particle effects for games, such as explosions, spells and combat | 2,350 |
| [EpicGames/unreal-engine-skills-for-claude-code-plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) | Control Unreal Engine from Claude Code through Epic's official MCP tools | 2,086 |
| [fengyiqicoder/awesome-fable-5.2](https://github.com/fengyiqicoder/awesome-fable-5.2) | Browse playable games, 3D worlds and web pages built with Claude Fable 5.2 | 1,941 |
| [RSamaium/RPG-JS](https://github.com/RSamaium/RPG-JS) | Build an RPG or MMORPG in the browser with TypeScript | 1,724 |
| [Auburn/FastNoise2](https://github.com/Auburn/FastNoise2) | Generate procedural noise from a node graph using SIMD | 1,646 |
| [ZSeven-W/dsh-game-studio](https://github.com/ZSeven-W/dsh-game-studio) | Start a small 2D/3D game from one sentence, swap in AI art and publish to the web | 1,134 |
| [DragonBones/DragonBonesJS](https://github.com/DragonBones/DragonBonesJS) | Run DragonBones 2D skeletal animation in JavaScript or TypeScript projects | 866 |
| [DarklightGames/io_scene_psk_psa](https://github.com/DarklightGames/io_scene_psk_psa) | Import and export Unreal PSK and PSA files in Blender | 654 |
| [IgorAherne/Spellcast3d](https://github.com/IgorAherne/Spellcast3d) | Generate game-ready 3D assets with PBR textures from prompts or images on a local GPU | 396 |
| [wquguru/fable52-fps-repro](https://github.com/wquguru/fable52-fps-repro) | Reproduce a one-prompt 3D FPS game with demos, prompts and cost data | 131 |

<!-- catalog:end -->

## How it is built

### Pipeline

| Step | Script | Output |
|---|---|---|
| Parse vault | `npm run parse` | `data/repos.raw.json` |
| GitHub enrich + star snapshots | `npm run enrich` | `data/repos.generated.json`, `data/stars/` |
| One-liners | `npm run oneliners` | `data/one_liners.generated.yaml` |
| Rows (featured / hot / rising) | `npm run rows` | `data/repos.generated.json` |
| Build | `npm run build` | `dist/` (pages, `repos.json`, `llms.txt`, skill, installer) |
| Deploy | `npx wrangler deploy` | Cloudflare Worker `therepodex` serving `dist/` on therepodex.com |

Environment (see `.env.example`):

- `BEIBRAIN_VAULT`: local vault root (contains `03-Knowledge/` and `01-Projects/`).
- `GITHUB_TOKEN`: optional; if unset the scripts use `gh auth token`. Never commit it.

Parser flag: `node scripts/parse-vault.mjs --no-newsletters` skips `01-Projects/Dormy/GTM/Newsletters/**`. Newsletters are included by default and add ~37 repos of mixed relevance (old interview links etc.).

### `data/overrides.yaml` (hand-edited, never written by scripts)

| Key | Meaning |
|---|---|
| `featured_owners` | Every repo by these GitHub owners is Featured. |
| `featured.<Category>` | Hand-picked Featured repos, in display order. |
| `one_liners` | Your own one-line note per repo; wins over vault and generated text. |
| `category_overrides` | Force a repo into a category. |
| `never_retire` / `force_retire` | Keep a stale repo / drop an active one. |
| `hide` | Remove a repo from the site entirely. |
| `aliases` | Typo or rename map, `wrong/id: right/id`. |

Archived repos and repos with no commits in 12 months are dropped from the site automatically (unless listed in `never_retire`).

### Weekly candidates

A scheduled agent (prompt in [`docs/weekly-scout.md`](docs/weekly-scout.md)) writes proposals to the vault folder `01-Projects/Repo-Directory/Candidates/YYYY-Www.md` as `- [ ] https://github.com/owner/repo — note` lines. Only lines ticked `- [x]` by the curator enter the catalog, at the next daily update. `data/candidates.yaml` is the older hook and is not read.

### Daily update

`scripts/update.sh` runs every step above, then the tests; with `--push` it also deploys with wrangler and commits (and pushes when a remote exists). It writes `data/last-run.json`. `npm run update` runs it without deploying.

Install the 07:30 daily job (Mac on Pacific time):

```bash
cp scripts/com.therepodex.update.plist ~/Library/LaunchAgents/
launchctl load ~/Library/LaunchAgents/com.therepodex.update.plist
```

Log: `/tmp/therepodex-update.log`. Remove with `launchctl unload` on the same path.

### Agent access

The Worker (`worker/`) adds, with no auth and a 120 requests/minute/IP limit:

- `/mcp`: remote MCP server (streamable HTTP). Tools: `search_repos`, `top_in_category`, `get_repo`, `whats_new`, `list_use_cases`, `get_use_case`.
- `/api/search?q=&category=&limit=`: the same search as JSON.
- `/install`: `curl -fsSL https://therepodex.com/install | sh` adds the MCP server and skill to Claude Code, and the MCP server plus an `~/.codex/AGENTS.md` rule to Codex. `| sh -s -- --uninstall` removes them.
- `/skill/SKILL.md`: the Repodex agent skill.

### Tests

`npm test` runs the parser against `data/fixtures/vault/` (real line formats, see `data/fixtures/vault-lines.md`), the row rules, the site build, and the search/MCP query functions.
