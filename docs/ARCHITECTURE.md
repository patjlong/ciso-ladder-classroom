# Architecture and game flow

[Home](../README.md) · [Hosting](HOSTING.md) · [Story metrics](SCORING.md) · [Rebuild guide](HOW-IT-WAS-BUILT.md)

## What runs where

```mermaid
flowchart LR
  ZIP[GitHub source download] --> HOST[Node classroom host]
  HOST --> STATIC[Local story, presenter, media and libraries]
  STATIC --> PHONE[Player browser]
  STATIC --> MAP[Presenter browser]
  PHONE --> STATE[Character state and branching on device]
  PHONE -->|Optional anonymous batches| ROOM[In-memory classroom room]
  ROOM -->|Keyed event polling| MAP
```

The [story player](../game/index.html) runs the rules on the device. [`game/cl.js`](../game/cl.js) handles playback, choices, and stat updates. [`game/director.js`](../game/director.js) translates authored episode data into story beats. The [room host](../host/server.mjs) serves the pages and media and validates incoming votes against the map. The story can run without a live room. The presenter polls only the room it created.

## A classroom session

```mermaid
sequenceDiagram
  participant M as Presenter map
  participant S as Node host
  participant P as Player phone
  M->>S: Create room and receive presenter key
  M-->>P: Display QR with room ID
  P->>P: Build character and play a scene
  P->>S: Send anonymous choices in a batch
  S->>S: Validate choices and deduplicate
  M->>S: Poll after the last received event
  S-->>M: New choices and reported endings
```

The browser tab retains the presenter key for reload. Players send a random playthrough ID, choice IDs and option indices, decision timing, and the reported ending. The server assigns aliases. The player’s character name stays in that browser. This host keeps room data in memory for up to three hours and loses it on restart.

## How the content gets to the map

```mermaid
flowchart LR
  A[Episode JSON and hand-built alert scene] --> B[Story director]
  A --> C[Python map export]
  B --> D[Playable scenes and choices]
  C --> E[Tree JSON with stable choice IDs]
  E --> F[Presenter tour and branching map]
  G[Lens notes, traits, and scene stills] --> F
  D -->|Same choice IDs in tally events| F
```

The same choices appear in the playable story and the graph because both use IDs of the form `scene#number`. The map exporter includes a mirror of the manually authored `1.3#1` alert. Update both copies if you edit that scene. [Source and rebuild workflow](HOW-IT-WAS-BUILT.md)
