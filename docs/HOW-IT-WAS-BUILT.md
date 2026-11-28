# How The CISO Ladder was built

[Home](../README.md) · [Learning sources](LEARNING-SOURCES.md) · [Metrics and endings](SCORING.md) · [Architecture diagrams](ARCHITECTURE.md)

The game uses a branching story to teach how cybersecurity responsibilities change from entry-level work to executive leadership. Choices affect skill, reputation, trust, burnout and story flags. Later episodes read those values to determine dialogue, routes and ending eligibility. It was developed as a classroom activity rather than a single linear slide deck.

The class exercise called for comparing responsibilities and career preparation at different levels. Using the same fictional organization across five episodes makes the changes in responsibility visible. The presenter map lets a group compare careers they did not encounter themselves. The separate story recap keeps the career research visible after the roleplay. [Learning source map](LEARNING-SOURCES.md)

- `game/episodes/` contains the story, timed choices, consequences, scene variants and branches. `game/cl.js` runs the story. `game/recap.js` explains the choices after each episode.
- `game/assets/` contains character puppet rigs, layered backgrounds, effects, synthesized dialogue and lip-sync cues. AI-assisted original character art was assembled into reusable poses. Local text-to-speech generated dialogue and Rhubarb supplied phoneme cues. The browser loads the finished assets. Runtime needs no generative AI service.
- `present/tree.json` is the map's story graph. [`tools/build-tree.py`](../tools/build-tree.py) regenerates it. `present/lens.json` and `present/traits.json` add teaching notes and tag choices. The presenter animates choice paths and compares the reported endings.
- `host/server.mjs` serves the player and presenter and provides the same-origin classroom tally. It creates isolated rooms, assigns aliases and validates choice IDs against the story map.

## Recreate or adapt the story

1. **Define the career rungs.** Research entry, mid-career, and executive roles using the occupation and credential sources. Decide what learners should notice at each rung. For each case, write a fictional scene with plausible competing choices and record which part of the real material it illustrates.
2. **Write episode beats.** Each file under [`game/episodes/`](../game/episodes/) contains scenes, dialogue, choices, timed options, conditional scenes and route rules. Reuse existing location and character IDs to start with the media already included. Add `fx` deltas and flags only when the choices need consequences. The director consumes the same scene data the presenter exporter reads.
3. **Test the state rules.** Use [the metrics reference](SCORING.md) to choose starting values, stat changes, route conditions, and a clear priority for endings. A follow-up scene can depend on a flag from an earlier episode. A replay should make the result of a different decision legible.
4. **Build the map.** With Python 3 installed, run `python tools/build-tree.py` from the repo root. Use `python3` if that is your command. Review `present/tree.json`, then run `python tools/build-tree.py --check`. The hand-authored alert in [`game/ep1.js`](../game/ep1.js) has a matching `ALERT` entry in the exporter. Keep them aligned. Reordering choices changes the stable `scene#number` IDs, so review [lens notes](../present/lens.json), [trait tags](../present/traits.json), and [stills](../present/stills/) when editing choices.
5. **Prepare the media.** The original project used AI-assisted art for scene backgrounds and characters, puppet layers for animation, Kokoro for spoken dialogue, and Rhubarb for lip-sync timing. The browser uses the resulting images, Ogg files and cue data in [`game/assets/`](../game/assets/). Runtime does not call any of the generation tools. The sources and terms for the additional room tone and effects are in [asset credits](ASSET-CREDITS.md).
6. **Verify solo and class play.** Run `npm test`. Use a solo run for story changes. Use a second browser from the presenter QR for room changes. Check that chapter tallies and the reported ending appear, then try an alternate career and one timed choice. The [browser route matrix](../tools/browser-route-matrix.js) records example scripted decision sequences used during development.

The release includes the playable scenes, compiled media, map and map exporter. The original transcripts, production prompts and raw audio or art work files stay outside the repo. A new lesson can reuse the engine and existing media interfaces without those inputs.
