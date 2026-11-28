"""Export the game's full decision tree for the presentation site.

usage: python tools/build-tree.py  -> present/tree.json
       python tools/build-tree.py --check  -> compare with the committed map
Reads game/episodes/ep1..5.json plus the hand-built 3 AM scene (1.3). Every choice gets a
stable id "<scene>#<k>" (k = 1-based order within the scene); the game sends the same id to
the classroom server, so the diagram and tally use the same choice IDs.
"""
import argparse
import json
import os
import re
from pathlib import Path

ROOT = os.path.join(os.path.dirname(__file__), "..")
TITLES = ["Night Shift", "Tier Two", "The Middle Rungs", "The Help Desk", "The Corner Office"]
# One set of year bands (game/finale.js and the map use the same). They are this game's pacing, not an industry rule.
# Entry 0 to 4, Mid-career 5 to 8, Executive starts with Director of Security in year 9.
RUNGS = [
    {"rung": "Entry", "role": "Tier 1 SOC Analyst", "years": "Game timeline: year 1"},
    {"rung": "Entry", "role": "Tier 2 Analyst / Junior Engineer", "years": "Game timeline: years 2 to 4"},
    {"rung": "Mid-career", "role": "Senior Engineer, Manager or IR Lead", "years": "Game timeline: years 5 to 8"},
    {"rung": "Executive, first rung", "role": "Director of Security", "years": "Game timeline: year 9"},
    {"rung": "Executive", "role": "CISO candidate", "years": "Game timeline: year 10 and up"},
]
# same room rules as game/director.js
ROOMS = [(r"kestrel|loft", "startup_loft"), (r"risk|compliance", "risk_office"), (r"\blab\b", "eng_lab"),
         (r"office couch", "dana_office"), (r"marcus", "soc_day"),
         (r"career fair|campus", "career_fair"), (r"apartment|kitchen|couch", "apartment"),
         (r"war room|comms|incident", "war_room"), (r"legal", "legal_room"), (r"hall", "hallway"),
         (r"board", "boardroom"), (r"elena|ceo", "ceo_office"), (r"priya|cio", "priya_office"),
         (r"dana|director|your office", "dana_office"), (r"conference|glass", "conference_glass"),
         (r"garage|stairwell", "garage"), (r"lobby", "lobby"), (r"airport", "airport_curb"),
         (r"soc|floor|engineering|corner", "soc_day")]


def room_for(loc):
    night = re.search(r"night|\b[1-3] ?am\b|evening", loc or "", re.I)
    for rx, bg in ROOMS:
        if re.search(rx, loc or "", re.I):
            if night and bg in ("soc_day", "startup_loft"): return {"soc_day": "soc_night", "startup_loft": "startup_loft_night"}[bg]
            return bg
    return "soc_night"


# story routes (story/routes.md): which lane a scene plays in, and what opens that lane.
# "base" is the lane for players no route claimed.
LANES = {
    1: [("base", "The Door", "Leaned toward the SOC: asked for nights, crammed Security+, acted at 3 AM, owned the call."),
        ("grc", "On Loan", "Leaned toward process: asked for policy work, studied ISC2 CC, woke a senior at 3 AM, admitted doubt."),
        ("startup", "Pizza Pitch", "Leaned toward the exit: eyed the startup or the pay, skipped the cram, froze at 3 AM, blamed the tools.")],
    2: [("base", "Tier Two", "SOC route"), ("grc", "The Auditor", "GRC route"), ("startup", "Move Fast", "Startup route")],
    3: [("base", "The Middle Rungs", "Took the manager offer, or let Dana choose."),
        ("eng", "The Builder", "Took the senior engineer offer."),
        ("ir", "On Call", "Took the incident response offer.")],
    4: [("base", "The Help Desk", "No corner came due. Attackers phone the help desk."),
        ("leak", "The Leak", "Rubber-stamped Priya's AI rollout in Episode 3."),
        ("supply", "The Supply Chain", "Cut a corner: waived the vendor, shaded the questionnaire, or shipped the unreviewed release.")],
}


