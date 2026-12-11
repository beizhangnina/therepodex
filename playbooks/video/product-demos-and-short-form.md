---
slug: product-demos-and-short-form
category: video
title: Product demos and short-form video with AI agents
summary: Launch videos, feature demos, 60-second explainers and short clips made with a coding agent. Show the result in three seconds, prove it twice, and let code draw every word and number.
version: 1.0
order: 2
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a phone showing a short clip with captions, a laptop with a product screen and a cursor on an Export button, and a timeline strip with sound marks under the frames"
---

**Let AI do what it is good at, and let code do everything that must be exact.** AI gives you a natural narrator voice and cinematic background footage. Code draws the text, numbers, logo, timing and product screens. Most launch videos that look cheap broke this split: text baked into AI clips, a made-up interface, a number nobody checked. The rest of the method is about story: show the result first, prove it twice, and cut it for people scrolling with the sound off.

## Pick a route

![Pick the route by what you have to show: real product screens, a concept only, a single action, a song, or a post to turn into a reel](/playbooks/video/product-demos-and-short-form/route.svg)

| Video | Length | Route | Main tools | Reference |
| --- | --- | --- | --- | --- |
| **Launch video** | Main cut 60 to 90 s; clips 15 to 30 s | Real product screens, short text cards, a few live shots | HyperFrames or Remotion, plus a screen recording (OpenScreen, OBS) | Evie's breakdown of 76 launch videos; Yangtze's launch film workflow |
| **60-second explainer** | About 60 s | AI background clips, AI narration, text drawn in code | Any video model, FFmpeg, Pillow, faster-whisper | 0xileri |
| **Single-feature demo** | About 20 s | One event, one timeline | Remotion, frame-exact springs | beamnxw's launch clip |
| **Beat-cut promo** | 30 to 60 s | One song plus a library of short shots | zmcutskill (treat as a lead) | ambitiousxu |
| **Talking reel from a post or page** | 15 to 45 s | Script first, scenes in HTML, re-aligned to the recorded voice | HTML Reel | Meng To |
| **UGC-style talking head** | About 30 s | One keyframe, TTS and a talking avatar | See the AI video and image production playbook | |
| **GIF or motion poster** | Up to 10 s | Drawn in code | HyperFrames or Remotion | |

Defaults:

- **You have a real product screen:** screen recording plus code motion plus text cards. Never generate a fake interface. Redraw from the real console if you need a cleaner version.
- **You only have a concept:** the 60-second explainer route.
- **You want one action to land:** the 20-second single-feature demo.

## References worth studying

