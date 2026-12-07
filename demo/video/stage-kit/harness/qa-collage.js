/* KIT-05d collage and privacy-sweep DOM QA (STG-10, STG-11, FX-04, GAP-STG-H-memory). Evaluate as a function in a collage
   harness composition page (http://localhost:<port>/api/projects/harness-collage-<cut>/preview) at a 1920x1080 viewport.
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
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitColHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const STRIP = [128, 630, 1024, 58];
  const ACTION = [64, 36, 1152, 648];
  const TITLE = [128, 72, 1024, 576];
  const INK = "rgb(10, 10, 10)";
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const rgb = (c) => {
    c = String(c).trim();
    if (c[0] === "#") { const h = c.length === 4 ? c.slice(1).split("").map((x) => x + x).join("") : c.slice(1); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
    return (c.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number);
  };
  const alpha = (c) => { const m = String(c).match(/rgba\(([^)]+)\)/); if (!m) return c === "transparent" ? 0 : 1; return parseFloat(m[1].split(/[\s,\/]+/).filter(Boolean)[3]); };
  const lum = (c) => { const v = rgb(c).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return r3((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)); };
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 80 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  await document.fonts.ready;
  const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  const need = ["IBM Plex Mono 500", "IBM Plex Mono 600", "Space Grotesk 500"];
  add("fonts.real-faces-loaded", need.every((n) => loaded.includes(n)), { need, loaded: [...new Set(loaded)] });
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);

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
    const coverage = (h) => {
      const v = css(h, "clipPath"), m = v.match(/inset\(([^)]*)\)/);
      if (!m) return v === "none" ? 1 : NaN;
      const parts = m[1].trim().split(/\s+/), right = parts.length === 1 ? parts[0] : parts[1];
      const w = h.offsetWidth;
      const px = right.endsWith("%") ? parseFloat(right) / 100 * w : parseFloat(right);
      return Math.max(0, Math.min(1, 1 - px / w));
    };

    // Timeline contract: one paused finite timeline; tweens never touch a .clip, media or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter", "borderWidth", "border", "boxShadow", "currentTime", "backgroundColor", "background"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || (!t.classList.contains("clip") && !/^(VIDEO|IMG|AUDIO)$/.test(t.tagName))) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    const groupRoots = all(".kit-mask, .kit-hatch, .kit-kc, .kit-mem");
    const fields = all(".kit-ev-field"), hatches = fields.map((f) => f.querySelector(".kit-ev-hatch"));
    const mask = all(".kit-mask")[0], unk = all(".kit-hatch")[0], kc = all(".kit-kc[data-kit-kc='ribbons']")[0], kcc = all(".kit-kc-collage")[0], mem = all(".kit-mem")[0];
    const textEls = () => groupRoots.flatMap((g) => [...g.querySelectorAll("*")]).filter((n) => shown(n) && [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()));
    const painters = () => groupRoots.flatMap((g) => [...g.querySelectorAll(".kit-card, .kit-ev-field, .kit-kc-candidate, .kit-mask-panel, .kit-ev-glyph, path, p")]).filter(shown);
    const fieldText = (f) => f.textContent.trim();

    // Static: exact copy of every data-var-text default, no digits / values in privacy groups, no form field anywhere.
    {
      seek(0);
      const bound = all("[data-var-text]").filter((n) => !n.closest(".kit-sub"));
      const wrong = bound.filter((n) => S.copy[n.getAttribute("data-var-text")] !== n.textContent).map((n) => [n.getAttribute("data-var-text"), n.textContent]);
      if (bound.length || !S.expect.apiErrors) add(`${id}.exact-copy`, bound.length > 0 && wrong.length === 0, { bound: bound.length, wrong });
      const priv = [mask, unk].filter(Boolean);
      const vals = priv.filter((g) => /\d/.test(g.textContent) || g.querySelector("input, textarea, select, [value], [data-value]"));
      if (priv.length) add(`${id}.no-values-in-dom`, vals.length === 0 && fields.every((f) => fieldText(f) === "" && f.querySelectorAll("*").length === 1 && hatches.every((h) => h && h.childNodes.length === 0)),
        { fields: fields.map((f) => [f.id, fieldText(f), f.querySelectorAll("*").length]) });
    }

    // Linear pass.
    const watch = [...new Set(targets.filter((t) => t.isConnected).concat(all(".kit-world, .kit-card, .kit-ev-hatch, .kit-ev-draw, .kit-mask-note, .kit-mask-lock, .kit-kc-card")))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform, cs.clipPath, cs.strokeDashoffset].join("|"); }).join(";");
    const bad = { cyan: [], strip: [], action: [], title: [], opaque: [], textIn: [], clip: [], pair: [], boundary: [], labels: [], cardOnFrame: [], silence: [], caption: [] };
    const seen = fields.map(() => new Set());
    const linear = [];
    const vis = new Map(); /* text element -> [first, last] fully shown frame */
    const cues = all(".kit-sub-cue");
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
        if (op(el) > 0.99) { const v = vis.get(el); if (!v) vis.set(el, [f, f]); else v[1] = f; }
      }
      if (f % 2 === 0 || f === last || fields.length) {
        for (const el of painters()) {
          if (op(el) <= 0.01 || held(el)) continue;
          const b = authored(el);
          if (b[2] < 0.5 && b[3] < 0.5) continue;
          if (hit(b, STRIP)) bad.strip.push({ f, el: el.id || el.className.baseVal || el.className });
          if (!inside(b, ACTION) && !el.closest("[data-layout-allow-overflow]")) bad.action.push({ f, el: el.id || el.className.baseVal || el.className, b });
        }
        for (const el of texts) {
          if (op(el) <= 0.01) continue;
          for (const r of textRects(el)) if (!inside(r, TITLE, 1)) bad.title.push({ f, text: el.textContent.trim(), r });
        }
      }
      // FX-04 regions: opaque base at every frame, hatch clipped inside, no text over a region, pairing, boundary order.
      const fb = fields.map(authored);
      fields.forEach((fl, i) => {
        const a = alpha(css(fl, "backgroundColor")), o = op(fl);
        if (a < 1 || o < 0.999 || css(fl, "backgroundImage") !== "none") bad.opaque.push({ f, field: fl.id, a, o });
        const c = coverage(hatches[i]);
        seen[i].add(c <= 1e-6 ? "none" : c >= 1 - 1e-6 ? "full" : "partial");
        const hb = authored(hatches[i]);
        if (!(css(fl, "overflow") === "hidden" && inside(hb, fb[i], 1.2))) bad.clip.push({ f, field: fl.id, hb, fb: fb[i] });
      });
      for (const el of texts) {
        if (op(el) <= 0.01) continue;
        for (const r of textRects(el)) fb.forEach((b, i) => { if (hit(r, b)) bad.textIn.push({ f, text: el.textContent.trim(), field: fields[i].id }); });
      }
      if (mask) {
        const cov = hatches.slice(0, 3).map(coverage);
        const note = mask.querySelector(".kit-mask-note");
        if (cov.some((c) => c > 1e-6) && op(note) < 0.99) bad.pair.push({ f, cov, note: op(note) });
        const line = mask.querySelector(".kit-mask-line");
        if (parseFloat(css(line, "strokeDashoffset")) < 359.9 && cov.some((c) => c < 1 - 1e-6)) bad.boundary.push({ f, cov, dash: css(line, "strokeDashoffset") });
        const lbl = [...mask.querySelectorAll(".kit-mask-label")];
        if (lbl.some((l) => op(l) < 0.99)) bad.labels.push({ f });
      }
      if (unk) {
        const c = coverage(unk.querySelector(".kit-ev-hatch"));
        const labs = [...unk.querySelectorAll(".kit-hatch-label")].filter(shown);
        if (c > 1e-6 && (labs.length === 0 || labs.some((l) => op(l) < 0.99))) bad.pair.push({ f, c });
      }
      if (mem) {
        const frames = [...mem.querySelectorAll(".kit-mem-frame")].map(authored), cards = [...mem.querySelectorAll(".kit-mem-card")].map(authored);
        cards.forEach((c, i) => frames.forEach((fr, j) => { if (hit(c, [fr[0], fr[1], fr[2] + 6, fr[3] + 6])) bad.cardOnFrame.push({ f, card: i, frame: j }); }));
      }
      const visCues = cues.filter((c) => inWin(c, t));
      if (visCues.length && f % 5 === 0) {
        const host = visCues[0].closest(".kit-sub");
        const onTop = host && host.parentElement === stage && css(host, "zIndex") === "80" && css(world, "zIndex") === "auto"
          && (world.compareDocumentPosition(host) & Node.DOCUMENT_POSITION_FOLLOWING) && op(visCues[0]) > 0.99;
        if (!onTop) bad.caption.push({ f });
      }
    }
    let rev = 0, rnd = 0;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    const rand = mulberry32(20261123);
    for (let i = 0; i < 300; i++) { const f = Math.floor(rand() * (last + 1)); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.no-cyan`, bad.cyan.length === 0, bad.cyan.slice(0, 4));
    if (groupRoots.length) {
      add(`${id}.clear-of-subtitle-band`, bad.strip.length === 0, bad.strip.slice(0, 6));
      add(`${id}.action-safe`, bad.action.length === 0, bad.action.slice(0, 6));
      add(`${id}.text-title-safe`, bad.title.length === 0, bad.title.slice(0, 6));
    }
    if (fields.length) {
      add(`${id}.mask-opaque-every-frame`, bad.opaque.length === 0, bad.opaque.slice(0, 4));
      add(`${id}.hatch-clipped-to-region`, bad.clip.length === 0, bad.clip.slice(0, 4));
      add(`${id}.no-text-in-mask-or-hatch`, bad.textIn.length === 0, bad.textIn.slice(0, 4));
      add(`${id}.hatch-paired-with-wording`, bad.pair.length === 0, bad.pair.slice(0, 4));
    }
    if (mask) {
      add(`${id}.hatch-precedes-boundary`, bad.boundary.length === 0, bad.boundary.slice(0, 4));
      add(`${id}.mask-labels-readable-every-frame`, bad.labels.length === 0 && [...mask.querySelectorAll(".kit-mask-label")].map((l) => l.textContent).join("|") === E.mask.rows.join("|")
        && [...mask.querySelectorAll(".kit-mask-label")].every((l) => font(l) === "IBM Plex Mono 600" && css(l, "fontSize") === "14px"), { labels: [...mask.querySelectorAll(".kit-mask-label")].map((l) => [l.textContent, font(l)]) });
    }
    if (cues.length) {
      add(`${id}.captions-verbatim-and-on-top`, cues.map((c) => c.textContent).join("|") === S.captions.join("|") && bad.caption.length === 0, { cues: cues.map((c) => c.textContent) });
      for (const c of cues) {
        const text = c.textContent.trim(), words = text.split(/\s+/).length, hold = +c.getAttribute("data-duration");
        reading.push({ scene: id, text, words, hold, need: r3(0.3 * words), ok: hold + 1e-6 >= 0.3 * words, kind: "caption (storyboard window)" });
      }
    } else if (!S.qaOnly) {
      add(`${id}.silence-draws-no-strip`, all(".kit-sub, .kit-sub-cue").length === 0, null);
    }
    if (!S.qaOnly) for (const [el, [a, b]] of vis) {
      const text = el.textContent.trim(), words = text.split(/\s+/).length, hold = r3((b - a + 1) / FPS);
      if (el.closest(".kq-marker")) continue;
      reading.push({ scene: id, text, words, hold, need: r3(0.3 * words), ok: hold + 1e-6 >= 0.3 * words, kind: "kit text (fully shown)" });
    }

    // STG-11 mask timing: every row is seen with no hatch, mid-sweep and complete (reduced: complete from frame 0).
    if (E.mask) {
      const [at, dur, stg] = E.mask.sweep;
      const rows = fields.slice(0, 3).map((fl, i) => {
        const s0 = at + i * stg, s1 = s0 + dur;
        const sample = (t) => { seek(t); return r3(coverage(hatches[i])); };
        const r = { row: E.mask.rows[i], seen: [...seen[i]] };
        if (dur > 0) {
          r.before = sample(Math.max(0, s0 - 1 / FPS)); r.mid = sample(s0 + dur / 2); r.after = sample(Math.min(S.duration - 1 / FPS, s1 + 1 / FPS));
          r.ok = r.before === 0 && r.mid > 0.05 && r.mid < 0.95 && r.after === 1 && ["none", "partial", "full"].every((k) => seen[i].has(k));
          stills.push({ what: `${r.row} no hatch`, abs: r3(start + Math.max(0, s0 - 1 / FPS)) }, { what: `${r.row} mid-sweep`, abs: r3(start + s0 + dur / 2) }, { what: `${r.row} complete`, abs: r3(start + s1 + 1 / FPS) });
        } else {
          r.first = sample(0); r.ok = r.first === 1 && seen[i].size === 1 && seen[i].has("full");
        }
        return r;
      });
      add(`${id}.mask-sweep-rows`, rows.every((r) => r.ok), rows);
      const note = mask.querySelector(".kit-mask-note"), line = mask.querySelector(".kit-mask-line"), lock = mask.querySelector(".kit-mask-lock");
      seek(Math.max(0, E.mask.note - 1 / FPS)); const nb = op(note);
      seek(E.mask.note); const na = op(note);
      add(`${id}.mask-note-timing`, (E.mask.note === 0 || nb < 0.01) && na > 0.99 && note.textContent.trim() === "Masked on device", { before: nb, at: na });
      if (E.mask.boundary) {
        const [ba, bd] = E.mask.boundary;
        seek(Math.max(0, ba - 1 / FPS)); const pre = [parseFloat(css(line, "strokeDashoffset")), op(lock)];
        seek(Math.min(S.duration - 1 / FPS, ba + bd + 1 / FPS)); const post = [parseFloat(css(line, "strokeDashoffset")), op(lock)];
        add(`${id}.boundary-drawn-after-masks`, (ba === 0 ? true : pre[0] > 359.9 && pre[1] < 0.01) && post[0] < 0.01 && post[1] > 0.99 && near(authored(line)[0], authored(fields[0])[0] + authored(fields[0])[2] + 70 * tf(world).s, 1.5), { pre, post });
        if (bd > 0) stills.push({ what: "storage boundary drawn", abs: r3(start + ba + bd + 1 / FPS) });
      } else {
        let drawn = false; for (let f = 0; f <= last; f++) { seek(f / FPS); if (parseFloat(css(line, "strokeDashoffset")) < 359.9 || op(lock) > 0.01) drawn = true; }
        add(`${id}.no-boundary-in-this-beat`, !drawn, null);
      }
      const rem = [...mask.querySelectorAll(".kit-mask-removed")].filter(shown);
      add(`${id}.removed-tags`, E.mask.removed ? rem.length === 3 && rem.every((r) => r.textContent === "REMOVED" && font(r) === "IBM Plex Mono 600") : rem.length === 0, { shown: rem.length });
      if (E.mask.camera) {
        const [ca, cd, cs] = E.mask.camera;
        seek(ca); const s0 = tf(world).s; seek(ca + cd + 1 / FPS); const s1 = tf(world).s;
        add(`${id}.camera-1-to-1.15`, near(s0, 1, 1e-6) && near(s1, cs, 1e-4), { s0, s1 });
      }
    }
    // FX-04 unknown: label outside the region, light and dark both visible, unknown wording only.
    if (E.hatch) {
      const h = unk.querySelector(".kit-ev-hatch"), fl = unk.querySelector(".kit-ev-field");
      const labs = [...unk.querySelectorAll(".kit-hatch-label")].filter(shown);
      const words = labs.map((l) => (l.querySelector("[data-var-text]") || l).textContent.trim());
      const [at, dur] = E.hatch.sweep;
      seek(at + dur / 2); const mid = r3(coverage(h)); seek(Math.min(S.duration - 1 / FPS, at + dur + 1 / FPS)); const end = coverage(h);
      const trace = getComputedStyle(fl).getPropertyValue("--kit-ev-trace"), base = css(fl, "backgroundColor");
      const ground = css(stage.querySelector(".kit-grid"), "backgroundColor");
      const labC = labs.map((l) => contrast(css(l, "color"), ground));
      const fb = authored(fl), clear = labs.every((l) => textRects(l).every((r) => !hit(r, fb)) && !hit(authored(l), fb));
      add(`${id}.unknown-hatch`, words.join("|") === E.hatch.labels.join("|") && clear && mid > 0.05 && mid < 0.95 && end === 1 && contrast(trace, base) >= 3 && labC.every((c) => c >= 4.5)
        && (E.hatch.tone === "dark" ? lum(ground) < 0.01 && css(labs[0], "color") === "rgb(255, 255, 255)" : lum(ground) > 0.8),
        { words, clear, mid, end, stripeContrast: contrast(trace, base), labelContrast: labC, ground, tone: E.hatch.tone, region: fb });
      stills.push({ what: `unknown hatch ${E.hatch.tone} mid-sweep`, abs: r3(start + at + dur / 2) }, { what: `unknown hatch ${E.hatch.tone} complete`, abs: r3(start + at + dur + 2 / FPS) });
    }
    // STG-10 ribbons: endpoints on their boxes, commitment unconnected, D1-D3 verbatim in order, draw window.
    if (E.ribbons) {
      const [da, db] = E.ribbons.drawn;
      seek(Math.min(S.duration - 1 / FPS, db + 1 / FPS));
      const cand = kc.querySelector(".kit-kc-candidate"), commit = kc.querySelector(".kit-kc-commitment"), srcs = [...kc.querySelectorAll(".kit-kc-source")];
      const cb = authored(cand), mb = authored(commit);
      const ends = [...kc.querySelectorAll("path.kit-kc-ribbon")].map((p, i) => {
        const L = p.getTotalLength(), a = p.getPointAtLength(0), b = p.getPointAtLength(L), s = authored(srcs[i]);
        return { id: p.id, from: [r1(a.x), r1(a.y)], to: [r1(b.x), r1(b.y)], dash: parseFloat(css(p, "strokeDashoffset")),
          ok: Math.abs(a.x - (s[0] + s[2])) <= 2.5 && a.y >= s[1] && a.y <= s[1] + s[3] && Math.abs(b.x - cb[0]) <= 2.5 && b.y >= cb[1] && b.y <= cb[1] + cb[3]
            && !hit([b.x, b.y, 0, 0], mb, 10) && !hit([a.x, a.y, 0, 0], mb, 10) && p.getAttribute("data-kit-to") !== commit.id };
      });
      add(`${id}.ribbon-endpoints-and-commitment-separate`, ends.length === 3 && ends.every((e) => e.ok && e.dash < 0.01) && !hit(cb, mb, 16), { ends, candidate: cb, commitment: mb });
      if (db > da) { seek(Math.max(0, da - 1 / FPS)); const pre = [...kc.querySelectorAll("path.kit-kc-ribbon")].map((p) => parseFloat(css(p, "strokeDashoffset")));
        seek((da + db) / 2); const mid = [...kc.querySelectorAll("path.kit-kc-ribbon")].map((p) => parseFloat(css(p, "strokeDashoffset")));
        add(`${id}.ribbons-draw-window`, (da === 0 || pre.every((d) => d > 359.9)) && mid.every((d) => d > 1 && d < 359), { pre, mid });
        stills.push({ what: "ribbons mid-draw", abs: r3(start + (da + db) / 2) }, { what: "ribbons drawn", abs: r3(start + db + 1 / FPS) }); }
      const caps = srcs.map((s) => [...s.querySelectorAll(".kit-kc-demo")].filter(shown));
      const D = S.kc.demos, form = E.ribbons.form;
      const want = D.map((d) => `${d.person} · ${d.time} · ${d.id}${form === "full" ? ` · ${d.supplier}` : ""}`);
      const capOk = form === "off" ? caps.every((c) => c.length === 0)
        : caps.every((c, i) => c.length === 1 && c[0].textContent === want[i] && inside(authored(c[0]), authored(srcs[i]), 0.6)
          && [...srcs[i].querySelectorAll(".kit-ev-mark")].every((m) => !hit(authored(m), authored(c[0]))));
      const order = srcs.map((s) => authored(s)[1]);
      add(`${id}.demonstrations-person-time-id`, capOk && order[0] < order[1] && order[1] < order[2], { form, shown: caps.map((c) => c.map((x) => x.textContent)) });
      add(`${id}.heading-and-candidate`, kc.querySelector(".kit-kc-heading").textContent === "Evidence" && cand.textContent.trim() === "Candidate workflow" && css(cand, "boxShadow") === "none", null);
    }
    // STG-10 collage: four types readable on the near-black stage, no connector, drift within 30 px.
    if (E.collage) {
      seek(S.duration - 1 / FPS);
      const cards = [...kcc.querySelectorAll(".kit-kc-card")];
      const heads = cards.map((c) => [...c.querySelectorAll(".kit-kc-text")].filter(shown).map((t) => t.textContent));
      const want = E.collage.form === "full" ? [["AP-RULE-009"], ["Confirm Kestrel handling-fee terms in writing"], ["Known fix from AP East: Vendor tax ID format"], ["INC-0042"]]
        : [["AP-RULE-009"], ["Kestrel commitment"], ["Peer fix"], ["INC-0042"]];
      const ground = css(stage.querySelector(".kit-grid"), "backgroundColor");
      const fills = cards.map((c) => css(c, "backgroundColor")), drift = cards.map((c) => { const m = tf(c); return r1(Math.hypot(m.x, m.y)); });
      const textFit = cards.every((c) => [...c.querySelectorAll(".kit-kc-text")].filter(shown).every((t) => inside(authored(t), authored(c), 1)));
      add(`${id}.collage-four-types-readable`, JSON.stringify(heads) === JSON.stringify(want) && ground === INK && fills.every((f) => lum(f) > 0.6)
        && cards.every((c) => contrast(css(c.querySelector(".kit-kc-text:not([style*=none])") || c, "color"), css(c, "backgroundColor")) >= 7) && kcc.querySelectorAll("path.kit-kc-ribbon, .kit-ev-draw, line, polyline").length === 0
        && drift.every((d) => d <= 30.5) && textFit && new Set(cards.map((c) => c.getAttribute("data-kit-kind"))).size === 4,
        { heads, ground, fills, drift, textFit });
      stills.push({ what: "collage settled", abs: r3(start + S.duration - 1 / FPS) });
    }
    // GAP-STG-H-memory: both slot identities, dimmed bitmap, separate cards, frames drift apart.
    if (E.memory) {
      const frames = [...mem.querySelectorAll(".kit-mem-frame")], cards = [...mem.querySelectorAll(".kit-mem-card")];
      const imgs = frames.map((f) => f.querySelector("img"));
      for (let i = 0; i < 40 && !imgs.every((im) => im.complete && im.naturalWidth > 0); i++) await sleep(100);
      const tex = frames.map((f) => f.querySelector(".kit-texture"));
      const slots = imgs.map((im) => [im.getAttribute("data-var-src"), im.getAttribute("src"), im.naturalWidth, im.naturalHeight, im.getAttribute("alt"), im.getAttribute("role")]);
      add(`${id}.memory-two-distinct-slots`, slots[0][0] === "memory-1" && slots[1][0] === "memory-2" && slots[0][1] !== slots[1][1] && slots.every((s) => s[2] === 2400 && s[3] === 1155 && s[4] === "" && s[5] === "presentation")
        && tex.every((t) => { const o = parseFloat(css(t, "opacity")); return o >= 0.15 && o <= 0.25; }) && imgs.every((im) => css(im, "filter") === "none") && !/USER SCREENSHOT/.test(stage.textContent)
        && frames.every((f) => f.textContent.trim() === "" && css(f, "borderTopWidth") === "2px" && css(f, "borderTopColor") === INK && css(f, "boxShadow") === `${INK} 6px 6px 0px 0px` && parseFloat(css(f, "opacity")) === 1),
        { slots, opacity: tex.map((t) => css(t, "opacity")) });
      add(`${id}.memory-cards-separate`, bad.cardOnFrame.length === 0 && cards.length === 2 && cards.every((c) => c.textContent.trim() === "Reviewed evidence" && !c.querySelector("img, .kit-texture") && css(c, "backgroundColor") === "rgb(255, 255, 255)"),
        bad.cardOnFrame.slice(0, 3));
      if (E.memory.drift) {
        const [a, b, d] = E.memory.drift;
        seek(Math.max(0, a - 1 / FPS)); const pre = frames.map((f) => r1(tf(f).x)); seek(Math.min(S.duration - 1 / FPS, b + 1 / FPS)); const post = frames.map((f) => r1(tf(f).x));
        add(`${id}.memory-drift`, pre.every((x) => x === 0) && post[0] === -d && post[1] === d && cards.every((c) => tf(c).x === 0), { pre, post });
        stills.push({ what: "memory drift mid", abs: r3(start + (a + b) / 2) }, { what: "memory drift end", abs: r3(start + b + 1 / FPS) });
      }
    }
    if (E.still) add(`${id}.reduced-static`, linear.every((s) => s === linear[0]), { frames: linear.length });
    if (E.apiErrors) {
      const errs = S.errors || [];
      const res = E.apiErrors.map(([label, src], i) => ({ label, ok: typeof errs[i] === "string" && new RegExp(src).test(errs[i]), got: errs[i] }));
      add(`${id}.api-guards-refuse`, errs.length === E.apiErrors.length && res.every((r) => r.ok), res.filter((r) => !r.ok).concat([{ count: errs.length }]));
    }
    seek(S.duration - 1 / FPS);
    const shadowed = all("*").filter((el) => /6px 6px 0px/.test(css(el, "boxShadow")));
    add(`${id}.shadow-only-on-stage-cards`, shadowed.every((el) => el.classList.contains("kit-card")) && all(".kit-mask-panel, .kit-kc-candidate, .kit-ev-field").every((el) => css(el, "boxShadow") === "none"),
      shadowed.filter((el) => !el.classList.contains("kit-card")).map((el) => el.id));
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out, reading, stills };
}
