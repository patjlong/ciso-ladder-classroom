# How The CISO Ladder was built

The game uses a branching story to teach how cybersecurity responsibilities change from entry-level work to executive leadership. Choices affect skill, reputation, trust, burnout and story flags. Later episodes read those values to determine dialogue, routes and ending eligibility. It was developed as a classroom activity rather than a single linear slide deck.

- `game/episodes/` contains the story, timed choices, consequences, scene variants and branches. `game/cl.js` runs the story. `game/recap.js` explains the choices after each episode.
- `game/assets/` contains character puppet rigs, layered backgrounds, effects, synthesized dialogue and lip-sync cues. AI-assisted original character art was assembled into reusable poses. Local text-to-speech generated dialogue and Rhubarb supplied phoneme cues. The browser loads the finished assets. Runtime needs no generative AI service.
- `present/tree.json` is the map's story graph. `present/lens.json` and `present/traits.json` add teaching notes and tag choices. The presenter animates choice paths and compares the reported endings.
- `host/server.mjs` serves the player and presenter and provides the same-origin classroom tally. It creates isolated rooms, assigns aliases and validates choice IDs against the story map.

To adapt the lesson, edit the story JSON, then update the companion map and traits so the presenter displays the same options and outcomes. Run the tests and play a path across all five episodes, including at least one timed decision and one alternate ending. The original class materials and temporary production files are outside this repository.
