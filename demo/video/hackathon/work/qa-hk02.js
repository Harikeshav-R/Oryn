/* HK-02 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / clip-path / dash state on every element the scene animates.
   Also checks: no cyan painted anywhere visible, the Gartner line never shows, the Ardent source line is fully visible
   whenever either statistic value is, and the transition schedules. Returns a JSON report. */
(async () => {
  const ID = "hk-h2-problem", P = ID + "-", FPS = 30, FRAMES = 780;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(27);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)", errors: window.__kitTrErrors || null };
  const root = document.querySelector("#" + P + "stage");
  const els = Array.from(root.querySelectorAll("*")).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.strokeDashoffset].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x48a02 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const alpha = (e) => { let a = 1; for (let n = e; n && n !== root.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") return 0; a *= parseFloat(cs.opacity); } return a; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const cyan = [], sourceGaps = [], gartner = [];
  const src = document.getElementById(P + "stat-source"), num = document.getElementById(P + "stat-num"), dur = document.getElementById(P + "stat-dur");
  const gar = document.getElementById(P + "why-src-2");
  for (let f = 0; f < FRAMES; f++) {
    at(f);
    if (f % 5 === 0) for (const e of root.querySelectorAll("*")) {
      const cs = getComputedStyle(e);
      if ([cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)) && alpha(e) > 0.01) cyan.push([f, e.id || e.className.baseVal || e.className]);
    }
    const shown = Math.max(alpha(num), alpha(dur));
    if (shown > 0.01 && alpha(src) < 0.999) sourceGaps.push([f, shown, alpha(src)]);
    if (gar && alpha(gar) > 0.01) gartner.push(f);
  }
  tl.totalTime(0, false);
  return {
    animated: els.length, mismatches: mism.length, firstMismatches: mism.slice(0, 5),
    cyanVisible: cyan.slice(0, 10), cyanCount: cyan.length,
    statSourceGaps: sourceGaps.slice(0, 5), statSourceGapCount: sourceGaps.length, gartnerShownFrames: gartner.length,
    schedule: window.__hk02 ? JSON.parse(JSON.stringify(window.__hk02, (k, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v))) : null,
  };
})();
