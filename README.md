# TheRepodex

A hand-picked index of open-source GitHub repos worth building with, sorted into **GTM, Design, Build, Video** (includes audio) and **Game**. Each repo has a one-line note on what it helps you do. Stars refresh daily; archived repos and repos with no commits in 12 months are dropped.

**Site:** https://therepodex.com · **For agents:** [`/llms.txt`](https://therepodex.com/llms.txt) · [`/repos.json`](https://therepodex.com/repos.json) · MCP `https://therepodex.com/mcp`

## Use it from your agent

```bash
curl -fsSL https://therepodex.com/install | sh
```

Adds the Repodex MCP server and skill to Claude Code, and the MCP server plus a short rule to Codex. No key, free. For Claude Code you can install the plugin instead:

```
/plugin marketplace add beizhangnina/therepodex
/plugin install repodex@therepodex
```

Cursor, Claude Desktop and other MCP clients: add `https://therepodex.com/mcp` as a remote (streamable HTTP) server. Tools: `search_repos`, `top_in_category`, `get_repo`, `whats_new`.

## The list

This list is generated from the catalog every day. One-liners stay in the language they were written in.

<!-- catalog:start -->

402 repos, updated 2026-12-05. Browse and search at https://therepodex.com.

[GTM](#gtm) (80) · [Design](#design) (52) · [Build](#build) (94) · [Video](#video) (129) · [Game](#game) (47)

### GTM

| Repo | What it helps you do | Stars |
|---|---|---:|
| [morluto/rea](https://github.com/morluto/rea) | 从应用行为到原生二进制，逆向分析任意软件 | 489,739 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Tune AI coding agents with skills, memory and security checks for Claude Code, Codex and Cursor | 316,677 |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Run an open-source AI agent that grows with you over time | 268,401 |
| [yt-dlp/yt-dlp](https://github.com/yt-dlp/yt-dlp) | Download audio and video from the command line, e.g. to pull B-roll | 212,961 |
| [stablyai/orca](https://github.com/stablyai/orca) | Run a fleet of coding bots on your own Claude Code, Codex or Grok subscription | 156,832 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | Give AI coding agents a set of production-grade engineering skills | 122,707 |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 让 AI agent 用一个命令行搜索读取多个社交平台 | 117,242 |
| [supabase/supabase](https://github.com/supabase/supabase) | Get a dedicated Postgres database for web, mobile and AI apps | 115,869 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Test and automate Chromium, Firefox and WebKit with one API | 101,816 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Find Claude skills to plug into a code review or other Claude workflow | 81,017 |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | Drive AI coding assistants with spec-driven development | 76,440 |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 用 Skill 做增长拆解、文案、SEO 和转化优化 | 64,403 |
| [sansan0/TrendRadar](https://github.com/sansan0/TrendRadar) | Monitor trending topics and RSS feeds, with AI briefs pushed to your phone | 64,085 |
| [JustVugg/colibri](https://github.com/JustVugg/colibri) | Run frontier MoE models locally, splitting experts across GPU, RAM and NVMe | 54,773 |
| [lukasz-madon/awesome-remote-job](https://github.com/lukasz-madon/awesome-remote-job) | Find remote jobs and resources in one curated list | 51,547 |
| [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat) | Self-host one chat platform for many AI models, with agents, MCP and artifacts | 47,849 |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | Install and manage agent skills from the command line with npx | 42,400 |
| [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | Drop ready-made rules into Cursor to guide AI coding for your stack | 41,206 |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Add plugins for knowledge work in Claude Cowork | 37,611 |
| [cockroachdb/cockroach](https://github.com/cockroachdb/cockroach) | Run a distributed SQL database built for high availability and easy scaling | 32,658 |
| [every-app/open-seo](https://github.com/every-app/open-seo) | 自托管做关键词研究、排名跟踪和外链分析 | 29,665 |
| [yikart/AiToEarn](https://github.com/yikart/AiToEarn) | Use AI to produce content and turn it into income | 29,046 |
| [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) | 做小红书图文卡片的一套 agent 技能 | 28,224 |
| [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | 把多个信息源汇成每日中英文新闻简报 | 15,680 |
| [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | Strip 20+ AI-slop patterns from any piece of writing | 14,017 |
| [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | Audit a website for AI search visibility and SEO inside Claude Code | 12,129 |
| [langchain-ai/open-swe](https://github.com/langchain-ai/open-swe) | Run an open-source asynchronous coding agent on software engineering tasks | 11,281 |
| [kunchenguid/lavish-axi](https://github.com/kunchenguid/lavish-axi) | 编辑和审阅 HTML 产物 | 4,715 |
| [yaojingang/GEOFlow](https://github.com/yaojingang/GEOFlow) | Produce GEO content and publish it across multiple sites with AI quality checks | 4,257 |
| [eracle/OpenOutreach](https://github.com/eracle/OpenOutreach) | 描述产品，找到匹配的 B2B 客户并发邮件触达 | 3,946 |
| [yaojingang/yao-open-prompts](https://github.com/yaojingang/yao-open-prompts) | Pick from a bilingual prompt library for work, learning, content and marketing | 2,998 |
| [yaojingang/yao-meta-skill](https://github.com/yaojingang/yao-meta-skill) | Build, evaluate and govern reusable agent skills so they port across tools | 2,743 |
| [Xiangyu-CAS/xiaohongshu-ops-skill](https://github.com/Xiangyu-CAS/xiaohongshu-ops-skill) | 让 Agent 做小红书运营：选题、拆爆款、创作、复盘 | 2,668 |
| [noamseg/interview-coach-skill](https://github.com/noamseg/interview-coach-skill) | Practice job interviews with an AI coach you download and run from GitHub | 2,612 |
| [openai/openai-apps-sdk-examples](https://github.com/openai/openai-apps-sdk-examples) | Start building an app on the Apps SDK from working examples | 2,409 |
| [Illyism/seo-skills](https://github.com/Illyism/seo-skills) | Run technical SEO audits, SERP workflows and GEO from Claude Code and other agents | 2,319 |
| [ai-evals-course/evals-skills](https://github.com/ai-evals-course/evals-skills) | Build product-specific AI evals with a coding agent, from error discovery to judge prompts | 1,887 |
| [elvisun/newsjack](https://github.com/elvisun/newsjack) | 给 agent 装上公关团队的一整套 skill | 1,745 |
| [RSamaium/RPG-JS](https://github.com/RSamaium/RPG-JS) | 用 TypeScript 在浏览器里搭建 RPG 或 MMORPG 游戏 | 1,724 |
| [ziguishian/xhs-visual-director-skill](https://github.com/ziguishian/xhs-visual-director-skill) | 规划小红书图文：选风格、逐页视觉方案、出图提示词 | 1,624 |
| [petergyang/human-review](https://github.com/petergyang/human-review) | Edit HTML and Markdown, comment like a Google Doc, and send feedback to your AI agent | 1,491 |
| [cheeaun/awesome-hacker-news](https://github.com/cheeaun/awesome-hacker-news) | Find apps, libraries and resources built around Hacker News | 1,444 |
| [gooseworks-ai/goose-skills](https://github.com/gooseworks-ai/goose-skills) | Run ads, social, content, lead gen, SEO and scraping from Claude Code or Codex skills | 1,382 |
| [yaojingang/yao-open-skills](https://github.com/yaojingang/yao-open-skills) | Add reusable skills for business analysis, research and document generation | 1,332 |
| [orbit-love/orbit-model](https://github.com/orbit-love/orbit-model) | Model and measure how a community grows, and segment members to engage them | 1,015 |
| [yaojingang/yao-geo-skills](https://github.com/yaojingang/yao-geo-skills) | Add reusable skills for GEO content and workflows to your agent | 941 |
| [flaqai/backlink_skills](https://github.com/flaqai/backlink_skills) | 把产品批量提交到 743 个目录站，自动获取外链 | 939 |
| [unicodef1wn/grokbot-field-notes](https://github.com/unicodef1wn/grokbot-field-notes) | Drop in agent rules, playbooks and bot roles from a 72-hour live build | 737 |
| [louisedesadeleer/clipify](https://github.com/louisedesadeleer/clipify) | Cut long videos into 9:16 social clips with face-tracking and burned-in captions | 716 |
| [amanaiproduct/personal-os](https://github.com/amanaiproduct/personal-os) | Run local agent-powered task management | 581 |
| [s87343472/backlink-pilot](https://github.com/s87343472/backlink-pilot) | 控速把产品提交到目录站和 awesome 列表，自动积累外链 | 451 |
| [UnderleveledBuilder/awesome-social-media-skills](https://github.com/UnderleveledBuilder/awesome-social-media-skills) | 为各大自媒体平台挑选写文案、做封面、定时发帖的 skill | 365 |
| [petergyang/fuck-cancer](https://github.com/petergyang/fuck-cancer) | Build a one-page care brief so caregivers can advocate for patients | 338 |
| [traversaal-ai/agents-in-action](https://github.com/traversaal-ai/agents-in-action) | Build an agent that searches Airbnb listings from one plain-language request | 318 |
| [aaron-he-zhu/seo-geo-claude-skills](https://github.com/aaron-he-zhu/seo-geo-claude-skills) | Run SEO and GEO tasks with a set of Claude agent skills | 261 |
| [petergyang/video-short](https://github.com/petergyang/video-short) | Turn a raw recording into a short video with B-roll, captions and music | 254 |
| [WomenDefiningAI/claudecode-writer](https://github.com/WomenDefiningAI/claudecode-writer) | Turn an idea into research, a long-form article and platform-specific versions | 227 |
| [yaojingang/TokHub](https://github.com/yaojingang/TokHub) | 监控 AI API 中转站健康，并自托管 OpenAI 兼容网关 | 212 |
| [Affitor/open-affiliate](https://github.com/Affitor/open-affiliate) | Look up affiliate programs in an open registry built for developers and AI agents | 135 |
| [real-simple-labs/parker-brain](https://github.com/real-simple-labs/parker-brain) | 获取创意策略课程配套的技能、swipe 和提示词系统 | 116 |
| [every-app/seo-party-skills](https://github.com/every-app/seo-party-skills) | 拆解任意网站的 SEO 和 AI 回答打法 | 102 |
| [chuwu57/Chuwu-PR-OS](https://github.com/chuwu57/Chuwu-PR-OS) | 用 14 项公关与研究 Skill，基于真实材料做有证据的判断 | 98 |
| [yaojingang/yao-open-tools](https://github.com/yaojingang/yao-open-tools) | 本地优先的小工具：AI 编码、网页截图、视频转写、磁盘分析 | 90 |
| [chainepic/gsc-bing-yandex-dashboard](https://github.com/chainepic/gsc-bing-yandex-dashboard) | 自建面板，集中查看 Google、Bing、Yandex 的站长数据 | 87 |
| [matteotitta/repo-structure-in-house](https://github.com/matteotitta/repo-structure-in-house) | Set up a folder layout so Claude Code reads your company context when writing | 74 |
| [timscheuerai/linkedin-funnel](https://github.com/timscheuerai/linkedin-funnel) | Run LinkedIn content, engagement and DM conversion with Claude skills | 74 |
| [real-simple-labs/ai-creative-strategist-blueprint-ii](https://github.com/real-simple-labs/ai-creative-strategist-blueprint-ii) | 查阅 AI 创意策略课程的转录、录像、幻灯片和资料 | 70 |
| [BeatAPI/BeatGEO](https://github.com/BeatAPI/BeatGEO) | 监测品牌在 AI 回答里的提及，并查爬虫能否访问 | 63 |
| [matteotitta/genesys-skills](https://github.com/matteotitta/genesys-skills) | Build marketing context and plan content with 24 Claude Code skills for B2B SaaS | 58 |
| [tolgaergin/awesome-london](https://github.com/tolgaergin/awesome-london) | Find curated links for UK-based contractors | 52 |
| [AdityaUmale/rea-brand](https://github.com/AdityaUmale/rea-brand) | 拆解任意创作者的个人品牌增长打法，给出 10 个可抄的动作 | 29 |
| [refined-so/awesome-backlinks](https://github.com/refined-so/awesome-backlinks) | 查找 60+ 个免费和付费的外链站点来提升 DA | 25 |
| [KylonAI/self-driving-growth](https://github.com/KylonAI/self-driving-growth) | 用 Skills 跑通增长流程，Agent 起草、人来审批 | 22 |
| [jimmyslagle/skill-builder](https://github.com/jimmyslagle/skill-builder) | 为 Claude Code 和 Codex 构建新的 skill | 15 |
| [freckle-io/deal-closed-analysis-skill](https://github.com/freckle-io/deal-closed-analysis-skill) | Analyse CRM data for closed-won deal patterns to sharpen your ICP | 9 |
| [real-simple-labs/parker-agent-skills](https://github.com/real-simple-labs/parker-agent-skills) | 用 Agent 技能做营销调研、广告分析、客户洞察和创意策略 | 5 |
| [DJSaunders1997/GPTeasers](https://github.com/DJSaunders1997/GPTeasers) | Play quizzes generated by ChatGPT in an app | 2 |
| [R4ph-t/handzon](https://github.com/R4ph-t/handzon) | Browse a repo mentioned in a note about sparkle icons in AI commits | 2 |
| [dr-mushtaq/Awesome-Job-Search-Resources](https://github.com/dr-mushtaq/Awesome-Job-Search-Resources) | Track job applications, deadlines and statuses in one place | 1 |
| [seshankbagavath/StructuralFailureAnalysis](https://github.com/seshankbagavath/StructuralFailureAnalysis) | Analyze construction and existing structures for chance of failure | 0 |

### Design

| Repo | What it helps you do | Stars |
|---|---|---:|
| [anthropics/skills](https://github.com/anthropics/skills) | Agent Skills 官方仓库，给 Claude 装现成技能 | 204,472 |
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 挑选品牌设计系统的 DESIGN.md，让编码 agent 生成风格一致的界面 | 133,675 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 给编码 agent 一套设计词汇，把控界面质感并查出 AI 味 | 122,143 |
| [nexu-io/open-design](https://github.com/nexu-io/open-design) | 在本地协作工作区里和 AI agent 一起做原型、网站、演示文稿和视频 | 111,082 |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | 用自然语言描述生成可交互的架构图 | 103,420 |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Style interfaces quickly with utility classes in a CSS framework | 99,141 |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 把长文和复杂流程变成好看的 HTML/SVG 图表 | 79,256 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 打磨界面的交互和动效细节，给设计师和工程师用 | 62,806 |
| [tldraw/tldraw](https://github.com/tldraw/tldraw) | 在 React 应用里嵌入无限画布 | 51,729 |
| [chenglou/pretext](https://github.com/chenglou/pretext) | 快速、准确地测量和排版文字 | 51,132 |
| [luongnv89/claude-howto](https://github.com/luongnv89/claude-howto) | Learn Claude Code through visual examples and copy-paste templates | 47,824 |
| [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | 用 AI 编程 agent 一条命令克隆一个网站 | 40,631 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 给 agent 装上 Vercel 官方的界面检查清单等技能 | 35,462 |
| [meta/astryx](https://github.com/meta/astryx) | 用 CLI 和 MCP 让 agent 直接调用设计系统组件 | 34,949 |
| [hypit-ai/hypit](https://github.com/hypit-ai/hypit) | Clone a viral video with AI agents and ship 100 variants in one command | 32,416 |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | 把品牌视觉风格写给 agent 看的格式 | 29,489 |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | 给项目配开源 SVG 图标，风格统一 | 26,286 |
| [heydamir/unslop](https://github.com/heydamir/unslop) | 把有 AI 味的界面改成像样的设计 | 26,253 |
| [danielgatis/rembg](https://github.com/danielgatis/rembg) | 一行代码去掉图片背景 | 25,958 |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | 复制粘贴动效组件，快速做出界面 | 23,966 |
| [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) | 给 Claude Code / Cursor 装上落地页设计 skill，从结构到文案 | 17,235 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 用提示词直接让 agent 出 UI 页面 | 16,531 |
| [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | 把 Figma 布局喂给 agent 做界面 | 16,384 |
| [pollen-robotics/microduck](https://github.com/pollen-robotics/microduck) | 搭建一只微型双足鸭子机器人 | 14,291 |
| [patch-gg/pixelfx](https://github.com/patch-gg/pixelfx) | 用 244 种代码像素特效做游戏，附 Claude Code Skill | 11,230 |
| [makecindy/cindy](https://github.com/makecindy/cindy) | 开箱即用的开源 AI Agent，想到就能做到 | 10,994 |
| [yang0/handraw-style](https://github.com/yang0/handraw-style) | 按编号挑手绘风格，用双语提示词生成图 | 8,548 |
| [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | 为 React 项目快速装上 150+ 个动效组件 | 7,860 |
| [superdesigndev/superdesign](https://github.com/superdesigndev/superdesign) | 用自然语言在 IDE 里生成 UI 原型、组件与线框图 | 7,669 |
| [MengTo/threeui](https://github.com/MengTo/threeui) | 浏览可在线交互的落地页 UI 组件目录 | 7,617 |
| [shader-effects-inc/shaders](https://github.com/shader-effects-inc/shaders) | 给落地页挑 shader 特效，附给 Claude/Codex 的取用 prompt | 6,131 |
| [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | 打磨界面交互和细节，让 AI 做的网页用起来更顺手 | 4,464 |
| [benjitaylor/skills](https://github.com/benjitaylor/skills) | 让 agent 做出更克制的假 UI 静帧、动效和 bento | 4,450 |
| [plannotator/effective-html](https://github.com/plannotator/effective-html) | 生成可直接用的 HTML 线框图、交互原型和方案图 | 4,381 |
| [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 让 AI Agent 探索多个 UI 方向，并对照真实截图修改 | 4,275 |
| [achimala/dream-loop](https://github.com/achimala/dream-loop) | Make 3D visuals for demos with Blender, image generation and a critic agent | 2,655 |
| [deeplethe/solid-glass](https://github.com/deeplethe/solid-glass) | 给 AI 应用搭质感拟物的界面设计系统 | 2,256 |
| [adobe/leonardo](https://github.com/adobe/leonardo) | 按目标对比度生成配色 | 2,211 |
| [VaneAi888/vane-gpt-image-skills](https://github.com/VaneAi888/vane-gpt-image-skills) | 用 99 种风格把照片做成 GPT Image 封面 | 1,787 |
| [kubai087/kubai-icons](https://github.com/kubai087/kubai-icons) | 生成风格统一的动态图标，含可用于 React、Vue 的图标库 | 1,753 |
| [LunarXuan/image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse) | 把参考图反推成中英文生图提示词和负面词 | 1,303 |
| [Moh4696/inkworks-skill](https://github.com/Moh4696/inkworks-skill) | 让 Agent 做出可旋转的 3D 原理图页面 | 863 |
| [sleepy-zone/ai-ref-library-cn](https://github.com/sleepy-zone/ai-ref-library-cn) | 用中文检索 AI 作图参考素材：脸、姿势、服装 | 817 |
| [scrolltide/ai-studio-skill](https://github.com/scrolltide/ai-studio-skill) | 做滚动驱动的网页：滚动影片、视差分层、自绘路径 | 605 |
| [elayadesign/redesign-skill](https://github.com/elayadesign/redesign-skill) | 升级已有网站的设计，诊断通用模板感并改掉 | 584 |
| [Nyxera0x/blueprint](https://github.com/Nyxera0x/blueprint) | 把手绘草图或户型图变成 Blender 里的 3D 房子 | 398 |
| [sleepy-zone/char-db-cn](https://github.com/sleepy-zone/char-db-cn) | 用中文检索二次元角色的发型、服装与姿势并组装换装 | 386 |
| [neonwatty/logo-designer-skill](https://github.com/neonwatty/logo-designer-skill) | Create and refine SVG logos through guided exploration and iteration with an agent | 219 |
| [ektogamat/threejs-conference](https://github.com/ektogamat/threejs-conference) | 参考一个 WebGPU 赛博朋克雨巷 3D 网站的做法 | 198 |
| [albertirgi/replica](https://github.com/albertirgi/replica) | Rebuild a UI from a site, screenshot or recording and score the clone | 144 |
| [MengTo/sublevel-studio](https://github.com/MengTo/sublevel-studio) | 用单文件 Three.js 做京都主题互动作品集站 | 72 |
| [MengTo/seijaku](https://github.com/MengTo/seijaku) | 用 Three.js 做滚动式房屋虚拟参观落地页 | 51 |

### Build

| Repo | What it helps you do | Stars |
|---|---|---:|
| [openclaw/openclaw](https://github.com/openclaw/openclaw) | 跨平台运行的 AI Agent / 助手框架 | 395,662 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | 开工前让 AI 逐条拷问需求的工程技能集 | 339,723 |
| [obra/superpowers](https://github.com/obra/superpowers) | Give coding agents a skills framework and development methodology | 332,919 |
| [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 用一份 CLAUDE.md 约束 Claude Code，避开 Karpathy 总结的 LLM 编码坑 | 238,593 |
| [microsoft/markitdown](https://github.com/microsoft/markitdown) | Convert files and office documents to Markdown with Python | 199,832 |
| [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | 在一个桌面应用里管理 Claude Code、Codex 等工具 | 159,220 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 给 AI 加上设计知识，做出专业的多平台 UI/UX | 158,847 |
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | Run an agentic coding assistant in your terminal for code tasks and git workflows | 158,146 |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 让 Claude Code 写的代码可审查、可测试、可放心合并 | 142,536 |
| [earendil-works/pi](https://github.com/earendil-works/pi) | 搭建 AI agent：统一 LLM 接口、agent 循环、终端界面和编码 CLI | 125,650 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Capture agent 会话并压缩，在后续会话中注入相关上下文 | 121,777 |
| [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | Scrape the web, from a single request to a full crawl | 108,066 |
| [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 把任意代码库变成可探索、可搜索、可提问的知识图谱 | 95,493 |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 让 AI 多 agent 审计代码漏洞，并逐条复核出报告 | 82,372 |
| [usestrix/strix](https://github.com/usestrix/strix) | 用 AI 攻击运行中的应用，找出漏洞并附可复现的利用 | 79,155 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Browse a curated list of Claude Code skills, agents, status lines and plugins | 59,397 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | 让 AI agent 通过命令行自动操作浏览器 | 55,551 |
| [herdrdev/herdr](https://github.com/herdrdev/herdr) | 给编程 Agent 提供运行环境 | 54,268 |
| [VoltAgent/awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills) | 按分类浏览 5,400 多个 OpenClaw 官方注册表里的技能 | 54,111 |
| [QuantumNous/new-api](https://github.com/QuantumNous/new-api) | 自建 LLM 网关，统一多模型接口、路由和用量计费 | 53,024 |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Browse Anthropic-managed Claude Code plugins | 49,168 |
| [storytold/craft-anything](https://github.com/storytold/craft-anything) | 拆解现成网站、App 或小游戏，再由 AI 从零复刻并对比修改 | 48,754 |
| [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) | 一键生成多智能体互动课堂 | 45,766 |
| [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | 给 AI Agent 统一管理记忆、知识库和技能的上下文数据库 | 43,219 |
| [gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app) | Schedule and publish social media posts, with agent support | 43,083 |
| [aquasecurity/trivy](https://github.com/aquasecurity/trivy) | 扫描容器、K8s、Terraform 里的漏洞依赖和高风险配置 | 40,032 |
| [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) | 把技术书 PDF 转成可按需调用的 Agent Skill | 39,717 |
| [garrytan/gbrain](https://github.com/garrytan/gbrain) | 给 agent 搭一个可持久使用的知识管理大脑 | 33,904 |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | Build web-based slide decks with a coding agent's frontend skills | 33,790 |
| [projectdiscovery/nuclei](https://github.com/projectdiscovery/nuclei) | 扫描线上应用和服务器的已知漏洞 | 33,570 |
| [FujiwaraChoki/MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2) | Automate making money online with scripted workflows | 32,665 |
| [Infisical/infisical](https://github.com/Infisical/infisical) | 管理 API key、密钥和证书的开源平台 | 31,460 |
| [milind-soni/OpenMausBot](https://github.com/milind-soni/OpenMausBot) | 用聊天界面调度本地 Claude/Codex，并给机器人一个虚拟机 | 30,663 |
| [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog) | 查 git 历史里泄露的密钥，并验证哪些仍然有效 | 29,870 |
| [firecrawl/open-lovable](https://github.com/firecrawl/open-lovable) | Clone any website and recreate it as a modern React app | 28,999 |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | 在安装前扫描 Agent 技能里的提示词注入和数据泄露 | 28,805 |
| [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) | Keep AI coding agent plans in markdown files that survive /clear and crashes | 28,366 |
| [vercel-labs/agent-desktop](https://github.com/vercel-labs/agent-desktop) | 让 Agent 通过无障碍树读取并操作桌面应用 | 28,116 |
| [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) | 从零上手 harness engineering，学 AI 编码 agent 的环境与验证 | 26,851 |
| [jub0t/Concat](https://github.com/jub0t/Concat) | 本地优先的开源视频剪辑器，可替代剪映 | 24,691 |
| [Open-Dev-Society/OpenStock](https://github.com/Open-Dev-Society/OpenStock) | 看实时股价、设提醒、查公司详情的免费看盘台 | 22,433 |
| [semgrep/semgrep](https://github.com/semgrep/semgrep) | 在 PR 里用代码式规则标出不安全的代码模式 | 18,196 |
| [GoogleCloudPlatform/generative-ai](https://github.com/GoogleCloudPlatform/generative-ai) | Sample code and notebooks for building generative AI apps with Gemini on Google Cloud | 18,034 |
| [openai/codex-security](https://github.com/openai/codex-security) | 发现、验证并修复代码里的安全漏洞 | 14,572 |
| [jo-inc/camofox-browser](https://github.com/jo-inc/camofox-browser) | 让 AI agent 用隐身浏览器绕过 Cloudflare 和反爬检测 | 12,612 |
| [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) | Audit and manage paid ads across 12 platforms from Claude Code | 11,543 |
| [Albert-Weasker/niubigeo](https://github.com/Albert-Weasker/niubigeo) | 自托管 GEO 研究，看 AI 怎么描述你的域名和竞品 | 10,529 |
| [larashero3-dotcom/lieflat-less-ai-tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone) | 检测并改写中文文本里的 AI 腔，先出报告再改 | 9,615 |
| [ranxianglei/billion-context](https://github.com/ranxianglei/billion-context) | 压缩上下文，让单个会话跑上数月、小窗口模型也够用 | 9,056 |
| [hieunc229/mailflare](https://github.com/hieunc229/mailflare) | Self-host an inbox for your custom domain, with Cloudflare, Resend or AWS SES | 8,697 |
| [HKUDS/ClawWork](https://github.com/HKUDS/ClawWork) | Put OpenClaw to work as an AI coworker that completes paid tasks | 8,562 |
| [ringhyacinth/Star-Office-UI](https://github.com/ringhyacinth/Star-Office-UI) | 把 OpenClaw 的工作状态变成像素办公室里的角色和日记 | 7,604 |
| [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | 在每个 PR 合并前做 AI 安全审查 | 7,271 |
| [EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything) | 只把最慢的 5% 热点函数改写成 Rust，并验证行为一致 | 6,506 |
| [shinyobjectz/raea](https://github.com/shinyobjectz/raea) | 让 AI 做视频、动效、3D 和游戏，用 React 和 TS 在本机 GPU 渲染 | 5,715 |
| [deepseek-ai/chat-demo](https://github.com/deepseek-ai/chat-demo) | 免代码、免服务器搭一个能边想边搜的聊天页 | 5,659 |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) | 用越狱和提示词注入自动化攻击测试你的 LLM 应用 | 5,277 |
| [VectifyAI/OpenKB](https://github.com/VectifyAI/OpenKB) | 把原始文档编译成结构化 wiki，不用向量库检索 | 5,051 |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | 检查 Agent 技能质量，对比装与不装的运行效果 | 4,811 |
| [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) | Review code for SOLID, security, performance and error-handling issues with a Claude skill | 4,006 |
| [axtonliu/axton-obsidian-visual-skills](https://github.com/axtonliu/axton-obsidian-visual-skills) | 用 Claude Code 把文字生成 Obsidian 画布和图表 | 3,700 |
| [cloudflare/kitesurf](https://github.com/cloudflare/kitesurf) | 在 Cloudflare Workers 上跑 agent 用的轻量浏览器，免 Chromium | 2,772 |
| [sumelabs/clawra](https://github.com/sumelabs/clawra) | 把 OpenClaw 变成一个陪伴型 AI 女友 | 2,361 |
| [aattaran/deepclaude](https://github.com/aattaran/deepclaude) | Run Claude Code's agent loop on DeepSeek V4 Pro, OpenRouter or other compatible backends | 2,289 |
| [trycompai/comp](https://github.com/trycompai/comp) | 用 AI 做公司合规准备，替代 Vanta 和 Drata | 2,201 |
| [A-EVO-Lab/a-evolve](https://github.com/A-EVO-Lab/a-evolve) | Study agentic evolution as a route to LLMs that keep improving themselves | 871 |
| [CommonstackAI/UncommonRoute](https://github.com/CommonstackAI/UncommonRoute) | Route LLM requests to cheaper models through a drop-in OpenAI proxy | 703 |
| [galleonlabs/hypergrok-trading-desk](https://github.com/galleonlabs/hypergrok-trading-desk) | 给 AI agent 配一套 Hyperliquid 交易研究台和技能 | 664 |
| [aiming-lab/AutoHarness](https://github.com/aiming-lab/AutoHarness) | Automate harness engineering for AI agents | 472 |
| [shawnpang/startup-founder-skills](https://github.com/shawnpang/startup-founder-skills) | Give your AI agent skills for fundraising, sales, hiring, legal and growth | 401 |
| [serenakeyitan/agent-org-chart](https://github.com/serenakeyitan/agent-org-chart) | 挑一套现成的 agent 组织架构，粘贴后拉起整个团队 | 194 |
| [cobusgreyling/grok-bot-templates](https://github.com/cobusgreyling/grok-bot-templates) | 拿现成模板搭建并粘贴到 Grok Bot 的团队与技能 | 163 |
| [YannisKiefer/grokbot-x](https://github.com/YannisKiefer/grokbot-x) | Run a Grok Bot growth agent on X that drafts posts for your approval | 86 |
| [jaredtrichard/grok-factory](https://github.com/jaredtrichard/grok-factory) | 搭建 Grok Bot 团队，分工做软件开发、调研和通用任务 | 80 |
| [mKay00/grok-bot-second-brain](https://github.com/mKay00/grok-bot-second-brain) | 为 Grok Bot 搭建个人第二大脑的整合方案 | 74 |
| [simo255/multiBot](https://github.com/simo255/multiBot) | 生成并协调基于 CLI 的 Grok Bot 队友，组建分工协作的 Bot 团队 | 72 |
| [Archive228/foreman](https://github.com/Archive228/foreman) | 管理 Grok Bot 团队的运行框架，不许瞎猜 | 68 |
| [tiagovilasboas/grok-bot-architecture](https://github.com/tiagovilasboas/grok-bot-architecture) | 搭建带人工审核环节的多智能体 Bot 团队架构 | 68 |
| [HAEGONG/grok-bot-profiles](https://github.com/HAEGONG/grok-bot-profiles) | 配置 Grok Bot 团队，分工拆成规格、实现和验证角色 | 65 |
| [MrBekoX/root-agent-skill-framework](https://github.com/MrBekoX/root-agent-skill-framework) | 按需求估算团队规模，创建 Grok Bot 并交给组长管理 | 55 |
| [mandarwagh9/botroster](https://github.com/mandarwagh9/botroster) | 用开源方案搭一支 Grok Bot 团队，替代 Grok Bot 等 | 52 |
| [function1st/PhoneZero](https://github.com/function1st/PhoneZero) | 用语音在 Grok Bot 和 Cursor 里下达任务 | 49 |
| [cruzedevelopment/use-ui-libraries](https://github.com/cruzedevelopment/use-ui-libraries) | 让 Claude 写前端时先复用现成组件库 | 46 |
| [jeremybrasher/grokbot-skills](https://github.com/jeremybrasher/grokbot-skills) | 给 Grok Bot 用的一套技能集合，来自 awesome-claude-skills | 41 |
| [steve228uk/grok-bot-shopping](https://github.com/steve228uk/grok-bot-shopping) | 给 Grok Bot 装上购物技能：商家结账、折扣测试、Stripe 支付 | 38 |
| [mr-kelly/mato](https://github.com/mr-kelly/mato) | 在一个终端里同时管理多个 Agent | 32 |
| [mykemueller1-ctrl/grok-bot-restaurant-scout](https://github.com/mykemueller1-ctrl/grok-bot-restaurant-scout) | 找热门美食创作者、起草带货视频并同步 TikTok Shop 商品库 | 32 |
| [Luca-Blight/thin-grok-bot-deep-work-on-cli](https://github.com/Luca-Blight/thin-grok-bot-deep-work-on-cli) | Keep a Grok Bot thin and hand deep work to Cursor CLI or grok CLI | 31 |
| [shawnyeager/unlist](https://github.com/shawnyeager/unlist) | 用 Grok Bot 把你的名字从人员搜索网站撤下来 | 31 |
| [dimpurr/grok-bot-gateway](https://github.com/dimpurr/grok-bot-gateway) | 把外部渠道的消息接入 Grok Bot，并自选回传路径 | 29 |
| [ShuhangGe/grokbot-queue](https://github.com/ShuhangGe/grokbot-queue) | 在云端并行跑多个 Cursor Grok Bot 任务，不占本机内存 | 29 |
| [wquguru/cine-director](https://github.com/wquguru/cine-director) | 把视频 Agent 的创意流程固化成 Skill：参考图、表演、角色卡 | 20 |
| [zuocharles/openclaw-aws-secure-deploy](https://github.com/zuocharles/openclaw-aws-secure-deploy) | 在 AWS EC2 上安全部署 OpenClaw，附加固脚本 | 5 |
| [LeoHChen/LeoSnap](https://github.com/LeoHChen/LeoSnap) | 整页截图存成 PNG，或存成文字可选可搜的 PDF | 1 |

### Video

| Repo | What it helps you do | Stars |
|---|---|---:|
| [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI) | 用节点图界面在本地跑扩散模型，生成图片和视频 | 149,987 |
| [harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo) | 输入主题或关键词，一键生成高清短视频 | 147,585 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Give coding agents art direction and a browser check so pages look less generic | 125,674 |
| [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 本地克隆音色、给视频配音、听写和做有声书 | 123,054 |
| [mrdoob/three.js](https://github.com/mrdoob/three.js) | 用 JavaScript 在网页里做 3D 场景 | 120,315 |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | Write HTML and render it to MP4 video, driven by Claude Code or Codex agents | 95,939 |
| [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) | 把 AI 编程助手变成视频制作系统 | 85,593 |
| [obsproject/obs-studio](https://github.com/obsproject/obs-studio) | 直播推流和屏幕录制的免费开源软件 | 80,519 |
| [remotion-dev/remotion](https://github.com/remotion-dev/remotion) | 用 React 以代码方式制作视频 | 77,683 |
| [juliangarnier/anime](https://github.com/juliangarnier/anime) | Animate DOM elements, SVG and CSS properties with a lightweight JavaScript engine | 75,510 |
| [FFmpeg/FFmpeg](https://github.com/FFmpeg/FFmpeg) | 转码、剪辑和处理音视频文件 | 68,906 |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 给 AI 写的界面去掉模板味，用于 Claude Code、Cursor、Codex 的设计 Skill | 66,960 |
| [pixijs/pixijs](https://github.com/pixijs/pixijs) | 用 GPU 加速的 2D 渲染做网页动画和画面 | 49,029 |
| [mifi/lossless-cut](https://github.com/mifi/lossless-cut) | 无损剪切视频和音频，不重新编码 | 46,724 |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | 用 Python 代码制作数学动画 | 43,476 |
| [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | 用任意大模型控制 Blender 3D | 37,286 |
| [motiondivision/motion](https://github.com/motiondivision/motion) | 给 React 和 JavaScript 网页添加动画 | 36,095 |
| [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | 用 React 组件写 three.js 3D 场景 | 34,147 |
| [fishaudio/fish-speech](https://github.com/fishaudio/fish-speech) | 配音：把文字合成自然语音，开源 TTS | 34,018 |
| [greensock/GSAP](https://github.com/greensock/GSAP) | Animate anything JavaScript can touch with a free, high-performance animation library | 31,822 |
| [ATH-MaaS/Pixelle-Video](https://github.com/ATH-MaaS/Pixelle-Video) | 全自动生成 AI 短视频 | 30,713 |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | 把真实机器和复杂系统做成可交互的等轴测 SVG 插图 | 30,449 |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | 用 CTranslate2 加速 Whisper，把语音转写成字幕文本 | 27,232 |
| [m-bain/whisperX](https://github.com/m-bain/whisperX) | 语音转文字，带逐词时间戳和说话人区分 | 26,500 |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Make editable cinematic product promo videos with shot recipes, beat sync and sound | 24,911 |
| [QwenAudio/CosyVoice](https://github.com/QwenAudio/CosyVoice) | 做多语种语音生成，覆盖推理、训练和部署 | 24,637 |
| [HBAI-Ltd/Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) | 用剧本、分镜和无限画布做 AI 短剧与漫剧 | 23,702 |
| [blender/blender](https://github.com/blender/blender) | Blender 官方镜像，开源 3D 创作套件 | 23,056 |
| [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | 用代码写动画，把想法可视化 | 20,753 |
| [KlingAIResearch/LivePortrait](https://github.com/KlingAIResearch/LivePortrait) | 让人像照片动起来，用于 AI 视频的人物动画 | 19,677 |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 教 agent 写 GSAP 缓动和时间线 | 19,548 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | 用开源大规模视频生成模型做 AI 视频的画面生成 | 19,205 |
| [nexu-io/openmotion](https://github.com/nexu-io/openmotion) | 把参考视频变成可编辑的动态图形，并导出 MP4 发到各平台 | 18,774 |
| [dreammis/social-auto-upload](https://github.com/dreammis/social-auto-upload) | 把视频自动上传到抖音、小红书、视频号等多个平台 | 17,256 |
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 浏览 Opus 5.5 做的动画视频案例和对应提示词 | 17,181 |
| [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | 逆向爆款视频，判断是实拍、AI 生成还是代码做的 | 16,279 |
| [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills) | 一组做网页设计、动效视频和图像生成的 Skill | 16,255 |
| [alphacep/vosk-api](https://github.com/alphacep/vosk-api) | 离线语音识别，可做字幕 | 15,310 |
| [konvajs/konva](https://github.com/konvajs/konva) | 在 HTML5 Canvas 上做交互图形、拖拽、动画和导出 | 15,097 |
| [krillinai/OpenCreator](https://github.com/krillinai/OpenCreator) | 把视频配音、翻译成 120 多种语言 | 14,720 |
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 给编程 Agent 一个本地剪辑师，剪辑、字幕、转竖屏、导出 | 14,322 |
| [HKUDS/ViMax](https://github.com/HKUDS/ViMax) | Generate a video end to end with agents acting as screenwriter, director and producer | 13,111 |
| [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) | 生成 AI 视频画面，AI 视频流程里的画面生成环节 | 11,601 |
| [openframeworks/openFrameworks](https://github.com/openframeworks/openFrameworks) | Build creative coding projects in C++ across platforms | 10,476 |
| [openfilm/openfilm](https://github.com/openfilm/openfilm) | 把每个镜头做成网页，让 AI 生成并拼成可剪辑的视频 | 10,340 |
| [superdesigndev/treg](https://github.com/superdesigndev/treg) | 用一个 token 调用 Seedance、Veo、Kling 等视频模型，按成片付费 | 10,335 |
| [librosa/librosa](https://github.com/librosa/librosa) | Analyze audio and music in Python | 9,574 |
| [storytold/effectcraft](https://github.com/storytold/effectcraft) | 用纯 Rust 做动态图形与视觉特效合成 | 9,549 |
| [tsparticles/tsparticles](https://github.com/tsparticles/tsparticles) | 给网页加粒子、彩纸和火花等动效背景 | 9,149 |
| [jonobr1/two.js](https://github.com/jonobr1/two.js) | 在网页上用同一套 API 绘制二维图形 | 8,843 |
| [getopenscreen/openscreen](https://github.com/getopenscreen/openscreen) | 把录屏做成专业的产品演示视频 | 8,823 |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | 给 Agent 配上 Remotion 视频制作技能 | 8,776 |
| [TMElyralab/MuseTalk](https://github.com/TMElyralab/MuseTalk) | 让人物视频的口型实时对上配音 | 7,141 |
| [Anil-matcha/AI-Youtube-Shorts-Generator](https://github.com/Anil-matcha/AI-Youtube-Shorts-Generator) | 把长视频剪成竖版 Shorts | 6,710 |
| [modelscope/FunClip](https://github.com/modelscope/FunClip) | 本地转写视频、生成字幕，并用 LLM 辅助剪辑 | 6,671 |
| [YILS-LIN/short-video-factory](https://github.com/YILS-LIN/short-video-factory) | 按提示词和素材批量生成营销短视频的桌面工具 | 6,396 |
| [WyattBlue/auto-editor](https://github.com/WyattBlue/auto-editor) | Cut silent and dull stretches out of a video automatically | 6,297 |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | 用 three.js + Remotion 做动画故事短视频，省下 AI 视频生成费 | 6,235 |
| [arjun988/blender-skills](https://github.com/arjun988/blender-skills) | 用 94 个 Blender skill 走完从白模到引擎导出 | 5,953 |
| [Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | 用 Python 和 OpenCV 自动检测视频里的镜头切换点 | 5,753 |
| [tixl3d/tixl](https://github.com/tixl3d/tixl) | Create realtime motion graphics with an open source editor | 5,220 |
| [GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft) | 用 Python 生成并导出剪映草稿，搭建自动剪辑流水线 | 5,166 |
| [cocopon/tweakpane](https://github.com/cocopon/tweakpane) | 用紧凑的图形面板实时调参数、看数值变化 | 4,838 |
| [feitangyuan/onetake](https://github.com/feitangyuan/onetake) | 用编程 agent 做一镜到底的产品发布动画 | 4,837 |
| [toyxyz/toyxyz_RGBMocap](https://github.com/toyxyz/toyxyz_RGBMocap) | 把普通视频在本地转成 3D 人形动画 | 4,691 |
| [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | Browse 15 motion design styles with their prompts and full source to copy | 4,517 |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | 让 agent 按节奏、缓动和迪士尼原则做界面动效 | 4,142 |
| [Vincentwei1021/anything2explainer](https://github.com/Vincentwei1021/anything2explainer) | Turn any topic into a narrated motion-graphics explainer video with subtitles | 3,884 |
| [patriciogonzalezvivo/lygia](https://github.com/patriciogonzalezvivo/lygia) | 在 GLSL、HLSL 等多种语言里复用 shader 函数库 | 3,556 |
| [alchaincyf/huashu-motion](https://github.com/alchaincyf/huashu-motion) | 带自动配乐的电影感产品宣传片 | 3,465 |
| [nateherkai/herk-edit-kit](https://github.com/nateherkai/herk-edit-kit) | Edit videos, reels and Shorts with Codex or Claude Code using transcript-driven cuts | 3,385 |
| [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate) | 逐帧拆解并复刻任意动画，再验证复刻效果一致 | 3,239 |
| [oil-oil/oil-motion](https://github.com/oil-oil/oil-motion) | 给网页做跟着滚动和鼠标动的动画，用于 Claude Code 和 Codex | 3,211 |
| [jliljebl/flowblade](https://github.com/jliljebl/flowblade) | 在 Linux 上剪辑视频 | 3,114 |
| [langchain-ai/social-media-agent](https://github.com/langchain-ai/social-media-agent) | 把链接变成 X 和 LinkedIn 草稿，审核后排期发布 | 3,077 |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | 给 three.js 场景加辉光、景深等后期效果 | 3,024 |
| [academa-labs/manimgx](https://github.com/academa-labs/manimgx) | 用 GPU 渲染 Manim，快速做数学动画和 3D 视频 | 3,006 |
| [D3voz/openjutsu](https://github.com/D3voz/openjutsu) | 本地给视频换人、换装、换背景 | 2,790 |
| [hydra-synth/hydra](https://github.com/hydra-synth/hydra) | Livecode networked visuals in the browser, reacting to the beat | 2,783 |
| [showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt) | 查 168 种动效参考，每种带在线预览和 AI 提示词 | 2,772 |
| [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) | Build voiceover-synced explainer videos with motion recipes and camera moves in Remotion | 2,685 |
| [hkchengrex/MMAudio](https://github.com/hkchengrex/MMAudio) | 按视频画面自动生成配套音效 | 2,364 |
| [WoYun520/gif-factory](https://github.com/WoYun520/gif-factory) | 按风格做表情包、光栅卡和动态海报的 Codex GIF Skill | 2,179 |
| [gkjohnson/three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) | Render three.js 场景的路径追踪画面，用于动效和视频制作 | 2,097 |
| [pmndrs/react-three-rapier](https://github.com/pmndrs/react-three-rapier) | 给 react-three-fiber 场景加真实物理 | 2,019 |
| [Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) | 让 AI 做的动画动得像专业动效设计师做的 | 1,993 |
| [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) | 无需素材，用 11 个 skill 做 Reels 动画 | 1,989 |
| [franciscop/ola](https://github.com/franciscop/ola) | Animate number changes smoothly with an interpolation library | 1,955 |
| [thorvg/thorvg](https://github.com/thorvg/thorvg) | 在应用里渲染 SVG 和 Lottie 矢量动画 | 1,952 |
| [pmndrs/react-postprocessing](https://github.com/pmndrs/react-postprocessing) | 给 react-three-fiber 场景加辉光、景深等后期 | 1,901 |
| [met4citizen/TalkingHead](https://github.com/met4citizen/TalkingHead) | Drive real-time lip-sync on full-body 3D avatars in JavaScript | 1,731 |
| [scenario-labs/blender-plugin](https://github.com/scenario-labs/blender-plugin) | 在 Blender 里生成 AI 图像、视频和 3D 材质 | 1,710 |
| [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | 用 TypeScript 写网页动画和补间效果 | 1,669 |
| [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | 做会走会动、有反应的手绘墨线 SVG 动画角色和场景 | 1,532 |
| [finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) | 让普通界面控件点一下就出动漫风特效 | 1,465 |
| [Alchemist0823/three.quarks](https://github.com/Alchemist0823/three.quarks) | Add particle effects and VFX to three.js scenes | 1,411 |
| [konlu/story-studio](https://github.com/konlu/story-studio) | 从选题到剪映草稿，一站式生成 AI 短视频 | 1,312 |
| [renezander030/capcut-cli](https://github.com/renezander030/capcut-cli) | 用命令行编辑剪映和 CapCut 项目：字幕、变速、音量、长视频切短 | 1,295 |
| [speridlabs/idol-sdk](https://github.com/speridlabs/idol-sdk) | Turn a single image into 3D Gaussians with an inference SDK and demo | 1,259 |
| [zhanghao123vip/ai-manju-skills](https://github.com/zhanghao123vip/ai-manju-skills) | 一句点子生成 AI 漫剧企划、剧本、分镜和视频提示词 | 1,105 |
| [DragonBones/DragonBonesJS](https://github.com/DragonBones/DragonBonesJS) | 在 JS/TS 项目里运行 DragonBones 2D 骨骼动画 | 866 |
| [polygonjs/polygonjs](https://github.com/polygonjs/polygonjs) | Build WebGL scenes in a node-based design tool | 833 |
| [petergyang/video-explainer](https://github.com/petergyang/video-explainer) | 一句话把主题、文档或网址做成带旁白字幕的讲解视频 | 779 |
| [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills) | 让 Agent 用代码做 3D 场景和滚动动画网页 | 672 |
| [threerocks/article2media](https://github.com/threerocks/article2media) | 把文章或视频做成小红书图文、长图和口播短视频 | 618 |
| [Signalsmith-Audio/signalsmith-stretch](https://github.com/Signalsmith-Audio/signalsmith-stretch) | Shift pitch and stretch time in audio from C++ | 610 |
| [imraywang/ray-sticker-shop](https://github.com/imraywang/ray-sticker-shop) | 把一张照片或角色图做成形象一致的动态表情包和微信投稿素材 | 547 |
| [N8python/n8ao](https://github.com/N8python/n8ao) | Add SSAO ambient occlusion to 3D scenes with stable frames and artist controls | 529 |
| [elemaudio/elementary](https://github.com/elemaudio/elementary) | 用 JavaScript 写数字音频信号处理 | 526 |
| [kyy-logs/code-review-gate-skill](https://github.com/kyy-logs/code-review-gate-skill) | 做可审计的代码审查，四路探针加 JSON 合并闸门 | 523 |
| [duyunzhoudyz/dyz-med-paper-skills](https://github.com/duyunzhoudyz/dyz-med-paper-skills) | 辅助医学论文写作：文献检索、统计、选刊投稿到修回 | 504 |
| [blotato/contentskills](https://github.com/blotato/contentskills) | 用 AI Skill 做视频、剪辑、配特效，并发到社交平台 | 498 |
| [geekjourneyx/hyperframes-motion-director](https://github.com/geekjourneyx/hyperframes-motion-director) | 把文章、产品或网站做成中文动效宣传片 | 486 |
| [sirioberati/ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) | 用 three.js 写运镜参考片，给 Seedance 套用 137 套电影级机位 | 463 |
| [tkarabela/pysubs2](https://github.com/tkarabela/pysubs2) | 用 Python 编辑和转换字幕文件 | 460 |
| [NatronGitHub/openfx-misc](https://github.com/NatronGitHub/openfx-misc) | Add miscellaneous OpenFX effect plugins to compositing and video apps | 348 |
| [drost-ai/tinker-ai-skill](https://github.com/drost-ai/tinker-ai-skill) | 把 Claude Code 会话变成微调数据，训练 LoRA 或导出 GGUF | 340 |
| [aronhy/marketing-skill-hub](https://github.com/aronhy/marketing-skill-hub) | 用 skill 做出海营销：投放、广告文案、开发信 | 281 |
| [YeJe-cpu/easy-jianying](https://github.com/YeJe-cpu/easy-jianying) | 让 AI 生成可编辑的剪映草稿，再在剪映里接着改 | 238 |
| [wenshui330/jy-draftc](https://github.com/wenshui330/jy-draftc) | 批量处理剪映草稿：加解密、版本升降级、无头导出 | 202 |
| [motiondivision/ai-kit](https://github.com/motiondivision/ai-kit) | 在 Cursor 里做弹簧动效并检查动效效果 | 159 |
| [givemotion/givemotion](https://github.com/givemotion/givemotion) | 给 agent 用的 HTML 转视频工作流，渲染 MP4 | 124 |
| [zmskill/zmcutskill](https://github.com/zmskill/zmcutskill) | 丢产品和一首歌，自动出卡点商业宣传片 | 103 |
| [dichenxiang/muse-video-prompt](https://github.com/dichenxiang/muse-video-prompt) | 给 AI 短剧设计镜头、动作衔接和视频提示词 | 37 |
| [nigo-studio/ai-film-skills](https://github.com/nigo-studio/ai-film-skills) | 给 AI 动作短片统一角色形象，并写好视频提示词 | 32 |
| [mysteropodes/nemo](https://github.com/mysteropodes/nemo) | Make motion design and frame-by-frame 2D animation in one open-source app | 28 |
| [hechucaixuanzhi/character-anchor-skill](https://github.com/hechucaixuanzhi/character-anchor-skill) | 建人物素材库，让 AI 短剧里的角色保持一致 | 12 |
| [BlockRunAI/Claude-Code-GPT-IMAGE2-SeeDance-BlockRun](https://github.com/BlockRunAI/Claude-Code-GPT-IMAGE2-SeeDance-BlockRun) | Run GPT Image 2 and Seedance prompts as one-line Claude Code commands, paid per image in USDC | 7 |
| [Nagacash/character-continuity-skill](https://github.com/Nagacash/character-continuity-skill) | 检查 AI 短剧镜头间角色是否一致，找出穿帮并修正 | 7 |

### Game

| Repo | What it helps you do | Stars |
|---|---|---:|
| [godotengine/godot](https://github.com/godotengine/godot) | 开源 2D/3D 游戏引擎，场景和脚本是纯文本，方便 AI 读工程 | 121,496 |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | Run game dev in Claude Code with 49 agents and 75 workflow skills | 42,068 |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | 用 HTML5 做桌面和移动浏览器的 2D 游戏 | 40,958 |
| [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) | 让 Claude 通过 MCP 操控 Unity 编辑器 | 16,435 |
| [ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5) | 在本地生成 AI 配乐，不到 4GB 显存，支持 Mac | 15,501 |
| [microsoft/TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | 把一张图片生成带完整光影材质的 3D 模型 | 13,432 |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | 让 AI 编程助手做游戏：覆盖 Godot 到 three.js 的技能集 | 13,377 |
| [jrouwe/JoltPhysics](https://github.com/jrouwe/JoltPhysics) | 给游戏和 VR 加刚体物理与碰撞检测 | 12,742 |
| [rehan-remade/universal-modder](https://github.com/rehan-remade/universal-modder) | 让 Claude Code 给已有的 PC 游戏做模组 | 10,050 |
| [MengTo/Skills](https://github.com/MengTo/Skills) | 给设计师和开发者的 AI 编码 agent 技能集 | 9,146 |
| [zeux/meshoptimizer](https://github.com/zeux/meshoptimizer) | Optimize, simplify and compress 3D meshes so they render faster | 9,082 |
| [recastnavigation/recastnavigation](https://github.com/recastnavigation/recastnavigation) | 给游戏 NPC 生成寻路导航网格并做人群避让 | 8,417 |
| [htdt/godogen](https://github.com/htdt/godogen) | 给 Claude Code、Codex 配游戏开发技能包，做游戏并截屏验收 | 7,523 |
| [RodZill4/material-maker](https://github.com/RodZill4/material-maker) | 用节点式流程制作程序化材质，并直接在 3D 模型上绘制 | 6,385 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 把一张原画做成整套像素序列帧，导出 Godot、Aseprite、Tiled 等格式 | 6,376 |
| [dimforge/rapier](https://github.com/dimforge/rapier) | Run 2D and 3D physics in Rust, with support for web, Godot and Bevy | 6,204 |
| [ConfettiFX/The-Forge](https://github.com/ConfettiFX/The-Forge) | 给自研游戏引擎搭跨平台图形底座，覆盖 PC、主机、移动端 | 5,876 |
| [nexu-io/opengame](https://github.com/nexu-io/opengame) | 用本地编码 Agent 做游戏，并上架到微信、抖音、TikTok 等平台 | 5,515 |
| [WhiteTowerAI/ohmygame](https://github.com/WhiteTowerAI/ohmygame) | 一句话描述想法，让 AI 做策划、素材和代码并发布成网页游戏 | 5,358 |
| [Arekejoker/qwen21-nsfw-pose-skill](https://github.com/Arekejoker/qwen21-nsfw-pose-skill) | 用 Qwen-Image 2.1 出成人向图并切换 136 种 3D 姿势 | 5,223 |
| [ACE-Music/ACE-Step](https://github.com/ACE-Music/ACE-Step) | Generate music from a foundation model, the predecessor to ACE-Step 1.5 | 5,163 |
| [TokisanGames/Terrain3D](https://github.com/TokisanGames/Terrain3D) | 在 Godot 4 里雕刻和编辑大地形 | 5,027 |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | 用 28 个 Blender skill 完成建模、UV、PBR、绑骨到导出 | 4,825 |
| [aldegad/sprite-gen](https://github.com/aldegad/sprite-gen) | 生成游戏精灵图和动画图集 | 4,476 |
| [Zylann/godot_voxel](https://github.com/Zylann/godot_voxel) | 在 Godot 里做可挖可破坏的体素世界和洞穴 | 4,224 |
| [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) | Control the Godot editor from an AI client through an MCP server with 46 tools | 3,904 |
| [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | 网页 3D 游戏 Skill 包：玩法、画面、界面和自动试玩 | 3,410 |
| [guillaumeblanc/ozz-animation](https://github.com/guillaumeblanc/ozz-animation) | 角色骨骼动画的加载、播放与混合 | 3,250 |
| [nortikin/sverchok](https://github.com/nortikin/sverchok) | 在 Blender 里用节点做参数化 3D 建模 | 2,596 |
| [ucupumar/ucupaint](https://github.com/ucupumar/ucupaint) | 在 Blender 里管理 Eevee 和 Cycles 的纹理图层 | 2,358 |
| [effekseer/Effekseer](https://github.com/effekseer/Effekseer) | 为游戏做爆炸、法术、战斗等粒子特效 | 2,348 |
| [EpicGames/unreal-engine-skills-for-claude-code-plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) | 让 Claude Code 通过 MCP 操控虚幻引擎 | 2,084 |
| [fengyiqicoder/awesome-fable-5.2](https://github.com/fengyiqicoder/awesome-fable-5.2) | 浏览可在线玩的 Fable 5.2 游戏和网页作品 | 1,937 |
| [Auburn/FastNoise2](https://github.com/Auburn/FastNoise2) | 用节点图和 SIMD 生成程序化噪声 | 1,646 |
| [EatTheFuture/camera_shakify](https://github.com/EatTheFuture/camera_shakify) | 给 Blender 镜头加手持抖动效果 | 1,287 |
| [ZSeven-W/dsh-game-studio](https://github.com/ZSeven-W/dsh-game-studio) | 一句话起 2D/3D 小游戏，并导出网页或微信小游戏 | 1,132 |
| [alessandro-zomparelli/tissue](https://github.com/alessandro-zomparelli/tissue) | Blender 里的程序化建模插件 | 1,103 |
| [artellblender/springbones](https://github.com/artellblender/springbones) | 给 Blender 骨骼加弹簧般的弹动效果 | 835 |
| [DarklightGames/io_scene_psk_psa](https://github.com/DarklightGames/io_scene_psk_psa) | 在 Blender 里导入导出虚幻的 PSK、PSA 文件 | 654 |
| [leomoon-studios/leomoon-lightstudio](https://github.com/leomoon-studios/leomoon-lightstudio) | 在 Blender 里搭灯光，给角色和场景打光 | 431 |
| [IgorAherne/Spellcast3d](https://github.com/IgorAherne/Spellcast3d) | 从提示词或参考图本地生成带 PBR 贴图的游戏 3D 资产 | 395 |
| [danielboxer/UVgami](https://github.com/danielboxer/UVgami) | 在 Blender 里自动展 UV | 304 |
| [seehiong/blender-mcp-bridge](https://github.com/seehiong/blender-mcp-bridge) | 让 Claude 通过 MCP 操作 Blender 建模、材质和渲染 | 151 |
| [Arminando/ActionPoser](https://github.com/Arminando/ActionPoser) | 给 Blender 绑定里基于 Action 的姿势做简化设置 | 136 |
| [wquguru/fable52-fps-repro](https://github.com/wquguru/fable52-fps-repro) | 复现一句话生成 3D FPS 游戏，含提示词与费用数据 | 131 |
| [ProfRino/Blender-MCP-Assembly-Skill](https://github.com/ProfRino/Blender-MCP-Assembly-Skill) | 通过 MCP 在 Blender 里组装 3D 模型并检查比例和旋转 | 114 |
| [remi-kailli/blender-procedural-animation-skill](https://github.com/remi-kailli/blender-procedural-animation-skill) | 用 Python 在 Blender 里让多个 Agent 做出 3D 短片，无需手打关键帧 | 39 |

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

### `data/candidates.yaml`

Written later by the weekly scout (CPO / Grokbot); accepted candidates enter the vault, not this file, before they go live. The site build does not read it.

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

- `/mcp`: remote MCP server (streamable HTTP). Tools: `search_repos`, `top_in_category`, `get_repo`, `whats_new`.
- `/api/search?q=&category=&limit=`: the same search as JSON.
- `/install`: `curl -fsSL https://therepodex.com/install | sh` adds the MCP server and skill to Claude Code, and the MCP server plus an `~/.codex/AGENTS.md` rule to Codex. `| sh -s -- --uninstall` removes them.
- `/skill/SKILL.md`: the Repodex agent skill.

### Tests

`npm test` runs the parser against `data/fixtures/vault/` (real line formats, see `data/fixtures/vault-lines.md`), the row rules, the site build, and the search/MCP query functions.
