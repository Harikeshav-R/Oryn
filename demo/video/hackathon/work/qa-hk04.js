/* HK-04 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / dash / scale state on every element the scene animates.
   Also checks, on every frame: no cyan painted anywhere visible; the purpose gate is closed (both leaves scaleX 1) on
   every frame before 65.0; no visible connector ends on the human gate except the dashed review connector from the
   proposal (and its head); once a `Suggested` element first shows it stays visible to the last frame; no visible label,
   card or connector intersects the reserved caption strip [128,630,1024,58] (viewport, authored px); nothing ever shows
   a check glyph. Returns a JSON report with a reading table (first fully-shown frame per label, inside the viewport). */
(async () => {
  const ID = "hk-h3b-ai", P = ID + "-", FPS = 30, FRAMES = 330, START = 62;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(63);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const els = Array.from(root.querySelectorAll("*")).concat([root]).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.strokeDasharray, e.style.strokeDashoffset,
    e.getAttribute("transform"), e.style.translate, e.style.scale].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b04 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const alpha = (e) => { let a = 1; for (let n = e; n && n !== root.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") return 0; a *= parseFloat(cs.opacity); } return a; };
  // Viewport rect in authored 1280x720 px (the stage is scaled 1.5 into 1920x1080).
  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const ov = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  const inFrame = (v) => v[0] >= -0.5 && v[1] >= -0.5 && v[0] + v[2] <= 1280.5 && v[1] + v[3] <= 720.5;
  const STRIP = [128, 630, 1024, 58];
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const $ = (k) => document.getElementById(P + k);
  const leaves = [$("ai-leaf-1"), $("ai-leaf-2")];
  const human = $("ai-human");
  const svg = $("ai-svg");
  const paths = Array.from(svg.querySelectorAll(":scope > path"));
  const reviewIds = new Set([P + "ai-link-review", P + "ai-head-review"]);
  // Path visibility: drawn (dashoffset < 360) or, for masked links, its mask reveal drawn.
  const pathShown = (p) => {
    if (alpha(p) < 0.01) return false;
    const m = p.getAttribute("mask");
    if (m) { const rev = document.querySelector(m.replace(/^url\(|\)$/g, "") + " path"); return parseFloat(getComputedStyle(rev).strokeDashoffset) < 359.5; }
    return parseFloat(getComputedStyle(p).strokeDashoffset) < 359.5;
  };
  const HB = [990 - 2, 430 - 2, 210 + 4, 100 + 4];   // human gate in world px
  const endsIn = (p, b) => { const L = p.getTotalLength(); return [p.getPointAtLength(0), p.getPointAtLength(L)].some((q) => q.x >= b[0] && q.x <= b[0] + b[2] && q.y >= b[1] && q.y <= b[1] + b[3]); };
  const intoHuman = paths.filter((p) => endsIn(p, HB)).map((p) => p.id);
  const sugEls = [$("ai-sug"), $("ai-tag")];
  const labels = Array.from(root.querySelectorAll(".kit-ai-label, .kit-ai-note, .kit-ai-tag, .kit-ai-sug")).filter((l) => !l.closest(".kit-dg-src"));
  const strippy = labels.concat(Array.from(root.querySelectorAll(".kit-card, .kit-ai-flat")), paths);
  const cyan = [], gateOpenEarly = [], badHuman = [], stripHits = [], checks = [];
  const sugFirst = sugEls.map(() => null), sugGaps = [];
  const firstFull = {}, lastSeen = {};
  for (let f = 0; f < FRAMES; f++) {
    at(f);
    if (f % 3 === 0) for (const e of root.querySelectorAll("*")) {
      const cs = getComputedStyle(e);
      if ([cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)) && alpha(e) > 0.01) cyan.push([f, e.id]);
    }
    if (START + f / FPS < 65 - 1e-6) leaves.forEach((l) => { const sx = gsap.getProperty(l, "scaleX"); if (Math.abs(sx - 1) > 1e-6) gateOpenEarly.push([f, l.id, sx]); });
    paths.forEach((p) => { if (pathShown(p) && intoHuman.includes(p.id) && !reviewIds.has(p.id)) badHuman.push([f, p.id]); });
    sugEls.forEach((e, i) => { const a = alpha(e); if (a > 0.01 && sugFirst[i] === null) sugFirst[i] = f; if (sugFirst[i] !== null && a <= 0.01) sugGaps.push([f, e.id]); });
    strippy.forEach((e) => {
      const shown = e.tagName === "path" ? pathShown(e) : alpha(e) > 0.01;
      if (shown && ov(vrect(e), STRIP)) stripHits.push([f, e.id || e.className]);
    });
    if (root.querySelector(".kit-dg-check")) checks.push(f);
    labels.forEach((l) => { const a = alpha(l), v = vrect(l); if (a > 0.999 && inFrame(v) && firstFull[l.id] === undefined) firstFull[l.id] = f; if (a > 0.01 && inFrame(v)) lastSeen[l.id] = f; });
  }
  at(FRAMES - 1);
  const last = {
    worldTransform: world.style.transform,
    humanView: vrect(human).map((n) => Math.round(n)),
    humanLabelView: vrect($("ai-human-label")).map((n) => Math.round(n)),
    card5View: vrect($("ai-out-5")).map((n) => Math.round(n)),
    tagView: vrect($("ai-tag")).map((n) => Math.round(n)), tagAlpha: alpha($("ai-tag")), sugAlpha: alpha($("ai-sug")),
    weight: alpha($("ai-weight")), leaves: leaves.map((l) => gsap.getProperty(l, "scaleX")),
    cards: [1, 2, 3, 4, 5].map((i) => Math.round(alpha($("ai-out-" + i)) * 1000) / 1000),
  };
  const words = (t) => t.trim().split(/\s+/).filter((w) => w !== "·").length;
  const reading = labels.map((l) => {
    const from = firstFull[l.id] === undefined ? null : START + firstFull[l.id] / FPS;
    const to = lastSeen[l.id] === undefined ? null : START + (lastSeen[l.id] + 1) / FPS;
    const held = from === null ? 0 : to - from, need = 0.3 * words(l.textContent);
    return { label: l.textContent.trim(), from: from && Math.round(from * 1000) / 1000, to: to && Math.round(to * 1000) / 1000, held: Math.round(held * 1000) / 1000, need: Math.round(need * 100) / 100, ok: held + 1e-6 >= need };
  });
  tl.totalTime(0, false);
  return {
    animated: els.length, mismatches: mism.length, firstMismatches: mism.slice(0, 5),
    cyanCount: cyan.length, cyan: cyan.slice(0, 5), gateOpenBefore65: gateOpenEarly.length, firstGateOpen: gateOpenEarly.slice(0, 3),
    pathsIntoHuman: intoHuman, badHumanFrames: badHuman.length, firstBadHuman: badHuman.slice(0, 3),
    suggestedFirst: sugFirst.map((f) => f === null ? null : Math.round((START + f / FPS) * 1000) / 1000), suggestedGaps: sugGaps.length,
    stripHits: stripHits.length, firstStripHits: stripHits.slice(0, 5), checkFrames: checks.length,
    last, reading, schedule: window.__hk04 ? JSON.parse(JSON.stringify(window.__hk04, (_key, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v))) : null,
  };
})();
