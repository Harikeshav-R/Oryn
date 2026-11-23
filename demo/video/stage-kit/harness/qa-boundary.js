/* KIT-05b AI-boundary DOM QA (STG-08, GAP-STG-H-ai-detail, GAP-STG-H-future, L-042, L-045). Evaluate as a function in a
   boundary harness composition page (http://localhost:<port>/api/projects/harness-boundary-<cut>/preview) at a 1920x1080
   viewport. Returns { ok, checks: [{id, ok, detail}], reading: [...], stills: [...] }. The preview mounts scenes lazily,
   so each scene is reached with the runtime seek first. Read-only apart from seeking. Reload afterwards. */
async () => {
  const out = [];
  const reading = [];
  const stills = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30;
  const r1 = (n) => Math.round(n * 10) / 10;
  const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol;
  const nearBox = (a, b, tol = 0.6) => a.every((v, i) => near(v, b[i], tol));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitAiHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const STRIP = [128, 630, 1024, 58];
  const ACTION = [64, 36, 1152, 648];
  const COPY = {
    "ai-boundary-label": "LOCAL: private evidence · exclusions · masking",
    "ai-boundary-label-2": "capture · deterministic validation · encrypted storage",
    "ai-boundary-label-3": "Purpose authorization", "ai-boundary-label-4": "Oryn-managed LiteLLM gateway",
    "ai-boundary-label-5": "Approved cloud model", "ai-boundary-label-6": "US processing · zero content retention after processing · no training",
    "ai-boundary-label-7": "Workflow discovery", "ai-boundary-label-8": "Agent-definition generation", "ai-boundary-label-9": "Scenario generation",
    "ai-boundary-label-10": "Verification assistance", "ai-boundary-label-11": "Repair proposals", "ai-boundary-label-12": "Suggested",
    "ai-boundary-label-13": "Human review and authority", "ai-boundary-label-14": "Private evidence · device",
    "ai-boundary-label-15": "Authorized cloud inference · transient", "ai-boundary-label-16": "Reviewed contribution",
    "ai-boundary-label-17": "Independent evidence", "ai-boundary-label-18": "Optional on-device inference",
    "ai-boundary-label-19": "Later: optional on-device inference", "ai-boundary-label-20": "v1.0: cloud inference via LiteLLM",
    "ai-boundary-label-21": "Private evidence"
  };
  const BOXES = { device: [120, 180, 370, 300], gate: [510, 270, 180, 100], gateway: [710, 190, 220, 100], cloud: [960, 190, 200, 100], human: [990, 430, 210, 100] };
  // Lines whose storyboard window is shorter than 0.3 s per word (reported, not failed): H-143, L-042.
  const LIMITED = ["v1.0: cloud inference via LiteLLM", "Authorized cloud inference · transient"];
  const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 60 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  await document.fonts.ready;
  const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  const need = ["IBM Plex Mono 500", "Space Grotesk 700"];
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
    const ptA = (x, y) => { const s = sb(), k = 1280 / s.width; return [(x - s.left) * k, (y - s.top) * k]; };
    const textRects = (el) => { const rg = document.createRange(); rg.selectNodeContents(el); return [...rg.getClientRects()].filter((r) => r.width > 0).map(toA); };
    const textBox = (el) => { const rs = textRects(el); if (!rs.length) return [0, 0, 0, 0]; const x0 = Math.min(...rs.map((b) => b[0])), y0 = Math.min(...rs.map((b) => b[1])); return [x0, y0, Math.max(...rs.map((b) => b[0] + b[2])) - x0, Math.max(...rs.map((b) => b[1] + b[3])) - y0]; };
    const hit = (a, b, pad = 0) => a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad;
    const inside = (a, b, tol = 0.6) => a[0] >= b[0] - tol && a[1] >= b[1] - tol && a[0] + a[2] <= b[0] + b[2] + tol && a[1] + a[3] <= b[1] + b[3] + tol;
    const op = (el) => { let o = 1; for (let e = el; e && e !== stage; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
    const shown = (el) => !!el && el.getBoundingClientRect().width > 0 && op(el) > 0.99;
    const all = (sel) => [...stage.querySelectorAll(sel)];
    const dash = (el) => parseFloat(getComputedStyle(el).strokeDashoffset);
    const css = (el, p) => getComputedStyle(el)[p];
    const font = (el) => { const c = getComputedStyle(el); return `${c.fontFamily.replace(/"/g, "").split(",")[0]} ${c.fontWeight} ${c.fontSize}`; };
    const lines = (el) => { const rs = textRects(el); return new Set(rs.map((b) => Math.round(b[1]))).size; };
    const pathPts = (path, step = 1) => { const n = path.getTotalLength(), m = path.getScreenCTM(), pts = []; for (let d = 0; d <= n + 1e-6; d += step) { const p = path.getPointAtLength(Math.min(d, n)); const c = new DOMPoint(p.x, p.y).matrixTransform(m); pts.push(ptA(c.x, c.y)); } return pts; };
    const distBox = (p, b) => Math.hypot(Math.max(b[0] - p[0], 0, p[0] - (b[0] + b[2])), Math.max(b[1] - p[1], 0, p[1] - (b[1] + b[3])));
    const inBox = (p, b, pad = 0) => p[0] > b[0] - pad && p[0] < b[0] + b[2] + pad && p[1] > b[1] - pad && p[1] < b[1] + b[3] + pad;

    // Timeline contract: one paused finite timeline; tweens never touch a .clip or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter", "borderWidth", "border"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || !t.classList.contains("clip")) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    // Linear pass: no cyan, text clear of the subtitle band, per-frame truth rules, state string, reading windows.
    const live = targets.filter((t) => t.isConnected);
    const watch = [...new Set(live.concat(all(".kit-dg-draw, .kq-marker, .kit-dg, .kit-ai-cover")))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform, cs.strokeDashoffset].join("|"); }).join(";");
    const lineSel = ".kit-ai-label, .kit-ai-note, .kit-ai-tag, .kit-ai-sug";
    const tl0 = all(lineSel);
    const runs = new Map(tl0.map((l) => [l, { cur: 0, best: 0 }]));
    const bad = { cyan: [], strip: [], gate: [], check: [] };
    const linear = [];
    const ai = q(`#${P}ai`);
    for (let f = 0; f <= last; f++) {
      seek(f / FPS);
      linear.push(state());
      const cyanEls = all("*").filter((el) => { const cs = getComputedStyle(el); return [cs.fill, cs.stroke, cs.color, cs.backgroundColor, cs.borderTopColor].includes(CYAN) && op(el) > 0.01; });
      if (cyanEls.length) bad.cyan.push({ f, els: cyanEls.map((e) => e.id || e.className.baseVal || e.className) });
      for (const l of tl0) {
        const r = runs.get(l), vis = shown(l);
        r.cur = vis ? r.cur + 1 : 0; r.best = Math.max(r.best, r.cur);
        if ((f % 2 === 0 || f === last) && op(l) > 0.01 && l.getBoundingClientRect().width > 0 && hit(textBox(l), STRIP)) bad.strip.push({ f, el: l.id || l.textContent, box: textBox(l) });
      }
      if (ai && E.boundary) {
        const hum = q(`#${P}ai-human`), o5 = q(`#${P}ai-out-5`);
        if (op(hum) > 0.001 && !(op(o5) > 0.999 && shown(q(`#${P}ai-tag`)))) bad.gate.push({ f, human: op(hum), out5: op(o5) });
        if (op(q(`#${P}ai-weight`)) > 0.001 && f / FPS < 10 - 1e-6) bad.gate.push({ f, weight: true });
      }
    }
    let rev = 0, rnd = 0;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    const rand = mulberry32(20261122);
    for (let i = 0; i < 300; i++) { const f = Math.floor(rand() * (last + 1)); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.no-cyan`, bad.cyan.length === 0, bad.cyan.slice(0, 4));
    add(`${id}.text-clear-of-subtitle-band`, bad.strip.length === 0, bad.strip.slice(0, 6));
    if (!S.qaOnly) {
      const rows = tl0.filter((l) => runs.get(l).best > 0).map((l) => {
        const text = l.textContent.trim(), words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
        const hold = runs.get(l).best / FPS, needS = Math.round(0.3 * words * 100) / 100;
        return { scene: id, text, words, hold: Math.round(hold * 100) / 100, need: needS, ok: hold + 1e-6 >= needS, limited: LIMITED.includes(text) };
      });
      reading.push(...rows);
      add(`${id}.settled-lines-readable`, rows.every((r) => r.ok || r.limited), rows.filter((r) => !r.ok));
    }
    seek(S.duration - 1 / FPS);
    const shadowed = all("*").filter((el) => /6px 6px 0px/.test(css(el, "boxShadow")));
    add(`${id}.shadow-only-on-stage-cards`, shadowed.every((el) => el.classList.contains("kit-card")) && all(".kit-ai-flat, .kit-ai-future, .kit-ai-field, .kit-ai-tag").every((el) => css(el, "boxShadow") === "none"),
      shadowed.filter((el) => !el.classList.contains("kit-card")).map((el) => el.id));
    // Exact copy of every bound element in this scene (one key may sit on several elements).
    const boundEls = all("[data-var-text^='ai-boundary-label']");
    const wrong = boundEls.filter((el) => el.textContent !== COPY[el.getAttribute("data-var-text")]).map((el) => [el.getAttribute("data-var-text"), el.textContent]);
    add(`${id}.exact-copy`, boundEls.length > 0 && wrong.length === 0, { bound: boundEls.length, wrong });

    // Generic connector geometry for a group: every link starts on its source box and its head (or end) lands on its target.
    const linkCheck = (root, fromBox, toBox) => {
      const res = [];
      root.querySelectorAll("[data-kit-from]").forEach((l) => {
        const pts = pathPts(l, 0.5), head = q(`#${l.id.replace("-link-", "-head-")}`);
        let tip = pts[pts.length - 1];
        if (head && head !== l) { const hp = pathPts(head, 0.25); tip = hp.reduce((a, b) => (distBox(b, toBox(l)) < distBox(a, toBox(l)) ? b : a)); }
        res.push({ id: l.id, from: l.getAttribute("data-kit-from"), to: l.getAttribute("data-kit-to"), start: r1(distBox(pts[0], fromBox(l))), end: r1(distBox(tip, toBox(l))) });
      });
      return res;
    };

    // ---------------------------------------------------------------- STG-08 / GAP-STG-H-ai-detail, H-037-H-047
    if (E.boundary) {
      const B = E.boundary;
      const el = (s) => q(`#${P}${s}`);
      seek(B.end);
      const box = (s) => authored(el(s));
      const inv = Object.fromEntries(Object.keys(BOXES).map((k) => [k, box(`ai-${k}`)]));
      add(`${id}.inventory-geometry`, Object.keys(BOXES).every((k) => nearBox(inv[k], BOXES[k])), inv);
      const rowsText = [1, 2, 3].map((i) => el(`ai-row-${i}`).textContent);
      add(`${id}.device-rows-from-binding`, JSON.stringify(rowsText) === JSON.stringify(COPY["ai-boundary-label-2"].split(" · ")) && authored(el("ai-rows-src"))[2] <= 1.01,
        { rowsText, src: authored(el("ai-rows-src")) });
      // Layout: every block fits, nothing overlaps (cards incl. their 6 px shadow), all above the subtitle band and in action-safe.
      const blocks = { device: "ai-device", gate: "ai-gate", gateway: "ai-gateway", cloud: "ai-cloud", out1: "ai-out-1", out2: "ai-out-2", out3: "ai-out-3", out4: "ai-out-4", out5: "ai-out-5", human: "ai-human", oracle: "ai-oracle", evidence: "ai-evidence" };
      const bx = Object.fromEntries(Object.entries(blocks).map(([k, s]) => { const b = box(s); return [k, el(s).classList.contains("kit-card") ? [b[0], b[1], b[2] + 6, b[3] + 6] : b]; }));
      bx.note = textBox(el("ai-note")); bx.sug = textBox(el("ai-sug"));
      const keys = Object.keys(bx), clash = [];
      keys.forEach((a, i) => keys.slice(i + 1).forEach((b) => { if (hit(bx[a], bx[b], 0)) clash.push([a, b]); }));
      const outside = keys.filter((k) => !inside(bx[k], [ACTION[0], ACTION[1], ACTION[2], 630 - ACTION[1]]));
      add(`${id}.layout-no-collision-above-band`, clash.length === 0 && outside.length === 0, { clash, outside, boxes: bx });
      // Type: spec sizes and line structure.
      const fonts = { head: font(el("ai-device-head")), row: font(el("ai-row-2")), gate: font(el("ai-gate-label")), card: font(el("ai-out-2-label")), note: font(el("ai-note")), human: font(el("ai-human-label")), tag: font(el("ai-tag")) };
      const nlines = { head: lines(el("ai-device-head")), gate: lines(el("ai-gate-label")), gateway: lines(el("ai-gateway-label")), cloud: lines(el("ai-cloud-label")), note: lines(el("ai-note")), human: lines(el("ai-human-label")) };
      const headRects = textRects(el("ai-device-head"));
      const firstLine = (() => { const rg = document.createRange(), n = el("ai-device-head").firstChild, t = n.textContent; let cut = t.length; for (let i = 1; i <= t.length; i++) { rg.setStart(n, 0); rg.setEnd(n, i); if (new Set([...rg.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top))).size > 1) { cut = i - 1; break; } } return t.slice(0, cut).trim(); })();
      const labelIn = [["ai-device-head", "ai-device"], ["ai-row-2", "ai-device"], ["ai-gate-label", "ai-gate"], ["ai-gateway-label", "ai-gateway"], ["ai-cloud-label", "ai-cloud"], ["ai-human-label", "ai-human"], ["ai-evidence-label", "ai-evidence"], ["ai-tag", "ai-out-5"]]
        .concat([1, 2, 3, 4, 5].map((i) => [`ai-out-${i}-label`, `ai-out-${i}`])).filter(([t, c]) => !inside(textBox(el(t)), (() => { const b = box(c); return [b[0] + 4, b[1] + 4, b[2] - 8, b[3] - 8]; })(), 0.6));
      const tagClear = !hit(textBox(el("ai-out-5-label")), authored(el("ai-tag")), 4);
      add(`${id}.type-scale-and-fit`, fonts.head === "IBM Plex Mono 500 14px" && fonts.row === "IBM Plex Mono 500 14px" && fonts.card === "IBM Plex Mono 500 14px" && fonts.gate === "IBM Plex Mono 500 14px"
        && fonts.note === "IBM Plex Mono 500 12px" && fonts.human === "Space Grotesk 700 20px" && nlines.head === 2 && /·$/.test(firstLine) && nlines.gate === 2 && nlines.gateway === 2 && nlines.cloud === 1
        && nlines.note === 2 && nlines.human === 2 && labelIn.length === 0 && tagClear, { fonts, nlines, firstLine, notFitting: labelIn, headRects });
      // Connectors start on their source and end on their target; no connector sample point crosses any text.
      const boxOf = (suffix) => (suffix === "ai-stop" ? (() => { const b = authored(el("ai-stop")); return b; })() : box(suffix));
      const links = linkCheck(ai, (l) => boxOf(l.getAttribute("data-kit-from")), (l) => boxOf(l.getAttribute("data-kit-to")));
      const texts = all(".kit-ai-label, .kit-ai-note, .kit-ai-tag, .kit-ai-sug").filter((t) => t.getBoundingClientRect().width > 0).map((t) => ({ id: t.id || t.textContent, rects: textRects(t) }));
      const crossing = [];
      all(".kit-ai-svg path").filter((p) => !p.closest("mask")).forEach((p) => pathPts(p, 0.5).forEach((pt) => texts.forEach((t) => { if (t.rects.some((r) => inBox(pt, r, 1))) crossing.push([p.id, t.id, pt.map(r1)]); })));
      add(`${id}.connectors-source-to-target`, links.length === 7 && links.every((l) => l.start <= 2.5 && l.end <= 2.5), links);
      add(`${id}.connectors-never-cross-text`, crossing.length === 0, crossing.slice(0, 6));
      // Unauthorized branch: stops at its glyph, outside the gate, short of the gateway, octagon (not a triangle).
      const bl = pathPts(el("ai-link-blocked")), stopB = authored(el("ai-stop")), gw = inv.gateway;
      const blockedEnd = bl[bl.length - 1];
      add(`${id}.blocked-branch-stops`, near(blockedEnd[0], stopB[0], 1.2) && Math.max(...bl.map((p) => p[0])) < gw[0] && !hit(stopB, inv.gate, 2) && stopB[0] + stopB[2] < gw[0]
        && el("ai-stop").getAttribute("d").split(/[LHV]/).length >= 8 && css(el("ai-link-blocked"), "stroke") === "rgb(110, 110, 104)",
        { end: blockedEnd.map(r1), stop: stopB, gatewayX: gw[0] });
      // Gate transition: blocked state holds just before, at and just after the H-040 boundary; the gate opens after.
      const gs = (t) => { seek(t); return { t, leaf: r1(gsap.getProperty(el("ai-leaf-1"), "scaleX") * 100) / 100, gateway: r1(op(el("ai-gateway"))), cloud: r1(op(el("ai-cloud"))), headGate: dash(el("ai-head-gate")), stop: dash(el("ai-stop")), branch: dash(el("ai-link-blocked")), toGateway: dash(el("ai-link-gateway")), gateShown: r1(op(el("ai-gate"))) }; };
      const g0 = gs(B.gate[0] - 0.034), g1 = gs(B.gate[0] + 0.5), g2 = gs(B.gate[1] - 0.034), g3 = gs(B.gate[1]), g4 = gs(B.gate[1] + 0.1), g5 = gs(B.gate[1] + 0.5);
      add(`${id}.blocked-then-allowed-states`, g0.gateShown === 0 && g1.leaf === 1 && g1.gateway === 0 && g1.cloud === 0 && g1.toGateway === 360 && g2.headGate === 0 && g2.stop === 0 && g2.branch === 0 && g2.leaf === 1 && g2.gateway === 0
        && g3.leaf === 1 && g4.leaf < 1 && g4.leaf > 0.2 && g5.leaf === 0.2 && g5.gateway === 1 && g5.cloud === 1 && g5.toGateway === 0 && g5.stop === 0, [g0, g1, g2, g3, g4, g5]);
      seek(B.end);
      // Model output: no check anywhere, Suggested stays on the proposal, human gate follows it (every frame), authority at H-047.
      add(`${id}.human-gate-follows-output`, bad.gate.length === 0 && ai.querySelectorAll(".kit-dg-check").length === 0 && el("ai-tag").textContent === "Suggested" && shown(el("ai-tag"))
        && r1(op(el("ai-weight"))) === 1 && css(el("ai-weight"), "borderTopWidth") === "2px" && css(el("ai-human"), "borderTopWidth") === "2px", bad.gate.slice(0, 4));
      // Independent boxes: flat, outside every output card, the oracle unconnected, evidence reached only by the dotted line.
      const oracle = box("ai-oracle"), evid = box("ai-evidence");
      add(`${id}.independent-oracle-and-evidence`, !el("ai-oracle").classList.contains("kit-card") && !el("ai-evidence").classList.contains("kit-card") && css(el("ai-evidence"), "boxShadow") === "none"
        && [1, 2, 3, 4, 5].every((i) => !hit(oracle, box(`ai-out-${i}`), 0) && !hit(evid, box(`ai-out-${i}`), 0)) && ai.querySelectorAll("[data-kit-to='ai-oracle'], [data-kit-from='ai-oracle']").length === 0
        && [...ai.querySelectorAll("[data-kit-to='ai-evidence']")].every((l) => l.classList.contains("kit-ai-link--dot")) && dash(el("ai-oracle-line")) === 0 && shown(el("ai-evidence-label")), { oracle, evidence: evid });
      // Route conditions legible: 12 px authored (18 px delivered), two centred lines under the cloud route.
      const nb = textBox(el("ai-note"));
      add(`${id}.route-conditions-legible`, shown(el("ai-note")) && nb[1] >= 296 && nb[1] + nb[3] <= 346 && near(nb[0] + nb[2] / 2, 935, 2) && parseFloat(css(el("ai-note"), "fontSize")) * sb().width / 1280 >= 18 - 0.01, { note: nb });
      // Stills after each node enters: what is fully shown, compared with the last frame (must only grow).
      const nodes = ["ai-device", "ai-rows", "ai-gate", "ai-stop", "ai-gateway", "ai-cloud", "ai-note", "ai-out-1", "ai-out-2", "ai-out-3", "ai-out-4", "ai-out-5", "ai-sug", "ai-oracle-in", "ai-evidence", "ai-human", "ai-weight"];
      const vis = (t) => { seek(t); return nodes.filter((n) => (n === "ai-stop" ? dash(el(n)) === 0 : shown(el(n)))); };
      const end = vis(B.end);
      let prev = [], grow = true;
      B.entries.forEach((t) => { const v = vis(t + 0.95); stills.push({ scene: id, t: r1((t + 0.95) * 100) / 100, shown: v, missingAtEnd: v.filter((n) => !end.includes(n)) }); if (!prev.every((n) => v.includes(n))) grow = false; prev = v; });
      add(`${id}.stills-grow-to-last-frame`, grow && end.length === nodes.length && stills.filter((s) => s.scene === id).every((s) => s.missingAtEnd.length === 0), { end });
    }

    // ---------------------------------------------------------------- GAP-STG-H-future, H-142-H-143
    if (E.future) {
      const el = (s) => q(`#${P}${s}`);
      seek(E.future.labelAt);
      const card = el("aif-card"), cb = authored(card);
      const drawn = (p) => { const m = p.getAttribute("mask"); const r = m ? document.querySelector(`${m.slice(4, -1)} path`) : p; return !!r && dash(r) < 360; };
      const linkPts = all(".kit-ai-svg path").filter((p) => !p.closest("mask") && drawn(p) && op(p) > 0.5).flatMap((p) => pathPts(p, 1));
      const near16 = linkPts.filter((p) => distBox(p, cb) < 16);
      add(`${id}.future-card-detached-dashed`, shown(el("aif-later")) && el("aif-name").getBoundingClientRect().width === 0 && css(card, "borderTopStyle") === "dashed" && css(card, "borderTopWidth") === "2px"
        && css(card, "boxShadow") === "none" && Object.values(BOXES).every((b) => !hit(cb, b, 24)) && near16.length === 0 && document.querySelectorAll(`[data-kit-to*='aif'], [data-kit-from*='aif']`).length === 0
        && !card.classList.contains("kit-card"), { card: cb, nearLinkPoints: near16.length });
      const rb = textBox(el("aif-route"));
      add(`${id}.current-route-held-with-v1-label`, shown(el("aif-route")) && font(el("aif-route")) === "IBM Plex Mono 500 14px" && ["ai-device", "ai-gate", "ai-gateway", "ai-cloud"].every((s) => shown(el(s)))
        && dash(el("ai-head-cloud")) === 0 && dash(el("ai-head-gateway")) === 0 && dash(el("ai-stop")) === 360 && dash(el("ai-link-blocked")) === 360 && r1(gsap.getProperty(el("ai-leaf-1"), "scaleX") * 100) / 100 === 0.2 && !shown(el("ai-note")) && [1, 2, 3, 4, 5].every((i) => op(el(`ai-out-${i}`)) === 0)
        && !hit(rb, cb, 4) && Object.values(BOXES).every((b) => !hit(rb, b, 0)), { route: rb });
      seek(E.future.cardAt - 0.6 + 0.001);
      const at0 = { card: r1(op(card)), route: r1(op(el("aif-route"))) };
      seek(E.future.cardAt);
      add(`${id}.future-enters-then-label`, at0.card === 0 && at0.route === 0 && shown(card) && op(el("aif-route")) === 0, { at0 });
    }

    // ---------------------------------------------------------------- QA-only: authored states, reduced motion, guards, crop
    if (E.states) {
      const exp = [
        { device: 1, gate: 0, gateway: 0, human: 0, leaf: 1, stop: 360 },
        { device: 1, gate: 1, gateway: 0, human: 0, leaf: 1, stop: 0 },
        { device: 1, gate: 1, gateway: 1, human: 0, leaf: 0.2, stop: 0, note: 0 },
        { device: 1, gate: 1, gateway: 1, human: 1, leaf: 0.2, stop: 0, note: 1 },
      ];
      const got = E.states.prefixes.map((s, i) => {
        seek(E.states.at[i]);
        const e = (x) => q(`#${P}${s}${x}`);
        const v = { root: r1(op(e("ai"))), others: E.states.prefixes.filter((o) => o !== s).map((o) => r1(op(q(`#${P}${o}ai`)))), device: r1(op(e("ai-device"))), gate: r1(op(e("ai-gate"))), gateway: r1(op(e("ai-gateway"))), human: r1(op(e("ai-human"))),
          leaf: r1(gsap.getProperty(e("ai-leaf-1"), "scaleX") * 100) / 100, stop: dash(e("ai-stop")), note: r1(op(e("ai-note"))) };
        return { v, ok: v.root === 1 && v.others.every((o) => o === 0) && Object.entries(exp[i]).every(([k, x]) => v[k] === x) };
      });
      add(`${id}.authored-states`, got.every((g) => g.ok), got);
    }
    if (E.reduced) {
      add(`${id}.reduced-no-motion`, kids.every((c) => c.duration() === 0), kids.map((c) => c.duration()).filter((d) => d > 0));
      if (E.reduced.fullAt) {
        seek(E.reduced.fullAt);
        const e = (x) => q(`#${P}a-${x}`);
        const v = ["ai-device", "ai-gateway", "ai-note", "ai-out-3", "ai-human", "ai-weight", "ai-evidence"].every((s) => shown(e(s))) && dash(e("ai-head-review")) === 0;
        seek(E.reduced.futureAt);
        const f = shown(q(`#${P}b-aif-card`)) && shown(q(`#${P}b-aif-route`)) && op(q(`#${P}a-ai`)) === 0;
        add(`${id}.reduced-end-states`, v && f, { full: v, future: f });
      }
    }
    if (E.apiErrors) {
      const errs = S.errors || [];
      const rows = E.apiErrors.map(([label, re], i) => ({ label, ok: new RegExp(re).test(errs[i] || ""), got: errs[i] }));
      add(`${id}.api-refuses-untruthful-frames`, errs.length === E.apiErrors.length && rows.every((r) => r.ok), rows.filter((r) => !r.ok).concat([{ count: errs.length }]));
    }
    if (E.crop) {
      seek(E.crop.at);
      const nb = textBox(q(`#${P}ai-note`)), px = parseFloat(css(q(`#${P}ai-note`), "fontSize")) * E.crop.scale * sb().width / 1280;
      add(`${id}.route-conditions-legible-in-crop`, near(gsap.getProperty(world, "scale"), E.crop.scale, 0.001) && inside(nb, [0, 0, 1280, 630]) && !hit(nb, STRIP) && px >= 25,
        { note: nb, deliveredPx: r1(px) });
    }

    // ---------------------------------------------------------------- L-042 custody, L-045 private vs shared
    if (E.custody) {
      seek(E.custody.at);
      const g2 = q(`#${P}aic`), el = (s) => q(`#${P}${s}`);
      const bx = (s) => (s === "aic-org" ? authored(el(s)) : authored(el(s)));
      const links = linkCheck(g2, (l) => bx(l.getAttribute("data-kit-from")), (l) => bx(l.getAttribute("data-kit-to")));
      const texts = all(".kit-ai-label").map((t) => textRects(t)).flat();
      const crossing = all(".kit-ai-svg path").flatMap((p) => pathPts(p, 0.5)).filter((pt) => texts.some((r) => inBox(pt, r, 1)));
      add(`${id}.custody-routes`, links.length === 3 && links.every((l) => l.start <= 2.5 && l.end <= 2.5) && all(".kit-dg-draw").every((d) => dash(d) === 0) && crossing.length === 0
        && nearBox(bx("aic-device"), [140, 250, 340, 100]) && nearBox(bx("aic-cloud"), [760, 250, 400, 100]) && nearBox(bx("aic-contrib"), [760, 440, 260, 60])
        && ["aic-device-label", "aic-cloud-label", "aic-contrib-label"].every((s) => shown(el(s)) && inside(textBox(el(s)), authored(el(s.replace("-label", ""))))), { links, crossing: crossing.length });
      seek(0.3);
      add(`${id}.custody-lines-drawing-at-0.3`, all(".kit-dg-draw").some((d) => dash(d) > 0) && shown(el("aic-cloud-label")), null);
    }
    if (E.split) {
      const el = (s) => q(`#${P}${s}`);
      seek(0);
      const a0 = [authored(el("aips-private")), authored(el("aips-shared"))];
      seek(E.split.at);
      const a1 = [authored(el("aips-private")), authored(el("aips-shared"))], rule = authored(el("aips-rule"));
      add(`${id}.split-apart-rule-static`, nearBox(a1[0], [260, 316, 250, 88]) && nearBox(a1[1], [770, 316, 250, 88]) && near(a0[0][0], 300) && near(a0[1][0], 730)
        && nearBox(rule, [640, 210, 1, 300]) && !targets.includes(el("aips-rule")) && !hit(a0[0], rule, 0) && !hit(a0[1], rule, 0) && shown(el("aips-private-label")) && shown(el("aips-shared-label")),
        { start: a0, end: a1, rule });
    }
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out, reading, stills };
}
