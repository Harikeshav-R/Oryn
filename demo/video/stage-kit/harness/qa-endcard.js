/* KIT-05e end-card DOM QA (STG-14, STG-15, GAP-STG-H-impact / -url / -credit, GAP-STG-L-14). Evaluate as a function in an
   end-card harness composition page (http://localhost:<port>/api/projects/harness-endcard-<cut>/preview) at a 1920x1080
   viewport. Returns { ok, checks: [{id, ok, detail}], reading: [...], stills: [...] }. The preview mounts scenes lazily, so
   each scene is reached with the runtime seek first. Expected typed counts are computed here from the storyboard / GAP rules,
   independently of the snippet's schedule. Read-only apart from seeking. Reload afterwards. */
async () => {
  const out = [];
  const reading = [];
  const stills = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30;
  const r1 = (n) => Math.round(n * 10) / 10;
  const r3 = (n) => Math.round(n * 1000) / 1000;
  const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitEndHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const STRIP = [128, 630, 1024, 58];
  const ACTION = [64, 36, 1152, 648];
  const TITLE = [128, 72, 1024, 576];
  const URL = "https://github.com/Harikeshav-R/Oryn";
  const INTENT = "Reconcile supplier invoices against purchase orders and stage the result in the ERP.";
  const CREDIT = { hackathon: "IBM AI Builders Challenge, North America · AI for Business", launch: "IBM AI Builders Challenge · AI for Business" };
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 80 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  const parseInset = (v) => {
    const m = String(v).match(/inset\(([^)]*)\)/);
    if (!m) return { t: 0, r: 0, b: 0, l: 0, none: v === "none" };
    const p = m[1].split(/\s+round\s+/)[0].trim().split(/\s+/).map(parseFloat);
    const [t, r, b, l] = p.length === 1 ? [p[0], p[0], p[0], p[0]] : p.length === 2 ? [p[0], p[1], p[0], p[1]] : p.length === 3 ? [p[0], p[1], p[2], p[1]] : p;
    return { t, r, b, l };
  };
  await document.fonts.ready;
  const loadedFonts = () => [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);

  for (const { id, start } of hosts) {
    const S = await mount(id, start + 0.5);
    const err = (window.__kitEndErrors || {})[id];
    add(`${id}.mounted`, !!S && !err, { start, err });
    if (!S) continue;
    const P = S.prefix, tl = window.__timelines[id], E = S.expect || {};
    const q = (s) => document.querySelector(s);
    const stage = q(`#${P}stage`), world = q(`#${P}world`);
    const last = Math.round(S.duration * FPS) - 1;
    const seek = (t) => tl.seek(t, false);
    const sb = () => stage.getBoundingClientRect();
    const toA = (r) => { const s = sb(), k = 1280 / s.width; return [(r.left - s.left) * k, (r.top - s.top) * k, r.width * k, r.height * k]; };
    const authored = (el) => toA(el.getBoundingClientRect());
    const textRects = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); return [...rg.getClientRects()].filter((r) => r.width > 0).map(toA); };
    const hit = (a, b, pad = 0) => a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad;
    const inside = (a, b, tol = 0.6) => a[0] >= b[0] - tol && a[1] >= b[1] - tol && a[0] + a[2] <= b[0] + b[2] + tol && a[1] + a[3] <= b[1] + b[3] + tol;
    const op = (el) => { let o = 1; for (let e = el; e && e !== stage; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
    const css = (el, p) => getComputedStyle(el)[p];
    const held = (el) => !!el.closest("[id$='qa-hold']");
    const all = (sel) => [...stage.querySelectorAll(sel)].filter((e) => !held(e));
    const shown = (el) => el.getClientRects().length > 0;
    const font = (el) => { const c = getComputedStyle(el); return `${c.fontFamily.replace(/"/g, "").split(",")[0]} ${c.fontWeight}`; };
    const tf = (el) => { const t = css(el, "transform"); const m = new DOMMatrix(t === "none" ? undefined : t); return { x: m.e, y: m.f, s: m.a }; };
    const inWin = (el, t) => { const s0 = +el.getAttribute("data-start"), d = +el.getAttribute("data-duration"); return t >= s0 - 1e-6 && t < s0 + d - 1e-6; };
    const intent = all(".kit-end-intent")[0], url = all(".kit-end-url")[0], credit = all(".kit-end-credit")[0], impact = all(".kit-end-impact")[0], next = all(".kit-end-next")[0];
    const wm = all(".kit-wm")[0], orbit = all(".kit-orbit")[0], marks = all(".kit-end-marks")[0];
    const groups = [intent, url, credit, impact, next, wm, orbit, marks].filter(Boolean);

    // Field model: typed lines, caret, shell visible box (from the clip insets, never from a width).
    const field = (root) => {
      if (!root) return null;
      const shell = root.querySelector(".kit-end-shell:not(.kit-end-cand)");
      const lines = [...root.querySelectorAll(".kit-end-line")], textEl = root.querySelector(".kit-end-text"), caret = root.querySelector(".kit-end-caret");
      return { root, shell, lines, textEl, caret, ink: shell.querySelector(".kit-end-ink"), face: shell.querySelector(".kit-end-face"), H: shell.offsetHeight, W: shell.offsetWidth };
    };
    const typed = (F) => {
      let str = "", count = 0, ok = true, prevFull = true, start = 0;
      const cells = [];
      for (const ln of F.lines) {
        const text = ln.textContent, n = [...text].length, adv = parseFloat(css(ln, "fontSize")) * 0.6;
        const ins = parseInset(css(ln, "clipPath"));
        const vis = Math.round((n * adv - ins.r) / adv);
        if (vis > 0 && !prevFull) ok = false;
        if (Math.abs(n * adv - ins.r - vis * adv) > 0.05) ok = false;
        str += [...text].slice(0, vis).join(""); count += vis;
        cells.push({ start, n, vis, adv, lh: parseFloat(css(ln, "lineHeight")) });
        prevFull = vis === n; start += n;
      }
      return { str, count, ok, cells };
    };
    const visBox = (F, layer, grow = 0) => {
      const el = layer === "face" ? F.face : F.ink;
      const a = authored(F.ink), sx = a[2] / F.W, ins = parseInset(css(el, "clipPath"));
      const g = layer === "face" ? 0 : grow;
      return [a[0] + (ins.l - g) * sx, a[1] + (ins.t - g) * sx, a[2] - (ins.l + ins.r - 2 * g) * sx, a[3] - (ins.t + ins.b - 2 * g) * sx, sx];
    };
    const caretCell = (cells, count) => {
      for (let i = 0; i < cells.length; i++) if (count <= cells[i].start + cells[i].n || i === cells.length - 1) return { row: i, col: count - cells[i].start };
      return { row: 0, col: 0 };
    };

    // Timeline contract: one paused finite timeline; no tween touches a .clip, media, layout or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter", "borderWidth", "border", "boxShadow", "currentTime", "backgroundColor", "background", "textContent", "innerHTML"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || (!t.classList.contains("clip") && !/^(VIDEO|IMG|AUDIO)$/.test(t.tagName))) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    // Static: exact copy of every data-var-text default, no model selector, no link, no navigation.
    seek(0);
    {
      const bound = all("[data-var-text]").filter((n) => !n.closest(".kit-sub") && !n.closest(".kit-wm") && n.getAttribute("data-var-text") in S.copy);
      const wrong = bound.filter((n) => S.copy[n.getAttribute("data-var-text")] !== n.textContent).map((n) => [n.getAttribute("data-var-text"), n.textContent]);
      if (bound.length) add(`${id}.exact-copy`, wrong.length === 0, { bound: bound.length, wrong });
      const ctrls = all("select, option, input, textarea, button, a, [href], [onclick], [role='listbox'], [role='combobox']");
      const words = groups.map((g) => g.textContent).join(" ");
      if (groups.length) add(`${id}.no-model-picker-no-link`, ctrls.length === 0 && !/\b(model|gpt|llm|claude|gemini|granite)\b/i.test(words) && !/\b(verified|approved|released|deployed|live|in production|real data)\b/i.test(words)
        && !/\b(users?|customers?|roi|revenue|traction|percent)\b|[%$]/i.test(words) && !/\d/.test(words.replace(URL, "").replace(INTENT, "")), { ctrls: ctrls.length });
    }

    const FI = field(intent), FU = field(url);
    const watch = [...new Set(targets.filter((t) => t.isConnected).concat(all(".kit-world, .kit-end-line, .kit-end-caret, .kit-end-ink, .kit-end-face, .kit-end-shadow, .kit-end-row, .kit-end-comp, .kit-wm, .kit-orbit, .kit-wm-ch")))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform, cs.clipPath, cs.strokeDashoffset, cs.strokeDasharray, t.getAttribute("data-kit-phase") || "", t.getAttribute("data-kit-state") || ""].join("|"); }).join(";");
    const bad = { cyan: [], strip: [], action: [], title: [], typed: [], caret: [], overflow: [], height: [], neighbours: [], open: [], caption: [], credit: [] };
    const linear = [], phases = [], counts = [];
    const vis = new Map();
    const cues = all(".kit-sub-cue");
    const neighbourRef = new Map();
    const painters = () => groups.flatMap((g) => [...g.querySelectorAll(".kit-end-ink, .kit-end-shadow, .kit-card, .kit-end-future, p:not(.kit-end-src), svg:not(.kit-end-svg), path.kit-end-link, .kit-wm-ch, .kit-marks i, .kit-end-caret")]).filter(shown);
    const textEls = () => groups.flatMap((g) => [...g.querySelectorAll("*")]).filter((n) => shown(n) && !n.classList.contains("kit-end-src") && [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()));
    // expected typed count at scene time t, from the rules (not from the snippet)
    const expectIntent = (t) => {
      if (E.intentState) return { empty: 0, focused: 0, partial: E.intentState.count, full: 84, submitted: 84, candidate: null }[E.intentState.state];
      if (E.intentReduced) return t >= E.intentReduced.full - 1e-6 ? 84 : 0;
      if (E.intent) { const T = E.intent.type; return t < T.at - 1e-6 ? 0 : Math.min(84, Math.floor((t - T.at) * T.cps + 1e-6) + 1); }
      return null;
    };
    const expectUrl = (t) => {
      const X = E.end;
      if (!X) return null;
      if (X.static) return 36;
      if (X.reduced) return t >= X.full - 1e-6 ? 36 : 0;
      return X.segments.reduce((s, [a, c]) => s + Math.min(c, Math.max(0, Math.floor((t - a) * X.cps + 1e-6))), 0);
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
        let full = op(el) > 0.99;
        if (el.classList.contains("kit-end-line")) { const ins = parseInset(css(el, "clipPath")); full = full && ins.r < 0.05 && el.textContent.length > 0; }
        if (full) { const v = vis.get(el); if (!v) vis.set(el, [f, f]); else v[1] = f; }
      }
      if (f % 2 === 0 || f === last) {
        for (const el of painters()) {
          if (op(el) <= 0.01 || held(el)) continue;
          const b = authored(el);
          if (b[2] < 0.5 && b[3] < 0.5) continue;
          if (hit(b, STRIP)) bad.strip.push({ f, el: el.id || String(el.className.baseVal ?? el.className) });
          if (!inside(b, ACTION) && !el.closest(".kit-end-shadow")) bad.action.push({ f, el: el.id || String(el.className.baseVal ?? el.className), b: b.map(r1) });
        }
        for (const el of texts) {
          if (op(el) <= 0.01) continue;
          for (const r of textRects(el)) if (r[2] > 0.5 && !inside(r, TITLE, 1)) bad.title.push({ f, text: el.textContent.trim().slice(0, 40), r: r.map(r1) });
        }
      }
      // Typed fields: prefix, caret after the last visible character inside the visible pill, no overflow, fixed height.
      for (const [F, want, full] of [[FI, expectIntent(t), INTENT], [FU, expectUrl(t), URL]]) {
        if (!F) continue;
        const shellOn = op(F.shell) > 0.99;
        const T = typed(F);
        if (F === FU || shellOn) counts.push([F === FI ? "intent" : "url", f, T.count]);
        if (want !== null && shellOn && (T.count !== want || T.str !== full.slice(0, T.count) || !T.ok)) bad.typed.push({ f, field: F === FI ? "intent" : "url", got: T.count, want, str: T.str.slice(-12) });
        if (!shellOn) continue;
        const ink = visBox(F, "ink"), face = visBox(F, "face"), sx = ink[4];
        if (!near(ink[3], F.H * sx, 0.6)) bad.height.push({ f, h: r1(ink[3]), want: F.H });
        const tx = authored(F.textEl);
        T.cells.forEach((c) => {
          if (c.vis === 0) return;
          const row = T.cells.indexOf(c), x0 = tx[0], x1 = tx[0] + c.vis * c.adv * sx, y0 = tx[1] + row * c.lh * sx;
          if (x0 < face[0] - 0.6 || x1 > face[0] + face[2] + 0.6 || y0 < face[1] - 0.6 || y0 + c.lh * sx > face[1] + face[3] + 0.6) bad.overflow.push({ f, row, x: [r1(x0), r1(x1)], face: face.slice(0, 4).map(r1) });
        });
        if (op(F.caret) > 0.5) {
          const cc = caretCell(T.cells, T.count), cell = T.cells[cc.row], ca = authored(F.caret);
          const ex = tx[0] + cc.col * cell.adv * sx, ey = tx[1] + cc.row * cell.lh * sx;
          if (!near(ca[0], ex, 0.6) || !(ca[1] >= ey - 0.6 && ca[1] + ca[3] <= ey + cell.lh * sx + 0.6) || !inside(ca, face, 0.6)) bad.caret.push({ f, caret: ca.slice(0, 2).map(r1), want: [r1(ex), r1(ey)], count: T.count });
        }
      }
      for (const g of [intent, url].filter(Boolean)) phases.push(g.getAttribute("data-kit-phase"));
      // Neighbours never move while typing: everything else keeps its offset from the typed field's shell.
      const typing = [[FI, expectIntent], [FU, expectUrl]].filter(([F]) => F).some(([F, fn]) => { const a = fn(t), b = fn(Math.max(0, t - 1 / FPS)); return a !== null && b !== null && a !== b; });
      if (typing) {
        const F = FI && op(FI.shell) > 0.99 ? FI : FU;
        const base = authored(F.ink), bs = base[2] / F.W;
        const others = [...all(".kit-end-title, .kit-end-send, .kit-end-credit-line, .kit-wm, .kit-orbit, .kit-end-marks")].filter(shown);
        for (const el of others) {
          const a = authored(el), rel = [(a[0] - base[0]) / bs, (a[1] - base[1]) / bs, a[2] / bs, a[3] / bs].map((v) => r1(v));
          const k = el.id || el.className;
          if (!neighbourRef.has(k)) neighbourRef.set(k, rel); else if (neighbourRef.get(k).some((v, i) => Math.abs(v - rel[i]) > 0.2)) bad.neighbours.push({ f, el: k, rel, ref: neighbourRef.get(k) });
        }
      }
      // Identity mark stays open (closed only in the QA scene behind the verification marker).
      for (const r of all(".kit-ring, .kit-wm-ring")) {
        const closed = /^360/.test(css(r, "strokeDasharray")) || !!r.closest("[data-kit-closed]");
        if (closed !== !!E.closed) bad.open.push({ f, ring: r.id, dash: css(r, "strokeDasharray") });
      }
      if (credit) {
        const lines = [...credit.querySelectorAll(".kit-end-credit-line")].filter((l) => css(l, "display") !== "none");
        if (lines.length !== 1) bad.credit.push({ f, shown: lines.length });
      }
      const visCues = cues.filter((c) => inWin(c, t));
      if (visCues.length && f % 5 === 0) {
        const host = visCues[0].closest(".kit-sub");
        const onTop = host && host.parentElement === stage && css(host, "zIndex") === "80" && (world.compareDocumentPosition(host) & Node.DOCUMENT_POSITION_FOLLOWING) && op(visCues[0]) > 0.99;
        if (!onTop) bad.caption.push({ f });
      }
    }
    let rev = 0, rnd = 0;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    const rand = mulberry32(20261123);
    for (let i = 0; i < 300; i++) { const f = Math.floor(rand() * (last + 1)); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.no-cyan`, bad.cyan.length === 0, bad.cyan.slice(0, 4));
    if (groups.length && !E.apiErrors) {
      add(`${id}.clear-of-subtitle-band`, bad.strip.length === 0, bad.strip.slice(0, 6));
      add(`${id}.action-safe-90`, bad.action.length === 0, bad.action.slice(0, 6));
      add(`${id}.text-title-safe-80`, bad.title.length === 0, bad.title.slice(0, 6));
      add(`${id}.mark-${E.closed ? "closed-verified-only" : "open-every-frame"}`, bad.open.length === 0, bad.open.slice(0, 4));
      const need = ["IBM Plex Mono 500", "Space Grotesk 700"].concat(credit ? ["IBM Plex Mono 400"] : []);
      const lf = loadedFonts();
      add(`${id}.fonts-loaded`, need.every((n) => lf.includes(n)), { need });
    }
    if (FI || FU) {
      add(`${id}.typed-prefix-per-frame`, bad.typed.length === 0, bad.typed.slice(0, 6));
      add(`${id}.caret-after-last-character-inside-pill`, bad.caret.length === 0, bad.caret.slice(0, 6));
      add(`${id}.text-inside-visible-pill`, bad.overflow.length === 0, bad.overflow.slice(0, 6));
      add(`${id}.pill-height-fixed`, bad.height.length === 0, bad.height.slice(0, 4));
      add(`${id}.neighbours-still-while-typing`, bad.neighbours.length === 0, bad.neighbours.slice(0, 4));
    }
    if (credit) add(`${id}.exactly-one-credit`, bad.credit.length === 0, bad.credit.slice(0, 3));
    if (cues.length) {
      add(`${id}.captions-verbatim-and-on-top`, cues.map((c) => c.textContent).join("|") === S.captions.join("|") && bad.caption.length === 0, { cues: cues.map((c) => c.textContent) });
      for (const c of cues) {
        const text = c.textContent.trim(), words = text.split(/\s+/).length, hold = +c.getAttribute("data-duration");
        reading.push({ scene: id, text, words, hold, need: r3(0.3 * words), ok: hold + 1e-6 >= 0.3 * words, kind: "caption (storyboard window)" });
      }
    } else if (!S.qaOnly) add(`${id}.silence-draws-no-strip`, all(".kit-sub, .kit-sub-cue").length === 0, null);
    if (!S.qaOnly) for (const [el, [a, b]] of vis) {
      if (el.closest(".kq-marker, .kq-slot")) continue;
      const text = el.textContent.trim(), words = text.split(/\s+/).length, hold = r3((b - a + 1) / FPS);
      reading.push({ scene: id, text, words, hold, need: r3(0.3 * words), ok: hold + 1e-6 >= 0.3 * words, kind: "kit text (fully shown)", from: r3(start + a / FPS) });
    }
    const at = (t) => { seek(Math.min(Math.max(t, 0), last / FPS)); };
    const countAt = (F, t) => { at(t); return typed(F); };

    // STG-14 launch sequence (L-075-L-079).
    if (E.intent) {
      const I = E.intent;
      at(0); const w0 = visBox(FI, "ink")[2] / visBox(FI, "ink")[4];
      at(0.7); const w1 = visBox(FI, "ink")[2] / visBox(FI, "ink")[4];
      at(0.35); const wm = visBox(FI, "ink"), cx = wm[0] + wm[2] / 2, fullBox = authored(FI.ink);
      add(`${id}.stg14-pill-grows-320-820-centre`, near(w0, 320, 0.6) && near(w1, 820, 0.6) && near(cx, fullBox[0] + fullBox[2] / 2, 0.8), { w0: r1(w0), w1: r1(w1) });
      at(I.focus - 1 / FPS); const c0 = op(FI.caret); at(I.focus); const c1 = op(FI.caret);
      add(`${id}.focus-caret-at-click`, c0 < 0.01 && c1 > 0.99, { c0, c1, focus: r3(I.focus) });
      const p1 = countAt(FI, I.type.at - 1 / FPS).count, p2 = countAt(FI, I.type.at).count;
      const b1 = countAt(FI, 2).str, b2 = countAt(FI, 3).str, lastChar = I.type.at + 83 / I.type.cps;
      const l0 = countAt(FI, lastChar - 1 / FPS).count, l1 = countAt(FI, lastChar).count;
      add(`${id}.intent-rule-first-character-at-L-076`, p1 === 0 && p2 === 1 && b1 === "Reconcile supplier invoices aga" && b2 === "Reconcile supplier invoices against purchase orders and stage" && l0 === 83 && l1 === 84 && lastChar < I.submit - 1e-6,
        { before: p1, first: p2, L077: b1, L078: b2, lastChar: r3(lastChar), submit: I.submit });
      const lines = FI.lines.map((l) => l.textContent);
      add(`${id}.intent-two-fixed-lines-exact-sentence`, lines.join("") === INTENT && lines.length === 2 && FI.lines.every((l) => font(l) === "IBM Plex Mono 500" && css(l, "fontSize") === "16px"), { lines });
      at(I.submit - 1 / FPS); const s0 = FI.root.querySelector(".kit-end-send").getAttribute("data-kit-state");
      at(I.submit); const s1 = FI.root.querySelector(".kit-end-send").getAttribute("data-kit-state");
      add(`${id}.submit-at-L-078-800ms`, s0 === "idle" && s1 === "submitted", { s0, s1 });
      const seq = phases.filter((p, i) => i === 0 || p !== phases[i - 1]);
      add(`${id}.phase-sequence`, seq.join(">") === "empty>focused>partial>full>submitted>candidate", { seq });
      const rows = [...FI.root.querySelectorAll(".kit-end-row")], unv = rows[rows.length - 1];
      const ua = I.cand.rowsAt + (rows.length - 1) * I.cand.stagger + I.cand.rowDuration;
      let unvOk = true;
      for (let f = Math.ceil(ua * FPS - 1e-6); f <= last; f++) { at(f / FPS); if (!(op(unv) > 0.99 && unv.textContent.trim() === "Unverified branch" && unv.querySelector("svg.kit-end-q") && !unv.querySelector("polygon"))) unvOk = false; }
      at(last / FPS);
      add(`${id}.candidate-unverified-branch-after-submit`, unvOk && rows.map((r) => r.textContent.trim()).join("|") === "Purpose|Inputs|Actions|Rules|Outputs|Stopping points|Unverified branch"
        && !/\b(released|deployed|approved|live|verified)\b/i.test(FI.root.textContent) && op(FI.root.querySelector(".kit-end-cand")) > 0.99 && near(authored(FI.root.querySelector(".kit-end-cand .kit-end-ink"))[3] / tf(world).s, 440, 0.8), { unverifiedFrom: r3(ua) });
      at(I.cand.at); const cInk = FI.root.querySelector(".kit-end-cand .kit-end-ink"), g0 = visBox({ ...FI, ink: cInk, face: FI.root.querySelector(".kit-end-cand .kit-end-face"), W: 820 }, "ink"), cFull = authored(cInk);
      add(`${id}.candidate-grows-from-the-pill`, near((g0[1] - cFull[1]) / g0[4], 170, 0.8) && near(g0[3] / g0[4], 72, 0.8), { top: r1((g0[1] - cFull[1]) / g0[4]), h: r1(g0[3] / g0[4]) });
      if (E.camera) { at(E.camera[0]); const a = tf(world).s; at(E.camera[0] + E.camera[1] + 1 / FPS); const b = tf(world).s; add(`${id}.camera-1-to-1.05`, near(a, 1, 1e-6) && near(b, E.camera[2], 1e-4), { a, b }); }
      for (const [what, t] of [["empty pill 320", 0], ["pill mid-growth", 0.35], ["pill grown", 0.7], ["focused (caret)", I.focus], ["first character", I.type.at], ["second character", I.type.at + 1 / FPS],
        ["L-077 boundary -1", 2 - 1 / FPS], ["L-077 boundary 31 chars", 2], ["line 2 first character", I.type.at + 73 / I.type.cps], ["L-078 boundary 61 chars", 3], ["final character", lastChar], ["send press", I.submit], ["post-submit", I.submit + 2 / FPS],
        ["L-079 boundary -1", 4 - 1 / FPS], ["candidate start", 4], ["candidate mid", 4.35], ["Unverified branch settled", ua], ["last frame", last / FPS]]) stills.push({ what, abs: r3(start + t) });
    }
    if (E.intentState) {
      at(0.5);
      const T = typed(FI), cand = op(FI.root.querySelector(".kit-end-cand")) > 0.99, caretOn = op(FI.caret) > 0.99, send = FI.root.querySelector(".kit-end-send").getAttribute("data-kit-state");
      const want = { empty: [0, false, false, "idle"], focused: [0, true, false, "idle"], partial: [31, true, false, "idle"], full: [84, true, false, "idle"], submitted: [84, true, false, "submitted"], candidate: [null, false, true, "submitted"] }[E.intentState.state];
      add(`${id}.state-${E.intentState.state}`, (want[0] === null || T.count === want[0]) && (cand || caretOn === want[1]) && cand === want[2] && send === want[3] && FI.root.getAttribute("data-kit-phase") === E.intentState.state,
        { count: T.count, caretOn, cand, send, str: T.str.slice(-16) });
      stills.push({ what: `state ${E.intentState.state}`, abs: r3(start + 0.5) });
    }
    if (E.intentReduced) {
      at(E.intentReduced.full - 1 / FPS); const a = typed(FI).count; at(E.intentReduced.full); const b = typed(FI).count;
      add(`${id}.reduced-full-text-at-L-076`, a === 0 && b === 84, { a, b });
      stills.push({ what: "reduced full text", abs: r3(start + 2) }, { what: "reduced candidate", abs: r3(start + 4.5) });
    }

    // STG-15 end card: lockup, URL typing per cut, credit, final hold.
    if (E.end) {
      const X = E.end, cut = url.getAttribute("data-kit-cut");
      at(last / FPS);
      const T = typed(FU), cl = [...credit.querySelectorAll(".kit-end-credit-line")].filter((l) => css(l, "display") !== "none")[0];
      const pill = authored(FU.ink), cr = authored(cl), wmA = authored(wm);
      const caretOn = op(FU.caret) > 0.99;
      const fs = cut === "hackathon" ? "18px" : "15px", cfs = cut === "hackathon" ? "13px" : "15px";
      const box = cut === "hackathon" ? [300, 470, 680, 52] : [330, 470, 620, 52];
      const order = cut === "hackathon" ? wmA[1] + wmA[3] <= pill[1] && cr[1] >= pill[1] + pill[3] + 6 : wmA[1] + wmA[3] <= cr[1] && cr[1] + cr[3] <= pill[1];
      add(`${id}.final-frame-${cut}`, T.str === URL && T.ok && op(FU.shell) > 0.99 && op(cl) > 0.99 && cl.textContent === CREDIT[cut] && caretOn === (X.caretOff === null) && order
        && pill.every((v, i) => near(v, box[i], 0.8)) && css(FU.lines[0], "fontSize") === fs && css(cl, "fontSize") === cfs && near(cr[0] + cr[2] / 2, 640, 1) && near(pill[0] + pill[2] / 2, 640, 0.8),
        { str: T.str, caretOn, credit: cl.textContent, pill: pill.map(r1), credit_box: cr.map(r1), wordmark: wmA.map(r1) });
      const tx = authored(FU.textEl), adv = parseFloat(css(FU.lines[0], "fontSize")) * 0.6;
      add(`${id}.url-centred-start-fixed`, near(tx[0] + 36 * adv / 2, 640, 0.6), { start: r1(tx[0]), adv });
      if (!X.static && !X.reduced) {
        const [ga, gd, gf] = X.grow;
        at(ga - 1 / FPS); const hid = op(FU.shell);
        at(ga); const w0 = visBox(FU, "ink")[2];
        at(ga + gd); const w1 = visBox(FU, "ink")[2];
        at(ga + gd / 2); const wm2 = visBox(FU, "ink");
        const anchorOk = X.cut === "hackathon" ? near(wm2[0] + wm2[2] / 2, 640, 0.8) : near(wm2[0], box[0], 0.8);
        add(`${id}.pill-grows-${gf}-to-${box[2]}-${X.cut === "hackathon" ? "centre" : "left"}`, hid < 0.01 && near(w0, gf, 0.8) && near(w1, box[2], 0.8) && anchorOk, { hid, w0: r1(w0), w1: r1(w1) });
        const [ca, cd] = X.caretOn;
        at(ca - 1 / FPS); const k0 = op(FU.caret); at(ca + cd); const k1 = op(FU.caret);
        add(`${id}.caret-on-at-${ca}`, k0 < 0.01 && k1 > 0.99, { k0, k1 });
        if (X.cut === "hackathon") {
          const c = (t) => countAt(FU, t).str;
          const res = { "H-150 +0": c(2), "end H-150": c(3 - 1 / FPS), "H-151 +0": c(3), "end H-151": c(4 - 1 / FPS), "H-152 +0": c(4), "H-152 +133 ms": c(4 + 4 / FPS), "H-152 +400 ms": c(4.4) };
          add(`${id}.gap-stg-h-url-prefixes`, res["H-150 +0"] === "" && res["end H-150"] === "https://github.com/" && res["H-151 +0"] === "https://github.com/" && res["end H-151"] === "https://github.com/Harikeshav-R/"
            && res["H-152 +0"] === "https://github.com/Harikeshav-R/" && res["H-152 +133 ms"] === URL && res["H-152 +400 ms"] === URL && countAt(FU, 2 + 1 / FPS).count === 1, res);
          at(X.caretOff - 1 / FPS); const o0 = op(FU.caret); at(X.caretOff); const o1 = op(FU.caret);
          add(`${id}.gap-stg-h-credit-final-no-caret`, o0 > 0.99 && o1 < 0.01, { o0, o1 });
          at(X.credit[0] - 1 / FPS); const f0 = op(cl); at(X.credit[0] + X.credit[1]); const f1 = op(cl);
          add(`${id}.credit-fades-400ms-at-H-153`, f0 < 0.01 && f1 > 0.99 && near(authored(cl)[1] + 13.5, 558, 3), { f0, f1, top: r1(authored(cl)[1]) });
          at(0); const s0 = tf(wm).s; at(0.7); const s1 = tf(wm).s;
          add(`${id}.wordmark-grows-0.9-to-1`, near(s0, 0.9, 1e-3) && near(s1, 1, 1e-3) && !orbit, { s0, s1 });
          for (const [what, t] of [["first frame H-148", 0], ["wordmark settled", 0.7], ["H-149 -1", 1 - 1 / FPS], ["H-149 pill appears 180", 1], ["pill mid-growth", 1.25], ["caret fade", 1.4], ["pill grown", 1.5], ["H-150 -1", 2 - 1 / FPS], ["H-150 +0 empty", 2],
            ["first character", 2 + 1 / FPS], ["19 characters", 2.6], ["H-151 +0", 3], ["32 characters", 3 + 14 / FPS], ["H-152 +0", 4], ["final character", 4 + 4 / FPS], ["H-153 -1", 5 - 1 / FPS], ["credit mid-fade", 5.2], ["credit settled", 5.4],
            ["H-154 +0 caret off", 6], ["last frame 179.967", last / FPS]]) stills.push({ what, abs: r3(start + t) });
        } else {
          let l14 = true;
          for (let f = 0; f <= last; f++) { const t = f / FPS, n = countAt(FU, t).count, w = t < 2 - 1e-6 ? 0 : Math.min(36, Math.round((t - 2) * FPS)); if (n !== w) { l14 = { f, n, w }; break; } }
          const s27 = countAt(FU, 2.9).str, full = countAt(FU, 3.2).count;
          add(`${id}.gap-stg-l-14-one-per-frame`, l14 === true && s27 === "https://github.com/Harikesh" && full === 36 && countAt(FU, 3.7).str === URL, { l14, s27, full });
          at(2); const emptyCaret = op(FU.caret) > 0.99 && typed(FU).count === 0;
          add(`${id}.l-173-empty-with-caret`, emptyCaret, null);
          at(X.credit[0] - 1 / FPS); const f0 = op(cl); at(X.credit[0] + X.credit[1]); const f1 = op(cl);
          add(`${id}.credit-fades-500ms-at-L-172`, f0 < 0.01 && f1 > 0.99, { f0, f1 });
          at(0); const s0 = tf(orbit).s; at(0.5); const s1 = tf(orbit).s;
          const oc = authored(orbit);
          add(`${id}.mark-at-480-285-grows-0.9-to-1`, near(s0, 0.9, 1e-3) && near(s1, 1, 1e-3) && near(oc[0] + oc[2] / 2, 480, 0.8) && near(oc[1] + oc[3] / 2, 285, 0.8), { s0, s1 });
          for (const [what, t] of [["first frame L-171", 0], ["letters mid-stagger", 0.2], ["mark settled", 0.5], ["L-172 -1", 1 - 1 / FPS], ["credit mid-fade", 1.25], ["credit settled", 1.5], ["L-173 -1", 2 - 1 / FPS], ["L-173 +0 empty + caret", 2],
            ["first character", 2 + 1 / FPS], ["pill mid-growth", 2.25], ["pill grown", 2.5], ["27 characters", 2.9], ["L-174 +0", 3], ["final character", 3.2], ["L-175 +0", 4], ["L-176 +0", 6], ["last frame 179.967", last / FPS]]) stills.push({ what, abs: r3(start + t) });
        }
      }
      if (X.reduced) {
        at(X.full - 1 / FPS); const a = typed(FU).count; at(X.full); const b = typed(FU).count;
        add(`${id}.reduced-full-url-at-cue`, a === 0 && b === 36, { a, b });
        stills.push({ what: "reduced end card final", abs: r3(start + last / FPS) });
      }
    }
    if (E.closed) {
      at(0);
      const closed = all(".kit-orbit, .kit-wm").every((e) => e.getAttribute("data-kit-closed") === "verified-release") && all(".kit-ring, .kit-wm-ring").every((r) => /^360/.test(css(r, "strokeDasharray")));
      const marker = all(".kq-marker").some((m) => /L-142/.test(m.textContent));
      add(`${id}.closed-only-with-verified-release`, closed && marker && url.getAttribute("data-kit-cut") === "launch", { closed, marker });
      stills.push({ what: "closed launch variant", abs: r3(start + 0.5) });
    }

    // GAP-STG-H-impact: three distinct compositions in sequence.
    if (E.impact) {
      const comps = [1, 2, 3].map((n) => impact.querySelector(`[id$='imp-${n}']`));
      const shownComp = () => comps.map((c) => op(c) > 0.99 ? 1 : op(c) < 0.01 ? 0 : -1).join("");
      const seq = [];
      for (let f = 0; f <= last; f++) { at(f / FPS); seq.push(shownComp()); }
      const runs = seq.filter((s, i) => i === 0 || s !== seq[i - 1]);
      const card = impact.querySelector(".kit-end-imp-card");
      at(0); const y0 = tf(card).y, o0 = op(card); at(0.5); const y1 = tf(card).y, o1 = op(card);
      const links = [...impact.querySelectorAll("path.kit-end-link:not(.kit-end-arrow)")];
      at(1); const d0 = links.map((p) => parseFloat(css(p, "strokeDashoffset"))); at(1.5); const d1 = links.map((p) => parseFloat(css(p, "strokeDashoffset")));
      at(2); const e0 = op(impact.querySelector("[id$='imp-ev']")); at(2.3); const e1 = [op(impact.querySelector("[id$='imp-ev']")), op(impact.querySelector("[id$='imp-dec']")), parseFloat(css(impact.querySelector(".kit-end-arrow"), "strokeDashoffset"))];
      const human = impact.querySelector(".kit-end-human"), head = impact.querySelector(".kit-end-imp-inv");
      add(`${id}.impact-three-compositions-in-sequence`, runs.join(">") === "100>010>001" && seq.indexOf("010") === 30 && seq.indexOf("001") === 60, { runs, at: [seq.indexOf("010"), seq.indexOf("001")] });
      add(`${id}.h-133-card-rises-10px`, near(y0, 10, 0.01) && o0 < 0.01 && near(y1, 0, 0.01) && o1 > 0.99, { y0, y1, o0, o1 });
      add(`${id}.h-134-links-draw-500ms`, d0.every((d) => d > 359.9) && d1.every((d) => d < 0.01), { d0, d1 });
      add(`${id}.h-135-evidence-decision-human-authority`, e0 < 0.01 && e1[0] > 0.99 && e1[1] > 0.99 && e1[2] < 0.01 && human.querySelectorAll("path").length === 1 && op(human) > 0.99
        && impact.querySelector("[id$='imp-ev-label']").textContent === "Evidence" && impact.querySelector("[id$='imp-dec-label']").textContent === "Decision"
        && (E.impact.form === "inventory" ? op(head) > 0.99 && head.textContent === "Clearer, verifiable decisions" : !shown(head)), { e0, e1, form: E.impact.form });
      for (const [what, t] of [["H-133 first frame", 0], ["card mid-rise", 0.25], ["card settled", 0.5], ["H-134 -1", 1 - 1 / FPS], ["H-134 +0", 1], ["links mid-draw", 1.25], ["links drawn", 1.5], ["H-135 -1", 2 - 1 / FPS], ["H-135 +0", 2], ["labels mid", 2.15], ["labels settled", 2.3], ["last frame", last / FPS]])
        stills.push({ what: `${E.impact.form} ${what}`, abs: r3(start + t) });
    }
    if (E.next) {
      at(last / FPS);
      const cards = [...next.children], fut = cards[3];
      const fb = authored(fut), gaps = cards.slice(0, 3).map((c) => { const b = authored(c); return fb[1] - (b[1] + b[3] + 6); });
      add(`${id}.next-steps-future-dashed-detached`, cards.slice(0, 3).every((c) => c.classList.contains("kit-card") && op(c) > 0.99) && css(fut, "borderTopStyle") === "dashed" && css(fut, "boxShadow") === "none"
        && !fut.classList.contains("kit-card") && gaps.every((g) => g >= 24) && next.querySelectorAll("path, line").length === 0 && cards.map((c) => c.textContent.trim()).join("|") === "Application-specific validation|Evidence-backed verification|Controlled releases|Optional on-device inference",
        { gaps, texts: cards.map((c) => c.textContent.trim()) });
      stills.push({ what: "next steps settled", abs: r3(start + last / FPS) });
    }
    if (E.reduced) add(`${id}.reduced-no-motion`, kids.filter((c) => c.duration() > 0 && !c.targets().some((t) => t.classList && t.classList.contains("kit-world"))).length === 0, { moving: kids.filter((c) => c.duration() > 0).length });
    if (E.still) add(`${id}.state-still`, linear.every((s) => s === linear[0]), { frames: linear.length });
    if (E.apiErrors) {
      const errs = S.errors || [];
      const res = E.apiErrors.map(([label, src], i) => ({ label, ok: typeof errs[i] === "string" && new RegExp(src).test(errs[i]), got: errs[i] }));
      add(`${id}.api-guards-refuse`, errs.length === E.apiErrors.length && res.every((r) => r.ok), res.filter((r) => !r.ok).concat([{ count: errs.length }]));
    }
    at(last / FPS);
    const shadowed = all("*").filter((el) => /6px 6px 0px/.test(css(el, "boxShadow")));
    add(`${id}.shadow-only-on-stage-cards`, shadowed.every((el) => el.classList.contains("kit-card")) && all(".kit-end-face, .kit-end-future, .kit-end-row").every((el) => css(el, "boxShadow") === "none"),
      shadowed.filter((el) => !el.classList.contains("kit-card")).map((el) => el.id));
    if (counts.length && !S.qaOnly) { /* compact typed-count trace for the report */
      const tr = counts.filter((c, i) => i === 0 || c[2] !== counts[i - 1][2] || c[0] !== counts[i - 1][0]);
      add(`${id}.typed-trace`, true, tr.slice(0, 120).map(([k, f, n]) => `${k}@${r3(start + f / FPS)}:${n}`).join(" "));
    }
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out, reading, stills };
}
