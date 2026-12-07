/* HK-11a QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview.
   The scene appends no tween (no camera move, so no landing to check), so the seek check asserts that: every frame
   forward, every frame in reverse and 300 mulberry32-seeded random seeks give the same inline transform / opacity /
   clip-path on every stage element, and no element is GSAP-animated. Also checks: no cyan painted by the scene; nothing
   but the capture and the dot grid inside the stage (no text, pointer, ring, mask, caption, SVG, filter or shadow); the
   world stays at the identity pose with the clip at full frame on every frame (frame 0 wide); after real runtime seeks
   the clip's currentTime = elapsed scene time at the start, +-1 f around every capture cut and at end - 2 f; the next
   scene at 122.0. Returns a JSON report. */
(async () => {
  const ID = "hk-h4f0-agent-run", P = ID + "-", FPS = 30, FRAMES = 150, START = 117;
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
  const root = document.querySelector("#" + P + "stage");
  const world = document.querySelector("#" + P + "world");
  const video = document.getElementById(P + "clip");
  const all = Array.from(root.querySelectorAll("*")).concat([root]);
  const animated = all.filter((e) => e._gsap && (tl.getTweensOf(e).length > 0)).map((e) => e.id);
  const sig = () => all.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath].join("|")).join("\n");
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const fwd = [];
  for (let f = 0; f < FRAMES; f++) fwd.push(at(f));
  const mism = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== fwd[f]) mism.push(["reverse", f]);
  let s = 0x4b11 >>> 0;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * FRAMES); if (at(f) !== fwd[f]) mism.push(["random", f]); }

  const stageRect = root.getBoundingClientRect();
  const k = stageRect.width / 1280;
  const vrect = (e) => { const r = e.getBoundingClientRect(); return [(r.left - stageRect.left) / k, (r.top - stageRect.top) / k, r.width / k, r.height / k]; };
  const CYAN = /rgba?\(\s*47,\s*216,\s*255/;
  const inner = Array.from(root.querySelectorAll("*"));
  const inventory = inner.map((n) => n.tagName.toLowerCase() + (n.id ? "#" + n.id.replace(P, "") : "." + String(n.className).split(" ")[0]));
  const textEls = inner.filter((n) => Array.from(n.childNodes).some((c) => c.nodeType === 3 && c.textContent.trim())).map((n) => [n.id.replace(P, ""), n.textContent]);
  const pointerLike = inner.filter((n) => /cursor|pointer|mask|caption|kit-sub|intent|ring/i.test((n.id || "") + " " + String(n.className))).length;
  const cssCursor = inner.filter((n) => { const c = getComputedStyle(n).cursor; return c && c !== "auto" && c !== "default"; }).length;
  const cyan = inner.filter((e) => { const cs = getComputedStyle(e); return [cs.color, cs.backgroundColor, cs.borderTopColor, cs.fill, cs.stroke].some((c) => CYAN.test(c)); }).map((e) => e.id);
  const filters = inner.filter((e) => getComputedStyle(e).filter !== "none").map((e) => e.id);
  const shadows = inner.filter((e) => getComputedStyle(e).boxShadow !== "none").map((e) => e.id);
  const videoAttrs = { muted: video.muted, playsinline: video.hasAttribute("playsinline"), start: video.getAttribute("data-start"), dur: video.getAttribute("data-duration"), mediaStart: video.getAttribute("data-media-start"), src: video.getAttribute("src"), objectFit: getComputedStyle(video).objectFit };

  // Identity pose and full-frame clip on every frame (frame 0 is reported separately).
  const notWide = [];
  for (let f = 0; f < FRAMES; f++) {
    at(f);
    const b = vrect(video);
    if (!b.every((v, i) => Math.abs(v - [0, 0, 1280, 720][i]) < 0.05) || (world.style.transform && !/^(none|translate\(0px, 0px\)|)$/.test(world.style.transform))) notWide.push(f);
  }
  at(0);
  const frame0 = { transform: world.style.transform, clipBox: vrect(video).map(r3) };
  frame0.ok = notWide.indexOf(0) < 0;
  tl.totalTime(0, false);

  const facts = window.__hk11a || {};
  const media = [];
  const set = new Set([0, 1, 2, FRAMES - 3, FRAMES - 2]);
  for (const c of facts.cuts || []) for (const d of [-1, 0, 1]) if (c + d >= 0 && c + d < FRAMES) set.add(c + d);
  const MEDIA = Array.from(set).sort((a, b) => a - b);
  for (const f of MEDIA) {
    await window.__player.renderSeek(START + f / FPS);
    const expect = f / FPS;
    let ct = NaN;
    for (let i = 0; i < 40; i++) { await sleep(75); ct = video.currentTime; if (video.readyState >= 2 && Math.abs(ct - expect) < 0.02) break; }
    media.push({ film: r3(START + f / FPS), frame: f, expect: r3(expect), currentTime: r3(ct), ready: video.readyState, ok: Math.abs(ct - expect) < 0.02 && video.readyState >= 2 });
  }
  await window.__player.renderSeek(START + 5);
  await sleep(300);
  const after = { videoVisible: getComputedStyle(video).visibility !== "hidden" && getComputedStyle(video).display !== "none" && +getComputedStyle(video).opacity > 0 && video.getBoundingClientRect().width > 0 };
  await window.__player.renderSeek(START);
  return {
    animated, mismatches: mism.length, firstMismatches: mism.slice(0, 5), inventory, textEls, pointerLike, cssCursor, cyan, filters, shadows,
    videoAttrs, frame0, notWide: notWide.length, media, mediaOk: media.every((m) => m.ok), at122: after, facts,
  };
})();
