---
slug: board-and-card-games
category: game
title: Board, card and turn-based games with AI agents
summary: Write the rulebook first, let a simulator set the numbers, then build the board. A step-by-step playbook for digital board games, card games, deckbuilders and turn-based tactics made with coding agents.
version: 1.0
order: 1
updated: 2026-12-09
source_rev: aa7bd9f
hero: hero.svg
hero_alt: "Ink sketch: a rulebook, a hex board with dice and cards, and a simulation printout whose bars climb to an 80% target"
---

**Rules before visuals, simulation before playtesting.** In this genre the fun lives in the rules and the balance. The biggest thing an agent adds is not the UI: it is turning the rules into a program and playing thousands of games overnight, which no human playtest group can do.

## Pick an engine

![Pick the engine by where people will play. three.js is the default](/playbooks/game/board-and-card-games/engine.svg)

| Use | When | Real cost | Evidence |
| --- | --- | --- | --- |
| **three.js** (default for digital) | 3D board, dice, card-flip animation, AI opponents, playable in a browser | $0 | Meng To built a Catan-style three.js game with animation, info cards, AI players and trading. [Post](https://x.com/MengTo/status/2097291240672993773) |
| HTML/CSS cards (a card is a web page) | 2D cards, deckbuilding, anything you will print | $0 | Nick Farina rendered each card as a web object with an art slot, generated art with one click and laid out 9 cards per page for printing. [Write-up](https://nfarina.substack.com/p/creating-my-own-dcc-board-game) |
| Paper (print and play) | Family or friends at a table | Paper plus 2 to 3 hours | Same write-up: about half the time went to cutting cards |
| Unity or Godot | Steam, mobile stores, online multiplayer | Unity Personal is free under $200K revenue; Godot is free | Co-op roguelite card game *Aita*: Claude Code and Codex, 181K lines, 150 to 300 hours, about $100 a month. [Post](https://x.com/tecknewsreport/status/2110353786346594702) |
| Roblox | You already have a Roblox audience | Platform revenue share | A card battler in 11 days with three models, one each for code, art and quick fixes. [Post](https://x.com/wcmF_007/status/2104577887210779056) |

Default: three.js for a digital game. For a game the family plays at the table, build a web editor and print from it.

## References worth studying

| Work | What to learn |
| --- | --- |
| [Meng To, Catan-style three.js game](https://x.com/MengTo/status/2097291240672993773) | The agent used an earlier game as its reference. Every game you finish leaves UI, models, pages and sounds the next one can reuse, so keep a library. |
| [Nick Farina, a home-made Dungeon Crawler Carl board game](https://x.com/nfarina/status/2099617920322273535) ([long read](https://nfarina.substack.com/p/creating-my-own-dcc-board-game)) | The full home workflow: talk through the setting for 10 minutes, get a rulebook, build a web map editor and a web card designer, print, then **simulate 4,000 games to tune the win rate to about 80%**. The real game came down to the final turn, as the simulator predicted. |
| [Meng To, *Cinderkeep* turn-based castle battle](https://x.com/MengTo/status/2123355714693521766) | Two days of work. Start from a fake finished screenshot, generate the characters through an image-to-3D MCP, and have a fresh agent score each round (3.8 to 7.6 over ten rounds on day one). He published [all 78 prompts](https://fil.design/d/ce4c0f0c-89ad-40c9-abd9-d899eaca7486/cinderkeep-prompts.md). |
| [Meng To, an earlier turn-based battle](https://x.com/MengTo/status/2118590363225210899) | Camera and UI for turn-based 3D combat. |
| [kashaziz, *Sumito*](https://x.com/kashaziz/status/2120441807603663311) | One Codex prompt made the prototype; three evenings with Claude Code made it a game. A prototype is not a game. |
| [*Aita: The Dark Domain*](https://x.com/tecknewsreport/status/2110353786346594702) | What a long commercial card-game project really costs. |
| [An NFL card game](https://x.com/jaymartt_/status/2103497100692746667) | Scope for pack opening, a battle engine and online play. |
| [ThreeUI, *The Hunt* card game landing page](https://threeui.com/landing-pages/card-game-landing-page) | Visual bar for floating collectible cards, an interactive card inspector and a deck-building intro. |
| [VINCO on Catan](https://x.com/rohanpaul_ai/status/2118455143696064635) | A 0.5M-parameter model beat large frontier models in 36 of 40 Catan games. Large language models are weak at hidden information plus dice, so don't use one as the in-game opponent. |

![*Settlements*, a Catan-style three.js game built with an agent: AI players, trading, info cards. Image: [Meng To on X](https://x.com/MengTo/status/2097291240672993773)](/playbooks/game/board-and-card-games/ref-mengto-settlements.jpg)
![A home-made dungeon board game: printed tiles, standees and custom dice, balanced by simulation. Image: [Nick Farina on X](https://x.com/nfarina/status/2099617920322273535)](/playbooks/game/board-and-card-games/ref-nfarina-dungeon-board.jpg)
![*Cinderkeep*, turn-based castle combat; round one scored 3.8 by a fresh reviewing agent. Image: [Meng To on X](https://x.com/MengTo/status/2123355714693521766)](/playbooks/game/board-and-card-games/ref-mengto-cinderkeep.jpg)
![*Sumito*, an open-source abstract board game polished over three evenings. Image: [kashaziz on X](https://x.com/kashaziz/status/2120441807603663311)](/playbooks/game/board-and-card-games/ref-kashaziz-sumito.jpg)

## Hard rules for this genre

![The balance loop: rules feed a simulator, its report drives the tuning, and only a win rate in range moves you on to the board](/playbooks/game/board-and-card-games/balance-loop.svg)

1. **The rulebook is the source.** Write `RULES.md` first: turn structure, actions, resources, win and loss, ties, edge cases. Code, cards and the simulator all come from it. To change a rule, change the file first.
2. **The simulator sets the numbers.** Have the agent write a simulation from the rules, play thousands of games, and tune toward a target win rate (Farina aimed for about 80%) or a target game length.
3. **Game state is plain data and deterministic.** A state machine plus a seeded random number generator, so any game can be replayed. The UI only draws the state.
4. **No live LLM opponent.** Use rules, heuristics or search, in difficulty levels. It is faster, cheaper and plays better.
5. **A card is a template plus data.** One layout, content from JSON. Generate art in batches from a single style reference card (Farina had the model draw six styles, picked one and cropped a card to use as the reference).
6. **Teach in two minutes.** Meng To's game relies on instruction and info cards. A new player should know what to do on their first turn within two minutes.
7. **Borrow mechanics, make it original.** Claude Code builds original games and games in a genre, not copies of a named game. Describe the mechanics and give it your own theme and art. A home-made adaptation for your own table is one thing; a public release needs an original theme.

![One rules engine feeds the board UI, the simulator and the AI opponent, so every game can be replayed](/playbooks/game/board-and-card-games/architecture.svg)

## What you need

- **Agent skills** from [MengTo/Skills](https://github.com/MengTo/Skills): `build-game-map-editor`, `build-game-inventory` (cards, inventory and saves that never lose state), `design-glass-game-hud`, `build-game-camera-controls` (top-down board, zoom limits, touch), `build-3d-character-selector`, `create-game-vfx`, `build-game-audio-feedback`, `build-mobile-threejs-games`, `test-playable-web-games`, `ship-web-games`, `workflow-score-to-target`. Add [dream-loop](https://github.com/achimala/dream-loop) to chase a target screenshot.
- **Design review**: [Experience Engine](https://github.com/Justin-sky/experience-engine-skill), run in a fresh session to judge rules and pacing.
- **3D pieces and characters**: an image-to-3D service, a low-poly library such as [Polyfork](https://github.com/lucas-martinic/polyfork-catalog), or free local models: [TRELLIS](https://github.com/microsoft/TRELLIS) and [Hunyuan3D-2](https://github.com/Tencent-Hunyuan/Hunyuan3D-2).
- **Card art**: any image model, always fed the same style reference card.
- **Sound**: [plinkfx](https://github.com/maximilianfeix/plinkfx) (274 code-generated CC0 sounds that suit card flips, dice and buttons) and [earshot](https://github.com/Leonxlnx/earshot).
- **Engine MCP servers**, if you ship to a store: [unity-mcp](https://github.com/CoplayDev/unity-mcp) for Unity, [godot-mcp](https://github.com/tomyud1/godot-mcp) for Godot.
- **Publishing to itch.io**: [butler](https://github.com/itchio/butler).
- **Budget**: $0 to $30 in assets for a digital version; use the agent subscription you already have.

## The brief to hand your agent

```yaml
# brief.board.yaml
project: "<name>"
one_liner: "<players, minutes per game, what you are trying to do>"
format: digital-3d          # digital-3d | digital-2d | print-and-play | both
players: {min: 2, max: 4, ai_opponents: true, hotseat: true, online: false}
session_minutes: 30
genre_refs: ["resource gathering and trading (mechanics only)"]
theme: "<your original world in one sentence>"
core_loop: "roll or draw -> gain resources -> build or play cards -> trade or fight -> score"
rules_source: RULES.md      # none yet? have the agent interview you and write it
components:
  board: "<hex grid / square grid / dungeon map image>"
  cards: {types: ["action", "resource", "event"], count: 60, data: cards.json}
  pieces: ["<pieces>"]
  dice: "2d6"
hidden_info: "hands are hidden from other players"
balance_targets:
  win_rate_first_player: "45-55%"
  coop_win_rate: "~80%"     # co-op games only
  avg_turns: 22
ai_opponent: {method: "rules / heuristics / search, no live LLM", levels: [easy, normal, hard]}
camera_controls: {view: "top-down 3/4, rotate and zoom", touch: true}
art_anchor:
  style_reference_card: "<one approved sample card>"
  refs: ["<visual references>"]
onboarding: "a new player knows what to do within 2 minutes; info cards always available"
done:
  - "a full game from setup to scoring; AI opponents never stall; no console errors"
  - "simulator runs >= 2,000 games and reports win rate and average turns inside the targets"
  - "edge-case tests pass: empty deck, ties, illegal moves, reconnect if online"
  - "a new player finishes the first turn within 2 minutes without reading docs"
  - "print version: 9 cards per page, front and back aligned"
```

## Step by step

![Seven phases, each with a gate. Playtest problems go back to the simulator; visual drift goes back to the look](/playbooks/game/board-and-card-games/phases.svg)

| Phase | What to do | Deliverable and gate |
| --- | --- | --- |
| **P0 Design and review** | Talk through the setting for 10 minutes (what you love, what you hate, who plays). Let the agent ask questions, then write `RULES.md`. Review it in a fresh session: are decisions meaningful, is there a dominant strategy, where does the time pressure come from? | `RULES.md` v1, approved by you |
| **P1 Visual anchor** | Generate a six-style mood board, pick one and crop a style reference card. For digital, also make a fake finished screenshot of the board from the game camera. | `reference/style-card.png`, `reference/target-board.png` |
| **P2 Graybox, core loop, simulator** | Plain-data state machine with a seeded RNG that can play a whole game from the command line. Run the simulator for thousands of games and tune. Only then add a simple 2D or 3D board. Use `build-game-map-editor` for maps. | `sim/` report (win rate, turn distribution); playable graybox |
| **P3 Assets** | Cards: template plus `cards.json` plus one-click batch art. Pieces: image-to-3D from an A-pose, gray-background image, or a low-poly library. Dice and tokens procedurally. | Assets plus a source list |
| **P4 Light, shaders, UI, audio** | Animate flips, rolls and scoring. Add info cards and tutorial hints, a glass HUD and sound. Chase the target screenshot and score each round. | Before and after screenshots |
| **P5 Playtest and QA** | Automated edge-case tests; 500 AI-vs-AI games to find stalls; a real new-player test; blind visual scoring. | `qa/` report plus player feedback |
| **P6 Package and ship** | Web: `ship-web-games`. itch.io: butler. Print: a PDF with 9 cards per page, double-sided, with cut lines. | Link or PDF plus changelog |

![P3 in detail: card data, one template and one style card go through a card designer and batch art to the game and to print](/playbooks/game/board-and-card-games/card-pipeline.svg)

## Prompts and pitfalls

Three prompt patterns from Farina's write-up, in short:

- *Map editor:* ask for an interactive browser map editor, and for the agent's own first-pass layout of level one.
- *Card designer:* ask for a card designer site that generates art with one button in the style of a given card, filled with every card for level one.
- *Simulator:* ask for a complete simulation of level one from the rules, a win-probability estimate, and mechanic changes that bring it near an 80% win rate.

A starting prompt for a digital version:

```text
Read RULES.md and brief.board.yaml. Build an original three.js board game in this genre
(resource gathering, trading, building) with an original theme, not a copy.
Game state is plain data with a seeded RNG; the UI only renders state.
Include rule-based AI opponents at three levels, trading, and instruction/info cards.
Reuse UI, models and sounds from reference/ where they fit.
Self-play 500 AI-vs-AI games and report any stuck state before showing me.
```

**Pitfalls**

1. **Building the 3D board before the rules.** You will redo it. Get rules and the simulator working first.
2. **An LLM as the in-game opponent.** Slow, expensive and weak at this.
3. **Art style drift.** Always attach the same style reference card, generate in batches, and pick by hand.
4. **"Make me Catan."** The agent will refuse or rewrite it. Ask for the mechanics with an original theme.
5. **Prototype is not game.** Budget most of your time for P4 and P5.
6. **Hidden information leaks.** In hotseat or online play, test what each player's view shows.
7. **Misaligned double-sided prints.** Ask for a PDF with cut lines and print one test page first.
