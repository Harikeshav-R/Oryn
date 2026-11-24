/* HK-13 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / clip-path state on every stage element (animated: the world
   wrapper (H-118 pan and return, H-132 cut and settle) and the two H-128 texture frames). Also checks: no cyan painted by the
   scene; the stage inventory (world, grids, clip, the H-128 collage only); text = the two `Reviewed evidence` labels;
   no pointer-like element or CSS cursor; shadows only on the four H-128 stage cards; no filter; frame 0 wide with the clip
   at full frame; the pan lands 90 px from wide on f48 with map-agent nearer the centre; wide on the f90 cut and to f449;
   f450 at 1.05 with the outcome-panel union centred on (640,360) within 1 px; wide from f471; the collage visible exactly
   f330-359 with both textures at opacity .2 and drifting 20 px; after real runtime seeks the clip's currentTime = elapsed
   scene time at the start, +-1 f around every capture cut and at end - 2 f; the HK-14 placeholder at 158.0. Returns JSON. */
(async () => {
  const ID = "hk-h4h-breadth", P = ID + "-", FPS = 30, FRAMES = 480, START = 142;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(START + 1);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  // The first seek can land before the scene mounts; seek again so the host is laid out for the geometry checks.
  await window.__player.renderSeek(START + 1);
  await sleep(300);
  const S = window.__hk13;
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const video = document.getElementById(P + "clip");
  const h128 = document.getElementById(P + "h128");
  const all = Array.from(root.querySelectorAll("*")).concat([root]);
  const animated = all.filter((e) => e._gsap && tl.getTweensOf(e).length > 0).map((e) => e.id);
  const sig = () => all.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.transformOrigin].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b0d >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const inner = Array.from(root.querySelectorAll("*"));
  const inventory = inner.filter((n) => !h128.contains(n) || n === h128).map((n) => n.tagName.toLowerCase() + (n.id ? "#" + n.id.replace(P, "") : "." + String(n.className).split(" ")[0]));
  const textEls = inner.filter((n) => Array.from(n.childNodes).some((c) => c.nodeType === 3 && c.textContent.trim())).map((n) => [n.id.replace(P, ""), n.textContent.trim()]);
  const outsideCollage = inner.filter((n) => !h128.contains(n) && n !== h128);
  // getAttribute("class"): an SVG element's className is an SVGAnimatedString whose String() contains "ring".
  const pointerLike = inner.filter((n) => /cursor|pointer|mask|caption|kit-sub|intent|ring|wipe/i.test((n.id || "") + " " + (n.getAttribute("class") || ""))).length;
  const cssCursor = inner.filter((n) => { const c = getComputedStyle(n).cursor; return c && c !== "auto" && c !== "default"; }).length;
  const cyan = inner.filter((e) => { const cs = getComputedStyle(e); return [cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)); }).map((e) => e.id);
  const filters = inner.filter((e) => getComputedStyle(e).filter !== "none").map((e) => e.id);
  const shadows = inner.filter((e) => getComputedStyle(e).boxShadow !== "none").map((e) => e.id.replace(P, ""));
  const shadowsOutside = outsideCollage.filter((e) => getComputedStyle(e).boxShadow !== "none").map((e) => e.id);
  const videoAttrs = { muted: video.muted, playsinline: video.hasAttribute("playsinline"), start: video.getAttribute("data-start"), dur: video.getAttribute("data-duration"), mediaStart: video.getAttribute("data-media-start"), src: video.getAttribute("src"), objectFit: getComputedStyle(video).objectFit };
  const textures = Array.from(h128.querySelectorAll(".kit-texture")).map((t) => ({ id: t.id.replace(P, ""), opacity: getComputedStyle(t).opacity, img: t.querySelector("img").getAttribute("src"), alt: t.querySelector("img").getAttribute("alt") }));
  const wideBox = (b) => b.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.05);

  // Frame 0: wide pose, clip at full frame.
  at(0);
  const frame0 = { transform: world.style.transform, clipBox: vrect(video).map(r3) };
  frame0.ok = wideBox(frame0.clipBox);

  // H-118 pan landing (f48): the clip box shifted 90 px at scale 1, the agent's centre nearer the viewport centre.
  const agentAt = (f) => S.sidecar.anchors["map-agent"][f].rect;
  at(30); const b30 = vrect(video);
  at(48); const b48 = vrect(video);
  const a = agentAt(48);
  const pan = { frame: 48, clipBox: b48.map(r3), shift: r3(Math.hypot(b48[0] - b30[0], b48[1] - b30[1])), scale: r3(b48[2] / 1280),
    agentCentreX: [r3(b30[0] + a.x + a.width / 2), r3(b48[0] + a.x + a.width / 2)] };
  pan.ok = Math.abs(pan.shift - 90) <= 1 && Math.abs(b48[2] - 1280) < 0.05 && Math.abs(pan.agentCentreX[1] - 640) < Math.abs(pan.agentCentreX[0] - 640);
  // Wide on f0-30 and from the f90 cut to f449.
  const notWide = [];
  for (let f = 0; f < FRAMES; f++) {
    if (!(f <= 30 || (f >= 90 && f < 450) || f >= 471)) continue;
    at(f);
    if (!wideBox(vrect(video))) notWide.push(f);
  }
  // H-132: f450 at 1.05, outcome-panel union centred on (640,360) within 1 px; scale per frame to f471.
  at(450);
  const b450 = vrect(video), U = S.settlePlan.rect;
  const cx = b450[0] + (U.x + U.width / 2) * b450[2] / 1280, cy = b450[1] + (U.y + U.height / 2) * b450[3] / 720;
  const settle = { frame: 450, scale: r3(b450[2] / 1280), centre: [r3(cx), r3(cy)], ok: Math.abs(b450[2] / 1280 - 1.05) < 1e-3 && Math.abs(cx - 640) <= 1 && Math.abs(cy - 360) <= 1, scales: [] };
  for (let f = 449; f <= 472; f++) { at(f); settle.scales.push([f, r3(gsap.getProperty(world, "scale"))]); }
  // H-128 collage: visible exactly f330-359 (runtime clip visibility is applied by renderSeek; checked below); drift.
  const memFrames = Array.from(h128.querySelectorAll(".kit-mem-frame"));
  const drift = [];
  for (const f of [330, 332, 333, 342, 351, 352, 359]) { at(f); drift.push([f, memFrames.map((m) => r3(gsap.getProperty(m, "x")))]); }
  tl.totalTime(0, false);

  // currentTime and collage visibility after real runtime seeks (start, cuts +-1 f, collage edges, end - 2 f).
  const media = [];
  const set = new Set([0, 1, 2, 329, 330, 359, 360, FRAMES - 3, FRAMES - 2]);
  for (const c of S.cuts || []) for (const d of [-1, 0, 1]) if (c + d >= 0 && c + d < FRAMES) set.add(c + d);
  const MEDIA = Array.from(set).sort((x, y) => x - y);
  const shown = (e) => getComputedStyle(e).visibility !== "hidden" && getComputedStyle(e).display !== "none" && +getComputedStyle(e).opacity > 0 && e.getBoundingClientRect().width > 0;
  for (const f of MEDIA) {
    await window.__player.renderSeek(START + f / FPS);
    const expect = f / FPS;
    let ct = NaN;
    for (let i = 0; i < 40; i++) { await sleep(75); ct = video.currentTime; if (video.readyState >= 2 && Math.abs(ct - expect) < 0.02) break; }
    const collage = shown(h128), want = f >= 330 && f <= 359;
    media.push({ film: r3(START + f / FPS), frame: f, expect: r3(expect), currentTime: r3(ct), ready: video.readyState, collage, ok: Math.abs(ct - expect) < 0.02 && video.readyState >= 2 && collage === want });
  }
  await window.__player.renderSeek(START + 16);
  await sleep(300);
  const after = { videoVisible: shown(video), collageVisible: shown(h128) };
  await window.__player.renderSeek(START);
  return {
    animated, mismatches: mism.length, firstMismatches: mism.slice(0, 5), inventory, textEls, pointerLike, cssCursor, cyan, filters, shadows, shadowsOutside,
    textures, videoAttrs, frame0, pan, notWide: notWide.length, notWideFrames: notWide.slice(0, 10), settle, drift, media, mediaOk: media.every((m) => m.ok), at158: after,
    pointer: S.pointer,
  };
})();
