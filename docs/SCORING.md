# Story metrics, route gates, and class tallies

[Home](../README.md) · [Player guide](HOW-TO-PLAY.md) · [Learning sources](LEARNING-SOURCES.md)

There is no single winning total. Four meters describe the character, flags remember choices, and ordered conditions select the story path and ending. The classroom presenter also has a separate tally and optional awards display. None of these is a grade or a career assessment.

## What a choice does

```mermaid
flowchart LR
  A[Scene and response options] --> B[Choose or reach the timer limit]
  B --> C[Apply authored stat changes]
  B --> D[Record story flag when present]
  C --> E{Does a route gate match?}
  D --> E
  E -->|Yes| F[Play the matching route scene]
  E -->|No| G[Play the default route]
  F --> H[Recap and later callbacks]
  G --> H
  H --> I[Evaluate ordered ending guards]
```

| Player meter | Starts at | What it means in the simulation |
| --- | ---: | --- |
| Skill | 30 | Technical or analytical capability practiced by the character. |
| Reputation | 30 | How the character’s decisions affect their standing. |
| Executive trust | 30 | Credibility with leaders. A trust threshold applies to two executive outcomes. |
| Burnout | 10 | Strain from the character’s choices. Higher values represent more strain. |

Every option can have an `fx` object with point deltas. For each key, the engine computes `clamp(previous + delta, 0, 100)`. A flagged option also sets its named boolean flag. Timed prompts use the authored silent option on timeout when one exists. The player’s recap explains prior choices and later dialogue can test the flags.

### Worked choice

On the authored 3 AM alert decision (`1.3#1`), **Isolate the laptop now** adds 6 Skill and 8 Reputation and sets `e1_isolate`. **Pull the logs first** adds 10 Skill and 4 Burnout and sets `e1_logs`. Starting from base values for illustration, the first choice yields Skill 36 and Reputation 38, while the second yields Skill 40 and Burnout 14. A real playthrough applies the changes to the values at that moment. The decision and deltas are in [`game/ep1.js`](../game/ep1.js). They illustrate a classroom trade-off.

## Where the story branches

1. **First job.** Episode 1 choices contribute hidden route points `pt_soc`, `pt_grc`, and `pt_up`. Startup leads only if it strictly exceeds both other tracks. GRC leads if it beats SOC and is at least tied with Startup. SOC is the default. The order is written in [`ep1.json`](../game/episodes/ep1.json).
2. **Promotion.** The Episode 3 promotion sets an engineer, incident response, or manager flag. It changes the scenes in that chapter. Silence uses the manager path with its own meter effects. [`ep3.json`](../game/episodes/ep3.json)
3. **Later incident.** Rubber-stamping the rollout selects **The Leak**. Earlier vendor, questionnaire, or release shortcuts can lead to **The Supply Chain** if the rollout condition does not apply. **The Help Desk** is the default case. [`ep4.json`](../game/episodes/ep4.json)

The generated map contains **84 choices across 70 scenes**, including alternate paths, plus seven ending scenes. One playthrough encounters only its qualifying scenes. Verify the map counts with `python tools/build-tree.py --check`.

## Ending rules · spoilers

Episode 5 first checks integrity and burnout. Then it evaluates the final career choice and its conditions. The table lists the current guards in story order. [`ep5.json`](../game/episodes/ep5.json)

| Ending | Condition |
| --- | --- |
| Shown the Door | Hid the breach and never disclosed it. |
| Burned Out | Burnout reaches **22** and the preceding integrity exit does not apply. |
| Fortune 500 | Take the outside seat with Trust **40+** and without blaming an employee. |
| Virtual CISO | Go independent. |
| Principal Engineer | Stay on the tools. |
| The Chair | Pursue the internal chair with Trust **40+**, without blaming an employee, and with either a business briefing or the call-for-help flag required by the scenario. |
| Passed Over | Remain silent at the final choice or seek a CISO seat without meeting its conditions. |

The last five rows apply only after avoiding the first two endings. These are authored narrative gates. The salary and certification facts in the career summary do not affect the result.

## What the presenter measures

| Display | Calculation |
| --- | --- |
| Playing count | Unique playthrough sessions that joined or sent a valid choice. It counts sessions that have participated. |
| Choice bars | Votes for an option divided by all received votes at that decision. The map shows the raw option count and a rounded percent. Different paths lead to different denominators. |
| Ending count | One result per session. A guess from the final choice can appear before the phone reports the actual ending. The reported ending replaces that guess. |
| Trait awards | Counts of hand-tagged options from [`traits.json`](../present/traits.json), such as team-first actions or silence. A player needs at least three submitted picks to enter awards. |
| Speed awards | Fastest or slowest median of a player's recorded positive times, with at least three times. The code picks the middle indexed time after sorting, using the upper middle if the count is even. |
| Trust and burnout awards | The map sums visible choice deltas starting at zero. That tally can differ from the device’s clamped meter and may include only the choices already received. |

Most choices reach the map in a batch at the end of an episode. The host deduplicates by session and choice ID, so retries do not add another vote. The presenter displays server-generated aliases. `H` toggles alias display for awards. [Presenter code](../present/index.html) · [Room server](../host/server.mjs)
