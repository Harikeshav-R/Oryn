/* HK-14 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview (root film time = scene + 159).
   1. Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random seeks
      must reproduce the same inline transform / opacity / clip / dash state on every element the scene animates.
   2. Seeks the player (renderSeek, so timed clips show and hide) on every frame and reports: cyan painted anywhere visible;
      stage plates, cards, labels, shadows and the type reaching the caption strip [128,630,1024,58] (scene 0-16 s, where every
      entry up to H-147 and H-148 / H-149 carry a subtitle); the type crossing the presenter's head box (11-16 s);
      the longest run each text stays fully shown, in place, in frame, against 0.3 s per word; the H-137 match-cut landing
      against the outgoing record; the product plates' extent through the settle; decoded still sizes; audio attributes. */
(async () => {
  const ID = "hk-h5-close", P = ID + "-", FPS = 30, FRAMES = 690, T0 = 159;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(T0 + 0.5);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  const root = document.querySelector("#" + P + "stage");
  const els = Array.from(root.querySelectorAll("*")).concat([root]).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.strokeDasharray, e.style.strokeDashoffset,
    e.getAttribute("transform"), e.getAttribute("r"), e.getAttribute("cx"), e.getAttribute("cy"), e.style.fontWeight].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x0114 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const ov = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  const inFrame = (v) => v[0] >= -0.5 && v[1] >= -0.5 && v[0] + v[2] <= 1280.5 && v[1] + v[3] <= 720.5;
  const alpha = (e) => { let a = 1; for (let n = e; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none" || cs.visibility === "hidden") return 0; a *= parseFloat(cs.opacity); } return a; };
  const clipOpen = (e) => {
    for (let n = e; n && n !== root.parentElement; n = n.parentElement) {
      const m = /inset\(([\d.]+)px ([\d.]+)px ([\d.]+)px ([\d.]+)px/.exec(n.style.clipPath || "");
      if (m && (+m[2] > 0.5 || +m[4] > 0.5 || +m[1] > 0.5 || +m[3] > 0.5)) return false;
    }
    return true;
  };
  const $ = (id) => document.getElementById(P + id);
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const STRIP = [128, 630, 1024, 58];
  const HEAD = [495, 84, 270, 300];          // head and hair box of hk-close.mov in 1280x720 (hair x499-758, top y86 measured on all 155 frames; chin about y330)

  const STRIPSEL = ".hk5-plate, .kit-card, .kit-ai-future, .hk5-label, .kit-end-h, .kit-dg-source, .kit-ai-label, .kit-aif-route, .kit-end-text, .kit-end-credit-line, .kit-marks, .kit-wm";
  const strips = Array.from(root.querySelectorAll(STRIPSEL));
  const typeLines = Array.from(root.querySelectorAll(".kit-k-line"));
  const textSel = ".kit-k-line, .kit-end-h, .kit-end-label p, .kit-statx-head, .kit-dg-source, .hk5-label, .kit-ai-label, .kit-aif-route, .kit-end-text, .kit-end-credit-line, .kit-wm-row";
  const uniq = Array.from(new Set(Array.from(root.querySelectorAll(textSel))));
  const meta = uniq.map((e) => ({ e, name: (e.id || e.className.toString().split(" ")[0]) + " " + (e.textContent || "").trim().slice(0, 40), words: (e.textContent || "").trim().split(/\s+/).filter((w) => /\w/.test(w)).length, prev: null, run: 0, best: 0, bestEnd: null, first: null, seen: 0 }));
  const cyan = [], faceHits = [], stripHits = [];
  const unkPl = $("unk-pl");
  const plateExtent = {};
  for (let f = 0; f < FRAMES; f++) {
    await window.__player.renderSeek(T0 + f / FPS);
    const t = f / FPS;
    if (f % 6 === 0) {
      for (const e of root.querySelectorAll("*")) {
        const cs = getComputedStyle(e);
        if ((CYAN.test(cs.color) || CYAN.test(cs.backgroundColor) || CYAN.test(cs.borderTopColor) || CYAN.test(cs.fill) || CYAN.test(cs.stroke)) && alpha(e) > 0.01) { cyan.push([f, e.id || e.className.toString()]); break; }
      }
    }
    if (t < 16) {
      for (const e of strips) {
        if (t >= 11) break;
        if (alpha(e) < 0.05 || !clipOpen(e)) continue;
        if (e.closest("svg")) continue;
        const r = vrect(e); const box = [r[0], r[1], r[2] + (e.classList.contains("kit-card") ? 6 : 0), r[3] + (e.classList.contains("kit-card") ? 6 : 0)];
        if (box[2] > 1281 || box[3] > 700) continue;       // full-frame wrappers
        if (ov(box, STRIP)) stripHits.push([f, e.id || e.className.toString().split(" ")[0], box.map((n) => Math.round(n))]);
      }
    }
    if (t >= 11 && t < 16) for (const l of typeLines) if (alpha(l) > 0.05 && clipOpen(l) && ov(vrect(l), HEAD)) faceHits.push([f, l.id]);
    if (t >= 4 && t < 5.001 && unkPl) { const r = vrect(unkPl); plateExtent[f] = r.map((n) => +n.toFixed(1)); }
    for (const m of meta) {
      const vis = alpha(m.e) >= 0.99 && clipOpen(m.e);
      const r = vis ? vrect(m.e) : null;
      const inside = r && inFrame(r);
      const same = inside && m.prev && Math.abs(r[0] - m.prev[0]) < 0.75 && Math.abs(r[1] - m.prev[1]) < 0.75 && Math.abs(r[2] - m.prev[2]) < 0.75 && Math.abs(r[3] - m.prev[3]) < 0.75;
      if (inside) { m.seen++; if (m.first === null) m.first = t; }
      if (same) m.run++; else m.run = inside ? 1 : 0;
      if (m.run > m.best) { m.best = m.run; m.bestEnd = t; }
      m.prev = inside ? r : null;
    }
  }
  // match cut: first frame of the incoming layer vs the outgoing record
  await window.__player.renderSeek(T0 + 4);
  const hk = window.__hk14;
  await window.__player.renderSeek(T0 + 0.5);
  const reading = meta.map((m) => ({ name: m.name, words: m.words, firstShown: m.first === null ? null : +m.first.toFixed(3), runSeconds: +(m.best / FPS).toFixed(3), runEnds: m.bestEnd === null ? null : +m.bestEnd.toFixed(3), floor03: +(0.3 * m.words).toFixed(2), ok: m.best / FPS >= 0.3 * m.words }));
  const imgs = Array.from(root.querySelectorAll("img")).map((i) => [i.id.replace(P, ""), i.naturalWidth, i.naturalHeight]);
  const vids = Array.from(root.querySelectorAll("video")).map((v) => ({ id: v.id, hasAudio: v.getAttribute("data-has-audio"), muted: v.muted, attrMuted: v.hasAttribute("muted"), start: v.getAttribute("data-start"), duration: v.getAttribute("data-duration"), mediaStart: v.getAttribute("data-media-start"), src: v.getAttribute("src"), w: v.videoWidth, h: v.videoHeight }));
  tl.totalTime(0, false);
  return {
    seekMismatches: mism.length, mismatchSample: mism.slice(0, 8), animated: els.length,
    cyanFrames: cyan.length, cyanSample: cyan.slice(0, 5),
    faceHits: faceHits.length, faceSample: faceHits.slice(0, 8),
    stripHits: stripHits.length, stripSample: stripHits.slice(0, 12),
    match: hk ? { cut: hk.match.cut, pose: hk.match.pose, landed: hk.match.landed, outRecord: hk.match.outRecord, end: hk.match.end } : null,
    plateExtentF120: plateExtent[120], plateExtentF138: plateExtent[138], plateExtentF149: plateExtent[149],
    imgs, vids, reading,
    audioElements: document.querySelectorAll("audio").length,
  };
})();
