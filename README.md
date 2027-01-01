# TheRepodex

A hand-picked index of open-source GitHub repos worth building with, sorted into **GTM, Design, Build, Video** (includes audio) and **Game**. Each repo has a one-line note on what it helps you do. Stars refresh daily; archived repos and repos with no commits in 12 months are dropped.

**Site:** https://therepodex.com · **For agents:** [`/llms.txt`](https://therepodex.com/llms.txt) · [`/repos.json`](https://therepodex.com/repos.json) · MCP `https://therepodex.com/mcp`

## Use it from your agent

TheRepodex runs a public **remote MCP server** at `https://therepodex.com/mcp`. Transport: streamable HTTP. No API key, no account, free (120 requests per minute per IP).

Tools (all read-only): `search_repos`, `top_in_category`, `get_repo`, `whats_new`, `list_use_cases`, `get_use_case`, `list_playbooks`, `get_playbook`. Categories: GTM, Design, Build, Video (includes audio), Game.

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

651 repos, updated 2027-01-01. Browse and search at https://therepodex.com.

[GTM](#gtm) (76) · [Design](#design) (166) · [Build](#build) (148) · [Video](#video) (126) · [Game](#game) (135)

### GTM

| Repo | What it helps you do | Stars |
|---|---|---:|
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) ·&nbsp;Featured | Add Claude Code skills for CRO, copywriting, SEO, analytics and growth work | 70,506 |
| [every-app/open-seo](https://github.com/every-app/open-seo) ·&nbsp;Featured | Self-host keyword research, rank tracking, site audits and backlink analysis | 31,904 |
| [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) ·&nbsp;Featured | Audit a website for AI search visibility and SEO inside Claude Code | 12,634 |
| [beizhangnina/creator-finder](https://github.com/beizhangnina/creator-finder) ·&nbsp;Featured | Find creators worth pitching for a launch, scored and tiered, with LinkedIn and X lookup | 0 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | Research any topic across Reddit, X, YouTube, TikTok and HN to see what people discuss now | 89,283 |
| [sansan0/TrendRadar](https://github.com/sansan0/TrendRadar) | Monitor trending topics and RSS feeds, with AI briefs pushed to your phone | 65,271 |
| [twentyhq/twenty](https://github.com/twentyhq/twenty) | Run a self-hosted, open-source CRM as a Salesforce alternative built for AI workflows | 63,024 |
| [gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app) | Schedule and publish social media posts, with agent support | 44,974 |
| [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm) | Study the ranking code behind X's For You feed to see which actions drive reach | 35,072 |
| [FujiwaraChoki/MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2) | Automate making money online with scripted workflows | 32,808 |
| [yikart/AiToEarn](https://github.com/yikart/AiToEarn) | Use AI to produce content and turn it into income | 31,490 |
| [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) | Make Xiaohongshu image-and-text cards with a set of agent skills | 28,886 |
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | Pull Hacker News, RSS, Reddit, Telegram and X into a daily English and Chinese news briefing | 25,175 |
| [dreammis/social-auto-upload](https://github.com/dreammis/social-auto-upload) | Auto-upload videos to Douyin, Xiaohongshu, Channels, TikTok, YouTube and Bilibili | 17,968 |
| [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | Run an Instagram account with Claude skills for Reel hooks, captions and weekly plans | 15,068 |
| [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | Strip 20+ AI-slop patterns from any piece of writing | 14,518 |
| [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) | Audit and manage paid ads across 12 platforms from Claude Code | 12,231 |
| [larashero3-dotcom/lieflat-less-ai-tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone) | Detect and remove AI-sounding tone in Chinese text, with a report before any rewrite | 11,796 |
| [Albert-Weasker/niubigeo](https://github.com/Albert-Weasker/niubigeo) | Self-host GEO research on how AI describes your domain and competitors | 11,658 |
| [coworkinc/mailflare](https://github.com/coworkinc/mailflare) | Self-host a custom-domain email inbox that works with Cloudflare, Resend or AWS SES | 9,842 |
| [ArnasDon/wacrm](https://github.com/ArnasDon/wacrm) | Run a self-hosted WhatsApp CRM with shared inbox, contacts and sales pipeline | 5,331 |
| [yaojingang/GEOFlow](https://github.com/yaojingang/GEOFlow) | Produce GEO content and publish it across multiple sites with AI quality checks | 4,403 |
| [eracle/OpenOutreach](https://github.com/eracle/OpenOutreach) | Describe your product, find matching B2B leads and email them from your own mailbox | 4,188 |
| [yaojingang/yao-open-prompts](https://github.com/yaojingang/yao-open-prompts) | Pick from a bilingual prompt library for work, learning, content and marketing | 3,024 |
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | Run technical SEO audits, SERP workflows and GEO from Claude Code and other agents | 2,753 |
| [Xiangyu-CAS/xiaohongshu-ops-skill](https://github.com/Xiangyu-CAS/xiaohongshu-ops-skill) | Run Xiaohongshu operations with an agent: topic research, viral breakdowns, creation, review | 2,746 |
| [trypostit/trypost](https://github.com/trypostit/trypost) | Schedule and publish social posts to every network through MCP, REST API or a team composer | 1,794 |
| [elvisun/newsjack](https://github.com/elvisun/newsjack) | Turn your agent into a PR team with skills for angles, headlines, fact-checks and crisis response | 1,769 |
| [ziguishian/xhs-visual-director-skill](https://github.com/ziguishian/xhs-visual-director-skill) | Plan Xiaohongshu image posts: pick a visual style, per-page layouts, image prompts and copy | 1,703 |
| [gooseworks-ai/goose-skills](https://github.com/gooseworks-ai/goose-skills) | Run ads, social, content, lead gen, SEO and scraping from Claude Code or Codex skills | 1,435 |
| [getopenpost/openpost](https://github.com/getopenpost/openpost) | Create, adapt, schedule and track social posts, hosted or self-hosted, with MCP | 1,341 |
| [orbit-love/orbit-model](https://github.com/orbit-love/orbit-model) | Model and measure how a community grows, and segment members to engage them | 1,016 |
| [flaqai/backlink_skills](https://github.com/flaqai/backlink_skills) | Submit your product to 743 directories to earn backlinks, filtering for quality first | 979 |
| [yaojingang/yao-geo-skills](https://github.com/yaojingang/yao-geo-skills) | Add reusable skills for GEO content and workflows to your agent | 970 |
| [SamuelZ12/research-sources](https://github.com/SamuelZ12/research-sources) | Let AI agents read X, Reddit and other sources that web search misses | 820 |
| [threerocks/article2media](https://github.com/threerocks/article2media) | Turn an article or video into Xiaohongshu posts, long images, and narrated short videos | 772 |
| [gitroomhq/postiz-agent](https://github.com/gitroomhq/postiz-agent) | Connect Claude or other agents to schedule social media posts from the command line | 637 |
| [UnderleveledBuilder/awesome-social-media-skills](https://github.com/UnderleveledBuilder/awesome-social-media-skills) | Browse agent skills for writing, cover images and scheduled posting across social platforms | 503 |
| [s87343472/backlink-pilot](https://github.com/s87343472/backlink-pilot) | Submit your product to directories and awesome lists at a paced rate for backlinks | 460 |
| [shawnpang/startup-founder-skills](https://github.com/shawnpang/startup-founder-skills) | Give your AI agent skills for fundraising, sales, hiring, legal and growth | 420 |
| [GTM-Strategist/gtm-strategist-skills](https://github.com/GTM-Strategist/gtm-strategist-skills) | Work through a go-to-market plan with 12 AI skills, from first strategy to sales engine | 301 |
| [aronhy/marketing-skill-hub](https://github.com/aronhy/marketing-skill-hub) | Run overseas marketing with skills for ads, ad copy and cold email | 299 |
| [aaron-he-zhu/seo-geo-claude-skills](https://github.com/aaron-he-zhu/seo-geo-claude-skills) | Run SEO and GEO tasks with a set of Claude agent skills | 273 |
| [hiring-lab/job_postings_tracker](https://github.com/hiring-lab/job_postings_tracker) | Track changes in Indeed job posting levels since February 2020 | 234 |
| [KarlRaf/gtm-starter-kit](https://github.com/KarlRaf/gtm-starter-kit) | Set up Claude Code for go-to-market work with context templates, skills and an example | 229 |
| [WomenDefiningAI/claudecode-writer](https://github.com/WomenDefiningAI/claudecode-writer) | Turn an idea into research, a long-form article and platform-specific versions | 229 |
| [Affitor/open-affiliate](https://github.com/Affitor/open-affiliate) | Look up affiliate programs in an open registry built for developers and AI agents | 146 |
| [every-app/seo-party-skills](https://github.com/every-app/seo-party-skills) | Reverse-engineer how any site wins Google traffic and AI answers, using OpenSEO | 139 |
| [real-simple-labs/parker-brain](https://github.com/real-simple-labs/parker-brain) | Get the skills, swipe files and prompt system behind the Parker creative strategy course | 116 |
| [KylonAI/self-driving-seo](https://github.com/KylonAI/self-driving-seo) | Run an agent-driven SEO loop: find topics, draft, you publish, then watch results | 107 |
| [chuwu57/Chuwu-PR-OS](https://github.com/chuwu57/Chuwu-PR-OS) | Run 14 PR and research skills that produce evidence-based judgments from real material | 104 |
| [YannisKiefer/grokbot-x](https://github.com/YannisKiefer/grokbot-x) | Run a Grok Bot growth agent on X that drafts posts for your approval | 99 |
| [chainepic/gsc-bing-yandex-dashboard](https://github.com/chainepic/gsc-bing-yandex-dashboard) | Track Google, Bing and Yandex search data in one self-hosted dashboard | 92 |
| [Anil-matcha/awesome-grok-bot](https://github.com/Anil-matcha/awesome-grok-bot) | Browse ready-made Grok bot templates for productivity, sales, marketing and ops workflows | 91 |
| [timscheuerai/linkedin-funnel](https://github.com/timscheuerai/linkedin-funnel) | Run LinkedIn content, engagement and DM conversion with Claude skills | 86 |
| [zhuyansen/backlink-guard](https://github.com/zhuyansen/backlink-guard) | Vet a backlink source before submitting and audit your own links for spam patterns | 80 |
| [matteotitta/repo-structure-in-house](https://github.com/matteotitta/repo-structure-in-house) | Set up a folder layout so Claude Code reads your company context when writing | 75 |
| [BeatAPI/BeatGEO](https://github.com/BeatAPI/BeatGEO) | Track brand mentions in AI answers and check AI crawler access | 71 |
| [real-simple-labs/ai-creative-strategist-blueprint-ii](https://github.com/real-simple-labs/ai-creative-strategist-blueprint-ii) | Browse transcripts, recordings, slides and resources from an AI creative strategy course | 70 |
| [matteotitta/genesys-skills](https://github.com/matteotitta/genesys-skills) | Build marketing context and plan content with 24 Claude Code skills for B2B SaaS | 59 |
| [lroolle/awesome-grokbot-templates](https://github.com/lroolle/awesome-grokbot-templates) | Browse ready-made Grok Bot templates for content, marketing, research and sales | 48 |
| [petergyang/behind-the-craft-transcripts](https://github.com/petergyang/behind-the-craft-transcripts) | Read full transcripts of practical AI tutorials and interviews to feed into an AI app | 48 |
| [mergisi/awesome-grokbot](https://github.com/mergisi/awesome-grokbot) | Copy-paste Grok Bot personas and team templates, such as Social Queue and Viral Tweet Scout | 46 |
| [lumizone/postsider](https://github.com/lumizone/postsider) | Schedule social posts across 30+ platforms via an open-source API, SDK and MCP server | 42 |
| [benjamingibert/dirty-hands-gtm](https://github.com/benjamingibert/dirty-hands-gtm) | Run go-to-market work with AI call analysis, research agents and an SEO pipeline | 40 |
| [AdityaUmale/rea-brand](https://github.com/AdityaUmale/rea-brand) | Break down any creator's personal brand growth and get 10 plays to copy | 36 |
| [KylonAI/self-driving-growth](https://github.com/KylonAI/self-driving-growth) | Run marketing and growth workflows with agent-drafted work that a human approves | 30 |
| [refined-so/awesome-backlinks](https://github.com/refined-so/awesome-backlinks) | Find 60+ free and paid sites for backlinks to raise your domain authority | 25 |
| [GkhanKINAY/postqueen-app](https://github.com/GkhanKINAY/postqueen-app) | Schedule posts to 30+ social networks from Claude or an API, self-hostable | 24 |
| [freckle-io/deal-closed-analysis-skill](https://github.com/freckle-io/deal-closed-analysis-skill) | Analyse CRM data for closed-won deal patterns to sharpen your ICP | 9 |
| [postoncehq/postonce-skills](https://github.com/postoncehq/postonce-skills) | Crosspost and schedule native social posts from Claude, ChatGPT, Cursor and Codex | 5 |
| [real-simple-labs/parker-agent-skills](https://github.com/real-simple-labs/parker-agent-skills) | Run marketing research, ad analysis, customer insights and creative strategy with agent skills | 5 |
| [PostLake/postlake-mcp](https://github.com/PostLake/postlake-mcp) | Let AI agents publish, schedule and measure social posts across nine platforms | 4 |
| [JackVitick/socialync-mcp](https://github.com/JackVitick/socialync-mcp) | Let AI agents draft, schedule and publish to TikTok, Instagram, YouTube and more | 3 |
| [7t1-studio/so-me-studio-grok-plugin](https://github.com/7t1-studio/so-me-studio-grok-plugin) | Draft, upload media for, schedule and publish social posts from Grok Bot via OAuth MCP | 2 |
| [Genviral/genviral-mcp](https://github.com/Genviral/genviral-mcp) | Create, schedule, publish and analyze social posts from Claude, Cursor or Codex | 2 |

### Design

| Repo | What it helps you do | Stars |
|---|---|---:|
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ·&nbsp;Featured | Give your AI agent design knowledge to build professional UI/UX across platforms | 177,755 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) ·&nbsp;Featured | Give coding agents art direction and a browser check so pages look less generic | 136,170 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) ·&nbsp;Featured | Steer a coding agent's UI work with design commands and catch AI-looking output before it ships | 134,964 |
| [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Run diffusion models locally through a node-graph interface to generate images and video | 154,225 |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Browse brand DESIGN.md files so coding agents can generate matching UI | 150,161 |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | Sketch hand-drawn style diagrams on a virtual whiteboard for an agent to follow | 138,432 |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | Build 3D scenes in the browser with JavaScript | 123,793 |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | Turn an idea, plan or codebase into an interactive diagram or one-page answer | 116,603 |
| [nexu-io/open-design](https://github.com/nexu-io/open-design) | Make prototypes, websites, decks and videos with AI agents in a local-first team workspace | 114,311 |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Style interfaces quickly with utility classes in a CSS framework | 99,450 |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | Turn long text and complex flows into clean HTML and SVG diagrams | 85,071 |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | Animate DOM elements, SVG and CSS properties with a lightweight JavaScript engine | 76,828 |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | Strip the generic AI look from interfaces in Claude Code, Cursor and Codex | 74,145 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Polish interface interactions and motion details, for designers and engineers | 69,860 |
| [tldraw/tldraw](https://github.com/tldraw/tldraw) | Embed an infinite canvas with drawing tools in a React app | 52,018 |
| [chenglou/pretext](https://github.com/chenglou/pretext) | Measure and lay out text quickly and accurately | 51,253 |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | Render fast GPU-accelerated 2D graphics and animations in the browser with WebGL | 49,416 |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | Let AI agents model 3D objects and export scenes with a tiny Rust CLI and MCP server | 43,488 |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | Control Blender 3D from any LLM of your choice | 43,020 |
| [meta/astryx](https://github.com/meta/astryx) | Build interfaces with a customizable design system that agents can use via CLI and MCP | 38,448 |
| [motiondivision/motion](https://github.com/motiondivision/motion) | Add animations to React and JavaScript web apps | 38,054 |
| [heydamir/unslop](https://github.com/heydamir/unslop) | Turn AI-looking vibecoded UI into a properly designed interface with a Claude skill | 36,226 |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | Build web-based slide decks with a coding agent's frontend skills | 35,393 |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | Build 3D three.js scenes out of React components | 34,847 |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | Turn machines and complex systems into interactive isometric SVG illustrations | 33,686 |
| [greensock/GSAP](https://github.com/greensock/GSAP) | Animate anything JavaScript can touch with a free, high-performance animation library | 33,534 |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Describe your brand's visual identity to coding agents in a structured format | 30,458 |
| [thesysdev/openui](https://github.com/thesysdev/openui) | Let models stream generated interfaces rendered with your own components in React, Vue or Svelte | 29,341 |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | Add a consistent open-source SVG icon set to your projects | 26,932 |
| [danielgatis/rembg](https://github.com/danielgatis/rembg) | Remove the background from an image with one line of code | 26,526 |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | Copy and paste animated UI components and effects into your app | 25,034 |
| [blender/blender](https://github.com/blender/blender) | Model, animate and render in the open-source 3D creation suite | 24,788 |
| [rough-stuff/rough](https://github.com/rough-stuff/rough) | Draw hand-drawn, sketchy-style graphics for animations and web pages | 21,716 |
| [ahmedkhaleel2004/gitdiagram](https://github.com/ahmedkhaleel2004/gitdiagram) | Turn any GitHub repo into a clickable architecture diagram and a 1-minute explainer video | 20,924 |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | Teach AI coding agents to write GSAP animations, easing and timelines correctly | 20,871 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | Generate UI pages from prompts with agent skills built for the Stitch MCP server | 19,270 |
| [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) | Give Claude Code and Cursor a landing page design skill, from structure to copy | 18,129 |
| [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills) | Add a set of Skills for web design, knowledge retrieval and image generation | 17,330 |
| [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | Feed Figma layout data to a coding agent so it can build the interface | 16,522 |
| [konvajs/konva](https://github.com/konvajs/konva) | Build interactive canvas graphics, whiteboards and design editors with drag, transforms and export | 15,612 |
| [MengTo/Skills](https://github.com/MengTo/Skills) | Add agent skills for design and building with Codex, Claude and Cursor | 14,920 |
| [microsoft/TRELLIS](https://github.com/microsoft/TRELLIS) | Generate 3D models from images on a local GPU | 14,795 |
| [microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | Generate 3D models with full lighting and materials from a single image | 14,318 |
| [oso95/scroll-world](https://github.com/oso95/scroll-world) | Turn a brand landing page into a scrollable 3D world | 12,107 |
| [openframeworks/openFrameworks](https://github.com/openframeworks/openFrameworks) | Build creative coding projects in C++ across platforms | 10,480 |
| [pmndrs/drei](https://github.com/pmndrs/drei) | Add ready-made cameras, skyboxes, shadows and controls to react-three-fiber scenes | 10,417 |
| [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | Optimize, simplify and compress 3D meshes so they render faster | 9,827 |
| [azakhary/humanoit](https://github.com/azakhary/humanoit) | Sculpt 3D characters with hair, clothing and animation, by hand or with AI skills | 9,397 |
| [lightningpixel/modly](https://github.com/lightningpixel/modly) | Generate 3D models from images or prompts with local AI on your own GPU | 9,313 |
| [jonobr1/two.js](https://github.com/jonobr1/two.js) | Draw 2D graphics on the web through one API across renderers | 9,264 |
| [tsparticles/tsparticles](https://github.com/tsparticles/tsparticles) | Add particle effects, confetti and fireworks as animated website backgrounds | 9,209 |
| [yang0/handraw-style](https://github.com/yang0/handraw-style) | Pick a hand-drawn style from a numbered gallery and generate images with bilingual prompts | 9,137 |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | 28 Blender skills for modeling, UV, PBR, baking, rigging, animation, export and QA | 8,808 |
| [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) | Add glass-style React buttons, switches and sliders with real WebGL refraction | 8,558 |
| [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | Add 150+ animated React components to a shadcn/ui and Tailwind project | 8,317 |
| [princeton-vl/infinigen](https://github.com/princeton-vl/infinigen) | Generate photorealistic 3D worlds procedurally, from nature scenes to indoor rooms and objects | 8,035 |
| [MengTo/threeui](https://github.com/MengTo/threeui) | Browse a catalog of live interactive UI components with full source | 7,984 |
| [superdesigndev/superdesign](https://github.com/superdesigndev/superdesign) | Generate UI mockups, components and wireframes from plain language inside your IDE | 7,771 |
| [RodZill4/material-maker](https://github.com/RodZill4/material-maker) | Author procedural textures with nodes and paint directly on 3D models in Godot | 6,930 |
| [baidu/Unlimited-SVG](https://github.com/baidu/Unlimited-SVG) | Generate SVG graphics from images or prompts with an open model and code | 6,379 |
| [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders) | Pick shader effects for landing pages, with prompts for Claude and Codex | 6,330 |
| [scenario-labs/skills](https://github.com/scenario-labs/skills) | Give AI agents image, video, audio and 3D generation plus expert skills for Blender, Unity and more | 6,267 |
| [ArthurBrussee/brush](https://github.com/ArthurBrussee/brush) | Turn photos or video into 3D Gaussian splats on Mac, Windows or Linux | 5,635 |
| [Bndrwe/bob](https://github.com/Bndrwe/bob) | Model, light and render 3D scenes from scripts written by AI agents | 5,567 |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | Teach agents timing, easing and Disney principles for UI motion design | 5,378 |
| [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | Explore several UI directions, compare them side by side, and refine against real screenshots | 5,012 |
| [benjitaylor/skills](https://github.com/benjitaylor/skills) | Make agents produce restrained faux UI stills, motion and bento grids | 4,887 |
| [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | Polish interface details and interactions so AI-built web pages feel better to use | 4,749 |
| [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | Rebuild any animation frame by frame and check that the copy moves the same | 4,561 |
| [plannotator/effective-html](https://github.com/plannotator/effective-html) | Generate usable HTML wireframes, interactive prototypes, plans and diagrams with agent skills | 4,543 |
| [wy51ai/floorplan-3d](https://github.com/wy51ai/floorplan-3d) | Draw a floor plan in the browser, switch to 3D and place furniture without installing anything | 4,380 |
| [sparkjsdev/spark](https://github.com/sparkjsdev/spark) | Render real-world scenes as 3D Gaussian splats in Three.js | 4,307 |
| [DLR-RM/BlenderProc](https://github.com/DLR-RM/BlenderProc) | Script photorealistic image generation in Blender from a Python pipeline | 3,903 |
| [mikedh/trimesh](https://github.com/mikedh/trimesh) | Load, inspect, repair and measure triangular 3D meshes in Python | 3,817 |
| [patriciogonzalezvivo/lygia](https://github.com/patriciogonzalezvivo/lygia) | Reuse a granular shader library across GLSL, HLSL, Metal, WGSL and CUDA | 3,787 |
| [axtonliu/axton-obsidian-visual-skills](https://github.com/axtonliu/axton-obsidian-visual-skills) | Turn text into Obsidian Canvas, Excalidraw and Mermaid diagrams with Claude Code | 3,711 |
| [TakWolf/fusion-pixel-font](https://github.com/TakWolf/fusion-pixel-font) | Use an open-source pixel font covering Latin and Chinese, Japanese and Korean text | 3,672 |
| [Aaryan1524/Visualize](https://github.com/Aaryan1524/Visualize) | Turn a one-line request into an interactive, voiced step-through explainer with practice questions | 3,478 |
| [oil-oil/oil-motion](https://github.com/oil-oil/oil-motion) | Build web animations that react to scroll and mouse movement in Claude Code and Codex | 3,458 |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Add post-processing effects like bloom and depth of field to three.js scenes | 3,432 |
| [pmndrs/uikit](https://github.com/pmndrs/uikit) | Build 3D HUDs, menus and health bars inside react-three-fiber scenes | 3,289 |
| [Sandflow-ai/sand3d](https://github.com/Sandflow-ai/sand3d) | Have an LLM write 3D models as short Python programs, with joints and game-ready export | 3,282 |
| [showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt) | Browse 168 motion effects, each with a live preview and an AI prompt | 3,172 |
| [achimala/dream-loop](https://github.com/achimala/dream-loop) | Make 3D visuals for demos with Blender, image generation and a critic agent | 2,977 |
| [VaneAi888/vane-gpt-image-skills](https://github.com/VaneAi888/vane-gpt-image-skills) | Turn photos into covers with 99 GPT Image styles for portraits, pets, travel and food | 2,947 |
| [hydra-synth/hydra](https://github.com/hydra-synth/hydra) | Livecode networked visuals in the browser, reacting to the beat | 2,814 |
| [nortikin/sverchok](https://github.com/nortikin/sverchok) | Build parametric 3D models in Blender with node-based visual programming | 2,633 |
| [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) | Add realistic physics to react-three-fiber 3D scenes | 2,608 |
| [yomotsu/camera-controls](https://github.com/yomotsu/camera-controls) | Move and transition the camera smoothly in Three.js scenes | 2,535 |
| [kubai087/kubai-icons](https://github.com/kubai087/kubai-icons) | Draw animated icons in one consistent style, with 2,600+ ready icons for React, Vue and SVG | 2,521 |
| [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies) | Learn procedural graphics from 1,000 GLSL shader studies with source and previews | 2,457 |
| [ucupumar/ucupaint](https://github.com/ucupumar/ucupaint) | Manage texture layers for Eevee and Cycles renders inside Blender | 2,406 |
| [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) | Build scroll-driven sites with scroll films, layered parallax and self-drawing paths | 2,341 |
| [franciscop/ola](https://github.com/franciscop/ola) | Animate number changes smoothly with an interpolation library | 2,337 |
| [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform) | Read, edit and optimize glTF 2.0 files with a JavaScript and TypeScript SDK | 2,279 |
| [gkjohnson/three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) | Render three.js scenes with path tracing for motion and video work | 2,275 |
| [WoYun520/gif-factory](https://github.com/WoYun520/gif-factory) | Make styled GIFs like stickers, lenticular cards and animated posters with Codex | 2,271 |
| [adobe/leonardo](https://github.com/adobe/leonardo) | Generate color palettes that meet a target contrast ratio | 2,233 |
| [scenario-labs/blender-plugin](https://github.com/scenario-labs/blender-plugin) | Generate AI images, video, 3D and PBR materials inside the Blender viewport | 2,205 |
| [brunosimon/folio-2025](https://github.com/brunosimon/folio-2025) | Explore a 3D driving world as a reference for vehicle physics | 2,171 |
| [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | Add post-processing effects like bloom and depth of field to react-three-fiber scenes | 2,048 |
| [fogleman/sdf](https://github.com/fogleman/sdf) | Generate 3D meshes from a few lines of Python using math-based SDFs | 2,036 |
| [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | Animate web elements and tween values with a fast TypeScript engine | 2,008 |
| [thorvg/thorvg](https://github.com/thorvg/thorvg) | Render SVG and Lottie vector graphics in C++ apps, with WebGPU and other backends | 1,988 |
| [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | Animate hand-drawn line-art SVG characters and scenes with a day/night cycle | 1,887 |
| [EL4CTEO/rust-blender-mcp](https://github.com/EL4CTEO/rust-blender-mcp) | Drive Blender from an AI agent with 26 fast tools for modeling, materials and screenshots | 1,875 |
| [MengTo/kage](https://github.com/MengTo/kage) | See a live Three.js night walk through a Kyoto mountain temple as a build example | 1,829 |
| [finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) | Add anime-style smoke and impact effects to ordinary UI controls with one click | 1,778 |
| [KhronosGroup/glTF-Blender-IO](https://github.com/KhronosGroup/glTF-Blender-IO) | Import and export glTF 2.0 files in Blender for web and game engines | 1,731 |
| [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) | Add particle effects and VFX to three.js scenes | 1,666 |
| [LunarXuan/image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse) | Reverse a reference image into English and Chinese image-generation prompts with negative terms | 1,664 |
| [gokayfem/shader-skills](https://github.com/gokayfem/shader-skills) | Help coding agents write, debug and optimize procedural GLSL for Shadertoy and WebGL2 | 1,639 |
| [ranjian0/building_tools](https://github.com/ranjian0/building_tools) | Generate buildings in Blender with parametric floors, doors and windows | 1,575 |
| [deeplethe/solid-glass](https://github.com/deeplethe/solid-glass) | Give an AI app a tactile, material-style interface with a ready-made design system | 1,561 |
| [ZWD11/house-plan-designer](https://github.com/ZWD11/house-plan-designer) | Turn a floor plan and one sentence into an offline 2D/3D home design web page | 1,400 |
| [speridlabs/idol-sdk](https://github.com/speridlabs/idol-sdk) | Turn a single image into 3D Gaussians with an inference SDK and demo | 1,332 |
| [Moh4696/inkworks-skill](https://github.com/Moh4696/inkworks-skill) | Give an agent a skill for interactive 3D how-it-works pages styled like engineering sheets | 1,274 |
| [alessandro-zomparelli/tissue](https://github.com/alessandro-zomparelli/tissue) | Model procedural and computational designs in Blender with an add-on | 1,112 |
| [cnr-isti-vclab/PyMeshLab](https://github.com/cnr-isti-vclab/PyMeshLab) | Repair 3D meshes in Python: fill holes, clean bad faces and smooth out bumps | 1,029 |
| [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills) | Give agents skills for three.js scenes, scroll films, exploded views and 3D websites | 969 |
| [kevintngo/looseleaf](https://github.com/kevintngo/looseleaf) | Drop in 123 hand-drawn, accessible React components as a shadcn registry | 939 |
| [lhlGitHub/threejs-architecture-effects](https://github.com/lhlGitHub/threejs-architecture-effects) | Generate rotatable 3D buildings in Three.js that assemble themselves brick by brick | 903 |
| [sleepy-zone/ai-ref-library-cn](https://github.com/sleepy-zone/ai-ref-library-cn) | Search AI image reference material by face, pose and clothing in a Chinese interface | 861 |
| [polygonjs/polygonjs](https://github.com/polygonjs/polygonjs) | Build WebGL scenes in a node-based design tool | 837 |
| [Mwni/blender-animation-retargeting](https://github.com/Mwni/blender-animation-retargeting) | Transfer animations and poses from one Blender armature to another | 766 |
| [mocasus/unprompted](https://github.com/mocasus/unprompted) | Give coding agents a web design engine with WCAG-checked styles and an anti-slop check | 753 |
| [Poly-Haven/polyhavenassets](https://github.com/Poly-Haven/polyhavenassets) | Use Poly Haven assets directly in Blender's asset browser | 658 |
| [Nyxera0x/blueprint](https://github.com/Nyxera0x/blueprint) | Turn a hand sketch or floor plan into a 3D house built as code in Blender | 613 |
| [elayadesign/redesign-skill](https://github.com/elayadesign/redesign-skill) | Upgrade an existing site by spotting generic template patterns and fixing them | 603 |
| [sentfromspacevr/robust-weight-transfer](https://github.com/sentfromspacevr/robust-weight-transfer) | Transfer skin weights between 3D meshes when rigging characters in Blender | 576 |
| [imraywang/ray-sticker-shop](https://github.com/imraywang/ray-sticker-shop) | Turn one photo or character image into a consistent animated sticker set for WeChat | 565 |
| [Aureliengmz/clearwater](https://github.com/Aureliengmz/clearwater) | Render realistic shallow water in real time from a single WebGL2 HTML file | 559 |
| [N8python/n8ao](https://github.com/N8python/n8ao) | Add SSAO ambient occlusion to 3D scenes with stable frames and artist controls | 550 |
| [StarKnightt/world-taste](https://github.com/StarKnightt/world-taste) | Give a coding agent art direction, real references and browser checks for Three.js 3D worlds | 524 |
| [leomoon-studios/leomoon-lightstudio](https://github.com/leomoon-studios/leomoon-lightstudio) | Set up lighting for characters and scenes in Blender | 437 |
| [sleepy-zone/char-db-cn](https://github.com/sleepy-zone/char-db-cn) | Search anime character hairstyles, outfits and poses in Chinese and assemble outfit changes | 395 |
| [libigl/libigl-python-bindings](https://github.com/libigl/libigl-python-bindings) | Smooth and repair 3D meshes in Python, such as blending a cut area into the surrounding shape | 375 |
| [danielboxer/UVgami](https://github.com/danielboxer/UVgami) | Unwrap UVs automatically inside Blender | 336 |
| [omer-metin/skills-for-antigravity](https://github.com/omer-metin/skills-for-antigravity) | Add agent skills for coding assistants, including game UI layout for health bars and HUDs | 316 |
| [0xCodez/astra-3d-studio](https://github.com/0xCodez/astra-3d-studio) | Brief a 3D scene for an agent and render it in Three.js, Blender or Unreal Engine | 304 |
| [MitchStares/drawio-design](https://github.com/MitchStares/drawio-design) | Have a coding agent draw editable draw.io diagrams in 52 types with brand profiles | 295 |
| [kevintngo/statechart-art](https://github.com/kevintngo/statechart-art) | See four hand-drawn statecharts of a boba shop, drawn in code | 281 |
| [neonwatty/logo-designer-skill](https://github.com/neonwatty/logo-designer-skill) | Create and refine SVG logos through guided exploration and iteration with an agent | 237 |
| [ban-ge/hanfu-pose](https://github.com/ban-ge/hanfu-pose) | Browse Hanfu clothing, hairstyle and pose references to guide AI image generation | 224 |
| [ektogamat/threejs-conference](https://github.com/ektogamat/threejs-conference) | Study a WebGPU rainy cyberpunk alley 3D site built with Three.js | 207 |
| [albertirgi/replica](https://github.com/albertirgi/replica) | Rebuild a UI from a site, screenshot or recording and score the clone | 206 |
| [motiondivision/ai-kit](https://github.com/motiondivision/ai-kit) | Add spring motion and motion checks to a Cursor workflow | 188 |
| [seehiong/blender-mcp-bridge](https://github.com/seehiong/blender-mcp-bridge) | Let AI agents model, sculpt and prepare 3D prints in Blender through MCP | 187 |
| [MengTo/towers](https://github.com/MengTo/towers) | Animate a Japanese, Chinese or Thai tower building itself in one HTML file | 150 |
| [shefq/blendrelay-mcp](https://github.com/shefq/blendrelay-mcp) | Let AI agents model and edit Blender scenes from prompts, references and sketches | 149 |
| [naelstrof/blender-jiggle-physics](https://github.com/naelstrof/blender-jiggle-physics) | Add real-time jiggle and cloth-style physics to Blender bones in the viewport | 141 |
| [perezjoan/opengeoworld](https://github.com/perezjoan/opengeoworld) | Turn any place on Earth into a walkable 3D city in the browser, with GLB export | 131 |
| [ProfRino/Blender-MCP-Assembly-Skill](https://github.com/ProfRino/Blender-MCP-Assembly-Skill) | Assemble 3D models in Blender via MCP with checks on scale, rotation and overlaps | 127 |
| [Tripo-Developer/Tripo-Studio-MCP](https://github.com/Tripo-Developer/Tripo-Studio-MCP) | Generate, edit, rig and export 3D models from any MCP-compatible AI agent using Tripo | 114 |
| [bpy-dev/blender-mcp](https://github.com/bpy-dev/blender-mcp) | Edit .blend files headlessly and query the Blender API through an MCP server | 110 |
| [irenerachel/celestial-architect-skill](https://github.com/irenerachel/celestial-architect-skill) | Write prompts for Chinese-style megastructures, jade palaces in the clouds and xianxia scenes | 98 |
| [Tripo-Developer/tripo-python-sdk](https://github.com/Tripo-Developer/tripo-python-sdk) | Generate 3D models from Python code using the official Tripo SDK | 78 |
| [MengTo/sublevel-studio](https://github.com/MengTo/sublevel-studio) | Build a single-file Three.js studio site with an interactive Kyoto-style lobby | 72 |
| [norio/speedball-gi](https://github.com/norio/speedball-gi) | See real-time DDGI bounce lighting in a Three.js WebGPU sample scene | 62 |
| [MengTo/seijaku](https://github.com/MengTo/seijaku) | Build a scroll-driven virtual house tour with procedural Three.js scenes and seasons | 57 |
| [cruzedevelopment/use-ui-libraries](https://github.com/cruzedevelopment/use-ui-libraries) | Make Claude reuse existing UI component libraries instead of writing components from scratch | 47 |
| [avias8/rpui](https://github.com/avias8/rpui) | Build native user interfaces in Rattle with a GPUI-style toolkit | 21 |
| [AIPlayerDayu/dayu-megalophobia-concept-designer](https://github.com/AIPlayerDayu/dayu-megalophobia-concept-designer) | Write concept prompts for giant structures, colossal beasts and cosmic entities (personal use only) | 16 |
| [wrong-nebula/skills](https://github.com/wrong-nebula/skills) | Give coding agents skills for the wrong.systems 3D creative stack | 13 |
| [kevintngo/voidlight](https://github.com/kevintngo/voidlight) | Study a souls-like built by turning AI images into 3D models with Tripo | 9 |
| [BlockRunAI/Claude-Code-GPT-IMAGE2-SeeDance-BlockRun](https://github.com/BlockRunAI/Claude-Code-GPT-IMAGE2-SeeDance-BlockRun) | Run GPT Image 2 and Seedance prompts as one-line Claude Code commands, paid per image in USDC | 7 |

### Build

| Repo | What it helps you do | Stars |
|---|---|---:|
| [garrytan/gstack](https://github.com/garrytan/gstack) ·&nbsp;Featured | Ship agent-written code with review, QA and checks so you can merge with confidence | 146,767 |
| [supabase/supabase](https://github.com/supabase/supabase) ·&nbsp;Featured | Get a dedicated Postgres database for web, mobile and AI apps | 116,760 |
| [usestrix/strix](https://github.com/usestrix/strix) ·&nbsp;Featured | Attack a running app with an AI pentester to find vulnerabilities with reproducible exploits | 83,756 |
| [morluto/rea](https://github.com/morluto/rea) | Reverse engineer software, from app behavior down to native binaries | 519,023 |
| [openclaw/openclaw](https://github.com/openclaw/openclaw) | Run an AI agent that gets things done on any OS and platform | 397,239 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Add AI agent skills from a working engineer, including one that grills your requirements first | 364,287 |
| [obra/superpowers](https://github.com/obra/superpowers) | Give coding agents a skills framework and development methodology | 346,821 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Tune AI coding agents with skills, memory and security checks for Claude Code, Codex and Cursor | 332,956 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Run an open-source AI agent that grows with you over time | 278,699 |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | Keep Claude Code on track with one CLAUDE.md built on Karpathy's LLM coding pitfalls | 244,421 |
| [stablyai/orca](https://github.com/stablyai/orca) | Run a fleet of coding bots on your own Claude Code, Codex or Grok subscription | 229,383 |
| [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl) | Crawl and scrape any site into clean, LLM-ready data via API or MCP | 227,939 |
| [anthropics/skills](https://github.com/anthropics/skills) | Install ready-made Agent Skills from Anthropic's official repository | 214,205 |
| [microsoft/markitdown](https://github.com/microsoft/markitdown) | Convert files and office documents to Markdown with Python | 205,964 |
| [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | Manage Claude Code, Codex and other coding tools from one desktop app | 165,655 |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | Run an agentic coding assistant in your terminal for code tasks and git workflows | 161,176 |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | Browse 100+ free AI agent, skill and RAG app examples, plus a PR demo video plugin | 150,223 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | Let your AI agent search and read Twitter, Reddit, YouTube, Bilibili and Xiaohongshu from one CLI | 132,047 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | Build AI agents with a unified LLM API, agent loop, terminal UI and coding CLI | 131,022 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Give AI coding agents a set of production-grade engineering skills | 127,793 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Capture and compress agent session activity, then inject relevant context into future sessions | 124,852 |
| [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | Control Claude Code, Codex and other coding agents from any computer or phone | 120,095 |
| [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | Scrape the web, from a single request to a full crawl | 111,274 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Test and automate Chromium, Firefox and WebKit with one API | 104,116 |
| [KnowifyLab/Understand-Anything](https://github.com/KnowifyLab/Understand-Anything) | Turn any codebase into an interactive knowledge graph you can explore and ask questions about | 98,623 |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Audit code for vulnerabilities with multiple agents and independently verify each finding | 91,613 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Find Claude skills to plug into a code review or other Claude workflow | 82,615 |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | Drive AI coding assistants with spec-driven development | 78,168 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Browse a curated list of Claude Code skills, agents, status lines and plugins | 61,208 |
| [appwrite/appwrite](https://github.com/appwrite/appwrite) | Run auth, databases, storage, functions and hosting from one self-hostable backend | 59,649 |
| [pmndrs/zustand](https://github.com/pmndrs/zustand) | Keep scores, inventory and game state in a small React store | 59,176 |
| [JustVugg/colibri](https://github.com/JustVugg/colibri) | Run frontier MoE models locally, splitting experts across GPU, RAM and NVMe | 58,200 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | Black-box a website, app or small game, then rebuild it from scratch and diff against the original | 58,044 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Let AI agents drive a browser from the command line | 57,196 |
| [herdrdev/herdr](https://github.com/herdrdev/herdr) | Run coding agents in a dedicated runtime environment | 57,105 |
| [VoltAgent/awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills) | Browse 5,400+ OpenClaw skills sorted by category from the official registry | 54,554 |
| [QuantumNous/new-api](https://github.com/QuantumNous/new-api) | Self-host an LLM gateway with one API for many models, routing and usage billing | 54,518 |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Browse Anthropic-managed Claude Code plugins | 51,065 |
| [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) | Generate an interactive classroom taught by multiple AI agents from one prompt | 49,895 |
| [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat) | Self-host one chat platform for many AI models, with agents, MCP and artifacts | 48,812 |
| [luongnv89/claude-howto](https://github.com/luongnv89/claude-howto) | Learn Claude Code through visual examples and copy-paste templates | 48,207 |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | Install and manage agent skills from the command line with npx | 46,037 |
| [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | Manage agent memory, knowledge and skills in one context database | 44,358 |
| [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | Clone a website with one command using an AI coding agent | 41,748 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | Scan containers, Kubernetes and Terraform for vulnerable dependencies and misconfigurations | 41,544 |
| [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) | Turn technical book PDFs into on-demand agent skills | 41,464 |
| [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | Drop ready-made rules into Cursor to guide AI coding for your stack | 41,286 |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Add plugins for knowledge work in Claude Cowork | 38,842 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Give agents Vercel's official skills, including a UI review checklist | 36,622 |
| [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) | Run Codex code reviews or hand off tasks to Codex from inside Claude Code | 36,344 |
| [garrytan/gbrain](https://github.com/garrytan/gbrain) | Give an agent a persistent knowledge-management brain it can keep using | 35,121 |
| [Infisical/infisical](https://github.com/Infisical/infisical) | Manage API keys, secrets and certificates on an open-source platform | 34,629 |
| [cursor/plugins](https://github.com/cursor/plugins) | Extend Cursor with official plugins and the plugin spec, including the pstack workflow | 34,249 |
| [projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei) | Scan live apps, APIs and servers for known vulnerabilities with YAML templates | 34,186 |
| [milind-soni/OpenMausBot](https://github.com/milind-soni/OpenMausBot) | Run local Claude or Codex from a chat interface, with a virtual machine bots can use | 33,849 |
| [cockroachdb/cockroach](https://github.com/cockroachdb/cockroach) | Run a distributed SQL database built for high availability and easy scaling | 32,755 |
| [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Keep your coding agent current on modern web platform best practices | 32,183 |
| [ComposioHQ/composio](https://github.com/ComposioHQ/composio) | Give agents 1000+ tool integrations with authentication handled for real SaaS apps | 31,851 |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | Scan AI agent skills for prompt injection and data exfiltration before installing them | 31,460 |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | Scan git history for leaked credentials and check which ones still work | 30,477 |
| [vercel-labs/agent-desktop](https://github.com/vercel-labs/agent-desktop) | Let AI agents read and operate desktop apps through the accessibility tree | 29,819 |
| [firecrawl/open-lovable](https://github.com/firecrawl/open-lovable) | Clone any website and recreate it as a modern React app | 29,122 |
| [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Keep AI coding agent plans in markdown files that survive /clear and crashes | 28,913 |
| [vercel/ai](https://github.com/vercel/ai) | Add chatbots and agents to TypeScript apps without wiring up each AI model yourself | 28,839 |
| [xerj-org/xerj](https://github.com/xerj-org/xerj) | Index code, docs and logs into one searchable engine and MCP server for agents | 27,856 |
| [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) | Learn harness engineering for AI coding agents, from environment to verification | 27,716 |
| [andrewyng/openworker](https://github.com/andrewyng/openworker) | Run a desktop AI coworker locally for research, docs and code review across GitHub, Slack and email | 24,330 |
| [comet-ml/opik](https://github.com/comet-ml/opik) | Trace, evaluate and monitor LLM apps, RAG systems and agent workflows | 23,749 |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | Find insecure code patterns with rules that look like source code | 18,633 |
| [GoogleCloudPlatform/generative-ai](https://github.com/GoogleCloudPlatform/generative-ai) | Sample code and notebooks for building generative AI apps with Gemini on Google Cloud | 18,193 |
| [openai/codex-security](https://github.com/openai/codex-security) | Find, validate and fix security vulnerabilities in your code from a CLI or TypeScript SDK | 14,968 |
| [pollen-robotics/microduck](https://github.com/pollen-robotics/microduck) | Build a tiny biped duck robot | 14,825 |
| [openai/plugins](https://github.com/openai/plugins) | Add Codex plugins, including a Game Studio flow for building 2D and 3D web games | 13,796 |
| [jo-inc/camofox-browser](https://github.com/jo-inc/camofox-browser) | Browse with an AI agent past Cloudflare and bot detection using a stealth headless browser | 12,917 |
| [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) | Add full-stack developer skills to Claude Code, including game performance tuning | 12,864 |
| [LostRuins/koboldcpp](https://github.com/LostRuins/koboldcpp) | Run local LLMs from a single file to power NPC dialogue in games | 12,684 |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | Check an app against known App Store and Google Play rejection patterns before you submit | 12,454 |
| [makecindy/cindy](https://github.com/makecindy/cindy) | Run an open-source AI agent that works out of the box | 11,906 |
| [superdesigndev/treg](https://github.com/superdesigndev/treg) | Call Seedance, Veo, Kling and other video models with one token and pay per finished clip | 11,808 |
| [langchain-ai/open-swe](https://github.com/langchain-ai/open-swe) | Run an open-source asynchronous coding agent on software engineering tasks | 11,379 |
| [maximhq/bifrost](https://github.com/maximhq/bifrost) | Route one OpenAI-compatible API to many LLM providers, with failover, budgets and an MCP gateway | 10,794 |
| [ranxianglei/billion-context](https://github.com/ranxianglei/billion-context) | Compress context so one session can run for months or fit small context windows | 9,889 |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | Port only your slowest 5% of code to a faster language, with behavior checks and rollback | 8,797 |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | Put OpenClaw to work as an AI coworker that completes paid tasks | 8,566 |
| [steipete/agent-scripts](https://github.com/steipete/agent-scripts) | Borrow shared scripts, project rules and skills for coding agents | 7,781 |
| [ringhyacinth/Star-Office-UI](https://github.com/ringhyacinth/Star-Office-UI) | Show OpenClaw work states as pixel office characters with daily notes | 7,637 |
| [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | Review every pull request for security vulnerabilities with Claude in GitHub Actions | 7,557 |
| [deepseek-ai/chat-demo](https://github.com/deepseek-ai/chat-demo) | Run a chat page that thinks and searches the web, no code or server needed | 5,878 |
| [monid-ai/monid](https://github.com/monid-ai/monid) | Call many data and AI tools for agents through one key, paying per run | 5,682 |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | Test AI agent skills for quality, security and real effect on agent behavior in CI | 5,533 |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | Red team generative AI systems with automated scans and multi-turn attacks | 5,509 |
| [VectifyAI/OpenKB](https://github.com/VectifyAI/OpenKB) | Compile raw documents into a structured wiki searched by reasoning instead of a vector store | 5,109 |
| [cocopon/tweakpane](https://github.com/cocopon/tweakpane) | Tune parameters and watch value changes in a compact on-page control panel | 4,913 |
| [kunchenguid/lavish-axi](https://github.com/kunchenguid/lavish-axi) | Edit and review HTML artifacts in a dedicated editor | 4,812 |
| [anthropics/original_performance_takehome](https://github.com/anthropics/original_performance_takehome) | Try the performance engineering test Anthropic once gave to job candidates | 4,278 |
| [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) | Review code for SOLID, security, performance and error-handling issues with a Claude skill | 4,019 |
| [ibelick/skills](https://github.com/ibelick/skills) | Extract a site's palette and type, and film or photograph your software, via agent skills | 3,939 |
| [cloudflare/skills](https://github.com/cloudflare/skills) | Teach coding agents how to build and deploy apps on Cloudflare | 3,833 |
| [croffasia/itsaplan](https://github.com/croffasia/itsaplan) | Self-host project management and issue tracking as a Linear or Plane alternative | 3,559 |
| [cloudflare/kitesurf](https://github.com/cloudflare/kitesurf) | Run agent browsing on Cloudflare Workers without Chromium, via the Chrome DevTools protocol | 3,408 |
| [dmotz/trystero](https://github.com/dmotz/trystero) | Add peer-to-peer multiplayer to browser games without running a game server | 2,969 |
| [yaojingang/yao-meta-skill](https://github.com/yaojingang/yao-meta-skill) | Build, evaluate and govern reusable agent skills so they port across tools | 2,751 |
| [openai/openai-apps-sdk-examples](https://github.com/openai/openai-apps-sdk-examples) | Start building an app on the Apps SDK from working examples | 2,442 |
| [aattaran/deepclaude](https://github.com/aattaran/deepclaude) | Run Claude Code's agent loop on DeepSeek V4 Pro, OpenRouter or other compatible backends | 2,298 |
| [trycompai/comp](https://github.com/trycompai/comp) | Prepare a company for compliance audits, as an open alternative to Vanta and Drata | 2,254 |
| [ai-evals-course/evals-skills](https://github.com/ai-evals-course/evals-skills) | Build product-specific AI evals with a coding agent, from error discovery to judge prompts | 2,009 |
| [petergyang/human-review](https://github.com/petergyang/human-review) | Edit HTML and Markdown, comment like a Google Doc, and send feedback to your AI agent | 1,520 |
| [cheeaun/awesome-hacker-news](https://github.com/cheeaun/awesome-hacker-news) | Find apps, libraries and resources built around Hacker News | 1,455 |
| [yaojingang/yao-open-skills](https://github.com/yaojingang/yao-open-skills) | Add reusable skills for business analysis, research and document generation | 1,344 |
| [richardtallent/vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile) | Inline JavaScript and CSS into one HTML file for offline demos | 1,296 |
| [openclaw/agent-skills](https://github.com/openclaw/agent-skills) | Add skills to coding agents, including one that reviews their work | 1,144 |
| [A-EVO-Lab/a-evolve](https://github.com/A-EVO-Lab/a-evolve) | Study agentic evolution as a route to LLMs that keep improving themselves | 888 |
| [unicodef1wn/grokbot-field-notes](https://github.com/unicodef1wn/grokbot-field-notes) | Drop in agent rules, playbooks and bot roles from a 72-hour live build | 764 |
| [CommonstackAI/UncommonRoute](https://github.com/CommonstackAI/UncommonRoute) | Route LLM requests to cheaper models through a drop-in OpenAI proxy | 705 |
| [itsthecsguy/ratchet](https://github.com/itsthecsguy/ratchet) | Turn CLAUDE.md, AGENTS.md and SKILL.md guardrails into deterministic checks | 620 |
| [amanaiproduct/personal-os](https://github.com/amanaiproduct/personal-os) | Run local agent-powered task management | 601 |
| [kyy-logs/code-review-gate-skill](https://github.com/kyy-logs/code-review-gate-skill) | Run auditable code reviews with four independent probes and a JSON-based merge gate | 530 |
| [aiming-lab/AutoHarness](https://github.com/aiming-lab/AutoHarness) | Automate harness engineering for AI agents | 476 |
| [mifsopo1/MifBlender](https://github.com/mifsopo1/MifBlender) | Let AI assistants model, rig, animate and render in a running Blender through typed tools | 442 |
| [drost-ai/tinker-ai-skill](https://github.com/drost-ai/tinker-ai-skill) | Turn Claude Code sessions into fine-tuning data and train a LoRA or export GGUF | 343 |
| [traversaal-ai/agents-in-action](https://github.com/traversaal-ai/agents-in-action) | Build an agent that searches Airbnb listings from one plain-language request | 318 |
| [yaojingang/TokHub](https://github.com/yaojingang/TokHub) | Monitor AI API relay stations and self-host an OpenAI-compatible gateway with health scoring | 213 |
| [serenakeyitan/agent-org-chart](https://github.com/serenakeyitan/agent-org-chart) | Pick a ready-made agent org chart and paste it in to spawn a team | 212 |
| [cobusgreyling/grok-bot-templates](https://github.com/cobusgreyling/grok-bot-templates) | Paste ready-made team, skill and routine templates into Grok Bot | 190 |
| [yaojingang/yao-open-tools](https://github.com/yaojingang/yao-open-tools) | Local-first tools for AI coding, webpage screenshots, video transcription and disk analysis | 90 |
| [jaredtrichard/grok-factory](https://github.com/jaredtrichard/grok-factory) | Run a team of Grok Bots that split software, research and general tasks | 84 |
| [mKay00/grok-bot-second-brain](https://github.com/mKay00/grok-bot-second-brain) | Plan how to consolidate a personal second brain for a Grok Bot | 77 |
| [tiagovilasboas/grok-bot-architecture](https://github.com/tiagovilasboas/grok-bot-architecture) | Design a multi-agent bot team with desktop agents and human approval gates | 75 |
| [Archive228/foreman](https://github.com/Archive228/foreman) | Run a Grok Bot crew under a harness that forbids guessing | 74 |
| [HAEGONG/grok-bot-profiles](https://github.com/HAEGONG/grok-bot-profiles) | Set up Grok Bot teams with separate specification, implementation and verification roles | 74 |
| [simo255/multiBot](https://github.com/simo255/multiBot) | Spawn CLI-delegated Grok Bot teammates (Cursor or grok-build) to form a team of bots | 74 |
| [rivet-dev/skills](https://github.com/rivet-dev/skills) | Add Rivet's multiplayer matchmaking and state sync patterns to an AI coding agent | 60 |
| [MrBekoX/root-agent-skill-framework](https://github.com/MrBekoX/root-agent-skill-framework) | Size the team a request needs, create Grok Bots and hand day-to-day work to Leads | 58 |
| [mandarwagh9/botroster](https://github.com/mandarwagh9/botroster) | Set up an open-source team of Grok Bot style agents as an alternative to Grok Bot | 56 |
| [petergyang/wrapped](https://github.com/petergyang/wrapped) | Turn your AI chats and connected apps into a visual year review and next-step plan | 53 |
| [function1st/PhoneZero](https://github.com/function1st/PhoneZero) | Give voice commands to Grok Bot and Cursor to run tasks hands-free | 52 |
| [PoBruno/mcp-blender-agent](https://github.com/PoBruno/mcp-blender-agent) | Let AI agents control Blender for modeling, rigging, animation, materials and export | 51 |
| [jeremybrasher/grokbot-skills](https://github.com/jeremybrasher/grokbot-skills) | Add a collection of ready-made skills to a Grok Bot, adapted from awesome-claude-skills | 47 |
| [steve228uk/grok-bot-shopping](https://github.com/steve228uk/grok-bot-shopping) | Give Grok Bot shopping skills: merchant checkout, Shopify discount tests and Stripe Onelink | 39 |
| [ShuhangGe/grokbot-queue](https://github.com/ShuhangGe/grokbot-queue) | Run tasks on several Cursor Grok Bots in parallel in the cloud, keeping laptop memory flat | 34 |
| [Luca-Blight/thin-grok-bot-deep-work-on-cli](https://github.com/Luca-Blight/thin-grok-bot-deep-work-on-cli) | Keep a Grok Bot thin and hand deep work to Cursor CLI or grok CLI | 32 |
| [mr-kelly/mato](https://github.com/mr-kelly/mato) | Run and manage multiple agents side by side in one terminal | 32 |
| [dimpurr/grok-bot-gateway](https://github.com/dimpurr/grok-bot-gateway) | Route messages from outside channels into Grok Bot and choose where replies go | 30 |
| [awesomeguy2323/future-city-walk](https://github.com/awesomeguy2323/future-city-walk) | Generate a 3D city in Blender with pure Python code and no external models or textures | 25 |
| [jimmyslagle/skill-builder](https://github.com/jimmyslagle/skill-builder) | Build new skills for Claude Code and Codex | 15 |
| [zuocharles/openclaw-aws-secure-deploy](https://github.com/zuocharles/openclaw-aws-secure-deploy) | Deploy OpenClaw securely on AWS EC2 with hardening scripts for 10 known vulnerabilities | 5 |
| [LeoHChen/LeoSnap](https://github.com/LeoHChen/LeoSnap) | Capture a full webpage as a PNG or a PDF with selectable text | 1 |
| [beizhangnina/therepodex](https://github.com/beizhangnina/therepodex) | Find hand-picked open-source repos for GTM, design, build, video and game work, via MCP | 0 |

### Video

| Repo | What it helps you do | Stars |
|---|---|---:|
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) ·&nbsp;Featured | Write HTML and render it to MP4 video, driven by Claude Code or Codex agents | 118,000 |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) ·&nbsp;Featured | Make videos programmatically with React | 82,880 |
| [fishaudio/fish-speech](https://github.com/fishaudio/fish-speech) ·&nbsp;Featured | Turn text into natural-sounding speech with an open-source TTS model | 34,466 |
| [yt-dlp/yt-dlp](https://github.com/yt-dlp/yt-dlp) | Download audio and video from the command line, e.g. to pull B-roll | 220,039 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | Generate an HD short video from a topic or keyword in one step | 151,703 |
| [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | Clone or design voices, dub videos, dictate and make audiobooks locally in 646 languages | 139,181 |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | Turn your AI coding assistant into a video production studio with ready-made pipelines | 92,437 |
| [obsproject/obs-studio](https://github.com/obsproject/obs-studio) | Stream live and record your screen with free open-source software | 82,115 |
| [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) | Convert, edit and process audio and video files from the command line | 71,458 |
| [mifi/lossless-cut](https://github.com/mifi/lossless-cut) | Cut video and audio files quickly without re-encoding | 47,879 |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | Create mathematical animations with Python code | 45,297 |
| [hypit-ai/hypit](https://github.com/hypit-ai/hypit) | Clone a viral video with AI agents and ship 100 variants in one command | 33,989 |
| [jub0t/Concat](https://github.com/jub0t/Concat) | Edit video locally with an open-source CapCut alternative that agents can drive over MCP | 31,320 |
| [ATH-MaaS/Pixelle-Video](https://github.com/ATH-MaaS/Pixelle-Video) | Generate short videos fully automatically with AI | 31,220 |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Make editable cinematic product promo videos with shot recipes, beat sync and sound | 30,237 |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Transcribe speech to text faster using Whisper on CTranslate2, e.g. for subtitles | 27,998 |
| [m-bain/whisperX](https://github.com/m-bain/whisperX) | Transcribe speech with word-level timestamps and speaker labels | 27,332 |
| [HBAI-Ltd/Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) | Make AI short dramas and motion comics from scripts, storyboards and an infinite canvas | 26,076 |
| [zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) | Cut long videos into short clips with captions and covers, locally and for free | 25,840 |
| [QwenAudio/CosyVoice](https://github.com/QwenAudio/CosyVoice) | Generate multilingual speech, with inference, training and deployment support | 25,101 |
| [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | Break down a video shot by shot to tell if it was filmed, AI-made or coded, and how to remake it | 23,407 |
| [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | Turn a reference video into editable motion graphics and export MP4s for social platforms | 21,924 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | Generate video frames with an open large-scale video generation model | 21,881 |
| [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | Write animations in code to visualize ideas | 21,874 |
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | Let coding agents cut, caption, reframe and export video locally with FFmpeg tools | 20,007 |
| [KlingAIResearch/LivePortrait](https://github.com/KlingAIResearch/LivePortrait) | Animate a still portrait photo for AI video character motion | 19,997 |
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | Browse viral Claude Opus 5.5 videos alongside the prompts behind them | 18,339 |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | Generate music locally with AI on under 4GB of VRAM, including on Mac | 17,140 |
| [alphacep/vosk-api](https://github.com/alphacep/vosk-api) | Run offline speech recognition for subtitles on mobile, Raspberry Pi and servers | 15,345 |
| [krillinai/OpenCreator](https://github.com/krillinai/OpenCreator) | Dub and translate videos into 120+ languages, and make videos, images and audio with agents | 15,256 |
| [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) | Generate interactive music and synth soundtracks in the browser with Web Audio | 15,236 |
| [OpenTalker/SadTalker](https://github.com/OpenTalker/SadTalker) | Animate a single portrait photo into a talking-head video driven by audio | 14,287 |
| [HKUDS/ViMax](https://github.com/HKUDS/ViMax) | Generate a video end to end with agents acting as screenwriter, director and producer | 13,839 |
| [openfilm/openfilm](https://github.com/openfilm/openfilm) | Turn a coding agent into a video agent with a timeline editor to tweak shots | 12,975 |
| [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) | Generate AI video footage, the picture-generation step of an AI video pipeline | 11,930 |
| [freemocap/freemocap](https://github.com/freemocap/freemocap) | Capture motion from video for character animation without mocap hardware | 11,248 |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | Give coding agents Remotion skills for making videos | 10,736 |
| [librosa/librosa](https://github.com/librosa/librosa) | Analyze audio and music in Python | 10,699 |
| [storytold/effectcraft](https://github.com/storytold/effectcraft) | Build motion graphics and compositing effects with an open-source tool written in pure Rust | 10,350 |
| [getopenscreen/openscreen](https://github.com/getopenscreen/openscreen) | Record your screen and turn it into a polished product demo, free with no watermark | 10,342 |
| [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | Have AI make videos, motion graphics, 3D and games in React and TypeScript on your GPU | 10,135 |
| [dmtrKovalenko/fframes](https://github.com/dmtrKovalenko/fframes) | Render programmatic video fast with a Rust-based framework | 8,842 |
| [VUILabsAI/Luna-Translator](https://github.com/VUILabsAI/Luna-Translator) | Run self-hosted real-time speech translation with live bilingual captions and audio | 8,599 |
| [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | Make sound effects for coding agents by describing them in plain words, rendered in code | 8,365 |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | Make animated story shorts with three.js and Remotion using a Claude skill | 8,301 |
| [TMElyralab/MuseTalk](https://github.com/TMElyralab/MuseTalk) | Sync a character's lip movements to audio in real time for talking videos | 7,428 |
| [Anil-matcha/AI-Youtube-Shorts-Generator](https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator) | Cut long YouTube videos into vertical 9:16 shorts with auto highlights and captions | 6,925 |
| [modelscope/FunClip](https://github.com/modelscope/FunClip) | Transcribe videos locally, generate subtitles and clip with LLM help | 6,759 |
| [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor) | Cut silent and dull stretches out of a video automatically | 6,726 |
| [YILS-LIN/short-video-factory](https://github.com/YILS-LIN/short-video-factory) | Batch-generate marketing and general short videos from prompts and footage in a desktop app | 6,592 |
| [toyxyz/toyxyz_RGBMocap](https://github.com/toyxyz/toyxyz_RGBMocap) | Turn ordinary video into 3D humanoid animation and export FBX, BVH or VMD on Windows | 6,334 |
| [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | Detect scene cuts and transitions in video with Python and OpenCV | 5,963 |
| [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | Browse 15 motion design styles with their prompts and full source to copy | 5,737 |
| [feitangyuan/onetake](https://github.com/feitangyuan/onetake) | Make one-continuous-shot product launch films and feature demos with a coding agent | 5,465 |
| [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) | Generate and export Jianying video drafts from Python to automate video editing pipelines | 5,452 |
| [ACE-Music/ACE-Step](https://github.com/ACE-Music/ACE-Step) | Generate music from a foundation model, the predecessor to ACE-Step 1.5 | 5,383 |
| [tixl3d/tixl](https://github.com/tixl3d/tixl) | Create realtime motion graphics with an open source editor | 5,292 |
| [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) | Make reel animations with 11 Claude Code skills and no footage | 4,917 |
| [NVlabs/nanolize](https://github.com/NVlabs/nanolize) | Have coding agents build 3D scenes in Blender from code and render them into video | 4,809 |
| [Vincentwei1021/anything2explainer](https://github.com/Vincentwei1021/anything2explainer) | Turn any topic into a narrated motion-graphics explainer video with subtitles | 4,404 |
| [mexicat/pdoom-video](https://github.com/mexicat/pdoom-video) | Render a lyric karaoke music video from code, locally at 4K60 | 4,249 |
| [alchaincyf/huashu-motion](https://github.com/alchaincyf/huashu-motion) | Make cinematic product launch films with automatic music from a coding agent | 3,996 |
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | Edit videos, reels and Shorts with Codex or Claude Code using transcript-driven cuts | 3,932 |
| [JohnHeibel/ClaudeAnimationBase](https://github.com/JohnHeibel/ClaudeAnimationBase) | Animate hand-painted cartoon characters with Claude, using 31 built-in emotions | 3,902 |
| [alexgreensh/anidoodle](https://github.com/alexgreensh/anidoodle) | Draw illustrations, loops and short films as code that renders identically every time | 3,514 |
| [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles) | Browse 630 C++ 3D animation styles and adapt one into a short film | 3,477 |
| [nihui/h3-ncnn-vulkan](https://github.com/nihui/h3-ncnn-vulkan) | Generate video with stereo audio from text or keyframes, locally with ncnn and Vulkan | 3,253 |
| [academa-labs/manimgx](https://github.com/academa-labs/manimgx) | Render Manim math animations and 3D videos on the GPU | 3,192 |
| [JohnHeibel/PDoomVideo](https://github.com/JohnHeibel/PDoomVideo) | Study the source code of a Claude Opus 5.5 music video, as a second take on the song | 3,144 |
| [jliljebl/flowblade](https://github.com/jliljebl/flowblade) | Edit video on Linux with a desktop video editor | 3,124 |
| [Friedrich-M/UniMate](https://github.com/Friedrich-M/UniMate) | Animate rigged 3D models of any skeleton type from a text prompt | 3,056 |
| [D3voz/openjutsu](https://github.com/D3voz/openjutsu) | Swap characters, outfits or backgrounds in a video locally with ComfyUI | 3,038 |
| [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) | Build voiceover-synced explainer videos with motion recipes and camera moves in Remotion | 3,035 |
| [nexu-io/opentv](https://github.com/nexu-io/opentv) | Make short dramas and motion comics from remixable templates using coding agents | 3,006 |
| [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | Make AI-generated videos move like they were made by a professional motion designer | 2,606 |
| [hkchengrex/MMAudio](https://github.com/hkchengrex/MMAudio) | Generate sound effects that match the action in a video | 2,540 |
| [zju3dv/GVHMR](https://github.com/zju3dv/GVHMR) | Recover world-grounded 3D human motion from video for motion capture | 2,481 |
| [konlu/story-studio](https://github.com/konlu/story-studio) | Turn a topic into a short video draft for Jianying, with script, voiceover and images | 2,084 |
| [met4citizen/TalkingHead](https://github.com/met4citizen/TalkingHead) | Drive real-time lip-sync on full-body 3D avatars in JavaScript | 1,790 |
| [joeseesun/opus-video-prompts](https://github.com/joeseesun/opus-video-prompts) | Copy ready-made prompts and 54 cases for making videos from code with Opus 5.5 | 1,491 |
| [renezander030/capcut-cli](https://github.com/renezander030/capcut-cli) | Edit CapCut and JianYing projects from the command line: subtitles, speed, volume, cuts | 1,458 |
| [blotato/contentskills](https://github.com/blotato/contentskills) | Create and edit videos, add effects and post to social media with agent skills | 1,422 |
| [EatTheFuture/camera_shakify](https://github.com/EatTheFuture/camera_shakify) | Add handheld camera shake to Blender shots | 1,382 |
| [zhanghao123vip/ai-manju-skills](https://github.com/zhanghao123vip/ai-manju-skills) | Turn a one-line idea into an AI comic-drama plan, scripts, storyboards and video prompts | 1,250 |
| [flowith-ai/awesome-gpt-6.3-astra](https://github.com/flowith-ai/awesome-gpt-6.3-astra) | Browse things people made with GPT-6.3 Astra and how they were made | 1,213 |
| [athemeroy/awesome-claude-5-5-videos](https://github.com/athemeroy/awesome-claude-5-5-videos) | Browse 301 source-linked workflows for making videos with Claude 5.5 code | 1,152 |
| [JamesDimachkie/make-the-film](https://github.com/JamesDimachkie/make-the-film) | Make short films and motion pieces with synced picture and sound from an open brief | 1,122 |
| [petergyang/video-explainer](https://github.com/petergyang/video-explainer) | Turn a topic, doc, codebase or URL into a 1-minute narrated explainer video | 1,075 |
| [KilledByAPixel/ZzFX](https://github.com/KilledByAPixel/ZzFX) | Generate tiny code-only game sound effects like lasers, jumps and explosions | 910 |
| [sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) | Direct Seedance 2.5 camera moves from a three.js reference clip, with 137 templates | 882 |
| [artellblender/springbones](https://github.com/artellblender/springbones) | Add spring-like bouncy motion to bones in Blender | 851 |
| [louisedesadeleer/clipify](https://github.com/louisedesadeleer/clipify) | Cut long videos into 9:16 social clips with face-tracking and burned-in captions | 764 |
| [givemotion/givemotion](https://github.com/givemotion/givemotion) | Let an agent write HTML/CSS and render it to an MP4 video | 637 |
| [Signalsmith-Audio/signalsmith-stretch](https://github.com/Signalsmith-Audio/signalsmith-stretch) | Shift pitch and stretch time in audio from C++ | 629 |
| [lhlGitHub/frame-atlas](https://github.com/lhlGitHub/frame-atlas) | Browse 32 AI video art styles with reference images and copy-ready prompts | 602 |
| [elemaudio/elementary](https://github.com/elemaudio/elementary) | Write digital audio signal processing in JavaScript | 528 |
| [squall01337/mixamo-llm-mocap](https://github.com/squall01337/mixamo-llm-mocap) | Turn a fixed-camera video into Mixamo-rig character animation in Blender, run end to end by an agent | 514 |
| [geekjourneyx/hyperframes-motion-director](https://github.com/geekjourneyx/hyperframes-motion-director) | Turn an article, product or website into a Chinese motion promo video | 493 |
| [tkarabela/pysubs2](https://github.com/tkarabela/pysubs2) | Edit, shift and convert subtitle files from Python | 475 |
| [LuminaBench/lumina-sfx](https://github.com/LuminaBench/lumina-sfx) | Design and layer sound effects offline, then export WAVs for games, apps and videos | 408 |
| [remi-kailli/blender-procedural-animation-skill](https://github.com/remi-kailli/blender-procedural-animation-skill) | Direct and animate short 3D films in Blender with Python agents, no hand keyframing | 380 |
| [NatronGitHub/openfx-misc](https://github.com/NatronGitHub/openfx-misc) | Add miscellaneous OpenFX effect plugins to compositing and video apps | 354 |
| [petergyang/video-short](https://github.com/petergyang/video-short) | Turn a raw recording into a short video with B-roll, captions and music | 319 |
| [YeJe-cpu/easy-jianying](https://github.com/YeJe-cpu/easy-jianying) | Have AI build editable JianYing drafts on macOS, then keep editing in JianYing | 287 |
| [Bndrwe/andrewframes](https://github.com/Bndrwe/andrewframes) | Render motion graphics from a text file with one small binary, no Chrome or Node | 259 |
| [wenshui330/jy-draftc](https://github.com/wenshui330/jy-draftc) | Batch-process Jianying drafts: encrypt, decrypt, convert versions and export headless | 217 |
| [maximilianfeix/plinkfx](https://github.com/maximilianfeix/plinkfx) | Add game sound effects as code with CC0 presets, a tiny Web Audio player and a CLI | 192 |
| [zmskill/zmcutskill](https://github.com/zmskill/zmcutskill) | Make beat-synced promo videos from a product and a song, or auto-match visuals to voiceover | 158 |
| [amirmushichge/blender-cinematic-loops](https://github.com/amirmushichge/blender-cinematic-loops) | Direct seamless cinematic loops and camera moves in Blender with a Codex skill | 153 |
| [Arminando/ActionPoser](https://github.com/Arminando/ActionPoser) | Simplify action-based pose setups when rigging in Blender | 141 |
| [nanolize/code2video-nano](https://github.com/nanolize/code2video-nano) | Compare rendering code for 21 code-to-video projects, with and without Nano Skills | 111 |
| [dichenxiang/video-prompt-director](https://github.com/dichenxiang/video-prompt-director) | Turn an idea into video prompts, with shot breakdowns and per-shot revisions | 88 |
| [terese1993-lang/script-ali](https://github.com/terese1993-lang/script-ali) | Write episodic scripts from an idea and break them into shot-by-shot tables | 86 |
| [gokayfem/first-song](https://github.com/gokayfem/first-song) | Study a 30-second underwater film rendered in real time with WebGL 2 and GLSL | 73 |
| [wquguru/cine-director](https://github.com/wquguru/cine-director) | Turn a video agent into a reliable creative director with reference-image and acting rules | 53 |
| [flowith-ai/OpenShanshui](https://github.com/flowith-ai/OpenShanshui) | Build and render 3D Chinese ink landscapes in Blender, three.js or game engines | 42 |
| [nigo-studio/ai-film-skills](https://github.com/nigo-studio/ai-film-skills) | Keep characters consistent and write video prompts for AI action short films | 41 |
| [gokayfem/silverscreen](https://github.com/gokayfem/silverscreen) | Study 50 short landscape films rendered live with WebGL 2 and Three.js shaders | 40 |
| [mysteropodes/nemo](https://github.com/mysteropodes/nemo) | Make motion design and frame-by-frame 2D animation in one open-source app | 35 |
| [joshesye/xingzhe-kling-45-animation-master](https://github.com/joshesye/xingzhe-kling-45-animation-master) | Direct Kling 4.5 anime shorts with an agent skill for storyboards, action and review | 24 |
| [renmu2017/SkyPalace](https://github.com/renmu2017/SkyPalace) | Generate a 30-second, 6-shot Chinese celestial palace video from a single sentence | 23 |
| [hechucaixuanzhi/character-anchor-skill](https://github.com/hechucaixuanzhi/character-anchor-skill) | Build character reference galleries to keep characters consistent in AI image and video | 22 |
| [gokayfem/winter-mail](https://github.com/gokayfem/winter-mail) | Study a 30-second alpine train film rendered live in WebGL 2 from one GLSL file | 17 |
| [Nagacash/character-continuity-skill](https://github.com/Nagacash/character-continuity-skill) | Check that a character looks the same across every shot of an AI short film and fix the drift | 12 |
| [IndyWH/music-box-tracker](https://github.com/IndyWH/music-box-tracker) | Compose and edit ProTracker MOD music on Linux in a 4-channel Amiga-style tracker | 9 |
| [krillinai/krillinai](https://github.com/krillinai/krillinai) | Translate and dub videos into multiple languages | 4 |

### Game

| Repo | What it helps you do | Stars |
|---|---|---:|
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) ·&nbsp;Featured | Run game dev in Claude Code with 49 agents and 75 workflow skills | 45,397 |
| [htdt/godogen](https://github.com/htdt/godogen) ·&nbsp;Featured | Build games with Claude Code or Codex using engine skills and screenshot-based checks | 7,997 |
| [WhiteTowerAI/ohmygame](https://github.com/WhiteTowerAI/ohmygame) ·&nbsp;Featured | Make web games from a one-line idea, with AI handling design, assets and code | 7,089 |
| [godotengine/godot](https://github.com/godotengine/godot) | Build 2D and 3D games with an engine whose scenes and scripts are plain text | 123,387 |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | Build 2D HTML5 games for desktop and mobile browsers with Canvas or WebGL | 41,255 |
| [4ian/GDevelop](https://github.com/4ian/GDevelop) | Make 2D, 3D and multiplayer games in a visual engine, no coding experience needed | 30,862 |
| [BabylonJS/Babylon.js](https://github.com/BabylonJS/Babylon.js) | Build 3D browser games with a full engine offering PBR materials and spatial audio | 26,930 |
| [mxgmn/WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | Generate bitmaps and tile maps from a single example | 25,755 |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Make games with an AI coding agent using skills for Godot, Unity, three.js and more | 19,896 |
| [bobeff/open-source-games](https://github.com/bobeff/open-source-games) | Browse classic open-source games by genre, each linked to source code for studying game architecture | 19,281 |
| [aframevr/aframe](https://github.com/aframevr/aframe) | Build 3D and virtual reality experiences that run directly in the browser | 17,768 |
| [playcanvas/engine](https://github.com/playcanvas/engine) | Build 3D browser games and apps on a WebGL2 and WebGPU engine | 17,707 |
| [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) | Let an AI assistant manage assets, scenes and scripts in the Unity Editor | 17,279 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | Turn one concept image into pixel sprite frames exported for Godot, Aseprite, Tiled and LDtk | 16,493 |
| [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | Add 244 code-driven pixel art effects to a game, plus a Claude Code skill to make your own | 14,766 |
| [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) | Add rigid body physics and collision detection to games and VR apps | 14,035 |
| [heroiclabs/nakama](https://github.com/heroiclabs/nakama) | Run a game backend for multiplayer, matchmaking, leaderboards, chat and friends | 13,999 |
| [Orama-Interactive/Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | Draw pixel art sprites, tiles and animations in a free editor on desktop or web | 11,660 |
| [arjun988/blender-skills](https://github.com/arjun988/blender-skills) | Use 94 Blender skills to go from blockout to engine export | 10,626 |
| [rehan-remade/universal-modder](https://github.com/rehan-remade/universal-modder) | Mod almost any PC game you own with Claude Code, from recon to showcase video | 10,441 |
| [godotengine/godot-demo-projects](https://github.com/godotengine/godot-demo-projects) | Learn 2D and 3D gameplay and rendering from official Godot example projects | 10,071 |
| [recastnavigation/recastnavigation](https://github.com/recastnavigation/recastnavigation) | Generate navigation meshes for game NPC pathfinding and crowd avoidance | 9,119 |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | Turn a local coding agent into a game studio and publish to WeChat, Douyin and TikTok | 8,318 |
| [veloren/veloren](https://github.com/veloren/veloren) | Study an open-world voxel RPG's maps, characters, combat and multiplayer | 7,804 |
| [colyseus/colyseus](https://github.com/colyseus/colyseus) | Run multiplayer game room servers for browser games on Node.js | 7,757 |
| [renpy/renpy](https://github.com/renpy/renpy) | Build visual novels, dating sims and interactive story games | 7,215 |
| [dimforge/rapier](https://github.com/dimforge/rapier) | Run 2D and 3D physics in Rust, with support for web, Godot and Bevy | 6,713 |
| [defold/defold](https://github.com/defold/defold) | Build lightweight games for desktop, web, mobile and consoles | 6,578 |
| [dialogic-godot/dialogic](https://github.com/dialogic-godot/dialogic) | Create dialogue, branching story choices and characters in Godot | 6,293 |
| [ConfettiFX/The-Forge](https://github.com/ConfettiFX/The-Forge) | Build a cross-platform graphics base for a custom engine across PC, consoles and mobile | 5,940 |
| [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) | Sculpt, paint and edit large terrains with vegetation LOD in Godot 4 | 5,878 |
| [xikhar/papercraft](https://github.com/xikhar/papercraft) | Make games, web pages and animations in a handcrafted pop-up papercraft style with an agent skill | 5,715 |
| [supertuxkart/stk-code](https://github.com/supertuxkart/stk-code) | Study the source of a complete open-source 3D kart racing game | 5,575 |
| [deepnight/ldtk](https://github.com/deepnight/ldtk) | Design 2D game levels and tile maps in a lightweight editor | 5,258 |
| [aldegad/sprite-gen](https://github.com/aldegad/sprite-gen) | Generate 2D game sprites and animation atlases with a Codex or Claude skill | 4,954 |
| [IvanMurzak/Unity-MCP](https://github.com/IvanMurzak/Unity-MCP) | Let AI agents build, run and test inside Unity, and expose any C# method as a tool | 4,936 |
| [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) | Build diggable, destructible voxel worlds and caves in Godot | 4,620 |
| [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) | Control the Godot editor from an AI client through an MCP server with 46 tools | 4,493 |
| [KilledByAPixel/LittleJS](https://github.com/KilledByAPixel/LittleJS) | Build small 2D or 3D HTML5 games with a dependency-free engine | 4,485 |
| [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | Build playable Three.js browser games with agent skills for gameplay, visuals, UI and QA | 4,152 |
| [xikhar/pixelcore](https://github.com/xikhar/pixelcore) | Build pixel art scenes and animations with an agent skill, lit by a built-in WebGL2 engine | 4,085 |
| [Hugo-Dz/spritefusion-pixel-snapper](https://github.com/Hugo-Dz/spritefusion-pixel-snapper) | Snap messy AI-generated pixel art to a clean grid and a reduced palette | 3,799 |
| [ramokz/phantom-camera](https://github.com/ramokz/phantom-camera) | Add follow cameras, camera switching and dynamic camera moves to Godot 4 games | 3,758 |
| [gkjohnson/three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) | Speed up raycasting, collision and spatial queries on three.js meshes | 3,704 |
| [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | Load, play and blend skeletal character animation in C++ games | 3,563 |
| [danielwh2/ply2d](https://github.com/danielwh2/ply2d) | Build 2.5D pixel-art games and scenes without WebGL, using model importers and React components | 3,351 |
| [limbonaut/limboai](https://github.com/limbonaut/limboai) | Give Godot 4 enemies and NPCs behavior using behavior trees and state machines | 3,271 |
| [VAST-AI-Research/UniRig](https://github.com/VAST-AI-Research/UniRig) | Automatically rig 3D models with skeletons and skin weights for any character shape | 3,130 |
| [HungryProton/scatter](https://github.com/HungryProton/scatter) | Fill areas of a Godot scene with randomly placed trees, rocks, props or other scenes | 3,083 |
| [effekseer/Effekseer](https://github.com/effekseer/Effekseer) | Make particle effects for games, such as explosions, spells and combat | 3,074 |
| [fengyiqicoder/awesome-fable-5.2](https://github.com/fengyiqicoder/awesome-fable-5.2) | Browse playable games, 3D worlds and web pages built with Claude Fable 5.2 | 2,769 |
| [JSBSim-Team/jsbsim](https://github.com/JSBSim-Team/jsbsim) | Simulate flight dynamics and control for more realistic aircraft handling | 2,439 |
| [higgsfield-ai/skills](https://github.com/higgsfield-ai/skills) | Generate web games with sprites, textures and sound effects through agent skills | 2,390 |
| [MaxLiu22/Motion2MixamoRig](https://github.com/MaxLiu22/Motion2MixamoRig) | Retarget human motion from video onto a Mixamo-rigged 3D character | 2,380 |
| [cayden970207/nb3-pixel-craft](https://github.com/cayden970207/nb3-pixel-craft) | Make true-pixel 2D game character sprite sheets with an agent skill, no drawing needed | 2,338 |
| [EpicGames/unreal-engine-skills-for-claude-code-plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) | Control Unreal Engine from Claude Code through Epic's official MCP tools | 2,310 |
| [OpenDCAI/GameFactory-3A](https://github.com/OpenDCAI/GameFactory-3A) | Turn game ideas into assets and engine code with a coding agent across UE5, Unity and Godot | 2,171 |
| [dgreenheck/ez-tree](https://github.com/dgreenheck/ez-tree) | Generate procedural trees and forests in Three.js | 1,994 |
| [yoannmoinet/nipplejs](https://github.com/yoannmoinet/nipplejs) | Add a virtual joystick to touchscreen games and interfaces | 1,993 |
| [RSamaium/RPG-JS](https://github.com/RSamaium/RPG-JS) | Build an RPG or MMORPG in the browser with TypeScript | 1,751 |
| [Auburn/FastNoise2](https://github.com/Auburn/FastNoise2) | Generate procedural noise from a node graph using SIMD | 1,722 |
| [edbeeching/godot_rl_agents](https://github.com/edbeeching/godot_rl_agents) | Train Godot game enemies and NPCs with Python reinforcement learning | 1,662 |
| [Inspiaaa/UnityHFSM](https://github.com/Inspiaaa/UnityHFSM) | Manage character and enemy states in Unity with a hierarchical state machine | 1,639 |
| [dgreenheck/tidewater](https://github.com/dgreenheck/tidewater) | Study WebGPU ocean, volumetric cloud and sky rendering in a coastal town scene | 1,594 |
| [KenneyNL/Starter-Kit-City-Builder](https://github.com/KenneyNL/Starter-Kit-City-Builder) | Start a Godot 3D city builder with placement, demolition, camera controls and saving | 1,565 |
| [Ttanasart-pt/Pixel-Composer](https://github.com/Ttanasart-pt/Pixel-Composer) | Build pixel art animation and VFX with a node-based editor | 1,486 |
| [azagaya/laigter](https://github.com/azagaya/laigter) | Generate normal maps from 2D sprites so flat-shaded lights can shade them | 1,464 |
| [ZSeven-W/dsh-game-studio](https://github.com/ZSeven-W/dsh-game-studio) | Start a small 2D/3D game from one sentence, swap in AI art and publish to the web | 1,383 |
| [TheDuckCow/godot-road-generator](https://github.com/TheDuckCow/godot-road-generator) | Create 3D highways, intersections and lane-following traffic in Godot | 1,328 |
| [Siilwyn/awesome-pixel-art](https://github.com/Siilwyn/awesome-pixel-art) | Browse a curated list of pixel art tools, resources and references | 1,316 |
| [lucas-martinic/polyfork-catalog](https://github.com/lucas-martinic/polyfork-catalog) | Find free low-poly GLB 3D models and themed kits for three.js and web games | 1,238 |
| [ChiR24/Unreal_mcp](https://github.com/ChiR24/Unreal_mcp) | Let AI assistants control Unreal Engine through a native C++ plugin and MCP server | 1,210 |
| [KenneyNL/Starter-Kit-FPS](https://github.com/KenneyNL/Starter-Kit-FPS) | Start a Godot first-person shooter with character control, weapon switching and enemies | 1,046 |
| [genex-games/genex-desktop](https://github.com/genex-games/genex-desktop) | Build games with any AI in Unreal, Unity, Godot, Roblox or Three.js, locally | 1,043 |
| [itchio/butler](https://github.com/itchio/butler) | Publish and update game builds on itch.io from the command line | 1,036 |
| [jenissimo/unfake.js](https://github.com/jenissimo/unfake.js) | Fix AI-generated pixel art in the browser by snapping it to a true pixel grid | 1,028 |
| [VAST-AI-Research/SkinTokens](https://github.com/VAST-AI-Research/SkinTokens) | Automatically rig and skin 3D meshes with an AI model | 996 |
| [with-pebbly/aseprite-ai-artist](https://github.com/with-pebbly/aseprite-ai-artist) | Let your coding agent paint, animate and export pixel art inside an open Aseprite window | 951 |
| [Hugo-Dz/spritefusion-sprite-normals](https://github.com/Hugo-Dz/spritefusion-sprite-normals) | Generate normal maps for sprites and animated sprite sheets so pixel art takes light | 929 |
| [yurineko73/Godot-MCP-Native](https://github.com/yurineko73/Godot-MCP-Native) | Let AI tools drive the Godot editor through an MCP server built in, no dependencies | 929 |
| [kevinpbuckley/VibeUE](https://github.com/kevinpbuckley/VibeUE) | Vibe-code Unreal Engine 5.9+ terrain, foliage and animation work with an agent | 879 |
| [ZyFou/ProceduralTerrains](https://github.com/ZyFou/ProceduralTerrains) | Generate Three.js terrain, infinite worlds or planets with water, clouds and GLB export | 873 |
| [DragonBones/DragonBonesJS](https://github.com/DragonBones/DragonBonesJS) | Run DragonBones 2D skeletal animation in JavaScript or TypeScript projects | 870 |
| [Unity-Technologies/unity-agent-plugin](https://github.com/Unity-Technologies/unity-agent-plugin) | Connect Unity to third-party agent platforms such as Claude Code | 783 |
| [op7418/guizang-game-skill](https://github.com/op7418/guizang-game-skill) | Have an AI agent build a playable 3D action game that runs in the browser | 711 |
| [KennethJAllen/proper-pixel-art](https://github.com/KennethJAllen/proper-pixel-art) | Clean up AI pixel art images, video or sprite uploads into true pixel art | 694 |
| [gykim80/perfectpixel-studio](https://github.com/gykim80/perfectpixel-studio) | Generate 8-direction character sprite sheets with 100+ actions from one text prompt | 679 |
| [DarklightGames/io_scene_psk_psa](https://github.com/DarklightGames/io_scene_psk_psa) | Import and export Unreal PSK and PSA files in Blender | 667 |
| [hatayama/unity-cli-loop](https://github.com/hatayama/unity-cli-loop) | Let an AI drive Unity from the Editor into Play Mode with screenshot checks | 630 |
| [mankidev/codixel](https://github.com/mankidev/codixel) | Turn a reference image into pixel art, animate it and export a sprite sheet | 627 |
| [JaySpiffy/GameAssetStudio](https://github.com/JaySpiffy/GameAssetStudio) | Generate 2D game sprites, animations, tiles and audio locally for Godot 4 and Unity | 616 |
| [tugcantopaloglu/godot-mcp](https://github.com/tugcantopaloglu/godot-mcp) | Control Godot 4 from an AI agent with 162 MCP tools for GDScript and C# game development | 589 |
| [quodsoler/unreal-engine-skills](https://github.com/quodsoler/unreal-engine-skills) | Give AI coding agents 27 Unreal Engine C++ skills for gameplay, rendering and networking | 556 |
| [IgorAherne/Spellcast3d](https://github.com/IgorAherne/Spellcast3d) | Generate game-ready 3D assets with PBR textures from prompts or images on a local GPU | 544 |
| [MartinDelophy/awesome-gpt-6-astra](https://github.com/MartinDelophy/awesome-gpt-6-astra) | Browse games built with GPT-6 Astra, with source code, demos and prompts | 515 |
| [Arminando/GameRig](https://github.com/Arminando/GameRig) | Auto-rig characters in Blender with game-engine-friendly rigs built on Rigify | 490 |
| [tomyud1/godot-mcp](https://github.com/tomyud1/godot-mcp) | Let an AI agent build and edit Godot games through an MCP server and editor plugin | 463 |
| [marcohildebrandmh-ops/booca-all-sports](https://github.com/marcohildebrandmh-ops/booca-all-sports) | Browse 3D human sports motions and see which muscles work, for animation and games | 427 |
| [tumourlove/monolith](https://github.com/tumourlove/monolith) | Let AI assistants edit Unreal Engine 5.7 and 5.8 Blueprints, materials and more via MCP | 406 |
| [cayden970207/nb3-pixel-scene-craft](https://github.com/cayden970207/nb3-pixel-scene-craft) | Turn 3D greyboxes or 2D layouts into isometric pixel-art game scenes | 374 |
| [00vchannel/00GameDevs-VFX-Library](https://github.com/00vchannel/00GameDevs-VFX-Library) | Add procedural explosions, lightning and magic effects to Three.js games without textures | 351 |
| [dylanebert/texel-splatting](https://github.com/dylanebert/texel-splatting) | Render 3D scenes as pixel art that stays stable when the camera rotates | 308 |
| [SlayHorizon/godot-tiny-mmo](https://github.com/SlayHorizon/godot-tiny-mmo) | Start a cross-platform MMORPG in Godot 4 from an open-source framework | 306 |
| [norio/tokyo-platform](https://github.com/norio/tokyo-platform) | Study a first-person Three.js walk through a Tokyo train station in 2026 and 2126 | 268 |
| [cayden970207/pixel-barista](https://github.com/cayden970207/pixel-barista) | Find agent skills for pixel-art game characters, scenes and water layers | 263 |
| [Justin-sky/experience-engine-skill](https://github.com/Justin-sky/experience-engine-skill) | Give AI agents game-design guidance for core loops, balance, feel and playtest review | 262 |
| [LucasJRamos/spritekiln](https://github.com/LucasJRamos/spritekiln) | Make 8-direction or side-view pixel-art animations from YAML 3D models for game engines | 254 |
| [ToxSam/open-source-3D-assets](https://github.com/ToxSam/open-source-3D-assets) | Find CC0 GLB models in a JSON registry built for asset browsers and creative tools | 193 |
| [Gamezxz/pixel-art-studio](https://github.com/Gamezxz/pixel-art-studio) | Have Claude draw pixel art by script, check its own work, and snap images to a grid | 161 |
| [francosae/maneki-vfx](https://github.com/francosae/maneki-vfx) | Describe a Godot 4 game effect in plain words and compile it to a shader | 152 |
| [huangserva/manhattan-free-roam](https://github.com/huangserva/manhattan-free-roam) | Explore a browser game of Midtown Manhattan built with Three.js and OpenStreetMap | 149 |
| [wquguru/fable52-fps-repro](https://github.com/wquguru/fable52-fps-repro) | Reproduce a one-prompt 3D FPS game with demos, prompts and cost data | 144 |
| [ZSeven-W/op-nova](https://github.com/ZSeven-W/op-nova) | Build and export 2D or 3D games, with AI agents drafting changes through CLI or MCP | 130 |
| [amirmushichge/anime-game-builder](https://github.com/amirmushichge/anime-game-builder) | Guide Codex in building playable 3D anime towns, from art direction to playtesting | 109 |
| [kevintngo/hollowcore](https://github.com/kevintngo/hollowcore) | Study a 90s Japanese sci-fi game built from one 106-word prompt with AI art and audio | 100 |
| [ryanfitzpatrickio/threejs-playground](https://github.com/ryanfitzpatrickio/threejs-playground) | Explore Three.js examples of different game genres, from city blocks to parkour | 97 |
| [kevintngo/last-lantern](https://github.com/kevintngo/last-lantern) | Study an AI-made browser game, with the full prompt included | 90 |
| [zhuyansen/awesome-3d-skills](https://github.com/zhuyansen/awesome-3d-skills) | Find security-graded MCP servers and agent skills for 3D work in Blender, Unity or CAD | 83 |
| [lucemia/game-dna](https://github.com/lucemia/game-dna) | Hand your coding agent browser-game elements like hit-stop, screen shake and card systems | 67 |
| [pluginagentmarketplace/custom-plugin-game-developer](https://github.com/pluginagentmarketplace/custom-plugin-game-developer) | Get game-dev skills for design theory, engine patterns and optimization | 66 |
| [msveshnikov/claude-game-pipeline](https://github.com/msveshnikov/claude-game-pipeline) | Turn concept art into Godot 4 3D games through Blender Python, using Claude Code | 62 |
| [Return7-T/whisperwood-travelers](https://github.com/Return7-T/whisperwood-travelers) | Study an HD-2D pixel RPG in Godot with town exploration and turn-based combat | 62 |
| [iamnbutler/world-kit](https://github.com/iamnbutler/world-kit) | Build top-down pixel-art towns from 1,143 modular 3D parts and a town generator | 60 |
| [lovisdotio/low-sun](https://github.com/lovisdotio/low-sun) | Study a browser driving and crash game built in raw WebGL2 without an engine | 56 |
| [cayden970207/pixel-water-and-25d-layers](https://github.com/cayden970207/pixel-water-and-25d-layers) | Add pixel water, walkable areas and 2.5D depth to Godot 4 or web canvas scenes | 39 |
| [Amir-BK/FangEngine](https://github.com/Amir-BK/FangEngine) | Explore a small Rattle game engine with software and Vulkan rendering | 22 |
| [avenoxai/subway-game](https://github.com/avenoxai/subway-game) | Study deterministic replay through a two-lap Three.js hoverboard time trial | 21 |
| [kevintngo/starglade](https://github.com/kevintngo/starglade) | Play and study a sci-fi pixel-art 1v1 MOBA that runs in the browser | 13 |
| [luccacerfz/code-built-character-skill](https://github.com/luccacerfz/code-built-character-skill) | Build a rigged, animated 3D game character entirely in code for Blender, three.js or Unity | 11 |
| [ycz15262746/Surface-Fleck-Rendering](https://github.com/ycz15262746/Surface-Fleck-Rendering) | Pin pixels to rigged 3D surfaces so 3D-to-pixel rendering stops flickering when rotating | 11 |
| [SamG-Coder/RattleSnake](https://github.com/SamG-Coder/RattleSnake) | Build desktop games on a modular engine written in Rattle, with Vulkan rendering | 10 |
| [kevintngo/game-dev-guide](https://github.com/kevintngo/game-dev-guide) | Learn 42 game dev concepts through 3D demos and pasteable prompts | 9 |
| [gokayfem/hanamori](https://github.com/gokayfem/hanamori) | Study a WebGL 2 shrine defense game with six stages, ten shader styles and touch controls | 5 |
| [0xCodez/highwater](https://github.com/0xCodez/highwater) | Play and study a Three.js browser adventure with horseback travel and companions | 3 |
| [Kayshen-X/ember-forge-codex](https://github.com/Kayshen-X/ember-forge-codex) | Prototype and test Godot 4 action games with a local workbench and six Codex skills | 3 |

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

### Candidates (radar, Mon/Wed/Fri)

A scheduled agent (public version of its rules in [`docs/weekly-scout.md`](docs/weekly-scout.md)) scouts Mon/Wed/Fri around 09:00 PT and appends proposals to the vault file `01-Projects/Repodex/Candidates/YYYY-Www.md` as `- [ ] https://github.com/owner/repo — note` lines. At 10:00 PT `scripts/review-candidates.sh` has the local Claude Code CLI check only the lines it has not reviewed yet and logs new/kept/dropped counts. Only lines ticked `- [x]` by the curator enter the catalog, at the next daily update. `data/candidates.yaml` is the older hook and is not read.

### Daily update

`scripts/update.sh` runs every step above, then the tests; with `--push` it also deploys with wrangler and commits (and pushes when a remote exists). `--push` refuses to run unless the checkout is on `main` with no uncommitted code changes (data and README are its own output). It writes `data/last-run.json`. `npm run update` runs it without deploying.

`scripts/health-check.sh` alerts (macOS notification + a line in the vault's `Candidates/radar-log.md`) when `repos.json` is more than 36 hours old or `/mcp` does not list its tools.

### Scheduled jobs (Mac, Pacific time)

| Job | When | Runs |
|---|---|---|
| `com.therepodex.update` | daily 07:30 | `update.sh --push`, then `health-check.sh` |
| `com.therepodex.playbook-snapshot` | Mon/Wed/Fri 08:45 | `snapshot-playbooks.sh pre` (local git history of the curator's private playbook notes) |
| `com.therepodex.review` | Mon/Wed/Fri 10:00 | `review-candidates.sh`, `snapshot-playbooks.sh post`, `health-check.sh` |

The jobs run from a dedicated clone, `~/.local/share/therepodex/repo` (outside `~/Documents`, see below), kept on `main` (each job starts with `git pull --ff-only`), so a feature branch or uncommitted work in your everyday checkout is never built, committed or deployed. One-time setup, then install or reload:

```bash
git clone https://github.com/beizhangnina/therepodex.git ~/.local/share/therepodex/repo
cp .env ~/.local/share/therepodex/repo/ && (cd ~/.local/share/therepodex/repo && npm ci)
for j in update review playbook-snapshot; do
  cp ~/.local/share/therepodex/repo/scripts/com.therepodex.$j.plist ~/Library/LaunchAgents/
  launchctl bootout gui/$(id -u)/com.therepodex.$j 2>/dev/null
  launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.therepodex.$j.plist
done
```

The jobs read the vault under `~/Documents`, which macOS blocks for background jobs ("Operation not permitted") until `/bin/bash` has Full Disk Access (System Settings → Privacy & Security → Full Disk Access). Keep the clone itself outside `~/Documents`: when the script files live there, `node` started from them is still refused even with that access. Logs: `/tmp/therepodex-*.log`.

### Agent access

The Worker (`worker/`) adds, with no auth and a 120 requests/minute/IP limit:

- `/mcp`: remote MCP server (streamable HTTP). Tools: `search_repos`, `top_in_category`, `get_repo`, `whats_new`, `list_use_cases`, `get_use_case`, `list_playbooks`, `get_playbook`. Playbook text is read from the same `playbooks/<category>/<slug>.md` files the pages are built from.
- `/api/search?q=&category=&limit=`: the same search as JSON.
- `/install`: `curl -fsSL https://therepodex.com/install | sh` adds the MCP server and skill to Claude Code, and the MCP server plus an `~/.codex/AGENTS.md` rule to Codex. `| sh -s -- --uninstall` removes them.
- `/skill/SKILL.md`: the Repodex agent skill.

### Tests

`npm test` runs the parser against `data/fixtures/vault/` (real line formats, see `data/fixtures/vault-lines.md`), the row rules, the site build, and the search/MCP query functions.
