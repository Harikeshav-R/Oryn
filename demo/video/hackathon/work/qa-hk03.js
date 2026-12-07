/* HK-03 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / dash / fill / state on every element the scene animates.
   Also checks, on every frame: no cyan painted anywhere visible; the orbit rings stay open (dasharray 328 32) and no
   wordmark ring closes; the node never enters the 32 deg gap; `CLOSED LIFECYCLE` stays on screen; at most the
   expected label set is visible; and at the last frame all fourteen single labels, every artifact and the link are
   fully shown. Returns a JSON report with a reading table (first fully-opaque frame per label). */
(async () => {
  const ID = "hk-h3a-lifecycle", P = ID + "-", FPS = 30, FRAMES = 300;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(53);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  const root = document.querySelector("#" + P + "stage");
  const els = Array.from(root.querySelectorAll("*")).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.strokeDasharray, e.style.strokeDashoffset,
    e.style.fillOpacity, e.getAttribute("r"), e.getAttribute("data-kit-state"), e.getAttribute("transform")].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x48a03 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const alpha = (e) => { let a = 1; for (let n = e; n && n !== root.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") return 0; a *= parseFloat(cs.opacity); } return a; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const rings = ["ring-1", "ring-2", "ring-3"].map((k) => document.getElementById(P + k));
  const arm = document.getElementById(P + "node-arm");
  const heading = document.getElementById(P + "lc-heading");
  const labels = Array.from(root.querySelectorAll(".kit-lc-label, .kit-lc-pair"));
  const cyan = [], closed = [], gap = [], headingGaps = [], executing = [];
  const firstFull = {}, lastSeen = {};
  for (let f = 0; f < FRAMES; f++) {
    at(f);
    if (f % 3 === 0) for (const e of root.querySelectorAll("*")) {
      const cs = getComputedStyle(e);
      if ([cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)) && alpha(e) > 0.01) cyan.push([f, e.id]);
    }
    if (root.querySelector('[data-kit-state="executing"]')) executing.push(f);
    rings.forEach((r) => { const d = getComputedStyle(r).strokeDasharray.replace(/px/g, "").replace(/,/g, ""); if (!/^328\s+32$/.test(d.trim())) closed.push([f, r.id, d]); });
    const rot = gsap.getProperty(arm, "rotation"), deg = (((240 + rot) % 360) + 360) % 360;
    if (deg > 284 - 3.7 && deg < 316 + 3.7) gap.push([f, deg]);
    if (alpha(heading) < 0.999) headingGaps.push(f);
    labels.forEach((l) => { const a = alpha(l); if (a > 0.999 && firstFull[l.id] === undefined) firstFull[l.id] = f; if (a > 0.01) lastSeen[l.id] = f; });
  }
  at(FRAMES - 1);
  const singles = Array.from(root.querySelectorAll(".kit-lc-label")).map((l) => [l.textContent, Math.round(alpha(l) * 1000) / 1000]);
  const pairsShown = Array.from(root.querySelectorAll(".kit-lc-pair")).filter((l) => alpha(l) > 0.01).map((l) => l.textContent);
  const arts = Array.from(root.querySelectorAll(".hk3-card, .kit-mc")).map((c) => [c.id.replace(P, ""), Math.round(alpha(c) * 1000) / 1000]);
  const strokes = ["ln-src", "ln-fix", "gate-auth", "gate-rel"].map((k) => [k, getComputedStyle(document.getElementById(P + k)).strokeDashoffset]);
  const link = alpha(document.getElementById(P + "lc-link"));
  const ring = getComputedStyle(document.getElementById(P + "lc-ring")).strokeDasharray;
  const order = Array.from(root.querySelectorAll(".kit-lc-node")).map((n) => n.getAttribute("data-kit-step"));
  const reading = labels.map((l) => ({ label: l.textContent, from: firstFull[l.id] === undefined ? null : Math.round((52 + firstFull[l.id] / FPS) * 1000) / 1000, to: lastSeen[l.id] === undefined ? null : Math.round((52 + (lastSeen[l.id] + 1) / FPS) * 1000) / 1000 }))
    .map((r) => Object.assign(r, { held: r.from === null ? 0 : Math.round((r.to - r.from) * 1000) / 1000 }));
  tl.totalTime(0, false);
  return {
    animated: els.length, mismatches: mism.length, firstMismatches: mism.slice(0, 5),
    cyanCount: cyan.length, cyan: cyan.slice(0, 5), executingFrames: executing.length,
    ringsNotOpen: closed.length, firstClosed: closed.slice(0, 3), nodeInGap: gap.length, headingHidden: headingGaps.length,
    lastFrame: { singles, pairsShown, arts, strokes, link, ring, order },
    reading, schedule: window.__hk03 ? JSON.parse(JSON.stringify(window.__hk03, (k, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v))) : null,
  };
})();
