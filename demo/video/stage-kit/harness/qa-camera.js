/* KIT-02 camera DOM QA (FRT-04). Evaluate as a function in a camera harness composition page
   (http://localhost:<port>/api/projects/harness-camera-<cut>/preview). Returns { ok, checks: [{id, ok, detail}], targets }.
   Read-only apart from seeking and one temporary probe element per measurement (removed at once). Reload afterwards. */
async () => {
  const out = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const H = window.__kitCameraHarness;
  const tl = window.__timelines["camera-qa"];
  const q = (s) => document.querySelector(s);
  const world = q("#cq-world"), video = q("#cq-clip"), captions = q("#cq-captions"), grid = q("#cq-world .kit-grid");
  const FPS = 30, U = 1.5; // device px per authored px (kit-stage delivery scale)
  const r2 = (n) => Math.round(n * 100) / 100;
  const box = (el) => { const r = el.getBoundingClientRect(); return { x: r2(r.left), y: r2(r.top), w: r2(r.width), h: r2(r.height) }; };
  const seekLocal = (t) => tl.seek(t, false);
  const pose = () => ({ x: gsap.getProperty(world, "x"), y: gsap.getProperty(world, "y"), sx: gsap.getProperty(world, "scaleX"), sy: gsap.getProperty(world, "scaleY") });
  const probe = (rect) => { // device-px box of a world-space authored rect at the current pose
    const p = document.createElement("div");
    p.style.cssText = `position:absolute;left:${rect.x}px;top:${rect.y}px;width:${rect.width}px;height:${rect.height}px;pointer-events:none;`;
    world.appendChild(p);
    const b = box(p);
    p.remove();
    return { ...b, cx: r2(b.x + b.w / 2), cy: r2(b.y + b.h / 2) };
  };

  add("harness.present", !!H && !!tl && !!world && !!video, { cut: H && H.cut, clip: H && H.clipId });
  add("timeline.registered-paused-finite", tl.paused() && Number.isFinite(tl.duration()) && tl.getChildren(true, true, false).every((c) => c.repeat() === 0), { duration: tl.duration() });

  // Tweens touch only the world wrapper, with transforms only, 600-1100 ms, power2.inOut.
  const kids = tl.getChildren(true, true, false);
  const targets = new Set(kids.flatMap((c) => c.targets()));
  const banned = ["left", "top", "width", "height", "display", "visibility", "autoAlpha"];
  const tweens = kids.filter((c) => c.duration() > 0);
  add("tweens.only-world", [...targets].every((t) => t === world), [...targets].map((t) => t.id || t.className));
  add("tweens.transform-only", kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))), kids.map((c) => Object.keys(c.vars).join(",")));
  add("tweens.600-1100ms.ease", tweens.length === H.moves.length && tweens.every((c) => c.duration() >= 0.6 && c.duration() <= 1.1 && c.vars.ease === "power2.inOut"),
    tweens.map((c) => [c.startTime(), c.duration(), c.vars.ease]));
  // Stylesheet rules only: the inline style is GSAP's own output. The authored markup is checked statically (no style attr).
  const unreadable = [], cssTransform = [];
  for (const s of document.styleSheets) {
    let rules;
    try { rules = [...s.cssRules]; } catch (e) { unreadable.push(s.href || "inline"); continue; }
    for (const r of rules) if (r.selectorText && r.style && r.style.transform && world.matches(r.selectorText)) cssTransform.push(r.selectorText);
  }
  add("world.no-css-transform", cssTransform.length === 0 && unreadable.length === 0, { cssTransform, unreadable });
  add("video.timed-muted-untransformed", video.classList.contains("clip") && video.muted && video.hasAttribute("muted") && !targets.has(video)
    && getComputedStyle(video).transform === "none" && !video.parentElement.classList.contains("clip"),
    { start: video.dataset.start, duration: video.dataset.duration, transform: getComputedStyle(video).transform });

  // Landing frames: the chosen anchor's centre sits on the viewport centre (960,540 device px), pose matches the math.
  const landings = H.moves.map((m) => {
    seekLocal(m.end);
    const p = pose(), t = probe(m.rect);
    return { anchor: m.anchor || "(wide)", frame: m.frame, at: m.end, pose: { x: r2(p.x), y: r2(p.y), s: r2(p.sx) }, expected: m.pose, cx: t.cx, cy: t.cy,
      ok: Math.abs(t.cx - 960) < 0.6 && Math.abs(t.cy - 540) < 0.6 && Math.abs(p.x - m.pose.x) < 1e-3 && Math.abs(p.y - m.pose.y) < 1e-3 && p.sx === m.scale && p.sy === m.scale };
  });
  add("camera.anchor-centred-at-landing", landings.every((l) => l.ok), landings);

  // Frame-exact determinism: linear pass, reverse pass and a seeded random pass give identical transforms.
  const last = Math.round(H.clipSeconds * FPS) - 1;
  const linear = [];
  for (let f = 0; f <= last; f++) { seekLocal(f / FPS); linear.push(JSON.stringify(pose())); }
  let rev = 0, rnd = 0, seed = 20261122;
  for (let f = last; f >= 0; f--) { seekLocal(f / FPS); if (JSON.stringify(pose()) !== linear[f]) rev++; }
  for (let i = 0; i < 400; i++) { seed = (seed * 1103515245 + 12345) % 2147483648; const f = seed % (last + 1); seekLocal(f / FPS); if (JSON.stringify(pose()) !== linear[f]) rnd++; }
  add("seek.reverse-reproduces", rev === 0, { frames: last + 1, mismatches: rev });
  add("seek.random-reproduces", rnd === 0, { seeks: 400, mismatches: rnd });
  add("camera.first-last-frame-wide", linear[0] === JSON.stringify({ x: 0, y: 0, sx: 1, sy: 1 }) && linear[last] === linear[0], { first: linear[0], last: linear[last] });
  add("camera.transform-origin-0-0", (seekLocal(H.moves[0].end), getComputedStyle(world).transformOrigin) === "0px 0px", getComputedStyle(world).transformOrigin);

  // Runtime seek path (what render uses) lands on the same pose as a direct timeline seek.
  if (window.__player && typeof window.__player.renderSeek === "function") {
    const m = H.moves[1];
    await window.__player.renderSeek(H.absStart + m.end);
    await new Promise((r) => requestAnimationFrame(() => r()));
    const p = pose();
    add("runtime.renderSeek-matches", Math.abs(p.x - m.pose.x) < 1e-3 && Math.abs(p.y - m.pose.y) < 1e-3, { abs: H.absStart + m.end, x: p.x, y: p.y, s: p.sx });
  }

  // No frame shows past the dot grid; captions stay viewport-fixed and legible on every frame.
  let edge = [], capMoves = [];
  const cap0 = box(captions);
  for (let f = 0; f <= last; f++) {
    seekLocal(f / FPS);
    const g = grid.getBoundingClientRect();
    if (!(g.left <= 0 && g.top <= 0 && g.right >= 1920 && g.bottom >= 1080)) edge.push(f);
    const c = box(captions);
    if (c.x !== cap0.x || c.y !== cap0.y || c.w !== cap0.w || c.h !== cap0.h) capMoves.push(f);
  }
  add("camera.no-unrendered-edge", edge.length === 0, { framesExposingEdge: edge.slice(0, 10) });
  add("captions.viewport-fixed", capMoves.length === 0 && cap0.x === 192 && cap0.y === 945 && cap0.w === 1536 && cap0.h === 87, { box: cap0, moved: capMoves.slice(0, 10) });
  const cue = q(".cq-cue");
  const cs = getComputedStyle(cue);
  add("captions.legible", cs.fontFamily.includes("IBM Plex Mono") && cs.fontWeight === "600" && parseFloat(cs.fontSize) * U >= 19.5 && cs.color === "rgb(246, 246, 243)" && cs.backgroundColor === "rgb(10, 10, 10)"
    && !targets.has(captions) && [...captions.children].every((c) => !targets.has(c)), { size: cs.fontSize, device: parseFloat(cs.fontSize) * U, weight: cs.fontWeight });
  const cueOverflow = [...document.querySelectorAll(".cq-cue")].filter((c) => c.scrollWidth > c.clientWidth || c.scrollHeight > c.clientHeight).map((c) => c.textContent);
  add("captions.one-line-fit", cueOverflow.length === 0, cueOverflow);

  // Missing or null anchors fail explicitly with the scene's own sidecar.
  const throws = (fn) => { try { fn(); return null; } catch (e) { return e.message; } };
  const S = H.sidecar;
  const nullName = Object.keys(S.anchors).find((n) => S.anchors[n].some((s) => s.rect === null));
  const nullFrame = nullName ? S.anchors[nullName].find((s) => s.rect === null).frame : null;
  const e1 = throws(() => H.anchorRect(S, "no-such-anchor", 0, H.placement));
  const e2 = nullName ? throws(() => H.anchorRect(S, nullName, nullFrame, H.placement)) : null;
  const e3 = throws(() => H.toAnchor(gsap.timeline({ paused: true }), world, null, { at: 0, duration: 0.8, scale: 1.2 }));
  add("anchor.missing-fails", /not in sidecar/.test(e1 || "") && /is null at frame/.test(e2 || "") && /rect is null/.test(e3 || ""), [e1, e2, e3]);

  // Guides are editor-only: nothing in the composition names or draws them. No remote requests.
  add("guides.absent-from-composition", !/ACTION SAFE|TITLE SAFE/.test(document.documentElement.outerHTML), null);
  const external = performance.getEntriesByType("resource").map((r) => r.name).filter((u) => !u.startsWith(location.origin));
  add("network.no-remote", external.length === 0, external);

  // Target rectangles (device px) for each move's anchor at: scene frame 0, landing (anchor change), midpoint,
  // first/last frame, and the landing again reached by a reverse seek from the last frame.
  const at = (t) => { seekLocal(t); return null; };
  const mid = H.clipSeconds / 2;
  const targetsTable = H.moves.filter((m) => m.anchor).map((m) => {
    const row = { anchor: m.anchor, frame: m.frame };
    at(0); row.frame0 = probe(m.rect);
    at(m.end); row.landing = probe(m.rect);
    at(mid); row.midpoint = probe(m.rect);
    at(last / FPS); row.lastFrame = probe(m.rect);
    at(m.end); row.reverseLanding = probe(m.rect);
    row.reverseEqual = JSON.stringify(row.reverseLanding) === JSON.stringify(row.landing);
    return row;
  });
  add("targets.reverse-equal", targetsTable.every((r) => r.reverseEqual), null);
  seekLocal(0);
  return { ok: out.every((c) => c.ok), checks: out, targets: targetsTable };
}
