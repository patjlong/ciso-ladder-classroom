# The CISO Ladder

**A branching cybersecurity career game.** Built for a JMU computer security management class. Make choices across five episodes, see how your career changes, and compare paths on a live classroom map.

[Download](#download) · [Launch](docs/SETUP.md#launch-on-one-computer) · [Classroom setup](docs/SETUP.md#set-up-a-classroom) · [How to play](docs/HOW-TO-PLAY.md) · [Run of show](docs/RUN-OF-SHOW.md)

![The CISO Ladder presenter focuses on the 3 AM alert decision and displays the route map around it](docs/images/presenter-map.webp)

*The presenter map connects decisions and their consequences. The screenshot shows a sample room. Use the QR from your own presenter to join your class.*

## Download

On GitHub, choose **Code → Download ZIP**, extract it, and open a terminal in the folder containing `package.json`. You can also clone from the **Code** menu. Install [Node.js](https://nodejs.org/en/download) **22.12 or later** first.

## Quick start

```sh
npm ci
npm start
```

Open [the story](http://127.0.0.1:8790/game/) for solo play, or [the presenter](http://127.0.0.1:8790/present/) to try the live map. Click **Open player link** below the presenter QR to test its room. [Full setup, classroom networking, and troubleshooting](docs/SETUP.md)

## What students do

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
| [How it was built](docs/HOW-IT-WAS-BUILT.md) | Episodes, story engine, character art and audio, presenter map, and local tally. |
| [Privacy and classroom operation](SECURITY.md) | Room lifetime, local data, and what players send to the map. |
| [Asset credits](docs/ASSET-CREDITS.md) | Credits for audio and software dependencies. |

## Develop and test

The [story player](game/) reads the [five episode files](game/episodes/). The [presenter](present/) displays the story tree and uses the [same-origin classroom server](host/) for anonymous tallies. Run `npm test` for the story-data and room checks. If you change a choice or route, update the companion map and verify both the story and the tally.

The original code is available under [MIT](LICENSE). Audio, media, and dependencies have the terms listed in the [asset credits](docs/ASSET-CREDITS.md).