# scene 1.3 is hand-built in game/ep1.js; mirror its one choice here
ALERT = {"id": "1.3", "name": "The Alert", "location": "Harborline SOC, 3:12 AM", "room": "soc_night", "variants": [], "choices": [{
    "id": "1.3#1", "timed": 10, "prompt": ["Marcus", "Talk to me. What are you seeing, and what do you want to do about it?"],
    "options": [
        {"t": "Isolate the laptop now.", "flag": "e1_isolate", "fx": {"skill": 6, "rep": 8}, "rem": "Marcus will remember that.", "reply": ["Marcus", "Good. Pull it off the network and keep the logs. That's the job."]},
        {"t": "Pull the logs first.", "flag": "e1_logs", "fx": {"skill": 10, "burn": 4}, "reply": ["Marcus", "Fine. But every minute you spend reading, it keeps talking. Be fast."]},
        {"t": "\"Should I wake someone else?\"", "flag": "e1_wake", "fx": {"trust": 4, "rep": -2}, "rem": "Marcus will remember that.", "reply": ["Marcus", "You already woke someone. Me. Now make a call."]},
        {"t": "[Say nothing]", "silent": True, "flag": "missed_alert", "fx": {"trust": -4}, "rem": "Marcus noticed you froze.", "reply": ["Marcus", "Hello? You still there? Okay. Isolate it. We'll talk about this Monday."]},
    ]}]}


def first_line(beats):
    for b in beats:
        if "say" in b: return [b["say"][0], b["say"][2]]
        if "caption" in b: return ["", b["caption"]]
    return None


def scene_tree(sc):
    out = {"id": sc["id"], "name": sc["name"], "location": sc.get("location"), "room": room_for(sc.get("location")),
           "when": sc.get("when0", sc.get("when")) if "route" not in sc else None, "route": sc.get("route"),
           "replaced": "when0" in sc, "choices": [], "lines": [], "variants": []}
    last, k = None, 0
    # story variants: lines that only play after a particular earlier choice (grouped by condition).
    # Ending callbacks (end_*) and the burnout routing are left to the endings fan.
    for b in sc["beats"]:
        w = b.get("when")
        if w and "say" in b and "end_" not in w and "burn" not in w:
            grp = next((v for v in out["variants"] if v["when"] == w), None)
            if not grp: grp = {"when": w, "lines": []}; out["variants"].append(grp)
            grp["lines"].append([b["say"][0], b["say"][2]])
    for b in sc["beats"]:
        if "say" in b:
            # the prompt shown on the map is a line every player hears, not a route-only variant
            if not b.get("when") or last is None: last = [b["say"][0], b["say"][2]]
            out["lines"].append([b["say"][0], b["say"][2]])
        elif "caption" in b:
            out["lines"].append(["", b["caption"]])
        elif "choice" in b:
            k += 1
            ch = b["choice"]
            out["choices"].append({"id": f"{sc['id']}#{k}", "timed": ch.get("timed"), "when": b.get("when"), "prompt": last,
                "options": [{"t": o["t"], "fx": o.get("fx", {}), "flag": o.get("flag"), "rem": o.get("rem"),
                             "silent": o.get("silent", False), "reply": first_line([x for x in o.get("then", []) if not (x.get("say") or [""])[0] == "PLAYER"]) or first_line(o.get("then", [])),
                             "says": first_line([x for x in o.get("then", []) if (x.get("say") or [""])[0] == "PLAYER"])}
                            for o in ch["options"]]})
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify the generated map without writing it")
    args = parser.parse_args()
    eps = []
    for n in range(1, 6):
        ep = json.load(open(os.path.join(ROOT, "game", "episodes", f"ep{n}.json"), encoding="utf-8"))
        scenes = [ALERT if sc["id"] == "1.3" else scene_tree(sc) for sc in ep["scenes"] if "routes" not in sc]
        for sc in scenes:  # a replaced base scene plays in the base lane; route scenes in their own
            sc["lane"] = sc.get("route") or ("base" if sc.get("replaced") else None)
        lanes = [dict(zip(("id", "title", "gate"), l)) for l in LANES.get(n, [])]
        eps.append(dict(n=n, title=TITLES[n - 1], end=ep.get("end"), scenes=scenes, lanes=lanes, **RUNGS[n - 1]))
    endings = [s for s in eps[4]["scenes"] if s["id"] == "5.9"]
    eps[4]["scenes"] = [s for s in eps[4]["scenes"] if s["id"] != "5.9"]
    tree = {"episodes": eps, "endings": endings}
    output = Path(ROOT) / "present" / "tree.json"
    if args.check:
        if json.loads(output.read_text(encoding="utf-8")) != tree:
            parser.exit(1, "Presenter map is stale. Run python tools/build-tree.py and review the diff.\n")
    else:
        output.write_text(json.dumps(tree, indent=1) + "\n", encoding="utf-8")
    nchoice = sum(len(s["choices"]) for e in eps for s in e["scenes"])
    nopt = sum(len(c["options"]) for e in eps for s in e["scenes"] for c in s["choices"])
    print(f"{len(eps)} episodes, {sum(len(e['scenes']) for e in eps)} scenes, {nchoice} choices, {nopt} options, {len(endings)} endings")


if __name__ == "__main__":
    main()
