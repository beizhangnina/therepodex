---
slug: ai-video-and-image-production
category: video
title: AI video and image production with agents
summary: Get the stills right, lock the cast, set and voice, then let the video model do only one job, motion. A step-by-step method for AI-generated shots, UGC clips and mood pieces made with coding agents.
version: 1.0
order: 1
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a wall of pinned still keyframes with one stamped approved, a two-part character sheet, and a film strip running out of a video model into a phone screen"
---

**Stills first, motion last.** Generated video is expensive to redo, and the first frame decides almost everything: light, background, faces, spacing between people. So the work moves upstream. You lock the characters, the set and the voices as cheap still images and audio clips, approve a keyframe for every important moment, and only then ask a video model to make it move. Text, numbers and logos never come from the model; they go on top in code.

This playbook covers any piece where the picture has to be generated: people, places, mood shots, short space or venue tours, AI UGC. A pure product UI demo does not need generation; build it in code instead.

## Pick a route

![Pick the route by what has to be on screen. Real-looking people and places go to cloud image-to-video](/playbooks/video/ai-video-and-image-production/route.svg)

| Route | Good for | Cost (as reported by the authors) | How it stays consistent | Trade-off |
| --- | --- | --- | --- | --- |
| **A. Cloud image-to-video with a reference pack** (default) | Realistic UGC, several people in one take, mood shots, outfit changes | Seedance drafts about $0.10 a second at 480p, finals about $0.23 a second at 720p; a 10 to 15 second clip about $5 to $9 with drafts ([Chia Y](https://x.com/withchiay/status/2121331322962563459)) | Character sheets, empty set plate, voice reference, first frame | Best picture. Retakes are the cost, so lock everything first |
| **B. Code or 3D** (three.js, Blender through MCP, HyperFrames, Remotion) | Product UI, abstract motion, logo cards, loops | No generation fees | Everything is parameters, so it is reproducible | Cannot make real-looking people or places |
| **C. Local open source** (ComfyUI with Wan2.2 or LTX-Video; Openjutsu for person swap; LivePortrait or MuseTalk for lip sync) | Zero cloud spend, batches | Free, but needs a real GPU: Openjutsu quotes a 16 GB card and 64 GB RAM, 6 to 13 minutes for 6 seconds at 480p | Workflow nodes | Slow on a laptop. Treat it as a reserve |
| **D. Capsule camera reference plus a video model** | Exact camera moves: drone orbits, reveals, flying through a door, walking a room | Templates are free; the model calls are paid | A three.js camera path; people become striped capsules so only the camera move is copied | Borrows the move only; the content still has to come from real footage or approved stills |
| **E. Video to 3D motion capture** (RGBMocap) | Turn the motion in a clip into a 3D animation | Free; Windows and an Nvidia card; non-commercial model license | — | More a game and 3D tool |

Default: people, places and mood go to A. A tour with precise camera moves is A plus D. Interfaces, text and numbers are always B. Draft everything at 480p (or the provider's draft mode) and render finals only for approved shots.

## References worth studying

| Work | What to learn |
| --- | --- |
| [Chia Y, realistic AI video with Claude](https://x.com/withchiay/status/2121331322962563459) | The full chain: research, character sheets, set and props, voices, shot plan, generation. Plus an honest cost breakdown per clip. |
| [WquGuru, cine-director](https://x.com/wquguru/status/2128741321909154030) | Performance tied to events, a three-step reference image ladder, negative constraints, and chaining clips by their last frame. |
| [Seedance camera-control templates](https://x.com/cjun0428/status/2125903181377118333) by Sirio Berati | 137 three.js camera moves rendered with striped capsules, each with code, a reference clip and a prompt. |
| [Yangtze_Seventh, working with an agent on a video](https://x.com/Yangtze_Seventh/status/2114550428616872202) | Teach the agent to watch reference films, stills before video, fix one act at a time, and give precise notes instead of venting. |
| [ElevenCreative, becoming a tastemaker](https://x.com/elevencreative/status/2129269239810814156) | A five-step taste process and four common mistakes. It is a product promotion; keep the method, skip the product. |
| [Meng To, first-and-last-frame transitions](https://x.com/MengTo/status/2127357072467710285) | One continuous shot through eight three.js worlds for $0.68, using a model that interpolates between two frames. |
| [Toonflow v2](https://x.com/songsong/status/2126620250515046495) | Short drama pipeline: script to 3D graybox previs (blocking, cameras), then fixed characters and sets, then any video model. |

## Hard rules

![The reference pack: everything the video model gets, as public links, before a single draft](/playbooks/video/ai-video-and-image-production/reference-pack.svg)

1. **No approved keyframe, no video.** A still costs cents; a video draft costs dollars. Fix problems in the still.
2. **The first frame sets the whole clip.** Light, background, every face, the spacing between people. If the first frame is wrong, do not generate.
3. **Split the character sheet in two: a clean face, and a faceless front-and-back outfit sheet.** Face and outfit on one sheet confuses the model.
4. **Lock the set too.** An empty plate of the location plus a reverse angle of the same room, so the room survives a turn of the camera. One asset per important prop.
5. **Lock voices before generating.** Pick a voice per character. Make a separate pronunciation clip for hard words such as brand names. No voice reference, no generation.
6. **Send references as public links, not attachments.** Video models want URLs. Keep every locked asset in one repo, so one change applies everywhere and you do not burn agent tokens on base64 images.
7. **Keep prompts medium length.** Spell out every action and the model does only what you wrote; everyone else freezes with odd faces. Write the shot plan with the agent, not alone.
8. **Tie performance to events.** A laugh, a panic, a surprise each needs a concrete outside trigger, and the reaction can never start before the trigger.
9. **Add imperfection on purpose.** Stray hair, a stain, clutter. Design the environment as carefully as the person. AI-style perfection is spotted at once.
10. **Skin, pore and grain words go on fabric and backdrop, never the face.** On a face they turn into wrinkles and moles the moment the light comes from the side.
11. **Revise by act, not by restarting.** Point the agent at the exact act. Never "this is ugly"; say where, how much and in which direction.
12. **Chain clips by the last frame.** When one 5-second clip is not enough, take the last frame of an approved clip as the start of the next. Four segments make about 20 seconds.
13. **Generated places never pose as real photos.** A space or venue tour must match the real place, carry no street address, unit number or neighborhood name, and must not pass off generated rooms as the real thing.
14. **Do not upload faces or voices to services you do not trust.** Ask before sending photos of family, friends or guests. Cloning a voice needs that person's consent.

## What you need

- **A coding agent** (Claude Code or Codex) to write the shot plan, call the APIs and run scripts.
- **An image model** for character sheets, sets and keyframes. Any strong current model works; cine-director tested several and picked a GPT image model as its default. Expect around $0.15 a still.
- **A video model** with image-to-video and reference images. Seedance is the reference choice in these sources; Hailuo Fast is a cheap motion test (Chia Y reports about $0.19 for 6 seconds at 768p); Veo, Wan, Kling and Runway are alternatives. Use whichever hosted API you already have access to.
- **Lip sync or avatar**: a hosted avatar model such as HeyGen Avatar IV (about $0.05 a second at 1080p, per Chia Y), or local [LivePortrait](https://github.com/KlingAIResearch/LivePortrait), [MuseTalk](https://github.com/TMElyralab/MuseTalk) or [SadTalker](https://github.com/OpenTalker/SadTalker). Avatar shots hold the face but the camera is static; add a slight handheld shake in the edit.
- **An asset repo** on GitHub for locked assets. Check each asset is fine to be public before you share links.
- **Camera reference**: [ai-filmmaking-camera-control-seedance-2-5](https://github.com/sirioberati/ai-filmmaking-camera-control-seedance-2-5) (MIT, 137 templates), or Blender through [mcp-for-blender](https://github.com/ahujasid/mcp-for-blender).
- **Consistency skills** (small personal projects; try before you trust):
  [cine-director](https://github.com/wquguru/cine-director) asks at most three questions before prompting (reference images? one take or many shots? who writes the lines?) and covers nine video types;
  [character-anchor-skill](https://github.com/hechucaixuanzhi/character-anchor-skill) keeps a character library;
  [ai-film-skills](https://github.com/nigo-studio/ai-film-skills) for character consistency;
  [character-continuity-skill](https://github.com/Nagacash/character-continuity-skill) checks for continuity errors between shots;
  [muse-video-prompt](https://github.com/dichenxiang/muse-video-prompt) writes storyboards and video prompts;
  [contentskills](https://github.com/blotato/contentskills) has 100+ visual themes and effects;
  [Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) (MIT) for short dramas.
- **Local generation** (optional): [ComfyUI](https://github.com/Comfy-Org/ComfyUI) with [Wan2.2](https://github.com/Wan-Video/Wan2.2) or [LTX-Video](https://github.com/Lightricks/LTX-Video); [openjutsu](https://github.com/D3voz/openjutsu) for swapping a person in a clip; [RGBMocap](https://github.com/toyxyz/toyxyz_RGBMocap) for video to 3D motion.
- **Finishing**: [FFmpeg](https://github.com/FFmpeg/FFmpeg); [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) to upscale and [RIFE](https://github.com/hzwer/ECCV2022-RIFE) to add frames if you need them; [HyperFrames](https://github.com/heygen-com/hyperframes) or [Remotion](https://github.com/remotion-dev/remotion) for text, captions and logo cards on top.
- **Budget per piece** (Chia Y's figures): a 30-second talking UGC clip is about $1.50 a pass, $2 to $4 with a retake or two (one keyframe, TTS and an avatar). A 10 to 15 second clip with real action is about $5 to $9 including drafts. Set a cap before you start.

## The brief to hand your agent

```yaml
# brief.video.yaml
title: "<working title>"
audience: "<who watches, and the problem they already know>"
platform: "<X / Reels / Shorts / website>"
length_sec: 15
budget_usd_max: 10          # stop and ask before going over
feeling: "<what the viewer should feel at the end>"
route: A                    # A cloud image-to-video | B code | C local | D camera reference
references:                 # 5 to 10 films or posts you like
  - "<url>"
mood_board: []
palette: []                 # three colors at most
cast:
  - name: "<character>"
    look: "<age, build, skin, hair, eyes, distinguishing features>"
    outfit: "<materials and accessories>"
    face_refs: []           # target face-shape references; say if they are AI-generated
    voice: "<type, pitch, pace> + a test line"
environment:
  setting: "<place, time of day, light, texture, composition>"
  reverse_angle: true
shots:
  - id: S1
    event: "<the outside event that triggers the performance>"
    camera: "<position, lens, movement>"
    first_keyframe: "<file or url>"
    duration_sec: 5
must_not: ["on-screen text", "numbers", "logos", "street addresses", "unit numbers"]
honesty: "generated footage never poses as real photos of a real place"
deliverables: [mp4_1080p, cover_jpg]
done:
  - "every shot has an approved keyframe; faces, outfits and set match across shots"
  - "no garbled text, fake logos or extra fingers; all text comes from the code layer"
  - "names and brand words pronounced right; lip sync holds"
  - "total spend under budget, with spend logged per round"
  - "watched on a phone, and understandable with the sound off"
```

## Step by step

![Seven phases, each with a gate. A bad draft goes back to the shot plan or the assets, never to a longer prompt](/playbooks/video/ai-video-and-image-production/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Brief and references** (no generation spend) | Fill in the brief and collect 5 to 10 reference films. Have the agent pull 24 to 30 evenly spaced frames from each into a 6 by 5 grid, study them, and write three to five shared traits ("shows the feature in the first three seconds", "ends quieter than it starts"). Start a mood board: why, and for whom. | `brief.yaml`, `refs/`, a one-page style note. You approve the direction |
| **P1 Lock cast, set and voice** | Palette first (three colors at most). Character sheets: one clean face, one faceless front-and-back outfit. Feed a few face-shape references rather than describing a face in words. Reference ladder: a look test, then the same face in a new outfit, then a three-panel character card. Empty set plate plus reverse angle; one image per key prop. Voices: the agent proposes voice, pitch and pace with test lines in a comparison table; make pronunciation clips for hard words. Put everything in the asset repo, with one page showing the assets in the order they are sent to the model. | Locked asset repo. You review every asset |
| **P2 Keyframes** | One still per scene and per important moment. For several people in one take, have the agent build a small 3D blocking scene, or draw stand-in boxes on the real plate, so distances and positions are clear. Check light, background, every face and the spacing. | Approved keyframes. Fixing a still takes minutes |
| **P3 Shot plan** | Have the agent interview you first, then write the plan: shots, camera, light, actions and the event behind each one. Start in motion at 0.0 seconds, never on a frozen opening. For exact camera moves, pick a capsule template and render the three.js reference. Add negative constraints. | `shot-plan.md` you sign off |
| **P4 Drafts** | 480p or draft mode, with the full reference pack. Usually two or three rounds: watch, change the plan or the assets (not the prompt length), regenerate. Log spend per round. | Approved drafts. Over three rounds on one shot: stop and ask |
| **P5 Finals** | Render 720p only for approved shots. Chain segments by their last frame. For transitions, try a first-and-last-frame model. | Final clips within budget |
| **P6 Upscale, finish, export** | Upscale 720p to 1080p with FFmpeg, or Real-ESRGAN for more quality and RIFE for more frames. Text, captions and logos go on in code. Add a slight handheld shake to avatar shots. Export H.264 High, yuv420p, AAC, faststart. Keep the brief, locked assets, final mp4 and the spend log in one folder. | `final.mp4`, cover, spend log |

![Long shots are a relay: each approved clip hands its last frame to the next](/playbooks/video/ai-video-and-image-production/relay.svg)

## Prompts and pitfalls

**Teach the agent to watch first.** Give it links to your reference films. For each, pull 24 to 30 evenly spaced frames into one 6 by 5 grid, then report how it opens, when it cuts, when the product first appears, and the rhythm of transitions. Close with three to five lines of shared language you will reuse in later notes ("slow drift like reference two here").

**Interview, then plan.** Tell the agent what you are making, who watches and what they should feel. Ask it not to write prompts yet: it should interview you like a director, one question at a time, until it knows camera, lens, light, each person's action and its trigger, the setting and the sound. Then it writes a shot plan, not a final prompt, and lists missing assets.

**A video prompt skeleton**, in the shape cine-director uses:

```text
References: image 1 = Character A (base identity, look 1); image 2 = set plate; image 3 = prop.
Declare each image number once; in the body use names only.
Ignore the layout of the reference sheets (panels, borders, gray backdrop, flat studio light).
Relight everyone for <setting> at <time of day>, with contact shadows under their feet.

SHOT 1 (0.0-1.3s) At 0.0s Character A is already walking toward camera ...
SHOT 2 (1.3-2.5s) On the beat at 1.3s, <prop> sweeps across the lens for 0.2s ...

Performance: event 1 -> reaction 1 -> event 2 -> reaction 2.
No reaction starts before its event.

Avoid: a frozen opening, slow cross-fade outfit changes, two outfits blended,
floating feet without shadows, sheet panels or borders, gray backdrop glare,
flat studio light, a face that changes between looks, hands passing through objects.
```

**Camera reference with capsules.** Give the model the camera path, not body motion: a gray three.js scene, the camera path, and striped capsules of the same height with a white dot on top for facing. The reference camera must move, at least two seconds per move; skip the locked-off templates. For a space tour, good picks are an FPV fly-through, a high drone orbit, a reveal over a terrace, a plain orbit, a pull-back reveal, flying through a door or a window, and a gimbal walk.

![A short clip starts with taste: five steps before any generation, and six questions before you post](/playbooks/video/ai-video-and-image-production/taste-loop.svg)

**Taste, in five steps** (ElevenCreative): why and for whom, with a mood board; palette; character sheet (age, build, skin, hair, eyes, features, outfit materials, accessories); environment reference (place, time, light, texture, composition); then details and the final shot (pose, light, camera). The four mistakes: copying someone else's taste, handing taste to the model (the most likely output is the most average one), designing the person but not the place, and being too perfect.

**Six questions before you post.** Why did you make it, and for whom? Any AI-style perfection? Any errors in skin, hands, physics or light? Do the person and the place belong together? Does each detail serve the story or clutter it? Could anyone have made this?

**Pitfalls**

1. **Describing every action at once.** People freeze and pull odd faces. Use the interview-then-plan flow and medium-length prompts.
2. **Face and outfit on one sheet.** The model mixes them up.
3. **Describing a face in words.** Find a few target face-shape references instead.
4. **"High detail" words on the face.** Pores and grain age the face; keep them on fabric and backdrop.
5. **Fixing style in the video step.** Go back to the stills. Changing style at the video stage is the most expensive fix there is.
6. **Base64 images in the chat.** Costs explode. Use public links.
7. **One-click "remake that famous ad" skills.** The result looks like someone else's film with your logo on it (Yangtze_Seventh).
8. **Text, numbers or logos from the model.** They come out garbled. Lay them on in code.
