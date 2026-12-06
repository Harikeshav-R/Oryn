/* HK-01 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   1. Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
      seeks must reproduce the same inline transform / opacity / clip / dash state on every element the scene animates.
   2. Seeks the player (renderSeek, so timed clips show and hide) on every frame and reports: cyan painted anywhere visible;
      type or lower-third boxes crossing the presenter's head box (0-10 s, camera pose applied); the lower-third against the
      caption strip; a reading table (longest run each text stays fully shown, in place, in frame) against 0.3 s per word;
      the camera poses at the cut frames; the wordmark row width and the open O centre against the builder's constants. */
(async () => {
  const ID = "hk-h1-intro", P = ID + "-", FPS = 30, FRAMES = 780;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(13);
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
  let s = 0x0101 >>> 0;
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
  const cam = $("cam"), lt = $("lt-card");
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const HEAD = [505, 92, 250, 310];          // head and hair box in the 1280x720 source (measured on frames 3.5 s and 7.0 s)
  const camPose = () => ({ x: gsap.getProperty(cam, "x"), y: gsap.getProperty(cam, "y"), s: gsap.getProperty(cam, "scale") });
  const headView = () => { const p = camPose(); return [HEAD[0] * p.s + p.x, HEAD[1] * p.s + p.y, HEAD[2] * p.s, HEAD[3] * p.s]; };

  const texts = Array.from(root.querySelectorAll(".kit-k-line, .kit-lt-name, .kit-lt-school, .kit-wm-row, .kit-credit, .kit-chip-label, .hk1-sc p, .hk1-cl-t, .hk1-neq, .hk1-ev-t, .hk1-bz-t, .kit-card p[data-var-text='governed-agent'], #" + P + "ga-label"));
  const uniq = Array.from(new Set(texts));
  const meta = uniq.map((e) => ({ e, name: (e.id || e.className.toString().split(" ")[0]) + " " + (e.textContent || "").trim().slice(0, 40), words: (e.textContent || "").trim().split(/\s+/).filter((w) => /\w/.test(w)).length, prev: null, run: 0, best: 0, bestEnd: null, first: null, seen: 0 }));
  const cyan = [], faceHits = [], stripHits = [], camAt = {};
  const typeLines = Array.from(root.querySelectorAll(".kit-k-line"));
  for (let f = 0; f < FRAMES; f++) {
    await window.__player.renderSeek(f / FPS);
    const t = f / FPS;
    if ([0, 134, 135, 190, 299].includes(f)) camAt[f] = camPose();
    if (f % 6 === 0) {
      for (const e of root.querySelectorAll("*")) {
        const cs = getComputedStyle(e);
        if ((CYAN.test(cs.color) || CYAN.test(cs.backgroundColor) || CYAN.test(cs.borderTopColor) || CYAN.test(cs.fill) || CYAN.test(cs.stroke)) && alpha(e) > 0.01) { cyan.push([f, e.id || e.className.toString()]); break; }
      }
    }
    if (f < 300) {
      const hv = headView();
      for (const l of typeLines) if (alpha(l) > 0.05 && clipOpen(l) && ov(vrect(l), hv)) faceHits.push([f, l.id]);
      if (alpha(lt) > 0.05) { const r = vrect(lt); const box = [r[0], r[1], r[2] + 6, r[3] + 6]; if (ov(box, hv)) faceHits.push([f, "lt-card"]); if (box[1] + box[3] >= 630) stripHits.push([f, "lt-card shadow reaches y630"]); }
    }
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
  await window.__player.renderSeek(13);
  const rowW = $("wm-row").getBoundingClientRect().width / k;
  const ring = $("wm-ring").getBoundingClientRect();
  const oc = [(ring.left + ring.width / 2 - stageRect.left) / k, (ring.top + ring.height / 2 - stageRect.top) / k];
  const reading = meta.map((m) => ({ name: m.name, words: m.words, firstShown: m.first === null ? null : +m.first.toFixed(3), runSeconds: +(m.best / FPS).toFixed(3), runEnds: m.bestEnd === null ? null : +m.bestEnd.toFixed(3), floor03: +(0.3 * m.words).toFixed(2), ok: m.best / FPS >= 0.3 * m.words }));
  tl.totalTime(0, false);
  return {
    seekMismatches: mism.length, mismatchSample: mism.slice(0, 8), animated: els.length,
    cyanFrames: cyan.length, cyanSample: cyan.slice(0, 5),
    faceHits: faceHits.length, faceSample: faceHits.slice(0, 8), stripHits: stripHits.length,
    camAt, wordmark: { rowWidth: +rowW.toFixed(2), oCentre: oc.map((n) => +n.toFixed(2)) },
    reading,
  };
})();
