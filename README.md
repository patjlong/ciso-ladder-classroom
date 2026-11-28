# The CISO Ladder

A branching career simulation created for a JMU computer security management class. Start as an early-career security professional, make decisions across five episodes and see how they affect your career. A separate presenter map lets a class compare branches and outcomes while playing on phones.

## Download and run

1. Select **Code → Download ZIP** in this repository and extract it. Open a terminal in the folder containing `package.json`. Install [Node.js](https://nodejs.org/en/download) **22.12 or newer** if needed.
2. Run:

   ```sh
   npm ci
   npm start
   ```

3. For solo play, open **http://127.0.0.1:8790/game/**. For the class map, open **http://127.0.0.1:8790/present/**. Click the player link under its QR to test both sides. Stop the host with **Ctrl+C**.

Use `npm start -- --port 8792` if port 8790 is busy. Git users can clone the repository in place of the ZIP.

### Use it with a class

Put the presenter and phones on a trusted network that allows devices to communicate. Start the server with `npm start -- --lan`. Open the presenter using the host's LAN IPv4 address, for example `http://192.168.1.40:8790/present/`. The QR uses the address you opened. Test it from a phone before class. If the network blocks peer connections, use an approved alternate network or play through together on the projector.

The presenter creates a new classroom room in a fresh browser session and resumes it on reload in the same tab. The QR includes only the room identifier. The map receives anonymous choices and endings submitted to your server. The player joins as a generated alias such as **Player 1** on the map. The character name stays in the player's browser. A room lasts for three hours or until you stop the host. Close the presenter tab and reopen it for a fresh room.

## Play

1. Tap the title, pick a character look, and enter an optional fictional name. It appears in your story.
2. Read the dialogue. Tap an option when a decision appears. Watch the timer on urgent decisions. The game can choose a default if the timer expires.
3. Read the chapter recap. Skill, reputation, trust and burnout influence later scenes and endings. Keep the same tab open during a full playthrough.
4. Compare endings and ask which decision changed the path. Try another playthrough to explore a different career route.

In the classroom, sound starts off on player phones. Use headphones if turning sound on. The map uses the **left/right arrows** to move through its tour and lets the presenter pan or zoom. `H` hides the awards names.

- [Facilitator run of show](docs/RUN-OF-SHOW.md) · [Printable PDF](docs/RUN-OF-SHOW.pdf)
- [How it was built](docs/HOW-IT-WAS-BUILT.md)
- [Asset credits](docs/ASSET-CREDITS.md)

## Develop and test

Run `npm test` for the story-data and self-hosted room checks. Edit scenario data in `game/episodes/` and the map under `present/`. The original source code is available under [MIT](LICENSE). Audio, media and dependencies have the terms listed in the asset credits. The classroom server needs no shared relay, student accounts or external API keys. See [classroom privacy](SECURITY.md).
