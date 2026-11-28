# The CISO Ladder

**A branching cybersecurity career game.** Built for a JMU computer security management class. Make choices across five episodes, see how your career changes, and compare paths on a live classroom map.

[Download](#download) · [First launch](docs/SETUP.md#launch-on-one-computer) · [Play with others](docs/HOSTING.md) · [How to play](docs/HOW-TO-PLAY.md) · [Run of show](docs/RUN-OF-SHOW.md)

![The CISO Ladder presenter focuses on the 3 AM alert decision and displays the route map around it](docs/images/presenter-map.webp)

*The presenter map connects decisions and their consequences. The screenshot shows a sample room. Use the QR from your own presenter to join your class.*

## Download

On GitHub, choose **Code → Download ZIP** and extract it. Open the folder containing `package.json` and the launchers. Install [Node.js](https://nodejs.org/en/download) **22.12 or later**. You can also clone from the **Code** menu. [Download and installation walkthrough](docs/SETUP.md#download)

## Quick start

| Platform | Start here |
| --- | --- |
| Windows | Double-click [`Launch.cmd`](Launch.cmd) in the extracted folder. |
| macOS | Open [`Launch.command`](Launch.command) in the extracted folder. |
| Terminal | Run `node tools/launch.mjs` from the game folder. |

The launcher installs npm dependencies on first run, starts the server, and opens the presenter. Click **Open player link** under its QR to try the room, or open [the story](http://127.0.0.1:8790/game/) for solo play. Keep the launcher window open. [Manual commands and troubleshooting](docs/SETUP.md)

**For a class:** One server runs the story, presenter, and live tally. Use [LAN hosting](docs/HOSTING.md#same-room-wi-fi) on a trusted shared network, or [Tailscale](docs/HOSTING.md#remote-access-through-tailscale) for remote devices. GitHub Pages is optional.

## What students do

```mermaid
flowchart LR
  A[Create a character] --> B[Make a choice] --> C[Follow its consequences] --> D[Compare career paths]
```

1. **Create a character.** Pick a look, optionally give the character a fictional name, and start the story.
2. **Make decisions.** Read the scene, choose a response, and watch for timed choices. Decisions change skill, reputation, trust, burnout, and later opportunities.
3. **Compare careers.** Read the episode recaps, talk through the final path, then try a different choice. The classroom map tallies choices and endings using generated aliases.

| Create a character | Make a story choice |
| :---: | :---: |
| <img src="docs/images/character-picker.webp" width="275" alt="Mobile character creator with appearance options and an optional fictional name"> | <img src="docs/images/story-choice.webp" width="275" alt="Mobile story scene with four response options beneath the dialogue"> |

[Read the complete player guide](docs/HOW-TO-PLAY.md)

## Teach with it

| Resource | What's inside |
| --- | --- |
| [Setup and launch](docs/SETUP.md) | Run the story yourself or start a classroom room with the map and a QR. |
| [Facilitator run of show](docs/RUN-OF-SHOW.md) · [PDF](docs/RUN-OF-SHOW.pdf) | A seven-minute demonstration, presenter controls, and discussion prompts. |
| [Learning materials and cases](docs/LEARNING-SOURCES.md) | Classroom case backgrounds, sources for career data, and certification research. |
| [Story metrics and endings](docs/SCORING.md) | Skill, reputation, trust, burnout, route rules, ending conditions, and live awards. |
| [Architecture diagrams](docs/ARCHITECTURE.md) | Story runtime, live room, and the relationship between episodes and the map. |
| [LAN and remote hosting](docs/HOSTING.md) | Network choices, Tailscale setup and shutdown, and where GitHub Pages fits. |
| [How it was built](docs/HOW-IT-WAS-BUILT.md) | Writing branches, preparing the media, exporting the map, and testing another version. |
| [Privacy and classroom operation](SECURITY.md) | Room lifetime, local data, and what players send to the map. |
| [Asset credits](docs/ASSET-CREDITS.md) | Credits for audio and software dependencies. |

## Develop and test

The [story player](game/) reads the [five episode files](game/episodes/). The [presenter](present/) displays the story tree and uses the [same-origin classroom server](host/) for anonymous tallies. Run `npm test` for the story-data and room checks. After editing choices, use `python tools/build-tree.py` to regenerate the companion map. [Rebuild workflow](docs/HOW-IT-WAS-BUILT.md#recreate-or-adapt-the-story)

The original code is available under [MIT](LICENSE). Audio, media, and dependencies have the terms listed in the [asset credits](docs/ASSET-CREDITS.md).
