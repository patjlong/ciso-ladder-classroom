// Route matrix (run with tools/perf.mjs on game/?fast=1&notally=1&case=N). Each case picks options by
// choice id (default: the first option) and a look, plays all five episodes in fast mode, and reports the
// route, episode titles, ending, the montage and ending captions that played, errors and failed downloads.
(async () => {
  const CASES = {
    1: { name: "SOC, manager, Help Desk", look: "p1", picks: { "3.1#1": 1 } },
    2: { name: "SOC, engineer, skipped review -> Supply Chain", look: "p2", picks: { "3.5e#1": 2 } },
    3: { name: "GRC waived vendor, IR -> Supply Chain", look: "p3", picks: { "1.1#2": 1, "1.2#1": 1, "1.3#1": 2, "1.4#1": 1, "3.1#1": 2 } },
    4: { name: "GRC no waiver, manager rubber stamp -> Leak", look: "p4", picks: { "1.1#2": 1, "1.2#1": 1, "1.3#1": 2, "1.4#1": 1, "2.1g#1": 1, "3.1#1": 1, "3.4#1": 2 } },
    5: { name: "Startup honest, IR -> Help Desk", look: "p5", picks: { "1.1#2": 2, "1.2#1": 2, "1.4#1": 2, "3.1#1": 2 } },
    6: { name: "Startup cut corners, engineer, blames -> Supply Chain", look: "p6", picks: { "1.1#2": 2, "1.2#1": 2, "1.4#1": 2, "2.4x#1": 2, "4.5s#1": 2, "5.8#1": 1 } },
    7: { name: "Help Desk, tells no one outside -> Shown the Door", look: "p1", picks: { "4.6#1": 2 } },
    // calm: unpicked choices take the lowest-burnout answer that sets no flag, so Burned Out (checked first) stays out of the way
    8: { name: "Outside seat, blamed employee -> Passed Over", look: "p2", calm: true, picks: { "4.5#1": 2, "5.8#1": 0 } },
  };
  const n = +(new URLSearchParams(location.search).get("case") || 1), C = CASES[n];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const errors = [];
  addEventListener("error", e => errors.push(String(e.message)));
  addEventListener("unhandledrejection", e => errors.push(String(e.reason)));
  while (typeof CL === "undefined") await sleep(50);
  const calm = o => o.filter(x => !x.flag && !x.silent).reduce((a, x) => ((x.fx || {}).burn || 0) < ((a.fx || {}).burn || 0) ? x : a, o.find(x => !x.flag && !x.silent) || o[0]);
  CL.policy = (o, c) => c in C.picks ? o[Math.min(C.picks[c], o.length - 1)] : C.calm ? calm(o) : o[0];
  document.getElementById("title").click();
  while (!document.getElementById("creator").classList.contains("on")) await sleep(50);
  document.querySelector(`.preset[data-id="${C.look}"]`).click(); await sleep(400);
  document.getElementById("begin").click();
  const t0 = performance.now();
  while (!CL.trace.some(x => x[0] === "card" && x[1] === "End of Episode 5") && performance.now() - t0 < 200000 && !errors.length) await sleep(200);
  const caps = CL.trace.filter(x => x[0] === "cap").map(x => x[1]);
  const i5 = CL.trace.findIndex(x => x[0] === "card" && x[1] === "Episode 5");
  return {
    case: n + " " + C.name, route: (CL.state.route || []).join(","), ending: CL.state.ending,
    titles: CL.trace.filter(x => x[0] === "card" && /^Episode/.test(x[1])).map(x => x[2]).join(" | "),
    episode5Captions: CL.trace.slice(i5).filter(x => x[0] === "cap").map(x => x[1]),
    captionsTotal: caps.length, lines: CL.trace.filter(x => x[0] === "say").length,
    flags: Object.keys(CL.state.flags).join(" "), stats: CL.state.stats, errors,
    failed: performance.getEntriesByType("resource").filter(e => e.responseStatus >= 400).map(e => e.name.split("/").slice(-2).join("/")),
  };
})()
