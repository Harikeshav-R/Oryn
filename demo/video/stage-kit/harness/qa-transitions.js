/* KIT-05f transitions DOM QA (FX-02, FX-03, FX-05 glitch, GAP-STG-H-paperwipe). Evaluate as a function in a transitions
   harness composition page (http://localhost:<port>/api/projects/harness-transitions-<cut>/preview) at a 1920x1080 viewport.
   Returns { ok, checks: [{id, ok, detail}], reading: [...], stills: [...] }. The preview mounts scenes lazily, so each scene is
   reached with the runtime seek first. Expected values come from the storyboard numbers the builder records in `expect`
   (independent of the snippet's schedule, which is only compared against them). Read-only apart from seeking. */
async () => {
  const out = [];
  const reading = [];
  const stills = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30, F = 1 / FPS;
  const r1 = (n) => Math.round(n * 10) / 10;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitTrHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const STRIP = [128, 630, 1024, 58];
  const TITLE = [128, 72, 1024, 576];
  const FRAME = [0, 0, 1280, 720];
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 80 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) { if ((window.__kitTrErrors || {})[id]) break; await sleep(100); }
    return H()[id];
  };
  const parseInset = (v) => {
    const m = String(v).match(/inset\(([^)]*)\)/);
    if (!m) return null;
    const p = m[1].split(/\s+round\s+/)[0].trim().split(/\s+/).map(parseFloat);
    const [t, r, b, l] = p.length === 1 ? [p[0], p[0], p[0], p[0]] : p.length === 2 ? [p[0], p[1], p[0], p[1]] : p.length === 3 ? [p[0], p[1], p[2], p[1]] : p;
    return { t, r, b, l };
  };
  const parsePoly = (v) => {
    const m = String(v).match(/polygon\(([^)]*)\)/);
    return m ? m[1].split(",").map((s) => s.trim().split(/\s+/).map(parseFloat)) : null;
  };
  await document.fonts.ready;
  const loadedFonts = () => [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);

  for (const { id, start } of hosts) {
    const S = await mount(id, start + 0.5);
    const err = (window.__kitTrErrors || {})[id];
    add(`${id}.mounted`, !!S && !err, { start, err });
    if (!S) continue;
    const P = S.prefix, tl = window.__timelines[id], E = S.expect || {}, SCH = S.sched || [];
    const q = (s) => document.querySelector(s.startsWith("#") ? s : `#${P}${s}`);
    const qe = (name) => (name.includes(" ") ? document.querySelector(`#${P}${name}`) : document.getElementById(P + name));
    const stage = q(`#${P}stage`), world = q(`#${P}world`);
    const last = Math.round(S.duration * FPS) - 1;
    const seek = (t) => tl.seek(Math.min(Math.max(t, 0), last / FPS), false);
    const sb = () => stage.getBoundingClientRect();
    const toA = (r) => { const s = sb(), k = 1280 / s.width; return [(r.left - s.left) * k, (r.top - s.top) * k, r.width * k, r.height * k]; };
    const authored = (el) => toA(el.getBoundingClientRect());
    const textRects = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); return [...rg.getClientRects()].filter((r) => r.width > 0).map(toA); };
    const union = (rs) => rs.length ? [Math.min(...rs.map((r) => r[0])), Math.min(...rs.map((r) => r[1])), Math.max(...rs.map((r) => r[0] + r[2])) - Math.min(...rs.map((r) => r[0])), Math.max(...rs.map((r) => r[1] + r[3])) - Math.min(...rs.map((r) => r[1]))] : null;
    const hit = (a, b, pad = 0) => a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad;
    const inside = (a, b, tol = 0.6) => a[0] >= b[0] - tol && a[1] >= b[1] - tol && a[0] + a[2] <= b[0] + b[2] + tol && a[1] + a[3] <= b[1] + b[3] + tol;
    const op = (el) => { let o = 1; for (let e = el; e && e !== stage; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
    const css = (el, p) => getComputedStyle(el)[p];
    const held = (el) => !!el.closest("[id$='qa-hold']");
    const all = (sel) => [...stage.querySelectorAll(sel)].filter((e) => !held(e));
    const tf = (el) => { const t = css(el, "transform"); const m = new DOMMatrix(t === "none" ? undefined : t); return { x: m.e, y: m.f, s: m.a, m }; };
    const uniform = (el) => { for (let e = el; e && e !== stage; e = e.parentElement) { const m = tf(e).m; if (Math.abs(m.a - m.d) > 1e-4 || Math.abs(m.b) > 1e-4 || Math.abs(m.c) > 1e-4 || !m.is2D) return e.id || e.className; } return null; };
    const inWin = (el, t) => { const s0 = +el.getAttribute("data-start"), d = +el.getAttribute("data-duration"); return t >= s0 - 1e-6 && t < s0 + d - 1e-6; };
    /* Visible region of a clipped element in authored px: inset -> rect, polygon -> points (convex), none -> its box. */
    const clipOf = (el) => {
      const cp = css(el, "clipPath"), b = authored(el), k = b[2] / (el.offsetWidth || b[2] || 1);
      const ins = parseInset(cp);
      if (ins) return { rect: [b[0] + ins.l * k, b[1] + ins.t * k, b[2] - (ins.l + ins.r) * k, b[3] - (ins.t + ins.b) * k] };
      const poly = parsePoly(cp);
      if (poly) return { poly: poly.map(([x, y]) => [b[0] + x * k, b[1] + y * k]) };
      return null;
    };
    const inPoly = (pt, poly) => { let s = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], c = poly[(i + 1) % poly.length], cr = (c[0] - a[0]) * (pt[1] - a[1]) - (c[1] - a[1]) * (pt[0] - a[0]); if (Math.abs(cr) < 1e-6) continue; if (s === 0) s = Math.sign(cr); else if (Math.sign(cr) !== s) return false; } return true; };
    const corners = (r) => [[r[0], r[1]], [r[0] + r[2], r[1]], [r[0], r[1] + r[3]], [r[0] + r[2], r[1] + r[3]]];
    const unclipped = (el, r) => { for (let e = el; e && e !== stage; e = e.parentElement) { const c = clipOf(e); if (!c) continue; if (c.rect && !inside(r, c.rect, 0.6)) return false; if (c.poly && !corners(r).every((p) => inPoly(p, c.poly))) return false; } return true; };
    const visArea = (el) => { const c = clipOf(el); if (!c) return authored(el); if (c.rect) return c.rect; const xs = c.poly.map((p) => p[0]), ys = c.poly.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; };
    /* Painted area: an SVG overlay paints only its shapes (a full-frame svg holding one line is a line). */
    const paintArea = (el) => el instanceof SVGSVGElement ? (union([...el.querySelectorAll("path, line, rect, circle, polyline, polygon")].filter((n) => !n.closest("mask, defs")).map((n) => authored(n)).filter((r) => r[2] > 0 || r[3] > 0)) || authored(el)) : visArea(el);
    const fullClip = (el) => { const c = clipOf(el), b = authored(el); if (!c) return true; if (c.rect) return inside(b, c.rect, 0.6); return corners(b).every((p) => inPoly(p, c.poly)); };
    const shown = (el) => el.getClientRects().length > 0;
    const TR = (E.tr || []).map((e, i) => Object.assign({}, e, { s: SCH[i] || null }));
    const windows = TR.filter((e) => !e.reduced).map((e) => [e.at, (e.s ? Math.max(e.s.end, e.s.settled || 0, e.s.destinationLabelsIn || 0) : e.end) || e.at]);
    const inTransition = (t) => windows.some(([a, b]) => t >= a - 1e-6 && t <= b + 1e-6);

    // Schedules agree with the storyboard values the builder recorded.
    TR.forEach((e, i) => {
      const s = e.s;
      const ok = !!s && s.kind === e.kind && near(s.at, e.at, 1e-6) && (e.end === undefined || near(s.end, e.end, 1e-3)) && (e.arrive === undefined || near(s.arrive, e.arrive, 2e-3));
      add(`${id}.tr${i + 1}-${e.kind}-schedule`, ok, { want: { at: e.at, end: e.end, arrive: e.arrive }, got: s && { at: s.at, end: s.end, arrive: s.arrive } });
    });

    // Timeline contract: one paused finite timeline; no tween touches a .clip, media, layout, filters or 3-D.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter", "borderWidth", "border", "boxShadow", "currentTime", "rotationX", "rotationY", "z", "transformPerspective", "perspective", "textContent", "innerHTML", "repeat", "yoyo", "onUpdate"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || (!t.classList.contains("clip") && !/^(VIDEO|IMG|AUDIO)$/.test(t.tagName))) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    const layers = all(".kq-layer, [id^='" + P + "tr-']");
    const watch = [...new Set(targets.filter((t) => t.isConnected).concat(layers))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform, cs.clipPath, cs.strokeDashoffset, cs.strokeDasharray, t.getAttribute("data-kit-state") || ""].join("|"); }).join(";");
    const textEls = () => all("*").filter((n) => shown(n) && !n.closest(".kq-marker, .kit-sub, .kq-presenter") && !/kit-(wm|ev)-src/.test(String(n.className && n.className.baseVal !== undefined ? n.className.baseVal : n.className))
      && [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()));
    const preservedEls = () => textEls().filter((n) => S.preserved.some((p) => n.textContent.includes(p)));
    const bad = { cyan: [], stretch: [], preserved: [], title: [], band: [], caption: [], open: [], blank: [] };
    const linear = [];
    const vis = new Map();
    const cues = all(".kit-sub-cue");
    const ownedPainters = () => {
      const list = [];
      TR.forEach((e) => {
        if (e.kind === "paper-wipe" && qe(e.edge)) list.push(qe(e.edge));
        if (e.kind === "slice") e.strips.forEach((s) => qe(s) && list.push(qe(s)));
        if (e.kind === "morph" && e.to && e.reveal !== false && e.mode !== "grow" && qe(e.to)) list.push(qe(e.to));
        if (e.kind === "glitch" && qe(e.el)) list.push(qe(e.el));
      });
      return list;
    };
    for (let f = 0; f <= last; f++) {
      const t = f / FPS;
      seek(t);
      linear.push(state());
      if (f % 3 === 0 || f === last) {
        const cyanEls = all("*").filter((el) => { const cs = getComputedStyle(el); return [cs.fill, cs.stroke, cs.color, cs.backgroundColor, cs.borderTopColor].includes(CYAN) && op(el) > 0.01; });
        if (cyanEls.length) bad.cyan.push({ f, els: cyanEls.map((e) => e.id || e.className) });
      }
      const texts = textEls();
      for (const el of texts) {
        if (op(el) <= 0.01) continue;
        const u = uniform(el);
        if (u) bad.stretch.push({ f, text: el.textContent.trim().slice(0, 30), at: u });
        const rs = textRects(el), r = union(rs);
        if (!r) continue;
        const full = op(el) > 0.99 && unclipped(el, r);
        if (full) { const v = vis.get(el); if (!v) vis.set(el, [f, f]); else v[1] = f; }
        if (!S.qaOnly && full && !inTransition(t) && f % 2 === 0 && world.contains(el) && !inside(r, TITLE, 1)) bad.title.push({ f, text: el.textContent.trim().slice(0, 30), r: r.map(r1) });
      }
      // Preserved record IDs: legible whenever presented outside a transition window (opacity 1, unclipped, never covered
      // by a transition layer); inside a window they may only be revealed or covered by the transition itself.
      for (const el of preservedEls()) {
        const o = op(el), r = union(textRects(el));
        if (o <= 0.01 || !r || !hit(r, FRAME)) continue;
        if (inTransition(t) || o < 0.99) continue;
        const covered = ownedPainters().filter((p) => p !== el && !p.contains(el) && op(p) > 0.01 && (el.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING) && hit(paintArea(p), r));
        if (!unclipped(el, r) || covered.length) bad.preserved.push({ f, text: el.textContent.trim().slice(0, 30), covered: covered.map((p) => p.id) });
      }
      // Transition-owned painters never enter the subtitle band while a voiced entry is captioned; captions stay on top.
      const visCues = cues.filter((c) => inWin(c, t));
      if (visCues.length) {
        for (const p of ownedPainters()) if (op(p) > 0.01 && hit(paintArea(p), STRIP)) bad.band.push({ f, el: p.id || p.getAttribute("class") });
        if (f % 5 === 0) {
          const host = visCues[0].closest(".kit-sub");
          const onTop = host && host.parentElement === stage && css(host, "zIndex") === "80" && (world.compareDocumentPosition(host) & Node.DOCUMENT_POSITION_FOLLOWING) && op(host) > 0.99 && !held(host);
          if (!onTop) bad.caption.push({ f });
        }
      }
      for (const r of all(".kit-ring, .kit-wm-ring")) if (/^360/.test(css(r, "strokeDasharray")) || r.closest("[data-kit-closed]")) bad.open.push({ f, ring: r.id });
      // No frame without visible outgoing or incoming content.
      for (const e of TR) {
        if (e.reduced) continue;
        const end = e.s ? e.s.end : e.end;
        if (t < e.at - (e.kind === "paper-wipe" ? 0 : F) - 1e-6 || t > end + F + 1e-6) continue;
        let okf = true;
        if (e.kind === "zoom-through" || e.kind === "match-cut") {
          const o = qe(e.out), i = qe(e.in);
          okf = op(o) > 0.99 || (op(i) > 0.99 && fullClip(i));
        } else if (e.kind === "slice") {
          okf = op(qe(e.out)) > 0.99 || e.strips.every((s) => op(qe(s)) > 0.99 && near(tf(qe(s)).x, 0, 0.01));
        } else if (e.kind === "paper-wipe") {
          okf = op(qe(e.out)) > 0.99 || op(qe(e.in)) > 0.99;
        } else if (e.kind === "morph") {
          const src = (e.sources || e.from || []).map(qe).filter(Boolean);
          okf = src.some((s) => op(s) > 0.01) || op(qe(e.to)) > 0.5 || (e.mode === "grow" && op(qe(e.to)) > 0.99);
          if (e.mode === "grow") okf = op(qe(e.to)) > 0.99;
        }
        if (!okf) bad.blank.push({ f, kind: e.kind });
      }
    }
    let rev = 0, rnd = 0;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    const rand = mulberry32(20261123);
    for (let i = 0; i < 300; i++) { const f = Math.floor(rand() * (last + 1)); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.no-cyan`, bad.cyan.length === 0, bad.cyan.slice(0, 4));
    add(`${id}.no-stretched-text`, bad.stretch.length === 0, bad.stretch.slice(0, 4));
    add(`${id}.mark-open-every-frame`, bad.open.length === 0, bad.open.slice(0, 4));
    if (TR.some((e) => !e.reduced)) add(`${id}.no-blank-frame`, bad.blank.length === 0, bad.blank.slice(0, 6));
    if (!E.apiErrors) {
      add(`${id}.preserved-ids-legible`, bad.preserved.length === 0, bad.preserved.slice(0, 6));
      if (!S.qaOnly) add(`${id}.text-title-safe-80-settled`, bad.title.length === 0, bad.title.slice(0, 6));
      add(`${id}.transition-layers-clear-of-subtitle-band`, bad.band.length === 0, bad.band.slice(0, 6));
      const need = ["IBM Plex Mono 600", "Space Grotesk 700"];
      add(`${id}.fonts-loaded`, need.every((n) => loadedFonts().includes(n)), { need });
    }
    if (cues.length) {
      add(`${id}.captions-verbatim-and-on-top`, cues.map((c) => c.textContent).join("|") === S.captions.join("|") && bad.caption.length === 0, { cues: cues.map((c) => c.textContent), bad: bad.caption.slice(0, 3) });
      for (const c of cues) {
        const text = c.textContent.trim(), words = text.split(/\s+/).length, hold = +c.getAttribute("data-duration");
        reading.push({ scene: id, text, words, hold, need: r3(0.3 * words), ok: hold + 1e-6 >= 0.3 * words, kind: "caption (storyboard window)" });
      }
    } else if (!S.qaOnly) add(`${id}.silence-draws-no-strip`, all(".kit-sub, .kit-sub-cue").length === 0, null);
    if (!S.qaOnly) for (const [el, [a, b]] of vis) {
      const text = el.textContent.trim(), words = text.split(/\s+/).length, hold = r3((b - a + 1) / FPS);
      reading.push({ scene: id, text: text.slice(0, 48), words, hold, need: r3(0.3 * words), ok: hold + 1e-6 >= 0.3 * words, kind: "kit text (fully shown, unclipped)", from: r3(start + a / FPS) });
    }

    const at = (t) => seek(t);
    const pushStill = (what, t) => { if (t >= -1e-6 && t <= last / FPS + 1e-6) stills.push({ scene: id, what, abs: r3(start + t) }); };
    // Per-kind first / middle / last frame contract.
    TR.forEach((e, i) => {
      const s = e.s || {}, tag = `${id}.tr${i + 1}-${e.kind}`, end = s.end === undefined ? e.at : s.end;
      if (e.kind === "zoom-through") {
        const o = qe(e.out), n = qe(e.in);
        if (e.reduced) {
          at(e.at - F); const b0 = [op(o), op(n)]; at(e.at); const b1 = [op(o), op(n), fullClip(n)];
          add(`${tag}-reduced-snaps`, b0[0] > 0.99 && b0[1] < 0.01 && b1[0] < 0.01 && b1[1] > 0.99 && b1[2], { b0, b1 });
          pushStill(`${e.kind} reduced -1`, e.at - F); pushStill(`${e.kind} reduced cut`, e.at);
          return;
        }
        const ap = () => clipOf(n) && clipOf(n).rect;
        let pre = null;
        if (e.at > 0) { at(e.at - F); pre = { inOp: op(n), outOp: op(o), outS: tf(o).s }; }
        at(e.at); const first = { outS: tf(o).s, outOp: op(o), inOp: op(n), ap: ap() };
        const mid = Math.round((e.at + end) / 2 * FPS) / FPS;
        at(mid); const midv = { outS: tf(o).s, ap: ap(), originMapped: null };
        { const b = authored(o), k = b[2] / o.offsetWidth; midv.originMapped = [b[0] + e.origin[0] * k, b[1] + e.origin[1] * k]; }
        at(end - F); const lastv = { outOp: op(o), outS: tf(o).s };
        at(end); const endv = { outOp: op(o), inOp: op(n), full: fullClip(n), inS: tf(n).s };
        const firstAp = first.ap ? first.ap.map(r1) : null;
        const ok = (pre === null || (pre.inOp < 0.01 && pre.outOp > 0.99 && near(pre.outS, 1, 1e-4)))
          && near(first.outS, 1, 1e-3) && first.outOp > 0.99 && first.inOp > 0.99 && first.ap && first.ap.every((v, k) => near(v, e.aperture[k], 1.2))
          && midv.outS > 1 + 1e-3 && midv.outS < e.scale - 1e-3 && midv.ap[2] > first.ap[2] && midv.ap[2] < 1280 && near(midv.originMapped[0], e.origin[0], 0.8) && near(midv.originMapped[1], e.origin[1], 0.8)
          && lastv.outOp > 0.99 && endv.outOp < 0.01 && endv.inOp > 0.99 && endv.full && near(endv.inS, e.inTo, 1e-3);
        add(`${tag}-first-mid-last`, ok, { pre, first: { ...first, ap: firstAp }, mid: { s: r3(midv.outS), ap: midv.ap.map(r1), origin: midv.originMapped.map(r1) }, last: lastv, end: endv, scale: e.scale });
        at(end); add(`${tag}-2d-only`, uniform(o) === null && uniform(n) === null && tf(o).m.is2D && tf(n).m.is2D, null);
        pushStill(`${e.kind} -1 frame`, e.at - F); pushStill(`${e.kind} first`, e.at); pushStill(`${e.kind} mid (overlap)`, mid); pushStill(`${e.kind} last`, end - F); pushStill(`${e.kind} cut +0`, end); pushStill(`${e.kind} +1 frame`, end + F);
      }
      if (e.kind === "slice") {
        const o = qe(e.out), st = e.strips.map(qe);
        const bandOf = (el) => { const c = clipOf(el); return c && c.rect ? [c.rect[1], c.rect[3]] : null; };
        if (e.reduced) {
          at(e.at - F); const b0 = [op(o), ...st.map(op)]; at(e.at); const b1 = [op(o), ...st.map(op), ...st.map((x) => tf(x).x)];
          add(`${tag}-reduced-snaps`, b0[0] > 0.99 && b0.slice(1).every((v) => v < 0.01) && b1[0] < 0.01 && b1.slice(1, 4).every((v) => v > 0.99) && b1.slice(4).every((v) => near(v, 0, 0.01)), { b0, b1 });
          pushStill(`${e.kind} reduced cut`, e.at);
          return;
        }
        at(e.at - F); const pre = [op(o), ...st.map(op)];
        at(e.at); const first = { x: st.map((x) => tf(x).x), op: st.map(op), bands: st.map(bandOf) };
        const mid = Math.round((e.at + end) / 2 * FPS) / FPS; at(mid); const midx = st.map((x) => tf(x).x);
        at(end - F); const lastOut = op(o);
        at(end); const endv = { x: st.map((x) => tf(x).x), outOp: op(o), bands: st.map(bandOf) };
        const bandsOk = e.bands.every((b, k) => first.bands[k] && near(first.bands[k][0], b[0], 0.6) && near(first.bands[k][1], b[1], 0.6) && b[1] >= 80 && b[1] <= 180 && b[0] + b[1] <= 630);
        const dirsOk = first.x.every((x, k) => Math.sign(x) === (e.dirs || [1, -1, 1])[k] && Math.abs(x) > 100) && first.x.every((x, k) => k === 0 || Math.sign(x) !== Math.sign(first.x[k - 1]));
        add(`${tag}-first-mid-last`, pre[0] > 0.99 && pre.slice(1).every((v) => v < 0.01) && first.op.every((v) => v > 0.99) && bandsOk && dirsOk && midx.every((x, k) => Math.abs(x) > 0.5 && Math.abs(x) < Math.abs(first.x[k]))
          && lastOut > 0.99 && endv.outOp < 0.01 && endv.x.every((x) => near(x, 0, 0.01)), { pre, first, mid: midx.map(r1), end: endv });
        pushStill(`${e.kind} -1 frame`, e.at - F); pushStill(`${e.kind} first`, e.at); pushStill(`${e.kind} mid (overlap)`, mid); pushStill(`${e.kind} last`, end - F); pushStill(`${e.kind} landed`, end); pushStill(`${e.kind} +1 frame`, end + F);
      }
      if (e.kind === "paper-wipe") {
        const v1 = qe(e.out), v2 = qe(e.in), edge = qe(e.edge), fee = e.fee ? qe(e.fee) : null;
        const v2vis = () => { const c = clipOf(v2), b = authored(v2); if (!c || !c.poly) return b[2]; const xs = c.poly.map((p) => Math.min(Math.max(p[0], b[0]), b[0] + b[2])); return Math.max(...xs) - Math.min(...xs); };
        if (e.reduced) {
          at(e.at - F); const b0 = [op(v2), op(edge)]; at(e.at); const b1 = [op(v2), fullClip(v2), op(edge)];
          add(`${tag}-reduced-snaps`, b0[0] < 0.01 && b1[0] > 0.99 && b1[1] && b1[2] < 0.01 && b0[1] < 0.01, { b0, b1 });
          if (fee) { at(e.at); add(`${tag}-reduced-fee-legible`, op(fee) > 0.99 && unclipped(fee, union(textRects(fee))), null); }
          pushStill(`${e.kind} reduced cut`, e.at);
          return;
        }
        at(e.at); const first = { v1x: tf(v1).x, v2x: tf(v2).x, vis: v2vis(), edgeOp: op(edge) };
        let edgeSync = true;
        for (let f = Math.round(e.at * FPS); f < Math.round(end * FPS); f++) { at(f / FPS); if ((op(edge) > 0.99) !== (v2vis() >= 1)) { edgeSync = { f, edge: op(edge), vis: r3(v2vis()) }; break; } }
        first.edgeWithSliver = edgeSync;
        const mid = Math.round((e.at + end) / 2 * FPS) / FPS; at(mid);
        const c = clipOf(v2), eb = authored(edge);
        const boundaryTop = c && c.poly ? c.poly[0][0] : null;
        const midv = { vis: v2vis(), edgeTop: eb[0] + eb[2], boundaryTop };
        at(end - F); const lastv = { edgeOp: op(edge), vis: v2vis() };
        at(end); const endv = { v1x: tf(v1).x, v2x: tf(v2).x, full: fullClip(v2), edgeOp: op(edge) };
        add(`${tag}-first-mid-last`, near(first.v1x, e.outFrom[0], 0.01) && near(first.v2x, e.inFrom[0], 0.01) && first.vis < 1 && first.edgeOp < 0.01 && edgeSync === true
          && midv.vis > 5 && midv.vis < authored(v2)[2] - 5 && near(midv.edgeTop, midv.boundaryTop, 1.2) && lastv.edgeOp > 0.99
          && near(endv.v1x, 0, 0.01) && near(endv.v2x, 0, 0.01) && endv.full && endv.edgeOp < 0.01, { first, mid: midv, last: lastv, end: endv });
        // GAP-STG-H-paperwipe Done when: resolves to v2, old / new layouts stay distinct, fee readable through its hold, fee box after the wipe.
        if (e.hold) {
          let feeOk = true, distinct = true;
          for (let f = Math.round(e.hold[0] * FPS); f < Math.round(e.hold[1] * FPS); f++) {
            at(f / FPS);
            const fr = union(textRects(fee));
            if (!(op(fee) > 0.99 && unclipped(fee, fr) && inside(fr, authored(v2), 0.6) && !(op(edge) > 0.01 && hit(authored(edge), fr)) && uniform(fee) === null)) feeOk = false;
            const b1 = authored(v1), b2 = authored(v2);
            if (!(op(v1) > 0.99 && b1[0] < b2[0] - 20 && hit(b1, b2))) distinct = false;
          }
          add(`${tag}-fee-readable-through-hold`, feeOk, { hold: e.hold });
          add(`${tag}-v1-behind-v2-distinct`, distinct, null);
          const rect = qe(e.feeRect);
          at(end); const d0 = parseFloat(css(rect, "strokeDashoffset")); at(end + 0.3); const d1 = parseFloat(css(rect, "strokeDashoffset"));
          add(`${tag}-fee-box-after-wipe`, d0 > 359 && d1 < 0.5, { d0, d1 });
          add(`${tag}-entry-anchor-H-023`, near(e.at, 4, 1e-6), { at: e.at });
        }
        pushStill(`${e.kind} -1 frame`, e.at - F); pushStill(`${e.kind} first`, e.at); pushStill(`${e.kind} mid (overlap)`, mid); pushStill(`${e.kind} last`, end - F); pushStill(`${e.kind} resolved`, end); pushStill(`${e.kind} +1 frame`, end + F); pushStill(`${e.kind} fee drawn`, end + 0.3);
      }
      if (e.kind === "morph") {
        const to = qe(e.to), toLabel = e.toLabel ? qe(e.toLabel) : null, src = (e.sources || e.from || []).map(qe).filter(Boolean);
        const labs = src.map((s) => (e.labels ? null : s.querySelector(".kit-chip-label"))).filter(Boolean).concat((e.labels || []).map(qe).filter(Boolean));
        if (e.reduced) {
          at(e.at - F); const b0 = { to: op(to), label: toLabel ? op(toLabel) : null, src: src.map(op) };
          at(e.at); const b1 = { to: op(to), label: toLabel ? op(toLabel) : null, src: src.map(op), s: tf(to).s };
          add(`${tag}-reduced-snaps`, b0.to < 0.01 && b0.src.every((v) => v > 0.99) && b1.to > 0.99 && b1.src.every((v) => v < 0.01) && near(b1.s, 1, 1e-4) && (!toLabel || (b0.label < 0.01 && b1.label > 0.99)), { b0, b1 });
          pushStill(`${e.kind} reduced -1`, e.at - F); pushStill(`${e.kind} reduced snap`, e.at);
          return;
        }
        // Old labels reach opacity 0 before any outlines overlap (sources with each other, or with the shown destination).
        let firstOverlap = null, labelAtOverlap = null;
        const arrive = s.arrive !== undefined ? s.arrive : e.arrive;
        for (let f = Math.round(e.at * FPS); f <= Math.min(last, Math.round(arrive * FPS)) && firstOverlap === null; f++) {
          at(f / FPS);
          const rs = src.filter((x) => op(x) > 0.01).map(authored);
          let hitNow = false;
          for (let a = 0; a < rs.length && !hitNow; a++) for (let b = a + 1; b < rs.length; b++) if (hit(rs[a], rs[b])) { hitNow = true; break; }
          if (!hitNow && e.reveal !== false && op(to) > 0.01) hitNow = rs.some((r) => hit(r, authored(to)));
          if (hitNow) { firstOverlap = f / FPS; labelAtOverlap = Math.max(0, ...labs.map(op)); }
        }
        if (src.length && labs.length) add(`${tag}-labels-out-before-overlap`, firstOverlap === null || labelAtOverlap < 0.01, { firstOverlap: firstOverlap === null ? null : r3(firstOverlap), labelOpacity: labelAtOverlap, by: e.sourcesBy || "kitTransition" });
        add(`${tag}-destination-independent`, !src.some((x) => x.contains(to) || to.contains(x)) && (!toLabel || (!src.some((x) => x.contains(toLabel)) && !labs.includes(toLabel))), null);
        if (toLabel) {
          let early = null;
          for (let f = Math.round(e.at * FPS); f <= last; f++) { at(f / FPS); if (op(toLabel) > 0.01 && (!near(tf(to).s, 1, 1e-4) || op(to) < 0.99)) { early = f; break; } }
          at(last / FPS);
          const lr = union(textRects(toLabel));
          add(`${tag}-destination-label-after-shell`, early === null && op(toLabel) > 0.99 && inside(lr, authored(to), 0.6) && toLabel.textContent === (E.copy || {})[e.toLabel], { early, text: toLabel.textContent });
        }
        if (e.mode === "converge") {
          let maxS = 0;
          for (let f = Math.round(e.at * FPS); f <= last; f++) { at(f / FPS); if (op(to) > 0.01) maxS = Math.max(maxS, tf(to).s); }
          at(last / FPS);
          add(`${tag}-overshoot-${Math.round((e.overshoot || 0) * 100)}pct-settles`, near(maxS, 1 + (e.overshoot || 0), 0.0025) && near(tf(to).s, 1, 1e-4) && op(to) > 0.99, { maxS: r3(maxS), end: tf(to).s });
          add(`${tag}-sources-gone`, src.every((x) => op(x) < 0.01), null);
        }
        if (e.mode === "collapse") {
          at(arrive); const vals = { src: src.map((x) => [r3(tf(x).s), op(x)]), to: op(to) };
          add(`${tag}-collapse-to-node`, src.every((x) => near(tf(x).s, e.scale, 1e-3) && op(x) < 0.01) && op(to) > 0.99, vals);
          at(arrive - 0.2 - F); add(`${tag}-node-hidden-until-arrival`, op(to) < 0.01, { opacity: op(to) });
        }
        if (e.mode === "resolve" && e.from !== undefined) {
          const o = qe(e.from[0]); at(arrive);
          const a = authored(o), b = authored(to);
          add(`${tag}-orbit-lands-on-O`, near(a[0] + a[2] / 2, b[0] + b[2] / 2, 1) && near(a[1] + a[3] / 2, b[1] + b[3] / 2, 1) && op(o) < 0.01 && op(to) > 0.95, { src: a.map(r1), dest: b.map(r1), destOpacity: r3(op(to)) });
        }
        if (e.mode === "resolve" && e.sourcesBy) {
          at(arrive); add(`${tag}-reuse-adds-no-tween`, (S.check || {}).owned === 0 && op(to) > 0.99 && src.every((x) => op(x) < 0.01), { owned: (S.check || {}).owned });
        }
        if (e.mode === "grow") {
          at(e.at); const g0 = clipOf(to).rect; at(end); const full = fullClip(to);
          add(`${tag}-grow-from-tile`, g0.every((v, k) => near(v, e.fromRect[k], 1)) && full && op(to) > 0.99, { g0: g0.map(r1) });
        }
        const midT = Math.round((e.at + (s.end || arrive)) / 2 * FPS) / FPS;
        pushStill(`${e.kind} first`, e.at); if (firstOverlap !== null) pushStill(`${e.kind} first outline overlap`, firstOverlap); pushStill(`${e.kind} mid`, midT);
        pushStill(`${e.kind} arrive`, arrive); if (s.settled !== undefined) pushStill(`${e.kind} settled`, s.settled); if (s.destinationLabelsIn !== undefined) pushStill(`${e.kind} label in`, s.destinationLabelsIn);
      }
      if (e.kind === "glitch") {
        const el = qe(e.el), label = e.label ? [...el.querySelectorAll("*")].concat([el]).find((n) => n.textContent.trim() === e.label) : null;
        const xs = [];
        for (let f = 0; f <= last; f++) { at(f / FPS); xs.push(tf(el).x); }
        const moved = xs.map((x, f) => [f, x]).filter(([, x]) => Math.abs(x) > 1e-6);
        const f0 = Math.round(e.at * FPS);
        if (e.reduced) { add(`${tag}-reduced-no-displacement`, moved.length === 0, { moved: moved.length }); return; }
        const okx = moved.length === 3 && moved.map(([f]) => f).join(",") === [f0, f0 + 1, f0 + 2].join(",") && moved.every(([, x]) => Math.abs(x) >= 2 - 1e-6 && Math.abs(x) <= 4 + 1e-6)
          && Math.sign(moved[0][1]) !== Math.sign(moved[1][1]) && Math.sign(moved[1][1]) !== Math.sign(moved[2][1]);
        add(`${tag}-one-100ms-event-2-4px`, okx, { moved: moved.map(([f, x]) => [r3(start + f / FPS), r3(x)]) });
        if (label) {
          let legible = true;
          for (let f = f0 - 1; f <= f0 + 3; f++) { at(f / FPS); if (op(label) > 0.01 && (op(label) < 0.99 || uniform(label) !== null || label.textContent.trim() !== e.label)) legible = false; }
          at(e.at); add(`${tag}-label-legible-during-glitch`, legible && op(label) > 0.99, { label: e.label });
        }
        add(`${tag}-localized`, !el.closest(".kit-sub") && paintArea(el)[3] <= 200, { box: paintArea(el).map(r1) });
        for (let k = -1; k <= 3; k++) pushStill(`${e.kind} ${k < 0 ? "-1 frame" : k < 3 ? `frame ${k + 1}` : "rest"}`, e.at + k * F);
      }
      if (e.kind === "match-cut") {
        const o = qe(e.out), n = qe(e.in);
        const recIn = () => { const b = authored(n), k = b[2] / n.offsetWidth; return [b[0] + e.inRect[0] * k, b[1] + e.inRect[1] * k, e.inRect[2] * k, e.inRect[3] * k]; };
        const recOut = () => { const b = authored(o), k = b[2] / o.offsetWidth; return [b[0] + e.outRect[0] * k, b[1] + e.outRect[1] * k, e.outRect[2] * k, e.outRect[3] * k]; };
        at(e.at - F); const pre = { o: op(o), n: op(n), rec: recOut() };
        at(e.at); const cut = { o: op(o), n: op(n), rec: recIn() };
        const same = near(pre.rec[0] + pre.rec[2] / 2, cut.rec[0] + cut.rec[2] / 2, 0.6) && near(pre.rec[1] + pre.rec[3] / 2, cut.rec[1] + cut.rec[3] / 2, 0.6) && near(pre.rec[2], cut.rec[2], 1) && near(pre.rec[3], cut.rec[3], 1);
        add(`${tag}-identity-survives-cut`, pre.o > 0.99 && pre.n < 0.01 && cut.o < 0.01 && cut.n > 0.99 && same && inside(cut.rec, [0, 0, 1280, 630], 0.6), { pre: pre.rec.map(r1), cut: cut.rec.map(r1) });
        if (e.settle && !e.reduced) {
          at(end); const v = tf(n);
          const mid = Math.round((e.at + end) / 2 * FPS) / FPS;
          add(`${tag}-settles-to-rest`, near(v.x, 0, 0.01) && near(v.y, 0, 0.01) && near(v.s, 1, 1e-4), { x: v.x, y: v.y, s: v.s });
          pushStill(`${e.kind} settle mid`, mid); pushStill(`${e.kind} settled`, end);
        }
        if (e.reduced) { at(e.at); add(`${tag}-reduced-snaps`, op(n) > 0.99 && op(o) < 0.01, null); }
        pushStill(`${e.kind} -1 frame`, e.at - F); pushStill(`${e.kind} cut`, e.at); pushStill(`${e.kind} +1 frame`, e.at + F);
      }
    });
    // Raster record IDs inside real product frames: on screen, unscaled relative to their layer pose, uncovered.
    for (const r of E.raster || []) {
      const L = qe(r.layer);
      let bad = null;
      for (let f = Math.round(r.from * FPS); f < Math.min(last + 1, Math.round(r.to * FPS)); f++) {
        at(f / FPS);
        const b = authored(L), k = b[2] / L.offsetWidth, rr = [b[0] + r.rect[0] * k, b[1] + r.rect[1] * k, r.rect[2] * k, r.rect[3] * k];
        const later = layers.filter((x) => x !== L && !x.contains(L) && !L.contains(x) && (L.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING) && op(x) > 0.01 && hit(visArea(x), rr));
        const boxed = (() => { for (let e = L; e && e !== stage; e = e.parentElement) if (css(e, "overflow") !== "visible" && !inside(rr, authored(e), 0.6)) return false; return true; })();
        if (!(op(L) > 0.99 && inside(rr, [0, 0, 1280, 630], 0.6) && unclipped(L, rr) && boxed && later.length === 0 && uniform(L) === null)) { bad = { f, rr: rr.map(r1), op: op(L), boxed, later: later.map((x) => x.id) }; break; }
      }
      add(`${id}.raster-${r.text}-${r.layer}-legible`, bad === null, bad || { window: [r.from, r.to] });
    }
    if (E.reduced) {
      const moving = kids.filter((c) => c.duration() > 0 && c.targets().some((t) => watch.includes(t)));
      add(`${id}.reduced-no-motion`, moving.length === 0, { moving: moving.length });
    }
    if (E.apiErrors) {
      const errs = S.errors || [];
      const res = E.apiErrors.map(([label, src], i) => ({ label, ok: typeof errs[i] === "string" && new RegExp(src).test(errs[i]), got: errs[i] }));
      add(`${id}.api-guards-refuse`, errs.length === E.apiErrors.length && res.every((r) => r.ok), res.filter((r) => !r.ok).concat([{ count: errs.length }]));
    }
    if (E.groups) {
      for (const [t, from, to] of E.groups.swaps) {
        at(t - F); const a = [op(qe(from)), op(qe(to))]; at(t); const b = [op(qe(from)), op(qe(to))];
        add(`${id}.hard-cut-${from}-to-${to}-at-${t}`, a[0] > 0.99 && a[1] < 0.01 && b[0] < 0.01 && b[1] > 0.99, { a, b });
        pushStill(`cut ${from} -> ${to} -1`, t - F); pushStill(`cut ${from} -> ${to} +0`, t);
      }
    }
    if (!S.qaOnly) { pushStill("scene first frame", 0); pushStill("scene last frame", last / FPS); }
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out, reading, stills };
}
