/* HK-08 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform / opacity / clip-path state on every element the scene animates (the
   world and the two zoom-through layers). Also checks: no cyan painted by the scene; nothing but the capture, the dot
   grids and the hk-h4d-agent frame-0 still inside the stage (no text, pointer, mask, caption, SVG, filter or shadow);
   frame 0 is wide with the clip at full frame; every camera landing puts its named anchor's centre on the viewport
   centre, measured from the live <video> box within 1 px, on a frame where the sidecar shows that anchor; the zoom-through
   ends on the hk-h4d-agent frame-0 layout (camera wide, incoming layer at full frame, scale ~1, aperture ~open); after
   real runtime seeks the clip's currentTime = elapsed scene time at the start, every clip cut (+-1 f) and the end - 2 f.
   Returns a JSON report. */
(async () => {
  const ID = "hk-h4c-playbook", P = ID + "-", FPS = 30, FRAMES = 210, START = 95;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(START + 1);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  const S = window.__hk08;
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const trOut = document.getElementById(P + "tr-out"), trIn = document.getElementById(P + "tr-in");
  const video = document.getElementById(P + "clip");
  const still = document.getElementById(P + "agent-f0");
  const els = Array.from(root.querySelectorAll("*")).concat([root]).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.transformOrigin].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b08 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;

  // Static truth: the stage holds only grids, the capture and the incoming still.
  const all = Array.from(root.querySelectorAll("*"));
  const inventory = all.map((n) => n.tagName.toLowerCase() + (n.id ? "#" + n.id.replace(P, "") : "." + String(n.className).split(" ")[0]));
  const textEls = all.filter((n) => Array.from(n.childNodes).some((c) => c.nodeType === 3 && c.textContent.trim())).map((n) => [n.id.replace(P, ""), n.textContent]);
  const pointerLike = all.filter((n) => /cursor|pointer|mask|caption|kit-sub/i.test((n.id || "") + " " + String(n.className))).length;
  const cssCursor = all.filter((n) => { const c = getComputedStyle(n).cursor; return c && c !== "auto" && c !== "default"; }).length;
  const cyan = all.filter((e) => { const cs = getComputedStyle(e); return [cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)); }).map((e) => e.id);
  const filters = all.filter((e) => getComputedStyle(e).filter !== "none").map((e) => e.id);
  const shadows = all.filter((e) => getComputedStyle(e).boxShadow !== "none").map((e) => e.id);
  const videoAttrs = { muted: video.muted, playsinline: video.hasAttribute("playsinline"), start: video.getAttribute("data-start"), dur: video.getAttribute("data-duration"), mediaStart: video.getAttribute("data-media-start"), src: video.getAttribute("src"), objectFit: getComputedStyle(video).objectFit };
  const stillAttrs = { start: still.getAttribute("data-start"), dur: still.getAttribute("data-duration"), src: still.getAttribute("src"), natural: [still.naturalWidth, still.naturalHeight] };

  // Frame 0: wide pose, clip at full frame, incoming layer hidden.
  at(0);
  const frame0 = { transform: world.style.transform, clipBox: vrect(video).map(r3), inOpacity: trIn.style.opacity };
  frame0.ok = Math.abs(gsap.getProperty(world, "scale") - 1) < 1e-9 && Math.abs(gsap.getProperty(world, "x")) < 1e-9 && Math.abs(gsap.getProperty(world, "y")) < 1e-9
    && frame0.clipBox.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.05) && +gsap.getProperty(trIn, "opacity") === 0;

  // Landings: anchor centre at the viewport centre on the landing frame (the last landing, 7.0, is read at f209).
  const landings = S.camera.map((c, i) => {
    const f = Math.min(FRAMES - 1, Math.round(c.end * FPS));
    at(f);
    const m = S.moves[i];
    // Measure through the world only (the zoom layer's own scale is excluded: before 6.4 it is 1).
    const sc = gsap.getProperty(world, "scale"), wx = gsap.getProperty(world, "x"), wy = gsap.getProperty(world, "y");
    let rect = { x: 0, y: 0, width: 1280, height: 720 }, visible = true;
    if (m.anchor) { const smp = S.sidecar.anchors[m.anchor][m.rectFrame]; visible = !!(smp && smp.visible && smp.rect); rect = smp.rect; }
    const box = f < 192 ? vrect(video) : [wx, wy, 1280 * sc, 720 * sc];
    const cx = box[0] + (rect.x + rect.width / 2) * box[2] / 1280, cy = box[1] + (rect.y + rect.height / 2) * box[3] / 720;
    return { anchor: m.anchor || "KIT_CAMERA_FULL", entry: m.entry, film: [r3(START + c.start), r3(START + c.end)], frame: f, scale: c.scale, pose: [r3(c.x), r3(c.y)], live: [r3(wx), r3(wy), r3(sc)], centre: [r3(cx), r3(cy)], visible, ok: visible && Math.abs(cx - 640) <= 1 && Math.abs(cy - 360) <= 1 };
  });

  // Zoom-through: schedule and the last frame (f209) against the hk-h4d-agent frame-0 layout.
  const z = S.zoom;
  at(FRAMES - 1);
  const last = {
    world: [r3(gsap.getProperty(world, "x")), r3(gsap.getProperty(world, "y")), r3(gsap.getProperty(world, "scale"))],
    inScale: r3(gsap.getProperty(trIn, "scale")), inOpacity: +gsap.getProperty(trIn, "opacity"), outOpacity: +gsap.getProperty(trOut, "opacity"),
    outScale: r3(gsap.getProperty(trOut, "scale")), inClip: trIn.style.clipPath, stillBox: vrect(still).map(r3),
  };
  last.ok = Math.abs(last.world[2] - 1) < 0.001 && Math.abs(last.world[0]) < 0.5 && Math.abs(last.world[1]) < 0.5 && Math.abs(last.inScale - 1) < 0.001 && last.inOpacity === 1
    && last.stillBox.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.6);
  // No frame of the zoom without content: incoming visible from its first frame, outgoing until 7.0.
  const zoomGaps = [];
  for (let f = Math.round(z.at * FPS); f < FRAMES; f++) { at(f); if (+gsap.getProperty(trIn, "opacity") !== 1 || +gsap.getProperty(trOut, "opacity") !== 1) zoomGaps.push(f); }
  at(Math.round(z.at * FPS) - 1);
  const beforeZoom = { inOpacity: +gsap.getProperty(trIn, "opacity") };
  tl.totalTime(0, false);

  // currentTime after real runtime seeks (start, H-070 row entrance, H-071 press / panel slide +-1 f, role change and menu
  // fade end, H-076 scroll start, the f150 cut +-1 f, end - 2 f).
  const media = [];
  for (const f of [0, 2, 7, 33, 34, 35, 38, 119, 120, 121, 125, 135, 136, 140, 149, 150, 151, 180, 181, 191, 192, 208, 209]) {
    await window.__player.renderSeek(START + f / FPS);
    const expect = f / FPS;
    let ct = NaN;
    for (let i = 0; i < 40; i++) { await sleep(75); ct = video.currentTime; if (video.readyState >= 2 && Math.abs(ct - expect) < 0.02) break; }
    media.push({ film: r3(START + f / FPS), frame: f, expect: r3(expect), currentTime: r3(ct), ready: video.readyState, ok: Math.abs(ct - expect) < 0.02 && video.readyState >= 2 });
  }
  await window.__player.renderSeek(START);
  return {
    animated: els.map((e) => e.id.replace(P, "")), mismatches: mism.length, firstMismatches: mism.slice(0, 5),
    inventory, textEls, pointerLike, cssCursor, cyan, filters, shadows, videoAttrs, stillAttrs, frame0, landings, landingsOk: landings.every((l) => l.ok),
    zoom: { at: z.at, end: z.end, first: z.first, mid: z.mid, last: z.last, cut: z.cut, scale: z.scale, origin: z.origin, aperture: z.aperture, inFrom: z.inFrom, inTo: z.inTo },
    beforeZoom, zoomGaps, last, media, mediaOk: media.every((m) => m.ok),
  };
})();
