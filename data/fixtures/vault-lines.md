# Parser fixtures (SPEC §4.3)

Real vault line formats, copied into a small fake vault under `data/fixtures/vault/`.
`test/parser.test.mjs` parses that tree and asserts each case:

| Case | File | Expect |
|---|---|---|
| A | 03-Knowledge/Video-Content/Video-Content.md | two talkcraft/shotcraft repos, shared source_post, list_context only |
| B | same | motion-canvas one-liner `Motion Canvas（代码写动画）` |
| C | 03-Knowledge/AI-Tools/Gaming.md | Godogen one-liner from text before the colon; category Game |
| D | 03-Knowledge/AI-Tools/X-gittrend0x-agent-infra-5-repos.md | niubigeo deduped, weak name → no one-liner |
| E | 03-Knowledge/Video-Content/X-flxrnc-14-animation-repos.md | kubai-icons via http://, blockquote one-liner |
| F | 03-Knowledge/Video-Content/X-ganfanren_ai-gif-factory.md | gif-factory, source_post from Post: line |
| G | Video-Content.md | heygen-com/hyperframes from a markdown link; label equals slug → no one-liner |
| H | 03-Knowledge/Library/GitHub-Repos-README-archive-2026-04-10.md | OpenMontage one-liner = 描述, tags from 标签, category Video |
| I | 03-Knowledge/Video-Content/X-realfxw-rgbmocap-video-to-3d-mocap.md | toyxyz3/RGBMocap aliased to toyxyz/toyxyz_RGBMocap, one card |
| J | 03-Knowledge/AI-Tools/Dev-and-Agent-Tools.md | meta/astryx category Design via 主笔记在 Design |
| K | Video-Content.md | scheme-less github.com/YeJe-cpu/easy-jianying |
| vendor | Dormy/GTM/Playbooks/product-launch/sources | yourorg/yourrepo excluded |
| false positives | Dormy/GTM/Newsletters | en/…, features/…, numeric gist, github/roadmap dropped; /tree/ counts as parent repo |
