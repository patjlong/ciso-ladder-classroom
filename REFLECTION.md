# Reflection

## Why I built it

I built The CISO Ladder for JMU CIS 424 from the Sprint 2 career-ladder item. The review wanted everyone speaking and ruled out slides. I made a phone game opened from a QR code: a timed call, a visible cost, and a live map.

The October 15 plan recommended 2.5D because no office-wear packs existed. The shipped game reads episode JSON through its own director. An October 20 pass kept the custom engine, since no engine ships the depth shader, GSAP director, lip sync, and live vote relay together. I ruled out AI video. Kokoro shipped. Chatterbox stayed a pilot.

## What went wrong and what I did

Grok's five drafts ran 30 to 35 minutes and needed a 45 percent cut. A review put the median path at 21 to 27 minutes against a 15 to 20 minute slot. Class mode turns voices off by default, shortens holds, and skips the recap, and scene 5.5 came out. Over 10 runs the median was 18.2 minutes.

The route scripts taught the wrong lesson: internal investigation counted as hiding the breach, Fortune 500 was one tap after blaming an employee, and containment was tagged "hothead". A review flagged it. kept_inside and disclosed were added. Shown the Door requires hid_breach with no disclosure. Fortune 500 and The Chair need trust of at least 40 and no blamed employee. My notes do not confirm the award retag was finished.

The style bible said CISSP needs five years of paid experience. ISC2 asks for five years of cumulative full-time experience and accepts unpaid internships. The correction says full-time for CISSP and shows $700K average and $532K median CISO pay. Codex checked speaker content read-only against code, and all nine items were corrected (the recap shows only the first five choices).

Votes first used public ntfy.sh topics, and typed names showed on the board. This release keeps names on the device, uses aliases and a room key, and ships no shared relay. Votes were batched with retry and backoff, and after a map fix a 20-player test rose from 7 fps to 48 fps (49 fps live).

## How I keep AI-written code honest

Claude wrote the code, map, route scripts, and speaker notes. Grok drafted the episodes. Codex made the art and reviewed engine code. A local Qwen model on my Mac mini critiqued drafts. Kokoro made about 1,800 voice files, Depth Anything V2 Small made depth maps, and Rhubarb Lip Sync made mouth cues. Codex prepared this copy, Gemini reviewed it through Antigravity, and Claude Code screened it.

I am a business information systems student without a computer science degree, and not a deeply technical person. I can read episode JSON and scoring rules, and I plan scenes like a diagram. Most game code was not written, or fully reviewed, line by line, by me. Fast runs reached all 7 endings with 0 errors.

## What I'd do differently

An early disclosure credited Grok with story work Claude wrote. It now says Claude drafted the speaker notes. Grok also hit HTTP 402, and Claude subagents wrote the routes. Native macOS launch and live remote hosting were untested. Class review is done, and this local release remains a reusable classroom pattern.

## Skills applied

- I translated cybersecurity career research into JSON scenes with timed choices, conditional dialogue, and state changes.
- I used JavaScript and Node.js to connect a browser player and presenter map through a same-origin room API.
- I used a Python exporter and Node's test runner to check that the story and classroom map agree.
- I worked with reusable character layers, text-to-speech, and Rhubarb cue data to make the story playable without a live AI service.
