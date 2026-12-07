/* HK-12 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / clip-path state on every stage element (only the world
   wrapper is animated: the H-103 push and pull-back). Also checks: no cyan painted by the scene; nothing but the capture
   and the dot grid inside the stage (no text, pointer, ring, wipe, mask, caption, SVG, filter or shadow); frame 0 wide with
   the clip at full frame; every camera landing puts its named anchor's centre on the viewport centre within 1 px,
   measured from the live <video> box, on a frame where the sidecar shows that anchor; the world is at the identity pose
   on every frame from the pull-back's landing to the end; after real runtime seeks the clip's currentTime = elapsed scene
   time at the start, +-1 f around every capture cut and at end - 2 f; the HK-13 placeholder at 142.0. Returns JSON. */
(async () => {
  const ID = "hk-h4g-heal", P = ID + "-", FPS = 30, FRAMES = 420, START = 128;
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
  const S = window.__hk12;
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const video = document.getElementById(P + "clip");
  const all = Array.from(root.querySelectorAll("*")).concat([root]);
  const animated = all.filter((e) => e._gsap && tl.getTweensOf(e).length > 0).map((e) => e.id);
  const sig = () => all.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.transformOrigin].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b0c >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const inner = Array.from(root.querySelectorAll("*"));
  const inventory = inner.map((n) => n.tagName.toLowerCase() + (n.id ? "#" + n.id.replace(P, "") : "." + String(n.className).split(" ")[0]));
  const textEls = inner.filter((n) => Array.from(n.childNodes).some((c) => c.nodeType === 3 && c.textContent.trim())).map((n) => [n.id.replace(P, ""), n.textContent]);
  const pointerLike = inner.filter((n) => /cursor|pointer|mask|caption|kit-sub|intent|ring|wipe/i.test((n.id || "") + " " + String(n.className))).length;
  const cssCursor = inner.filter((n) => { const c = getComputedStyle(n).cursor; return c && c !== "auto" && c !== "default"; }).length;
  const cyan = inner.filter((e) => { const cs = getComputedStyle(e); return [cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)); }).map((e) => e.id);
  const filters = inner.filter((e) => getComputedStyle(e).filter !== "none").map((e) => e.id);
  const shadows = inner.filter((e) => getComputedStyle(e).boxShadow !== "none").map((e) => e.id);
  const videoAttrs = { muted: video.muted, playsinline: video.hasAttribute("playsinline"), start: video.getAttribute("data-start"), dur: video.getAttribute("data-duration"), mediaStart: video.getAttribute("data-media-start"), src: video.getAttribute("src"), objectFit: getComputedStyle(video).objectFit };

  // Frame 0: wide pose, clip at full frame.
  at(0);
  const frame0 = { transform: world.style.transform, clipBox: vrect(video).map(r3) };
  frame0.ok = Math.abs(gsap.getProperty(world, "scale") - 1) < 1e-9 && Math.abs(gsap.getProperty(world, "x")) < 1e-9 && Math.abs(gsap.getProperty(world, "y")) < 1e-9
    && frame0.clipBox.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.05);

  // Landings: the named anchor's centre on the viewport centre on the landing frame (rect of that frame).
  const landings = S.camera.map((c, i) => {
    const f = Math.min(FRAMES - 1, Math.round(c.end * FPS));
    at(f);
    const m = S.moves[i];
    let rect = { x: 0, y: 0, width: 1280, height: 720 }, visible = true;
    if (m.anchor) { const smp = S.sidecar.anchors[m.anchor][m.rectFrame]; visible = !!(smp && smp.visible && smp.rect); rect = smp.rect; }
    const b = vrect(video);
    const cx = b[0] + (rect.x + rect.width / 2) * b[2] / 1280, cy = b[1] + (rect.y + rect.height / 2) * b[3] / 720;
    return { anchor: m.anchor || "KIT_CAMERA_FULL", entry: m.entry, film: [r3(START + c.start), r3(START + c.end)], frame: f, scale: c.scale, pose: [r3(c.x), r3(c.y)],
      live: [r3(gsap.getProperty(world, "x")), r3(gsap.getProperty(world, "y")), r3(gsap.getProperty(world, "scale"))], centre: [r3(cx), r3(cy)], visible,
      ok: visible && Math.abs(cx - 640) <= 1 && Math.abs(cy - 360) <= 1 };
  });
  // Wide (identity pose, clip at full frame) on every frame from the pull-back's landing to the end.
  const wideFrom = Math.round(S.camera[S.camera.length - 1].end * FPS);
  const notWide = [];
  for (let f = wideFrom; f < FRAMES; f++) {
    at(f);
    const b = vrect(video);
    if (!b.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.05)) notWide.push(f);
  }
  // Camera scale on the wipe frames (the pull-back crosses the f30 cut).
  const wipePose = [];
  for (let f = S.wipe[0] - 1; f <= S.wipe[1] + 1; f++) { at(f); wipePose.push([f, r3(gsap.getProperty(world, "scale")), r3(gsap.getProperty(world, "x")), r3(gsap.getProperty(world, "y"))]); }
  tl.totalTime(0, false);

  // currentTime after real runtime seeks (start, cuts +-1 f, end - 2 f).
  const media = [];
  const set = new Set([0, 1, 2, FRAMES - 3, FRAMES - 2]);
  for (const c of S.cuts || []) for (const d of [-1, 0, 1]) if (c + d >= 0 && c + d < FRAMES) set.add(c + d);
  const MEDIA = Array.from(set).sort((a, b) => a - b);
  for (const f of MEDIA) {
    await window.__player.renderSeek(START + f / FPS);
    const expect = f / FPS;
    let ct = NaN;
    for (let i = 0; i < 40; i++) { await sleep(75); ct = video.currentTime; if (video.readyState >= 2 && Math.abs(ct - expect) < 0.02) break; }
    media.push({ film: r3(START + f / FPS), frame: f, expect: r3(expect), currentTime: r3(ct), ready: video.readyState, ok: Math.abs(ct - expect) < 0.02 && video.readyState >= 2 });
  }
  await window.__player.renderSeek(START + 14);
  await sleep(300);
  const after = { videoVisible: getComputedStyle(video).visibility !== "hidden" && getComputedStyle(video).display !== "none" && +getComputedStyle(video).opacity > 0 && video.getBoundingClientRect().width > 0 };
  await window.__player.renderSeek(START);
  return {
    animated, mismatches: mism.length, firstMismatches: mism.slice(0, 5), inventory, textEls, pointerLike, cssCursor, cyan, filters, shadows,
    videoAttrs, frame0, landings, landingsOk: landings.every((l) => l.ok), notWide: notWide.length, wipePose, media, mediaOk: media.every((m) => m.ok), at142: after,
    pointer: S.pointer,
  };
})();
