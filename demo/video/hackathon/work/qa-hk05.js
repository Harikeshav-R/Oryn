/* HK-05 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / clip-path state on every element the scene animates.
   Also checks: no cyan painted anywhere visible; nothing inside .kit-bob-card but the recordings; no pointer drawn by the
   scene (the only pointer is the one recorded in hk-h4a-enroll frame 0); which elements meet the reserved caption strip
   [128,630,1024,58] and when; the H-055 end pose (frame box, SC02 window box); the H-056 zoom-through schedule and that
   every frame of it shows outgoing or incoming content; the last frame equals hk-h4a-enroll frame 0 at full frame
   (incoming layer at scale 1, no clip, outgoing cut, camera wide, Oryn gone); and, after real runtime seeks, every
   recording's currentTime = data-media-start + elapsed at three sampled frames per clip. Returns a JSON report. */
(async () => {
  const ID = "hk-h3c-bob", P = ID + "-", FPS = 30, FRAMES = 270, START = 73;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(START + 1);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  const S = window.__hk05;
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const $ = (k) => document.getElementById(P + k);
  const els = Array.from(root.querySelectorAll("*")).concat([root]).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.transformOrigin].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b05 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const alpha = (e) => { let a = 1; for (let n = e; n && n !== root.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") return 0; a *= parseFloat(cs.opacity); } return a; };
  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const ov = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  const near = (a, b, e) => Math.abs(a - b) <= e;
  const nearBox = (a, b, e) => a.every((v, i) => near(v, b[i], e));
  const STRIP = [128, 630, 1024, 58];
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const card = $("bob-card"), body = $("bob-body"), win = document.querySelector("#" + P + "bobh .kit-bob-sc02");
  const trOut = $("tr-out"), trIn = $("tr-in"), sc02 = $("sc02"), bobhImg = $("bobh-img"), wm = $("wm");
  const letters = Array.from(wm.querySelectorAll(".kit-wm-ch"));
  const videos = Array.from(body.querySelectorAll("video"));

  // Static truth: only recordings inside the card; no drawn pointer anywhere in the scene.
  const inCard = Array.from(card.querySelectorAll("*")).filter((n) => n !== body && n.tagName !== "VIDEO").map((n) => n.tagName + "#" + n.id);
  const imgs = Array.from(root.querySelectorAll("img")).map((n) => n.id);
  const svgs = Array.from(root.querySelectorAll("svg")).map((n) => n.closest(".kit-wm") ? "wordmark-O" : (n.id || n.className.baseVal));
  const pointerLike = Array.from(root.querySelectorAll("*")).filter((n) => /cursor|pointer/i.test((n.id || "") + " " + (typeof n.className === "string" ? n.className : (n.className && n.className.baseVal) || ""))).map((n) => n.id || n.className);
  const cssCursor = Array.from(root.querySelectorAll("*")).filter((n) => { const c = getComputedStyle(n).cursor; return c && c !== "auto" && c !== "default"; }).length;

  // Per-frame: cyan, strip contacts, zoom coverage, reading.
  const cyan = [], strip = {}, gaps = [];
  let orynFirst = null, orynLast = null;
  const stripOwner = (name, f) => { (strip[name] = strip[name] || []).push(f); };
  for (let f = 0; f < FRAMES; f++) {
    at(f);
    if (f % 3 === 0) for (const e of root.querySelectorAll("*")) {
      const cs = getComputedStyle(e);
      if ([cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)) && alpha(e) > 0.01) cyan.push([f, e.id]);
    }
    const t = f / FPS;
    if (alpha(trOut) > 0.01) {
      if (alpha(card) > 0.01 && ov(vrect(card), STRIP)) stripOwner("bob-card (recording)", f);
      if (t >= 7 && ov(vrect(win), STRIP)) stripOwner("sc02-window", f);
    }
    if (alpha(trIn) > 0.01 && t >= 8) stripOwner("tr-in (SC02 frame 0, full frame)", f);
    letters.forEach((l) => { if (alpha(l) > 0.01 && ov(vrect(l), STRIP)) stripOwner("oryn", f); });
    if (t >= 8 && alpha(trOut) < 0.01 && alpha(trIn) < 0.01) gaps.push(f);
    const oa = Math.min(...letters.map(alpha));
    if (oa > 0.999 && orynFirst === null) orynFirst = f;
    if (orynFirst !== null && oa > 0.999) orynLast = f;
  }
  const runs = (list) => { const out = []; (list || []).forEach((f) => { const l = out[out.length - 1]; if (l && l[1] === f - 1) l[1] = f; else out.push([f, f]); }); return out.map(([a, b]) => [r3(START + a / FPS), r3(START + b / FPS)]); };
  const stripRuns = Object.fromEntries(Object.entries(strip).map(([n, l]) => [n, runs(l)]));

  // H-055 end pose (last frame of H-055) and the SC02 window covered before the shrink.
  at(239);
  const h055 = { card: vrect(card).map(r3), expect: S.handoff.box, window: vrect(win).map(r3), worldTransform: world.style.transform, cardShadow: getComputedStyle(card).boxShadow, winShadow: getComputedStyle(win).boxShadow };
  h055.ok = nearBox(h055.card.slice(0, 2), S.handoff.box.slice(0, 2), 0.6) && nearBox(h055.window, [279, 157, 802, 452], 0.05) && h055.winShadow === "none";
  at(209);
  const w0 = vrect(win), c0 = vrect(card);
  const coveredBefore = w0[0] >= c0[0] - 0.5 && w0[1] >= c0[1] - 0.5 && w0[0] + w0[2] <= c0[0] + c0[2] + 0.5 && w0[1] + w0[3] <= c0[1] + c0[3] + 0.5;

  // Last frame = hk-h4a-enroll frame 0 framing.
  at(FRAMES - 1);
  const last = {
    worldTransform: world.style.transform, inTransform: trIn.style.transform, inClip: trIn.style.clipPath, inAlpha: alpha(trIn), outAlpha: alpha(trOut),
    sc02View: vrect(sc02).map(r3), orynAlpha: r3(Math.max(...letters.map(alpha), alpha(wm) * 0)), wmAlpha: alpha(wm),
    src: sc02.getAttribute("src"), windowSrc: bobhImg.getAttribute("src"), naturalSize: [sc02.naturalWidth, sc02.naturalHeight],
  };
  const g = (el, p) => gsap.getProperty(el, p);
  last.ok = near(g(world, "scale"), 1, 1e-6) && near(g(world, "x"), 0, 1e-6) && near(g(world, "y"), 0, 1e-6) && near(g(trIn, "scale"), 1, 1e-6)
    && /^inset\(0px( 0px){0,3}( round 0px)?\)$/.test(last.inClip) && last.inAlpha > 0.999 && last.outAlpha < 0.001 && nearBox(last.sc02View, [0, 0, 1280, 720], 0.05)
    && last.wmAlpha < 0.001 && last.src === last.windowSrc;
  tl.totalTime(0, false);

  // In-points: after real runtime seeks, each recording shows data-media-start + elapsed (start + 2 f, middle, end - 2 f).
  const inpoints = [];
  for (const v of videos) {
    const s0 = +v.getAttribute("data-start"), d = +v.getAttribute("data-duration"), ms = +v.getAttribute("data-media-start");
    for (const tLocal of [s0 + 2 / FPS, s0 + Math.round(d * FPS / 2) / FPS, s0 + d - 2 / FPS]) {
      await window.__player.renderSeek(START + tLocal);
      const expect = ms + (tLocal - s0);
      let ct = NaN;
      for (let i = 0; i < 40; i++) { await sleep(75); ct = v.currentTime; if (v.readyState >= 2 && Math.abs(ct - expect) < 0.02) break; }
      const shown = videos.filter((o) => getComputedStyle(o).visibility !== "hidden" && getComputedStyle(o).display !== "none" && parseFloat(getComputedStyle(o).opacity) > 0).map((o) => o.id.replace(P, ""));
      inpoints.push({ v: v.id.replace(P, ""), slot: v.getAttribute("data-bob-slot"), film: r3(START + tLocal), expect: r3(expect), currentTime: r3(ct), ready: v.readyState, shown, ok: Math.abs(ct - expect) < 0.02 && v.readyState >= 2 });
    }
  }
  await window.__player.renderSeek(START);
  return {
    animated: els.length, mismatches: mism.length, firstMismatches: mism.slice(0, 5),
    cyanCount: cyan.length, cyan: cyan.slice(0, 5),
    inCard, imgs, svgs, pointerLike, cssCursor,
    stripRuns, zoomGapFrames: gaps.length,
    h055, sc02CoveredBeforeShrink: coveredBefore,
    last,
    reading: { oryn: { from: orynFirst === null ? null : r3(START + orynFirst / FPS), to: orynLast === null ? null : r3(START + (orynLast + 1) / FPS), held: orynFirst === null ? 0 : r3((orynLast + 1 - orynFirst) / FPS), need: 0.3 } },
    inpoints, inpointsOk: inpoints.every((x) => x.ok),
    schedule: JSON.parse(JSON.stringify({ handoff: S.handoff, oryn: S.oryn, orynOut: S.orynOut, aperture: S.aperture, origin: S.origin, zoom: S.zoom, facts: S.facts }, (_k, v) => (typeof v === "number" ? r3(v) : v))),
  };
})();