| Work | What to learn |
| --- | --- |
| [Evie, 76 launch videos with a million views on X](https://x.com/evie_build2026/status/2128456769730945123) ([dataset](https://eviegrowth.vercel.app/research/ai-launch-videos-1m)) | Six parts to get right: the opening, structure, pacing and picture, sound and texture, production, distribution. Most of the hard rules below come from here. |
| [0xileri, a 60-second explainer without the AI look](https://x.com/0xileri/status/2129081106880217235) | Six scenes, about 150 words. AI clips carry mood only; captions, titles and the logo card are drawn in code with FFmpeg, Pillow and faster-whisper. |
| [Yangtze, a launch film workflow](https://x.com/Yangtze_Seventh/status/2114550428616872202) | Watch reference films first, pick the music before the script, design stills before any video, revise one scene at a time, make the cover last. |
| [beamnxw, a launch clip with Remotion](https://x.com/beamnxw/status/2108616740846420354) | Turn a reference clip into a measured `REFERENCE.md`, write five decisions into the brief, script the shot as timed events, and put each sound on a frame. Check the render with `ffprobe`. |
| [flxrnc, a motion playbook](https://x.com/flxrnc/status/2120207374250049675) | Replace adjectives with numbers. Put motion on a beat grid (frames per beat = fps x 60 / BPM). |
| [awe0_io, video-talkcraft and video-shotcraft](https://x.com/awe0_io/status/2115276620265320847) | Two agent skills: a narrated explainer, and a promo that moves a camera across product screens. |
| [Meng To, HTML Reel](https://x.com/MengTo/status/2114769742682886477) | Any post, video or landing page becomes a reel; after you record the voice, scenes re-align to your words. |
| [Peter Yang, video-explainer](https://github.com/petergyang/video-explainer) | An MIT-licensed explainer template in three looks (motion, illustrated, 3D) that renders through HyperFrames. |
| [emmanuel_2m, kinetic film](https://x.com/emmanuel_2m/status/2115446592236823031) ([page](https://www.scenario.com/explorations/kinetic-film/)) | A few lines of description become a beat-synced kinetic type film. The pipeline leans on the author's company's music and sound, so treat it as an idea. |
| [ambitiousxu, zmcutskill](https://x.com/ambitiousxu/status/2126683348945006728) | A beat-cut promo skill. A lead: check license and asset sources before you publish anything made with it. |

![A reference clip broken down into entrance, product kept in view, and a cursor action that makes the result obvious, then written into REFERENCE.md. Image: [beamnxw on X](https://x.com/beamnxw/status/2108616740846420354)](/playbooks/video/product-demos-and-short-form/ref-beamnxw-reference-breakdown.jpg)
![HTML Reel: any post turned into a vertical reel in its own look, with the recorded voice driving the scenes. Image: [Meng To on X](https://x.com/MengTo/status/2114769742682886477)](/playbooks/video/product-demos-and-short-form/ref-mengto-html-reel.jpg)

## Hard rules

**Opening and structure**

1. **Result in the first three seconds.** Show what the product made, then say what it is called and how it works. No logo intro, no "Hi, we are...".
2. **Start from a scene the viewer knows,** such as an argument in a group chat or a messy spreadsheet.
3. **Run the mute test.** Show only the first three seconds, with sound off, to someone who has never seen the product. They should be able to say what it does.
4. **Two acts for a launch.** First the viewer recognizes a problem they have had; then you show the new way you are betting on. Setup, internals and feature lists go to the docs.
5. **One promise, proven twice.** The first full scene shows the key action and its result. The second shows the same promise kept in a completely different situation. Every number on screen must be checkable.
6. **Action instead of feature talk.** If the picture already says it, the narration does not repeat it.
7. **End with a next step people can actually take:** try it, book it, open a reproducible example.

![The shape of a launch video: hook with the result, the problem, the promise, two different proofs, then one next step](/playbooks/video/product-demos-and-short-form/structure.svg)

**Pacing and picture**

8. **Short text cards break up long screen recordings.** One card, one idea. Every beat has motion or new information.
9. **Fast parts run about one shot per second.** Key actions get enough time to follow. Once a result appears, hold it long enough to read the file name or number. Eight frames at 30 fps is about 0.27 seconds: nobody can read that.
10. **Real screens, real actions.** If the demo is sped up or cut, say so on screen.
11. **Assume the sound is off.** Captions and picture tell the story alone; the voice adds to it.
12. **What good launch films share:** the feature in the first three seconds; close-ups of parts first, the whole interface last; slow typing, fast results; a quieter ending than opening.

**Sound and look**

13. **Sound is part of the story.** The click lands on the frame the button goes down. The strongest hit lands on the frame the result appears.
14. **Decide the feeling before you start:** surprise, relief, or "it is that simple".
15. **Three colors at most:** the logo color plus one accent. Avoid the slide layout of a headline on top and a big picture below.

**Production**

16. **The product owner writes the core script.** When you ask an agent for interface motion, give it a reference clip, keyframes or a timing sample.
17. **A template is not a story.** Anyone can make motion now. The difference is which story you pick and what you use as proof.
18. **Spend in layers.** Teaser clips can be quick AI work; the flagship gets time on story and sound. Try 60 to 90 seconds for the main cut and link a longer version.
19. **Typeset the longest line first.** If a headline breaks into three lines, rewrite the copy before you touch the motion.

**Distribution and truth**

20. **The founder posts first;** the brand account follows with product details. Do not wait for a big account to share it.
21. **Upload the video natively on X.** Do not post a link to it.
22. **Cut the main video into 15 to 30 second single-scene clips.** For developers, add docs, the repo and a setup recording.
23. **Polish the first 30 seconds of the product too.** Before launch, click from the post into the product and walk to the first result yourself.
24. **No private details on screen:** street addresses, map pins, coordinates, internal code names, customer data in a recording.
25. **No invented data.** Check every number, link and name against an official source. No "10x faster" without a source.

## What you need

| Layer | Tools | Notes |
| --- | --- | --- |
| Coding agent | Claude Code or Codex | Writes the motion code, renders, runs the checks |
| Video in code | [HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0, HTML rendered to video, built for agents), [Remotion](https://github.com/remotion-dev/remotion) (React; free for individuals and small companies, a company license above that) with [Remotion skills](https://github.com/remotion-dev/skills), [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | HyperFrames skills update with `npx hyperframes skills update` |
| Explainer templates | [video-explainer](https://github.com/petergyang/video-explainer), [video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft), [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | Motion, illustrated or 3D looks |
| Background clips (optional) | Any video model: Seedance, Runway, Kling, Veo, Luma, Pika, Hailuo | Only mood and texture, never text |
| Narration | Any TTS | Generate the whole script in one take |
| Screen recording | [OpenScreen](https://github.com/getopenscreen/openscreen), [OBS Studio](https://github.com/obsproject/obs-studio) | Clear notifications and personal data first |
| Captions | [faster-whisper](https://github.com/SYSTRAN/faster-whisper) or [WhisperX](https://github.com/m-bain/whisperX) for word timestamps, [Pillow](https://github.com/python-pillow/Pillow) to draw | |
| Export | [FFmpeg](https://github.com/FFmpeg/FFmpeg), [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (landscape to vertical, platform exports, loudness) | Loudness and export specs: see the audio and editing playbook |

**Assets to have before you start**

- Logo (PNG or SVG), brand colors (three at most), fonts (for example a serif for headlines and a mono for labels).
- Real screenshots and recordings, each checked for resolution and readability. If one is missing, ask for it; do not invent it.
- Official numbers, links and the exact spelling of product names (voices often mispronounce them).
- The source and license of every music track and sound.

## The brief to hand your agent

```yaml
# brief.yaml
title: ""
product: ""
viewer: ""                  # who uses this feature, and the problem they already have
one_angle: ""               # the one thing this whole video says
promise: ""                 # opening line, 8 words or fewer, kept by the video
proof_1: ""                 # first full scene that proves it
proof_2: ""                 # a completely different scene that proves the same promise
cta: ""                     # one next step and one official destination
feeling: ""                 # surprise | relief | "that simple"
platform_cuts:
  main: {ratio: "16:9 | 1:1", length_sec: "60-90"}
  clips: [{ratio: "9:16", length_sec: "15-30", scene: ""}]
format: {fps: 30, width: 1920, height: 1080}   # 1080x1080 for a single-feature demo
route: "remotion | hyperframes | ai-bg+ffmpeg"
look:
  palette: {bg: "", text: "", accent: ""}      # logo color plus one accent
  font: {headline: "", mono: ""}
  safe_margin_px: 64
audio:
  music: {bpm: 0, style: "", source: "", license: ""}
  sfx_events: []            # e.g. "button press: frame 195", "result appears: frame 210"
  voice: {who: "", pace: "", reading: "one take"}
captions: {style: "bottom center, serif, soft shadow, dark gradient", word_aligned: true}
assets: {logo: "", screens: [], fonts: []}
must_not: ["addresses, coordinates, internal code names", "unchecked numbers", "fake interface"]
numbers_to_verify: []       # every number on screen, with its source
post:
  founder_posts_first: true
  native_upload: true
  clips_plan: []
```

## Step by step

![Seven phases with gates. Feedback on a cut goes back to the scene it names; a script that runs long goes back to the script](/playbooks/video/product-demos-and-short-form/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Research and angle** | Read the product's docs, site and social posts. Write four or five differences and the real numbers, then pick one angle; saying everything says nothing. Collect 5 to 10 reference videos, grab 24 to 30 evenly spaced frames from each into a 6 x 5 contact sheet, and have the agent list three to five things they share. Give each reference a job: what it teaches you. | `brief.yaml`, `REFERENCE.md`. Gate: you approve the angle |
| **P1 Script** | If the cut follows the music, pick the track first (BPM, drums, build), have the agent map the beats, and write to the beats. Otherwise aim for about 150 words a minute, 185 at most with a slightly faster read. For a 60-second piece: hook 0 to 7 s, what it does 7 to 18 s, proof 18 to 28 s, how it works with a number 28 to 40 s, how to use it 40 to 50 s, close and official link 50 to 60 s. Write what the viewer sees in each scene. Read it aloud with a timer; cut words, not ideas. | `script.md`. Gate: script approved before anything is generated |
| **P2 Look and stills** | Make the first frame of each scene as a still (start, middle and end stills are safer). Settle color, layout, type and text placement on stills: a still takes minutes to change, a video takes a re-render. For concept videos, one background clip per scene, 6 to 13 seconds, one shared set of style words, empty space on one side for text, and no text, numbers or logos in the clip. | Approved stills per scene |
| **P3 Voice and sound** | Generate the narration in one take; if it runs long, speed it up slightly and regenerate. Fix mispronounced names with phonetic spelling. Write a sound event table that puts each sound next to its visual event: press and click, result and reveal, closing hold and music settling. | `voiceover.wav`, sound event table |
| **P4 Build in code** | Write the five decisions into `BRIEF.md`: goal and viewer, delivery and assets, layout (coordinates, colors, 64 px margins), motion, sound. One event, one timeline. Each scene has an entry state and an exit state; a continuous transition starts where the last scene ended. Captions come from word timestamps, drawn bottom center. Render one scene, then the whole video. | First full render |
| **P5 Revise by scene** | Feedback names the scene, the problem and the target: "scene 4: text appears 0.3 s early", "end card: hold one more second". Never "it looks bad". Re-render only the scenes that changed. | Approved cut |
| **P6 Check, cut, post** | Watch twice on headphones. Listen for product names, repeated or missing words. Check every number, link and name against the official source. Watch on a phone, then again on mute. Run `ffprobe` on size, frame rate and length. Cut 15 to 30 second clips and vertical versions. Make the cover last from an approved frame: big, bold, readable. The founder posts first, as a native upload. A person posts; the agent does not. | Final files, clips, cover. Gate: the pre-launch checklist below |

![The 60-second explainer pipeline: background clips, one-take narration and word timestamps meet in code, which draws captions, titles, facts and the logo, then FFmpeg exports and ffprobe checks](/playbooks/video/product-demos-and-short-form/explainer-pipeline.svg)

### Script a feature demo as events

For a single-feature demo, write the shot as a list of timed events, not a description. At 30 fps, an example for a "send invoice" feature:

```text
3.0s  frame  90  Invoice on screen, card settled
4.0s  frame 120  Cursor moves toward Send
5.0s  frame 150  Cursor on the button
5.5s  frame 165  Press lands (click sound)
6.0s  frame 180  "Sent" confirmation appears (reveal sound)
6.8s  frame 204  Confirmation fully readable; hold
```

![One event, one timeline: the cursor approach, the press and the result each sit on a frame, with the click and the reveal sound on the same frames, then a readable hold](/playbooks/video/product-demos-and-short-form/event-timeline.svg)

- **Motion has a job.** An entrance introduces the subject, a hold gives time to read, the cursor points to the next step, a transition carries the viewer to the next state. Tune landings with spring duration, damping and stiffness.
- **Own the viewer's attention.** Nothing else moves while the cursor travels to the button. Once the result appears, it gets the reading window to itself.
- **Render and check.** `npx remotion render <Composition> out/demo.mp4 --codec=h264`, then `ffprobe -v error -select_streams v:0 -show_entries stream=width,height,avg_frame_rate,duration -of json out/demo.mp4`. A square demo should report 1080 x 1080, 30/1 and about 20 seconds.
- **A good first exercise:** one feature, one approved script, one 20-second 1080 x 1080 video, a cover from an approved frame, one round of revisions.

## Prompts and pitfalls

**Break down a reference clip** (paraphrasing the method in beamnxw's write-up):

```text
Analyze reference.mp4. First report its size, frame rate and length.
Extract overview frames (about two per second), then consecutive frames around the
main entrance and landing. Write REFERENCE.md with timestamps and frame numbers,
bounding boxes at start and landing, direction, duration, scale and opacity changes.
Label each value as measured, estimated by eye, or a creative choice.
Then propose one original shot for our product using our assets: layout, focal point,
entrance, product response, reading hold. List missing assets and open questions.
Show me the shot plan before you build anything.
```

**Five decisions for BRIEF.md** (fill in, then check every coordinate against the real screen):

```text
GOAL      Show how <product> <does one thing>. Viewer: <who>.
          Opening copy: <the result, 8 words or fewer>. Closing copy: <one next step and where>.
DELIVERY  1080x1080, 30 fps, 600 frames. Timeline numbers are global frame numbers.
LAYOUT    Origin top left, px. Background <hex>, text <hex>, accent <hex>. Safe margin 64.
          Headline box <x y w>, <size> px, max two lines. Product card <x y w h>, radius <r>.
          Layer order: background, card, product content, cursor, headline.
MOTION    Entrance <ms, spring settings>; hold <frames>; transition <type>.
SOUND     <event> frame <n> <sound>; <event> frame <n> <sound>; closing hold frame <n> music settles.
```

**Assemble a 60-second explainer** (written in our words, after 0xileri's tutorial):

```text
Build a 1080p, 30 fps explainer from this folder: voiceover.wav, s1.mp4 to s6.mp4,
logo.png, script.txt, fonts/. Install ffmpeg, Pillow and faster-whisper if missing.
Get word timestamps from the voiceover and use script.txt to set each scene's start and end.
Fit each clip to its scene (trim or slow slightly), scale to 1920x1080, 0.5 s crossfades.
Draw overlays frame by frame in Pillow: word-synced captions at bottom center (serif,
soft shadow, dark gradient), a small scene title top left, simple graphics for
<facts>, and the logo on the intro and end card with <official link>.
Colors: <list>. Fonts: <list>. Gentle fades only. Mux the voice and export final.mp4.
```

**Pre-launch checklist** (all of it, or do not post)

- [ ] Someone who has never seen the product watches the first three seconds on mute and can say what it does.
- [ ] Two proofs in different situations; every number has a source.
- [ ] No logo intro; no "Hi, we are...".
- [ ] Captions match the words, read well on a phone, and never cover the key part of the screen.
- [ ] Click and reveal sounds land on their frames; the video still works with sound off.
- [ ] Names pronounced right; no repeated or missing words; links checked against the official source.
- [ ] `ffprobe` matches the brief; export and loudness checked.
- [ ] No addresses, coordinates, internal code names or private data on screen.
- [ ] Clips ready, cover made last, native upload, and a person presses post.

**Pitfalls**

1. **Treating a one-click video skill as the finish line.** Everything made that way looks the same. Start with your own story and proof.
2. **Copying a big company's film.** The camera language is theirs; with your logo on it, it is still their film.
3. **One-click AI music.** It hits the beats but never builds. If the cut follows the music, choose the track yourself and lock the BPM.
4. **Text or numbers inside AI video.** They come out garbled. Draw them in code, always.
5. **Fake screens or invented data.** Viewers spot it at once. Use the real product.
6. **Changing the style after the video exists.** Change it on stills.
7. **Template look-alikes.** Kinetic film, content skills and beat-cut skills are leads. Do not publish with them until license, commercial rights and asset sources are checked.
8. **Exporting on launch day.** Finish the checks a day early.
