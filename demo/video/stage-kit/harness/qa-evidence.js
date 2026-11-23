/* KIT-05c Bob-evidence DOM QA (STG-09, GAP-STG-H-handoff; H-048-H-056). Evaluate as a function in the evidence harness
   composition page (http://localhost:<port>/api/projects/harness-evidence-hackathon/preview) at a 1920x1080 viewport.
   Returns { ok, checks: [{id, ok, detail}], reading: [...], stills: [...] }. The preview mounts scenes lazily, so each scene
   is reached with the runtime seek first. Read-only apart from seeking. Reload afterwards. */
async () => {
  const out = [];
  const reading = [];
  const stills = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30;
  const r1 = (n) => Math.round(n * 10) / 10;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol;
  const nearBox = (a, b, tol = 0.6) => a.every((v, i) => near(v, b[i], tol));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitEvHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const STRIP = [128, 630, 1024, 58];
  const INK = "rgb(10, 10, 10)";
  const COPY = { "bob-review-result": "Summary: no findings across all five areas.", "bob-outcome": "Done · 2m 35s" };
  const VO = ["I used IBM", "Bob to build", "and review the prototype.", "Here is", "the review", "session and its outcome."];
  const CARD = [640 - (566 * 1784 / 1114 + 4) / 2, 40, 566 * 1784 / 1114 + 4, 570];
  const INNER = [CARD[0] + 2, 42, 566 * 1784 / 1114, 566];
  const SRC_ASPECT = 1784 / 1114;
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 80 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  await document.fonts.ready;
  const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  const need = ["IBM Plex Mono 600", "Space Grotesk 700"];
  add("fonts.real-faces-loaded", need.every((n) => loaded.includes(n)), { need, loaded: [...new Set(loaded)] });
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);
  const poses = {}; /* hk-bob world poses at landing frames, for the reduced-motion comparison */

  for (const { id, start } of hosts) {
    const S = await mount(id, start + 0.5);
    add(`${id}.mounted`, !!S, { start });
    if (!S) continue;
    const P = S.prefix, tl = window.__timelines[id], E = S.expect || {};
    const q = (s) => document.querySelector(s);
    const stage = q(`#${P}stage`), world = q(`#${P}world`);
    const last = Math.round(S.duration * FPS) - 1;
    const seek = (t) => tl.seek(t, false);
    const sb = () => stage.getBoundingClientRect();
    const toA = (r) => { const s = sb(), k = 1280 / s.width; return [r1((r.left - s.left) * k), r1((r.top - s.top) * k), r1(r.width * k), r1(r.height * k)]; };
    const toA3 = (r) => { const s = sb(), k = 1280 / s.width; return [r3((r.left - s.left) * k), r3((r.top - s.top) * k), r3(r.width * k), r3(r.height * k)]; };
    const authored = (el) => toA(el.getBoundingClientRect());
    const textRects = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); return [...rg.getClientRects()].filter((r) => r.width > 0).map(toA); };
    const hit = (a, b, pad = 0) => a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad;
    const op = (el) => { let o = 1; for (let e = el; e && e !== stage; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
    const all = (sel) => [...stage.querySelectorAll(sel)];
    const css = (el, p) => getComputedStyle(el)[p];
    const font = (el) => { const c = getComputedStyle(el); return `${c.fontFamily.replace(/"/g, "").split(",")[0]} ${c.fontWeight}`; };
    const worldPose = () => { const m = new DOMMatrix(css(world, "transform") === "none" ? undefined : css(world, "transform")); return { x: m.e, y: m.f, s: m.a }; };
    const inWin = (el, t) => { const s0 = +el.getAttribute("data-start"), d = +el.getAttribute("data-duration"); return t >= s0 - 1e-6 && t < s0 + d - 1e-6; };

    // Timeline contract: one paused finite timeline; tweens never touch a .clip, media or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter", "borderWidth", "border", "boxShadow", "currentTime"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || (!t.classList.contains("clip") && !/^(VIDEO|IMG|AUDIO)$/.test(t.tagName))) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    const bob = q(`#${P}bob`), card = q(`#${P}bob-card`), body = q(`#${P}bob-body`), win = q(`#${P}bobh-win`), wm = q(`#${P}wm`);
    const videos = all("video");
    const letters = wm ? [...wm.querySelectorAll(".kit-wm-ch")] : [];

    // Recordings: muted, no audio, no script control, BOB-14 files under assets/footage, aspect preserved.
    if (videos.length) {
      add(`${id}.video-muted-no-control`, videos.every((v) => v.muted && v.hasAttribute("muted") && !v.hasAttribute("data-has-audio") && !v.controls && !v.autoplay && !v.loop && !v.hasAttribute("data-playback-rate")),
        videos.map((v) => [v.id, v.muted, v.getAttribute("src")]));
      add(`${id}.video-sources-real`, videos.every((v) => /^assets\/footage\/bob-(enter|code|review)\.mov$/.test(v.getAttribute("src")) && v.classList.contains("clip")),
        videos.map((v) => v.getAttribute("src")));
      let nested = videos.filter((v) => { for (let a = v.parentElement; a && a !== stage; a = a.parentElement) if (a.classList.contains("clip")) return true; return false; });
      add(`${id}.video-not-nested-in-timed`, nested.length === 0, nested.map((v) => v.id));
    }
    // Frame geometry at scene time 0 (the camera starts wide).
    if (card && bob) {
      seek(0);
      const cb = toA3(card.getBoundingClientRect()), ib = toA3(body.getBoundingClientRect());
      add(`${id}.frame-box`, nearBox(cb, CARD.map(r3), 0.05) && nearBox(ib, INNER.map(r3), 0.05) && cb[0] >= 48 && cb[0] + cb[2] <= 1232 && cb[1] >= 40 && cb[1] + cb[3] <= 610,
        { card: cb, expectCard: CARD.map(r3), inner: ib, expectInner: INNER.map(r3) });
      add(`${id}.frame-border-shadow`, css(card, "borderTopWidth") === "2px" && css(card, "borderTopColor") === INK && css(card, "boxShadow") === `${INK} 6px 6px 0px 0px`
        && css(body, "boxShadow") === "none" && videos.every((v) => css(v, "boxShadow") === "none"),
        { border: css(card, "borderTopWidth"), shadow: css(card, "boxShadow") });
      add(`${id}.facts-hidden-verbatim`, [["bob-review-result", "bob-result"], ["bob-outcome", "bob-outcome"]].every(([k, sfx]) => {
        const el = q(`#${P}${sfx}`); return el.textContent === COPY[k] && el.getBoundingClientRect().width <= 2 && css(el, "clipPath").startsWith("inset(50%");
      }) && (!S.facts || (S.facts["bob-review-result"] === COPY["bob-review-result"] && S.facts["bob-outcome"] === COPY["bob-outcome"])), S.facts);
    }

    // Linear pass: per-frame state, no cyan, kit type clear of the band, nothing drawn over the recording, aspect kept,
    // Oryn clear of the frame and the SC02 window, captions on top of the world and absent in silence.
    const live = targets.filter((t) => t.isConnected);
    const watch = [...new Set(live.concat(all(".kit-world, .kit-bob-card, .kit-wm-ch, .kq-marker")))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform].join("|"); }).join(";");
    const bad = { cyan: [], strip: [], over: [], aspect: [], oryn: [], silence: [], caption: [] };
    const linear = [], posesF = [];
    let orynRun = 0, orynBest = 0;
    const cues = all(".kit-sub-cue");
    for (let f = 0; f <= last; f++) {
      const t = f / FPS;
      seek(t);
      linear.push(state());
      posesF.push(worldPose());
      if (f % 3 === 0 || f === last) {
        const cyanEls = all("*").filter((el) => { const cs = getComputedStyle(el); return [cs.fill, cs.stroke, cs.color, cs.backgroundColor, cs.borderTopColor].includes(CYAN) && op(el) > 0.01; });
        if (cyanEls.length) bad.cyan.push({ f, els: cyanEls.map((e) => e.id || e.className) });
      }
      for (const l of letters) if (op(l) > 0.01 && hit(authored(l), STRIP)) bad.strip.push({ f, el: l.textContent });
      for (const m of all(".kit-ev-src")) if (m.getBoundingClientRect().width > 2) bad.strip.push({ f, el: m.id, shown: true });
      if (card && (f % 2 === 0 || f === last)) {
        // aspect of the visible recording (uniform transform: the camera and the shrink scale x and y alike)
        const vis = videos.filter((v) => inWin(v, t));
        for (const v of vis) { const b = v.getBoundingClientRect(); if (Math.abs(b.width / b.height - SRC_ASPECT) > 0.003) bad.aspect.push({ f, v: v.id, ratio: b.width / b.height }); }
        // Nothing paints over the recording except the caption strip: every visible element that follows the card in
        // document order (so paints above it) and is not inside it must miss the recording box. Hit-testing is not used
        // because .kit-stage has pointer-events: none.
        const ib = authored(body);
        for (const el of all("*")) {
          if (el === card || card.contains(el) || el.contains(card) || el.closest(".kit-sub") || el.closest(".kit-ev-src") || el.closest(".kq-marker") || el.closest(".kit-wm-src")) continue;
          if (!(card.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
          const cs = getComputedStyle(el);
          const paints = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || /^(path|circle|rect|line|polyline|polygon|ellipse|IMG|VIDEO|CANVAS)$/.test(el.tagName)
            || cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== "none";
          if (!paints) continue;
          const b = el.getBoundingClientRect();
          if (b.width < 0.5 || b.height < 0.5 || op(el) <= 0.01 || cs.visibility === "hidden") continue;
          if (hit(authored(el), ib)) bad.over.push({ f, el: el.id || el.className || el.tagName });
        }
      }
      if (wm) {
        const on = letters.some((l) => op(l) > 0.01);
        if (on) {
          const lb = letters.map(authored), cbx = authored(card), wbx = authored(win);
          if (lb.some((b) => hit(b, cbx) || hit(b, wbx))) bad.oryn.push({ f, letters: lb, card: cbx, win: wbx });
        }
        const settled = letters.length && letters.every((l) => op(l) > 0.99 && Math.abs(new DOMMatrix(css(l, "transform") === "none" ? undefined : css(l, "transform")).e) < 0.01);
        orynRun = settled ? orynRun + 1 : 0; orynBest = Math.max(orynBest, orynRun);
      }
      const visCues = cues.filter((c) => inWin(c, t));
      if (t >= 6 - 1e-6 && visCues.length) bad.silence.push({ f, cue: visCues[0].textContent });
      if (visCues.length && f % 5 === 0) {
        // The caption host has pointer-events: none, so hit-testing skips it; prove the paint order instead: the host is a
        // later sibling of the world in .kit-stage at z 80, the world has no z-index, and the cue is fully opaque.
        const host = visCues[0].closest(".kit-sub");
        const onTop = host && host.parentElement === stage && css(host, "zIndex") === "80" && css(world, "zIndex") === "auto"
          && (world.compareDocumentPosition(host) & Node.DOCUMENT_POSITION_FOLLOWING) && op(visCues[0]) > 0.99;
        if (!onTop) bad.caption.push({ f, z: host && css(host, "zIndex"), op: op(visCues[0]) });
      }
    }
    let rev = 0, rnd = 0;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    const rand = mulberry32(20261122);
    for (let i = 0; i < 300; i++) { const f = Math.floor(rand() * (last + 1)); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.no-cyan`, bad.cyan.length === 0, bad.cyan.slice(0, 4));
    add(`${id}.kit-type-clear-of-subtitle-band`, bad.strip.length === 0, bad.strip.slice(0, 6));
    if (card) {
      add(`${id}.footage-aspect-never-distorted`, bad.aspect.length === 0, bad.aspect.slice(0, 4));
      add(`${id}.nothing-over-recording`, bad.over.length === 0, bad.over.slice(0, 6));
    }
    if (wm && (E.bob || E.reduced)) add(`${id}.oryn-clear-of-frame-and-sc02`, bad.oryn.length === 0, bad.oryn.slice(0, 3));
    if (cues.length) {
      add(`${id}.captions-verbatim-and-on-top`, cues.map((c) => c.textContent).join("|") === VO.join("|") && bad.caption.length === 0, { cues: cues.map((c) => c.textContent), covered: bad.caption.slice(0, 4) });
      add(`${id}.silence-draws-no-strip`, bad.silence.length === 0, bad.silence.slice(0, 3));
      for (const c of cues) {
        const text = c.textContent.trim(), words = text.split(/\s+/).length, hold = +c.getAttribute("data-duration");
        reading.push({ scene: id, text, words, hold, need: Math.round(0.3 * words * 100) / 100, ok: hold + 1e-6 >= 0.3 * words, kind: "caption (storyboard window)" });
      }
    }

    // Camera: every move lands its measured anchor centre on the intended viewport point; the anchored content is the
    // recording on screen at landing and clear of the subtitle band; H-052's crop holds the same pose to the next move.
    if (E.bob) {
      const K = S.kit, k = K.inner.height / K.source.height;
      const res = E.bob.moves.map(([name, at, dur, scale, view], i) => {
        const a = K.anchors[name], wr = [K.inner.x + a.rect[0] * k, K.inner.y + a.rect[1] * k, a.rect[2] * k, a.rect[3] * k];
        const f = Math.round((at + dur) * FPS), p = posesF[f], v = view || [640, 360];
        const vr = [p.x + wr[0] * p.s, p.y + wr[1] * p.s, wr[2] * p.s, wr[3] * p.s];
        const c = [vr[0] + vr[2] / 2, vr[1] + vr[3] / 2];
        const next = i + 1 < E.bob.moves.length ? Math.round(E.bob.moves[i + 1][1] * FPS) : Math.round(7 * FPS);
        const held = posesF.slice(f, next).every((q2) => near(q2.x, p.x, 0.01) && near(q2.y, p.y, 0.01) && near(q2.s, p.s, 1e-4));
        const clip = videos.find((vv) => inWin(vv, (at + dur)));
        const fileOk = clip && clip.getAttribute("src").endsWith(a.clip);
        const band = hit([vr[0], vr[1], vr[2], vr[3]], STRIP);
        poses[name] = p;
        return { name, landing: r3(at + dur), scale: r3(p.s), centre: c.map(r1), view: v, ok: near(c[0], v[0], 0.6) && near(c[1], v[1], 0.6) && near(p.s, scale, 1e-4) && held && fileOk && !band, held, fileOk, inBand: band, viewport: vr.map(r1) };
      });
      add(`${id}.camera-lands-on-measured-anchors`, res.every((r) => r.ok), res);
      const h = E.bob.handoff;
      seek(h.end + 0.1);
      const endBox = toA3(card.getBoundingClientRect()), wbx = toA3(win.getBoundingClientRect()), img = q(`#${P}bobh-img`);
      const ib = img.getBoundingClientRect();
      add(`${id}.handoff-end-pose`, nearBox(endBox, h.box, 0.05) && near(worldPose().s, 1, 1e-6) && nearBox(wbx, [279, 157, 802, 452], 0.05) && css(win, "boxShadow") === "none"
        && css(card, "boxShadow") !== "none" && Math.abs(ib.width / ib.height - 16 / 9) < 0.003,
        { card: endBox, expect: h.box, window: wbx, windowShadow: css(win, "boxShadow"), cardShadow: css(card, "boxShadow") });
      seek(h.at - 1 / FPS);
      const coveredBefore = (() => { const w0 = authored(win), c0 = authored(card); return w0[0] >= c0[0] - 0.5 && w0[1] >= c0[1] - 0.5 && w0[0] + w0[2] <= c0[0] + c0[2] + 0.5 && w0[1] + w0[3] <= c0[1] + c0[3] + 0.5; })();
      add(`${id}.sc02-hidden-until-shrink`, coveredBefore && !inWin(img, h.at - 1 / FPS), null);
      add(`${id}.oryn-exact-and-readable`, wm.querySelector(".kit-wm-src").textContent === "Oryn" && letters.map((l) => l.getAttribute("data-kit-letter") || l.textContent).join("") === "Oryn"
        && font(letters[1]) === "Space Grotesk 700" && orynBest / FPS + 1e-6 >= 0.3, { held: r3(orynBest / FPS), font: font(letters[1]) });
      reading.push({ scene: id, text: "Oryn", words: 1, hold: r3(orynBest / FPS), need: 0.3, ok: orynBest / FPS + 1e-6 >= 0.3, kind: "kit text (settled run)" });
      // In-points: the runtime shows the intended media time for each clip (sampled once per clip after a real seek).
      const inpoints = [];
      for (const v of videos) {
        const s0 = +v.getAttribute("data-start"), ms = +(v.getAttribute("data-media-start") || 0), tLocal = s0 + 0.5;
        window.__player.renderSeek(start + tLocal);
        let ct = NaN;
        for (let i = 0; i < 40; i++) { await sleep(75); if (v.readyState >= 2 && Math.abs(v.currentTime - (ms + 0.5)) < 0.05) { ct = v.currentTime; break; } ct = v.currentTime; }
        inpoints.push({ v: v.id, src: v.getAttribute("src"), expect: r3(ms + 0.5), currentTime: r3(ct), ready: v.readyState, ok: Math.abs(ct - (ms + 0.5)) < 0.05 && v.readyState >= 2 });
      }
      add(`${id}.in-points-applied`, inpoints.every((x) => x.ok), inpoints);
      window.__player.renderSeek(start + 0.5);
      stills.push(...[["first readable PR frame (H-050 request)", 2.7], ["actual response frame (H-051)", 3.6], ["Summary/Done crop (H-052)", 4.7], ["outcome hold (H-053-H-054)", 6.5],
        ["end of review / handoff start (H-055 -1 frame)", 7 - 1 / FPS], ["handoff mid-shrink", 7.35], ["handoff end (H-055 last frame)", 8 - 1 / FPS]].map(([what, t]) => ({ what, abs: r3(start + t) })));
    }
    if (E.reduced) {
      const cutFrames = E.reduced.cuts.map((t) => Math.round(t * FPS));
      const moved = [];
      for (let f = 1; f <= last; f++) {
        const a = posesF[f - 1], b = posesF[f];
        if (!(near(a.x, b.x, 0.01) && near(a.y, b.y, 0.01) && near(a.s, b.s, 1e-4)) && !cutFrames.includes(f)) moved.push(f);
      }
      const match = Object.entries({ prompt: 1, request: 2, response: 3, "summary-done": 4, outcome: 5 }).map(([n, t]) => {
        const p = posesF[Math.round(t * FPS)], h = poses[n]; return { n, ok: !!h && near(p.x, h.x, 0.05) && near(p.y, h.y, 0.05) && near(p.s, h.s, 1e-4) };
      });
      seek(7.2);
      const endBox = toA3(card.getBoundingClientRect());
      add(`${id}.reduced-cuts-only`, moved.length === 0 && match.every((m) => m.ok) && near(posesF[0].s, 1, 1e-6) && nearBox(endBox, [640.213, 239.5, 591.787, 370.5], 0.05),
        { moved: moved.slice(0, 8), match, endBox });
    }
    if (E.enroll) {
      seek(0.5);
      const img = q(`#${P}sc02`);
      add(`${id}.sc02-real-frame-full`, nearBox(authored(img), [0, 0, 1280, 720], 0.6) && img.getAttribute("src") === "assets/clips/hk-h4a-enroll-f0.png" && img.naturalWidth === 2560 && img.naturalHeight === 1440,
        { box: authored(img), natural: [img.naturalWidth, img.naturalHeight] });
    }
    if (E.apiErrors) {
      const errs = S.errors || [];
      const res = E.apiErrors.map(([label, src], i) => ({ label, ok: typeof errs[i] === "string" && new RegExp(src).test(errs[i]), got: errs[i] }));
      add(`${id}.api-guards-refuse`, errs.length === E.apiErrors.length && res.every((r) => r.ok), res.filter((r) => !r.ok).concat([{ count: errs.length }]));
    }
    seek(S.duration - 1 / FPS);
    const shadowed = all("*").filter((el) => /6px 6px 0px|3\.9px 3\.9px/.test(css(el, "boxShadow")));
    add(`${id}.shadow-only-on-stage-cards`, shadowed.every((el) => el.classList.contains("kit-card")) && (!win || css(win, "boxShadow") === "none"), shadowed.filter((el) => !el.classList.contains("kit-card")).map((el) => el.id));
    seek(S.duration - 1 / FPS);
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out, reading, stills };
}
