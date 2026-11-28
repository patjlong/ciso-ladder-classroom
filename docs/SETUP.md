# Set up The CISO Ladder

[Home](../README.md) · [Player guide](HOW-TO-PLAY.md) · [Facilitator run of show](RUN-OF-SHOW.md)

## Download

1. On the GitHub repository home page, choose **Code → Download ZIP** and extract it. If you use Git, copy the repository URL from the **Code** menu and clone it instead.
2. Install [Node.js](https://nodejs.org/en/download) **22.12 or later**. `node --version` and `npm --version` confirm that the required commands are available.
3. Open a terminal in the folder containing `package.json`, then run `npm ci`. The first install uses internet access for the npm packages. The game and voice files run locally afterward.

## Launch on one computer

```sh
npm start
```

- **Solo play.** Open [the story](http://127.0.0.1:8790/game/). Tap the title to create a character and start Episode 1.
- **Classroom preview.** Open [the presenter map](http://127.0.0.1:8790/present/). Click **Open player link** below the QR to join its room in another tab. The map records choices when the player submits a batch, usually at the end of an episode.
- **Stop.** Close the browser tabs and press `Ctrl+C` in the server terminal when finished.

## Set up a classroom

1. Put the host and student devices on the same trusted network. Start the server using `npm start -- --lan`. Use the host's IPv4 address from its network settings. For example, if your host uses `192.168.1.40`, open `http://192.168.1.40:8790/present/`.
2. Project the presenter and test its QR from a phone. The QR uses the address in the presenter tab. Give students the **Open player link** if they can't scan on their device.
3. Use `→` and `←` to step through the tour. Drag to explore and scroll to zoom. The [facilitator run of show](RUN-OF-SHOW.md) has a seven-minute class demo and discussion prompts.
4. To start another group, close the presenter tab and open a fresh one. Reloading the same tab resumes its room. Rooms expire after three hours, or when the server stops.

## Solve setup problems

| Symptom | What to check |
| --- | --- |
| npm reports a missing `package.json` | Open the terminal in the extracted game folder. |
| The port is already in use | Try `npm start -- --port 8792`. Use that port for the player and presenter. Add `--lan` if phones need to join. |
| Phones can't join | Open the presenter using the host's LAN address. Check whether the classroom network allows devices to reach each other. If needed, use solo play on the projector and ask students to call out choices. |
| Presenter map stays at zero | Open the specific player link from the presenter. The solo address does not submit choices. Wait for a chapter to end so the next vote batch arrives. |

The tally uses generated aliases on your host. Character names stay on each device. See [classroom operation and privacy](../SECURITY.md).
