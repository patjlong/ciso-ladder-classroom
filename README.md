# The CISO Ladder

A five-episode branching cybersecurity career game for JMU CIS 424 (Computer Security Management), with a live map for classroom discussion.

## What it does

- Create a fictional character and play through five episodes spanning entry-level security work and executive leadership.
- Make decisions under time pressure that affect skill, reputation, trust, burnout, and later story routes.
- Use episode recaps to connect choices and consequences to real security responsibilities.
- Compare branches and endings on a live presenter map that groups classroom choices under generated aliases.

| Character creator | Timed story choice |
| --- | --- |
| ![Character creator with appearance, name, pronoun, and voice options](docs/images/portfolio-character.png) | ![A timed decision in the opening security operations scenario](docs/images/portfolio-choice.png) |

![Local presenter map focused on the opening alert decision](docs/images/portfolio-presenter.png)

## Why I built it

I built this for JMU CIS 424 to give classmates a way to discuss how security decisions change as responsibility grows. I wanted players to make a call under pressure, see what it costs, and compare their reasoning with people who took a different path.

## How I build with AI

I don't build with just one coding assistant. I combine and orchestrate several: Claude Code, Codex, Gemini through Antigravity, Grok, local Qwen models, and local Inkling 2 Mini models that I run with llama.cpp on my own Mac mini, along with other open source tools. Not all of them were used here. On this project our team chose the topic, directed the design, and reviewed every part of the AI-generated work.

Tools that worked on this game:

- Claude built the game code, animation, and presenter map, and drafted the route storylines, the real-world notes on the presenter map, the award tags, and our speaker notes.
- Grok drafted the story text for the five base episodes.
- Codex generated the scene and character art through OpenAI image generation and reviewed parts of the engine code for performance and correctness.
- Kokoro, a local text-to-speech model, generated the character dialogue ahead of time as audio files.
- Depth Anything V2 Small produced the depth maps for the layered backgrounds.
- Rhubarb Lip Sync, a non-generative tool, turned each voice line into mouth cues for lip-sync.

This portfolio copy was prepared by Codex, reviewed by Gemini through Antigravity, and orchestrated and screened for private information by Claude Code, under my direction.

## Architecture

```mermaid
flowchart LR
  E[Episode JSON] --> P[Browser player]
  E --> X[Python map exporter]
  X --> M[Presenter map]
  P -->|Classroom choice batches| H[Node.js host]
  H -->|Room events| M
```

| Component | Responsibility |
| --- | --- |
| [Player](game/) | Runs scenes, timed choices, state changes, and recaps in the browser. |
| [Presenter](present/) | Renders the branching map and displays live choice counts and endings. |
| [Host](host/server.mjs) | Serves both views and keeps classroom rooms in memory. |
| [Map exporter](tools/build-tree.py) | Builds the presenter graph from episode data, with a matching entry for the scripted opening alert. |

## How it works

- Choices update four career metrics and story flags. Later scenes and endings read that state, so a choice can matter after its episode ends. See [scoring and routes](docs/SCORING.md).
- Classroom mode sends decision and ending data to the same host. Character names stay on the player device. The host validates choice IDs, assigns aliases, and requires a room key to read presenter events. See [classroom privacy](SECURITY.md).
- AI-assisted art, synthesized dialogue, and Rhubarb lip-sync cues are shipped as assets. Gameplay needs no AI service or API key. See [how I build with AI](#how-i-build-with-ai), [how it was built](docs/HOW-IT-WAS-BUILT.md) and [third-party asset credits](docs/ASSET-CREDITS.md).

## Quickstart

Requires Node.js 22.12 or later, npm, and a current browser. From the repository root:

```sh
npm ci
npm start
```

Open [solo play](http://127.0.0.1:8790/game/) or the [classroom presenter](http://127.0.0.1:8790/present/). To try the tally on one computer, open the player link under the presenter's QR code in a second tab and finish the first episode. See the [setup guide](docs/SETUP.md) for launchers and the [hosting guide](docs/HOSTING.md) for separate devices.

## Tests

```sh
npm test
python -I tools/build-tree.py --check
```

All three Node tests passed on Node.js 22.22.2. They cover episode and map consistency, room isolation and privacy, and the configured HTTPS proxy origin. The Python check passed and confirmed that the committed presenter graph matches the exporter output. Python 3 is needed only for the map tools.

## Status and limitations

This classroom release supports solo and supervised group play. The default server binds to loopback. Classroom rooms expire after three hours and disappear when the host exits. Live choices normally arrive in batches, and the game has no accounts or persistent classroom reporting. The [facilitator guide](docs/RUN-OF-SHOW.md) includes a fallback for classrooms where devices cannot reach the host.

## Repository layout

```text
.
|-- docs/           Setup, facilitator guide, credits, and screenshots
|   `-- images/
|-- game/           Browser player
|   |-- assets/
|   `-- episodes/
|-- host/
|   `-- server.mjs
|-- present/        Classroom map, graph, and teaching notes
|   `-- stills/
|-- tests/
|   `-- host.test.mjs
|-- tools/          Launch, map export, and browser route checks
|-- Launch.cmd
|-- Launch.command
|-- package.json
`-- REFLECTION.md
```

[Project reflection](REFLECTION.md) · [MIT license for original code](LICENSE) · [Media and dependency terms](docs/ASSET-CREDITS.md)
