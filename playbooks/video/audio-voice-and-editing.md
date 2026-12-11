---
slug: audio-voice-and-editing
category: video
title: Audio, voice and editing for AI video
summary: Pick the music before the script, voice the whole read in one take, pin every sound to a frame, and measure loudness after encoding. A playbook for voiceover, music, sound effects, captions, editing and export.
version: 1.0
order: 3
updated: 2026-12-10
source_rev: 4d88182
hero: hero.svg
hero_alt: "Ink sketch: a microphone and headphones beside a waveform on a beat grid, a timeline with caption blocks and a rust tick on one frame, and a loudness meter reading -14"
---

**AI makes the sound and the pictures; code does the parts that must be exact.** A good AI clip with a sloppy soundtrack still feels cheap. The fixes are mostly mechanical: choose the music first and let its beats set the cuts, voice the script in one pass, place each click and reveal on the frame where it happens, and test the final file, not the mix, against the platform's loudness target. A coding agent is very good at all of that once you tell it the numbers.

## Pick your stack

![Pick the editing route by who makes the last fixes. Rendering from code is the default](/playbooks/video/audio-voice-and-editing/edit-route.svg)

| Job | First choice | Alternatives | Trade-off |
| --- | --- | --- | --- |
| **Voiceover, cloud** | The TTS built into your video platform, or Gemini TTS | ElevenLabs, OpenAI TTS | Generate the whole script in one call. Test reads are cheap, so audition many voices. |
| **Voiceover, local and free** | [VoiceStudio](https://github.com/debpalash/VoiceStudio) (many languages, voice cloning or a voice designed from a description, dubbing, dictation, audiobooks, no sign-up) | [CosyVoice](https://github.com/QwenAudio/CosyVoice), [Fish Speech](https://github.com/fishaudio/fish-speech), [Kokoro](https://github.com/hexgrad/kokoro) | Cloning a real person's voice needs that person's consent. |
| **Music** | A person picks the track, filtered by BPM and shape | [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) (local AI music, under 4 GB of VRAM, runs on a Mac), Suno, ElevenLabs | One-click AI tracks hit the beats but rarely build or change. |
| **Sound effects** | [earshot](https://github.com/Leonxlnx/earshot), [plinkfx](https://github.com/maximilianfeix/plinkfx) (274 code-generated CC0 sounds), the [Openverse API](https://api.openverse.org/v1/) (check each item's license) | [MMAudio](https://github.com/hkchengrex/MMAudio) (sound from the picture) | Every sound has to land on a frame. |
| **Captions and word timing** | [faster-whisper](https://github.com/SYSTRAN/faster-whisper) word timestamps, drawn with Pillow, Remotion or HyperFrames | [WhisperX](https://github.com/m-bain/whisperX) (word alignment), [pysubs2](https://github.com/tkarabela/pysubs2) (subtitle files) | Write out how brand names sound, or the transcriber gets them wrong. |
| **Rough cut and batch** | FFmpeg plus [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | [auto-editor](https://github.com/WyattBlue/auto-editor) (cut silence), [LosslessCut](https://github.com/mifi/lossless-cut) (cut without re-encoding), [PySceneDetect](https://github.com/Breakthrough/PySceneDetect) (shot detection), [Concat](https://github.com/jub0t/Concat) (local-first editor with JSON-RPC and MCP, AGPL) | All local, no API keys. |
| **Final edit** | Render from code: [Remotion](https://github.com/remotion-dev/remotion) or [HyperFrames](https://github.com/heygen-com/hyperframes) | [Easy Jianying](https://github.com/YeJe-cpu/easy-jianying) (writes an editable CapCut/Jianying draft, not a finished video), [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | A draft lets a person fix one typo without re-rendering the whole video. |
| **Screen recording** | [OpenScreen](https://github.com/getopenscreen/openscreen), [OBS Studio](https://github.com/obsproject/obs-studio) | | |
| **Stem split, frame interpolation, upscale** | [Demucs](https://github.com/adefossez/demucs), [RIFE](https://github.com/hzwer/ECCV2022-RIFE), [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | | Local and open source. Try on a short clip first. |

Default: FFmpeg and faster-whisper for the exact work, Remotion or HyperFrames for the final render. Use a draft route only when a person will make the last small fixes by hand.

## References worth studying

| Work | What to learn |
| --- | --- |
| [Florence (flxrnc), motion playbook](https://x.com/flxrnc/status/2120207374250049675) | The last mile: export specs for X, loudness, GIF limits, how to render a loop, and a beat grid in frames. |
| [Yangtze_Seventh, music before script](https://x.com/Yangtze_Seventh/status/2114550428616872202) | Ask for music in measurable terms (BPM, drums, shape), have the agent map the beats, then write the script to that map. |
| [beamnxw, sound has an event frame](https://x.com/beamnxw/status/2108616740846420354) | Clicks and reveal sounds line up with what you see. Keep a sound event table next to the visual events. |
| [leaf_sanren, Easy Jianying](https://x.com/leaf_sanren/status/2116151213163245993) | The agent writes an editable editor draft: rough cut a talking head, cut on the beat, place captions on the speech, batch a series. |
| [e1genqq, 20 open-source motion studio skills](https://x.com/e1genqq/status/2116270712390316375) | A complete list from concept to scene, motion, sound and final cut. |
| [maoyang01233685, 20 open-source projects for AI video](https://x.com/maoyang01233685/status/2126876197623836851) | The full chain: picture, voice, lip sync, captions, edit, export. |
| [withchiay, casting a voice](https://x.com/withchiay/status/2121331322962563459) | An audition table, a voice reference for the video model, and a separate pronunciation reference. |
| [Y0urDumble, 20 creative skills](https://x.com/y0urdumble/status/2119793194435027220) | Motion repos and agent skills worth trying. |

![A frame-numbered motion timeline: every key pose sits on a frame, which is what makes sound sync possible. Image: [Florence on X](https://x.com/flxrnc/status/2120207374250049675)](/playbooks/video/audio-voice-and-editing/ref-flxrnc-motion-timeline.jpg)
![A browsable "whole studio" of 20 repos, including the audio and delivery tools named here. Image: [e1genqq on X](https://x.com/e1genqq/status/2116270712390316375)](/playbooks/video/audio-voice-and-editing/ref-e1genqq-motion-studio.jpg)

## Hard rules

![Music first: the track gives a beat map, the beat map sets the scene cuts, and sound events sit on exact frames](/playbooks/video/audio-voice-and-editing/beat-grid.svg)

**Music and rhythm**

1. **Music comes before the script.** Describe it with conditions, not moods: genre, how strong the drums are, whether it builds, peaks, pauses and returns, and the **BPM**. Have the agent map the whole track (which bar the chorus starts on, where it pauses, which beats are strong), then write the script to that map.
2. **Use a beat grid in frames.** `frames per beat = fps × 60 / BPM`. At 120 BPM and 60 fps that is 30 frames.
3. When the picture needs to breathe, the music should change too. Let the agent pick sections from the waveform and add fades.
4. Choose the music before you automate anything. Adding it at the end forces the picture onto beats it was not cut for.

**Voiceover**

5. **Generate the whole script in one take.** Line by line sounds choppy. If it runs long, speed it up slightly and regenerate.
6. **Lock the voice first.** Once chosen, attach it as the reference for the video model. For hard words (brand and place names), make a separate pronunciation clip or spell the sound out in the script.
7. Clone a real voice only with that person's consent. Do not upload family members', guests' or customers' voices and photos to a service you do not trust.

**Captions and precision**

8. **All captions, titles and numbers are drawn by code**, not by the video model: faster-whisper word timing plus Pillow, Remotion or HyperFrames. A safe default style: bottom center, serif, soft shadow, dark gradient behind.
9. Write springs and other animation as closed-form functions of `t`, never integrated frame by frame. Otherwise a renderer that jumps straight to frame 300 lands somewhere else.
10. A loop renders frames 0 to N-1, never frame N. Frame N repeats frame 0 and the loop stutters.

**Sound events**

11. A click lands on the frame the button is pressed. The strongest hit of a reveal sound lands on the frame the result appears. Many sound files start with a soft lead-in or silence, so find the real hit on the waveform and by ear, then offset the clip.
12. Write the sound event table next to the visual events (see the prompts below).
13. Sound should add, not carry. With the sound off, the video must still make sense.

**Export (X as the reference platform)**

14. Video: H.264 High, yuv420p, at most 60 fps, AAC audio, faststart.
15. Loudness: -14 LUFS integrated, true peak at or below -2 dBTP, **measured after AAC encoding**. AAC raises peaks, so a mix that passes before encoding can clip after.
16. GIF limits: 15 MB, 1280×1080, 350 frames, and 300 million pixels in total (width × height × frames). Six seconds at 50 fps is 300 frames: 960×960 fits, 1080×1080 does not. At 60 fps that is 360 frames, over the limit.
17. After rendering, check width, height, frame rate and length with `ffprobe`, and scan for unwanted freezes with `freezedetect`.

**Licenses and privacy**

18. Check the commercial license of every track, sound, font and clip. Free libraries that unlock after sign-in, sound packs bundled with skills, and Openverse items all vary. If you have not checked it, mark it "unverified" and keep it out of anything public.
19. Remotion is free for individuals and companies of up to three people; larger teams need a company license.
20. No street addresses, house numbers, map pins, coordinates or internal code names in the picture, captions or voiceover of anything you publish.

## What you need

- **On your machine**: FFmpeg (with ffprobe), Python with Pillow and faster-whisper (optional: WhisperX, [librosa](https://github.com/librosa/librosa) for beat detection, pysubs2, PySceneDetect), and Node for Remotion or HyperFrames. faster-whisper downloads its speech model on first run, which takes a few minutes.
- **A coding agent**: Claude Code or Codex. Leave paid services you do not need switched off.
- **Agent skills**: [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (42 FFmpeg tools: trim, join, cut silence, karaoke captions, landscape to vertical, loudness normalization, platform export; it can run as an MCP tool and checks length and resolution after each edit), the official [Remotion skills](https://github.com/remotion-dev/skills) (no license declared yet), and HyperFrames skills (`npx hyperframes skills update`).
- **Easy Jianying, if you want an editable draft.** It turns a talking-head rough cut, beat cuts, captions placed on speech, or a batch series into a draft a person can fix by hand. Notes before you install:
  - It needs the desktop editor on a Mac.
  - Editor versions 6.0 to 11.6 can write new drafts and read or change existing ones. From 11.7 on it can only write plain drafts for the editor to open; it cannot read existing ones back.
  - It reuses the editor's own encryption rather than cracking it, but it is unofficial and an editor update can break it.
  - The author reports a 316-second talking head cut to 242 seconds (a hand cut was 232) with 99% of content kept, and beat positions off by 2 ms on average. During export it drives the editor window, so leave the computer alone.
  - To install, ask your agent to install the repo and its skills.
- **Budget**: voice test reads cost cents; most platforms include TTS; local tools are free and cost time and GPU. Set a limit and have the agent ask before going over.

## The brief to hand your agent

```yaml
# brief.audio.yaml
title: "<name>"
deliverable: "<60 s explainer / 20 s feature demo / batch series>"
platforms: [X, Reels]
length_sec: 60
language: "en"
voice:
  provider: "platform-tts | gemini-tts | voicestudio | cosyvoice | elevenlabs"
  casting: {type: "", pitch: "", pace: "", test_line: ""}
  reading: "one-take"
  pronunciations:            # brand and place names -> how they sound, or a reference clip
    - {word: "", say_as: ""}
  consent_ok: true           # required if cloning a real voice
music:
  source: "human-picked | ace-step | licensed"
  bpm: 0
  style: ""
  shape: "build-peak-pause-return"
  license_checked: false
sfx_events:                  # the sound event table
  - {event: "button press", frame: 195, sound: "click transient"}
  - {event: "result reveal", frame: 210, sound: "reveal accent"}
captions: {engine: "faster-whisper", word_aligned: true, style: "bottom-center serif, soft shadow, dark gradient"}
edit:
  route: "remotion | hyperframes | ffmpeg | easy-jianying"
  fps: 30
  resolution: "1920x1080"
export:
  target: "X"
  video: "H.264 High, yuv420p, AAC, faststart"
  loudness: "-14 LUFS integrated, <= -2 dBTP, measured after AAC"
must_not: ["addresses, house numbers, coordinates, internal code names", "assets with unverified licenses"]
done:
  - "no misread, repeated or dropped words; brand names correct"
  - "captions match the words and read clearly on a phone"
  - "cuts on the beat; clicks and reveals on their event frames"
  - "final file about -14 LUFS, true peak <= -2 dBTP, measured after encoding"
  - "ffprobe matches the brief; no unexpected freezes; loops have no doubled frame"
  - "every track, sound, font and clip has a recorded license"
```

## Step by step

![Seven phases, each with a gate. A loudness fail goes back to the mix; a cut that misses the beat goes back to the beat map](/playbooks/video/audio-voice-and-editing/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Sound plan** | Set the deliverable and platforms. Decide the language, tone and who reads: a person, TTS or a cloned voice (ask the person first). Set the music shape and a BPM range. | Sound direction and budget approved by you |
| **P1 Voice and music** | Have the agent propose voices (type, pitch, pace, a test line) in a table and generate a batch of test reads. Pick a track by BPM from a library, or generate candidates locally with ACE-Step, then map the beats with librosa. Record the source and license of every track and sound. | Chosen voice, chosen track, beat map, license log |
| **P2 Script to the beat** | Place scenes on the beat map (for example scene 3 on the first beat of the chorus, scene 9 on the first beat after the pause). Generate the voiceover in one take; check the length and adjust the pace if needed. | Script with beat marks; voiceover file |
| **P3 Alignment** | faster-whisper word timestamps on the voiceover; build the caption timeline; fix misheard brand names from the pronunciation list. Mark scene starts and ends so video clips can be trimmed or retimed to fit. | Caption timeline; scene timing |
| **P4 Effects and mix** | Place sounds from the event table: clicks on the press frame, the hit of a reveal on the result frame, offsets found on the waveform. Fade music in and out under the voice, and let it settle at the closing hold. Save the mix as stems. | Stems: voice, music, effects |
| **P5 Edit and export** | Code route: render in Remotion or HyperFrames, encode with FFmpeg to the target spec. Draft route: write an Easy Jianying draft, fix by hand, export. Measure loudness on the final file, check specs with ffprobe and scan for freezes. | Final file plus check output |
| **P6 Review and archive** | Run the checklist in `done`. Keep the brief, script, captions, stems, license log and final file in one folder. | All checks pass |

![Export loop: encode, then measure the encoded file. Over the peak limit means lower the mix and encode again](/playbooks/video/audio-voice-and-editing/export-loop.svg)

## Prompts and pitfalls

**Voice audition** (after withchiay): ask the agent to propose, for each speaker, a voice type, pitch, pace and one test line, laid out as a table so you can compare. After you pick, attach the chosen voice as a reference for the video model, and generate a separate clip that says the brand name correctly.

**Music and beat map** (after Yangtze_Seventh):

```text
I don't want "warm" or "electronic". I want: genre <x>, drums <strong / light>,
shape build -> peak -> pause -> return, BPM 90-110.
Once a track is chosen, map it: which bar the chorus starts, where it pauses, which beats are strong.
Write the script to that map: scene N on the first beat of the chorus, scene M on the first beat after the pause.
Pick sections from the waveform and add fades.
```

**Sound event table** (after beamnxw). Keep it beside the visual events and offset each clip so its real hit lands on the frame:

```text
BUTTON PRESS    frame 195    click transient
RESULT REVEAL   frame 210    reveal accent
CLOSING HOLD    frame 438    music settles
```

**Caption alignment**:

```text
Use faster-whisper to get word timestamps from voiceover.wav.
Using script.txt, work out when each scene starts and ends.
Draw captions bottom center, synced to the words: serif font, soft shadow, dark gradient behind.
Let the first-run model download finish before timing anything.
```

**Export and checks** (specs after flxrnc; `loudnorm` is standard FFmpeg usage):

```bash
# Encode for X (60 fps; use -r 30 for 30 fps)
ffmpeg -i film.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -r 60 -crf 18 \
       -c:a aac -b:a 192k -movflags +faststart film_x.mp4

# Measure loudness and true peak on the final file, not the mix
ffmpeg -i film_x.mp4 -af ebur128=peak=true -f null -

# Look for unwanted freezes
ffmpeg -i film.mp4 -vf freezedetect=n=-60dB:d=0.5 -map 0:v:0 -f null -

# Check the specs
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,avg_frame_rate,duration -of json film_x.mp4
```

If the mix needs to reach -14 LUFS, run `loudnorm=I=-14:TP=-2` on the audio first, then measure the encoded file again. If true peak is above -2 dBTP, lower the level and encode again.

**Pitfalls**

1. **Relying on a one-click AI track.** It hits beats but never changes. A person picks; the agent cuts.
2. **Writing the script before choosing the music.** The picture ends up forced onto beats.
3. **Generating the voice line by line.** The delivery breaks up. Do it in one take.
4. **Measuring loudness before encoding.** AAC can push peaks into clipping. Measure the final file.
5. **A 1080×1080, 60 fps GIF.** It breaks the 300-million-pixel limit. Do the math first.
6. **Installing Easy Jianying on a machine without the Mac desktop editor.** It will not run.
7. **Merging AGPL code such as Concat into a closed product.** Use it as a separate tool, or check the license first.
8. **"Free after sign-in" music libraries.** Read the terms before any commercial release.
