# Set up The CISO Ladder

[Home](../README.md) · [Player guide](HOW-TO-PLAY.md) · [Facilitator run of show](RUN-OF-SHOW.md) · [LAN and remote hosting](HOSTING.md)

## Download

1. Sign in to GitHub if the repo is private. On the repository home page, choose **Code → Download ZIP**, then extract the whole ZIP to a folder you can write to. The voice and art files are included. Or copy the repository URL from **Code** if you use Git.
2. Install [Node.js](https://nodejs.org/en/download) **22.12 or later**. Node.js includes npm. Open a new terminal and check `node --version` and `npm --version` if needed.
3. Open the extracted folder that contains `package.json`, `Launch.cmd`, and `Launch.command`. The launcher installs pinned dependencies for you on the first run. It needs internet access for that initial download.

## Launch on one computer

| Computer | First run |
| --- | --- |
| Windows | Double-click [`Launch.cmd`](../Launch.cmd) from the extracted folder. |
| macOS | Open [`Launch.command`](../Launch.command). If it does not open as a script, open Terminal in the project folder and run `node tools/launch.mjs`. |
| Linux or terminal on any platform | From the folder with `package.json`, run `node tools/launch.mjs`. |

The launcher installs the pinned npm dependencies when needed, starts the server, and opens the presenter in your default browser. Keep the terminal running during play. Use `npm ci` followed by `npm start` if you prefer manual control, then open the address printed by the server.

- **Solo play.** Open [the story](http://127.0.0.1:8790/game/). Tap the title to create a character and start Episode 1.
- **Classroom preview.** Open [the presenter map](http://127.0.0.1:8790/present/). Click **Open player link** below the QR to join its room in another tab. The map records choices when the player submits a batch, usually at the end of an episode.
- **Stop.** Close the browser tabs and press `Ctrl+C` in the server terminal when finished.

## Set up a classroom

1. Put the host and student devices on the same trusted network. Stop the first-run server using `Ctrl+C`. Run `node tools/launch.mjs --lan` from the project folder. It prints possible host IPv4 addresses. For example, if your host uses `192.168.1.40`, open `http://192.168.1.40:8790/present/`.
2. Project the presenter and test its QR from a phone. The QR uses the address in the presenter tab. Give students the **Open player link** if they can't scan on their device.
3. Use `→` and `←` to step through the tour. Drag to explore and scroll to zoom. The [facilitator run of show](RUN-OF-SHOW.md) has a seven-minute class demo and discussion prompts.
4. To start another group, close the presenter tab and open a fresh one. Reloading the same tab resumes its room. Rooms expire after three hours, or when the server stops.

For participants on another network, see [Tailscale Serve or Funnel](HOSTING.md#remote-access-through-tailscale). These options require one extra origin setting for the classroom tally. GitHub Pages can describe the project and link to the server. It is optional. [Hosting choices](HOSTING.md#where-github-pages-fits)

## Solve setup problems

| Symptom | What to check |
| --- | --- |
| npm reports a missing `package.json` | Open the terminal in the extracted game folder. |
| The port is already in use | Try `node tools/launch.mjs --port 8792`. Use that port for the player and presenter. Add `--lan` if phones need to join. |
| A browser tab did not open | Copy the **Presenter on this computer** address from your terminal. LAN mode prints possible host addresses. |
| Phones can't join | Open the presenter using the host's LAN address. Check whether the classroom network allows devices to reach each other. If needed, use solo play on the projector and ask students to call out choices. |
| Presenter map stays at zero | Open the specific player link from the presenter. The solo address does not submit choices. Wait for a chapter to end so the next vote batch arrives. |

The tally uses generated aliases on your host. Character names stay on each device. See [classroom operation and privacy](../SECURITY.md).
