/* HK-06 QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   Seeks the scene's own paused timeline: every frame forward, every frame in reverse and 300 mulberry32-seeded random
   seeks must reproduce the same inline transform state on every element the scene animates (only the world).
   Also checks: no cyan painted by the scene; nothing but the capture and the dot grid inside the stage (no pointer,
   mask, caption, text, image or SVG); every camera landing puts its named anchor's centre on the viewport centre
   (measured from the live <video> box, within 1 px) on a frame where the sidecar shows that anchor; frame 0 is the wide
   full-frame pose HK-05 ended on; and, after real runtime seeks, the clip's currentTime = elapsed scene time at the
   start, both hard cuts (+-1 f) and the end. Returns a JSON report. */
(async () => {
  const ID = "hk-h4a-enroll", P = ID + "-", FPS = 30, FRAMES = 180, START = 82;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(START + 1);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: "timeline not registered (scene script threw?)" };
  const S = window.__hk06;
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const video = document.getElementById(P + "clip");
  const els = Array.from(root.querySelectorAll("*")).concat([root]).filter((e) => e._gsap);
  const sig = () => els.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.transformOrigin].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b06 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;

  // Static truth: the stage holds only the grid and the capture.
  const all = Array.from(root.querySelectorAll("*"));
  const inventory = all.map((n) => n.tagName.toLowerCase() + (n.id ? "#" + n.id.replace(P, "") : "." + String(n.className).split(" ")[0]));
  const textNodes = all.filter((n) => Array.from(n.childNodes).some((c) => c.nodeType === 3 && c.textContent.trim())).length;
  const pointerLike = all.filter((n) => /cursor|pointer|mask|caption|kit-sub/i.test((n.id || "") + " " + String(n.className))).length;
  const cssCursor = all.filter((n) => { const c = getComputedStyle(n).cursor; return c && c !== "auto" && c !== "default"; }).length;
  const cyan = all.filter((e) => { const cs = getComputedStyle(e); return [cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)); }).map((e) => e.id);
  const filters = all.filter((e) => getComputedStyle(e).filter !== "none").map((e) => e.id);
  const videoAttrs = { muted: video.muted, playsinline: video.hasAttribute("playsinline"), start: video.getAttribute("data-start"), dur: video.getAttribute("data-duration"), mediaStart: video.getAttribute("data-media-start"), src: video.getAttribute("src"), objectFit: getComputedStyle(video).objectFit };

  // Frame 0: wide pose, clip at full frame (HK-05's last frame box).
  at(0);
  const frame0 = { transform: world.style.transform, clipBox: vrect(video).map(r3) };
  frame0.ok = Math.abs(gsap.getProperty(world, "scale") - 1) < 1e-9 && Math.abs(gsap.getProperty(world, "x")) < 1e-9 && Math.abs(gsap.getProperty(world, "y")) < 1e-9 && frame0.clipBox.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.05);

  // Landings: anchor centre at viewport centre, anchor visible on that clip frame.
  const landings = S.camera.map((c, i) => {
    const f = Math.round(c.end * FPS);
    at(f);
    const box = vrect(video);
    const name = S.anchors[i];
    let rect = { x: 0, y: 0, width: 1280, height: 720 }, visible = true;
    if (name) { const smp = S.sidecar.anchors[name][f]; visible = !!(smp && smp.visible && smp.rect); rect = smp.rect; }
    const cx = box[0] + (rect.x + rect.width / 2) * box[2] / 1280, cy = box[1] + (rect.y + rect.height / 2) * box[3] / 720;
    return { anchor: name || "KIT_CAMERA_FULL", film: [r3(START + c.start), r3(START + c.end)], frame: f, scale: c.scale, pose: [r3(c.x), r3(c.y)], centre: [r3(cx), r3(cy)], visible, ok: visible && Math.abs(cx - 640) <= 1 && Math.abs(cy - 360) <= 1 };
  });
  tl.totalTime(0, false);

  // currentTime after real runtime seeks.
  const media = [];
  for (const f of [0, 2, 89, 90, 91, 149, 150, 151, 178]) {
    await window.__player.renderSeek(START + f / FPS);
    const expect = f / FPS;
    let ct = NaN;
    for (let i = 0; i < 40; i++) { await sleep(75); ct = video.currentTime; if (video.readyState >= 2 && Math.abs(ct - expect) < 0.02) break; }
    media.push({ film: r3(START + f / FPS), frame: f, expect: r3(expect), currentTime: r3(ct), ready: video.readyState, ok: Math.abs(ct - expect) < 0.02 && video.readyState >= 2 });
  }
  await window.__player.renderSeek(START);
  return {
    animated: els.map((e) => e.id.replace(P, "")), mismatches: mism.length, firstMismatches: mism.slice(0, 5),
    inventory, textNodes, pointerLike, cssCursor, cyan, filters, videoAttrs, frame0, landings, landingsOk: landings.every((l) => l.ok),
    media, mediaOk: media.every((m) => m.ok),
  };
})();
