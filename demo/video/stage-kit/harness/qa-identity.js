/* KIT-04 identity DOM QA (STG-02, STG-03, FX-05). Evaluate as a function in an identity harness composition page
   (http://localhost:<port>/api/projects/harness-identity-<cut>/preview). Returns { ok, checks: [{id, ok, detail}] }.
   The preview mounts scenes lazily around the playhead, so each scene is reached with the runtime seek first.
   Read-only apart from seeking. Reload afterwards. */
async () => {
  const out = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30;
  const r1 = (n) => Math.round(n * 10) / 10;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitIdHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const STRIP = [128, 630, 1024, 58];
  const NAMES = ["Observe", "Understand", "Review", "Publish", "Compile", "Simulate", "Authorize", "Execute", "Verify", "Diagnose", "Correct", "Repair", "Re-evaluate", "Release"];
  const PAIRS = ["Review · Publish", "Compile · Simulate", "Authorize · Execute", "Verify · Diagnose", "Correct · Repair", "Re-evaluate · Release"];
  const CHIPS = ["Supplier Invoice Reconciler", "Order Status Sync", "Support Exception Triage", "Policy Watcher", "Peer Fix Guide"];
  const CARDS = ["Suggested", "Owner approval", "Independent readback", "Human correction", "Bounded change", "Regression suite"];
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 60 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  await document.fonts.ready;

  const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  const need = ["IBM Plex Mono 400", "IBM Plex Mono 500", "IBM Plex Mono 600", "IBM Plex Mono 700", "Space Grotesk 700"];
  add("fonts.real-faces-loaded", need.every((n) => loaded.includes(n)), { need, loaded: [...new Set(loaded)] });
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);
  add("composition.no-guides", !/ACTION SAFE|TITLE SAFE/.test([...document.querySelectorAll("[data-composition-id]")].map((e) => e.innerHTML).join("")), null);

  for (const { id, start } of hosts) {
    const S = await mount(id, start + 0.5);
    add(`${id}.mounted`, !!S, { start });
    if (!S) continue;
    const P = S.prefix, tl = window.__timelines[id], E = S.expect || {};
    const q = (s) => document.querySelector(s);
    const stage = q(`#${P}stage`);
    const last = Math.round(S.duration * FPS) - 1;
    const seek = (t) => tl.seek(t, false);
    const sb = () => stage.getBoundingClientRect();
    const authored = (el) => { const s = sb(), k = 1280 / s.width, r = el.getBoundingClientRect(); return [r1((r.left - s.left) * k), r1((r.top - s.top) * k), r1(r.width * k), r1(r.height * k)]; };
    const hit = (a, b, pad = 0) => a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad;
    const inside = (a, b) => a[0] >= b[0] - 0.5 && a[1] >= b[1] - 0.5 && a[0] + a[2] <= b[0] + b[2] + 0.5 && a[1] + a[3] <= b[1] + b[3] + 0.5;
    const op = (el) => { let o = 1; for (let e = el; e && e !== stage; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
    const all = (sel) => [...stage.querySelectorAll(sel)];

    // Timeline contract: one paused finite timeline; tweens never touch a .clip or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || !t.classList.contains("clip")) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    // Per-frame invariants on the linear pass, and the state string for determinism.
    const watch = [...new Set(targets.concat(all(".kit-ring, .kit-wm-ring, .kit-node, .kit-node-arm, .kit-lc-node, .kit-lc-label, .kit-lc-pair, .kit-lc-ring, .kit-chip, .kit-chip-label, .kit-wm-ch, .kit-mc, .kq-marker")))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform, cs.strokeDasharray, cs.fill, cs.fontWeight, t.getAttribute("r"), t.getAttribute("cx"), t.getAttribute("cy"), t.getAttribute("data-kit-state"), t.getAttribute("transform")].join("|"); }).join(";");
    const rings = all(".kit-ring, .kit-wm-ring").filter((r) => !r.closest("[data-kit-closed]"));
    const closedRings = all("[data-kit-closed] .kit-ring, [data-kit-closed] .kit-wm-ring");
    const C = S.close && !S.close.reduced ? S.close : null;
    const closeWin = (ringId, t) => C && C.rings.includes(ringId) && t >= C.closeStart - 1e-6 && t <= (C.reopenEnd ?? S.duration) + 1e-6;
    const half = Math.asin(S.orbit.nodeR / S.orbit.nodeRing) * 180 / Math.PI;
    const arms = all(".kit-node-arm");
    const fromProgress = ((S.progress && S.progress.cyan) || []).map((c) => [c.name, c.from, c.to]);
    if (E.cyan) add(`${id}.executing-flag-matches-progress`, JSON.stringify(E.cyan) === JSON.stringify(fromProgress), { flag: E.cyan, progress: fromProgress });
    const cyanWin = E.cyan || fromProgress;
    const lcNodes = all(".kit-lc-node");
    const chips = all(".kit-chip");
    const textEls = all(".kit-lc-label, .kit-lc-pair, .kit-lc-heading, .kit-chip, .kit-mc, .kit-credit, .kit-wm-ch, .kit-lc-current");
    const bad = { gap: [], node: [], cyan: [], current: [], converge: [], strip: [] };
    let cyanFrames = 0;
    const linear = [];
    for (let f = 0; f <= last; f++) {
      const t = f / FPS;
      seek(t);
      linear.push(state());
      for (const r of rings) {
        const dash = parseFloat(getComputedStyle(r).strokeDasharray);
        if (dash > 328.01 && !closeWin(r.id, t)) bad.gap.push({ f, ring: r.id, dash });
      }
      for (const arm of arms) {
        const node = arm.querySelector(".kit-node");
        if (op(node) < 0.01) continue;
        const a = (((S.orbit.rest + gsap.getProperty(arm, "rotation")) % 360) + 360) % 360;
        if (a > S.orbit.gapStart - half && a < S.orbit.gapEnd + half) bad.node.push({ f, arm: arm.id, angle: r1(a) });
      }
      const cyanEls = all("*").filter((el) => { const cs = getComputedStyle(el); return [cs.fill, cs.stroke, cs.color, cs.backgroundColor, cs.borderTopColor].includes(CYAN) && op(el) > 0.01; });
      if (cyanEls.length) cyanFrames++;
      const wantCyan = cyanWin.filter(([, a, b]) => t >= a - 1e-6 && t < b - 1e-6).map(([n]) => n);
      const haveCyan = cyanEls.map((el) => el.classList.contains("kit-lc-node") && el.getAttribute("data-kit-state") === "executing" ? el.getAttribute("data-kit-step") : `!${el.id || el.className}`);
      if (cyanEls.length > 1 || JSON.stringify(haveCyan) !== JSON.stringify(wantCyan)) bad.cyan.push({ f, haveCyan, wantCyan });
      const cur = lcNodes.filter((n) => /current|executing/.test(n.getAttribute("data-kit-state")));
      if (cur.length > 1) bad.current.push({ f, cur: cur.map((n) => n.getAttribute("data-kit-step")) });
      if (E.chips && chips.some((c) => op(c.querySelector(".kit-chip-label")) > 0.01)) {
        const boxes = chips.map(authored);
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (op(chips[i]) > 0.01 && op(chips[j]) > 0.01 && hit(boxes[i], boxes[j])) bad.converge.push({ f, a: chips[i].id, b: chips[j].id });
      }
      if (f % 3 === 0 || f === last) {
        for (const el of textEls) if (op(el) > 0.01 && el.getBoundingClientRect().width > 0 && hit(authored(el), STRIP)) bad.strip.push({ f, el: el.id || el.textContent, box: authored(el) });
      }
    }
    let rev = 0, rnd = 0, seed = 20261122;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    for (let i = 0; i < 300; i++) { seed = (seed * 1103515245 + 12345) % 2147483648; const f = seed % (last + 1); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.gap-open-outside-verified-close`, bad.gap.length === 0, { rings: rings.map((r) => r.id), closeWindow: C ? [C.closeStart, C.reopenEnd] : null, bad: bad.gap.slice(0, 6) });
    if (arms.length) add(`${id}.node-never-in-gap`, bad.node.length === 0, bad.node.slice(0, 6));
    add(`${id}.cyan-only-executing-node`, bad.cyan.length === 0, { expected: cyanWin, cyanFrames, bad: bad.cyan.slice(0, 6) });
    if (E.noCyan) add(`${id}.no-cyan-anywhere`, cyanFrames === 0, { cyanFrames });
    if (lcNodes.length) add(`${id}.at-most-one-current`, bad.current.length === 0, bad.current.slice(0, 6));
    if (E.chips) add(`${id}.labels-gone-before-outlines-overlap`, bad.converge.length === 0, bad.converge.slice(0, 6));
    add(`${id}.text-clear-of-subtitle-strip`, bad.strip.length === 0, bad.strip.slice(0, 6));

    // FX-05 milestones: open at the close start, closed at +0.4 and through the hold, open again after the reopen.
    if (C) {
      const at = (t) => { seek(t); return C.rings.map((rid) => r1(parseFloat(getComputedStyle(q(`#${rid}`)).strokeDasharray))); };
      const m = { start: at(C.closeStart), mid: at(C.closeStart + 0.2), closed: at(C.closedAt), hold: at(C.holdEnd), end: C.reopenEnd ? at(Math.min(C.reopenEnd, S.duration - 1 / FPS)) : null };
      add(`${id}.ring-close-400-hold-400-reopen`, m.start.every((d) => d === 328) && m.mid.every((d) => d > 328 && d < 360) && m.closed.every((d) => d === 360) && m.hold.every((d) => d === 360)
        && (m.end === null || m.end.every((d) => d === 328)) && Math.abs(C.closedAt - C.closeStart - 0.4) < 1e-6 && Math.abs(C.holdEnd - C.closedAt - 0.4) < 1e-6 && (C.reopenEnd === null || (C.reopenEnd - C.holdEnd >= 0.299 && C.reopenEnd - C.holdEnd <= 0.401)),
        { event: C.event, window: [C.closeStart, C.closedAt, C.holdEnd, C.reopenEnd], dash: m });
    }
    if (S.reduced) add(`${id}.reduced-close-adds-nothing`, S.reduced.reduced === true && S.reduced.closeStart === null, S.reduced);
    if (E.reduced) add(`${id}.reduced-no-motion`, kids.every((c) => c.duration() === 0), kids.map((c) => c.duration()).filter((d) => d > 0));
    if (E.staticClosed) {
      add(`${id}.static-closed-variant-qa-only`, S.qaOnly && closedRings.length > 0 && closedRings.every((r) => parseFloat(getComputedStyle(r).strokeDasharray) === 360), closedRings.map((r) => r.id));
    } else add(`${id}.no-static-closed-variant`, closedRings.length === 0, closedRings.map((r) => r.id));
    if (E.apiErrors) {
      const want = [/submission alone/, /event must be/, /event must be/, /3\/3/, /after the readback is visible/, /frame grid/, /only continues/, /crosses the open gap/, /clockwise only/];
      add(`${id}.api-refuses-unverified-and-gap`, S.errors && want.every((re, i) => re.test(S.errors[i] || "")), S.errors);
    }

    // STG-02 wordmark: the bound text, letters in order, the O is the original open ring (glyph transparent).
    if (E.wordmark) {
      seek(S.duration - 1 / FPS);
      const wm = q(`#${P}wm`), cells = [...wm.querySelectorAll(".kit-wm-ch")], o = cells[0], ring = o.querySelector(".kit-wm-ring");
      const xs = cells.map((c) => authored(c)[0]);
      const cs = getComputedStyle(wm);
      const word = cells.map((c) => c.getAttribute("data-kit-letter") || c.textContent).join("");
      add(`${id}.wordmark-open-o`, word === E.wordmark && q(`#${P}wordmark`).textContent === E.wordmark && o.textContent === "" && o.getAttribute("data-kit-letter") === "O"
        && !!ring && parseFloat(getComputedStyle(ring).strokeDasharray) === 328 && getComputedStyle(ring).strokeDashoffset === "44px" && xs.every((x, i) => i === 0 || x > xs[i - 1])
        && cs.fontFamily.includes("Space Grotesk") && cs.fontWeight === "700" && document.fonts.check('700 80px "Space Grotesk"') && getComputedStyle(cells[1]).fontSynthesisWeight === "none",
        { text: word, xs, box: authored(wm.querySelector(".kit-wm-row")) });
    }
    if (E.credit) add(`${id}.credit-copy`, E.credit.every((c, i) => q(`#${P}credit-${i + 1}`).textContent === c), E.credit);

    // STG-02 chips: exact names, settled geometry clear of each other and of the mark, label fits, stage shadow.
    if (E.chips) {
      seek(E.settledAt);
      const orbit = authored(q(`#${P}orbit`));
      const rows = chips.map((c) => { const a = authored(c), l = c.querySelector(".kit-chip-label"), cs = getComputedStyle(c); return { id: c.id, text: l.textContent, box: a, fits: l.scrollWidth <= l.clientWidth + 0.5 && authored(l)[2] <= a[2] - 32, shadow: cs.boxShadow, op: r1(op(c)) }; });
      const clear = rows.every((r, i) => rows.every((s, j) => i === j || !hit(r.box, s.box, 8)) && !hit(r.box, orbit));
      add(`${id}.chips-exact-and-clear`, JSON.stringify(rows.map((r) => r.text)) === JSON.stringify(CHIPS) && clear && rows.every((r) => r.fits && /6px 6px 0px/.test(r.shadow) && r.op === 1 && r.box[1] >= 180 && r.box[1] + r.box[3] <= 460),
        { rows, orbit });
      seek(S.duration - 1 / FPS);
      add(`${id}.chips-gone-after-converge`, chips.every((c) => op(c) < 0.01), chips.map((c) => r1(op(c))));
    }
    if (E.traceContinuity) {
      const r = q(`#${P}ring-1`), seq = [];
      for (let f = 0; f <= 60; f++) { seek(f / FPS); seq.push(parseFloat(getComputedStyle(r).strokeDasharray)); }
      add(`${id}.trace-no-restart-across-cut`, seq.every((d, i) => i === 0 || d >= seq[i - 1] - 1e-6) && Math.abs(seq[30] - 0.45 * 328) < 0.2 && seq[60] === 328, { at0: seq[0], at30: seq[30], at60: seq[60] });
    }

    // STG-03 lifecycle: fourteen names in exact clockwise order at exact spacing, labels and pairs exact, final label set,
    // labels clear of each other, the ring, the strip and the action-safe box; microcards exact and clear.
    if (E.lifecycle) {
      const lc = q(`#${P}lc`);
      const nodes = [...lc.querySelectorAll(".kit-lc-node")];
      const ang = nodes.map((n) => { const x = +n.getAttribute("cx") - 640, y = +n.getAttribute("cy") - 330; return (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; });
      const steps = ang.map((a, i) => ((ang[(i + 1) % 14] - a) + 360) % 360);
      add(`${id}.lifecycle-fourteen-in-order`, JSON.stringify(nodes.map((n) => n.getAttribute("data-kit-step"))) === JSON.stringify(NAMES)
        && steps.every((s) => Math.abs(s - 360 / 14) < 0.01) && nodes.every((n) => Math.abs(Math.hypot(+n.getAttribute("cx") - 640, +n.getAttribute("cy") - 330) - 230) < 0.01)
        && JSON.stringify([...lc.querySelectorAll(".kit-lc-label")].map((l) => l.textContent)) === JSON.stringify(NAMES)
        && JSON.stringify([...lc.querySelectorAll(".kit-lc-pair")].map((l) => l.textContent)) === JSON.stringify(PAIRS)
        && q(`#${P}lc-heading`).textContent === "CLOSED LIFECYCLE",
        { first: r1(ang[0]), spacing: r1(steps[0] * 1000) / 1000 });
      seek(E.lifecycle.finalAt);
      const vis = [...lc.querySelectorAll(".kit-lc-label, .kit-lc-pair")].filter((l) => op(l) > 0.99).map((l) => l.textContent);
      const want = E.lifecycle.finalMode === "single" ? NAMES : ["Observe", "Understand", ...PAIRS];
      const boxes = [...lc.querySelectorAll(E.lifecycle.finalMode === "single" ? ".kit-lc-label" : ".kit-lc-pair")].map((l) => ({ t: l.textContent, b: authored(l) }));
      const ringGap = (b) => { let mn = 1e9; for (let s = 0; s <= 1.0001; s += 0.05) for (const [x, y] of [[b[0] + s * b[2], b[1]], [b[0] + s * b[2], b[1] + b[3]], [b[0], b[1] + s * b[3]], [b[0] + b[2], b[1] + s * b[3]]]) mn = Math.min(mn, Math.abs(Math.hypot(x - 640, y - 330) - 230)); return mn; };
      const okBoxes = boxes.every((x, i) => boxes.every((y, j) => i === j || !hit(x.b, y.b, 2)) && ringGap(x.b) > 9 && inside(x.b, [64, 36, 1152, 594]));
      add(`${id}.lifecycle-final-labels`, JSON.stringify(vis.slice().sort()) === JSON.stringify(want.slice().sort()) && okBoxes && op(q(`#${P}lc-ring`)) > 0.99 && parseFloat(getComputedStyle(q(`#${P}lc-ring`)).strokeDasharray) === 360,
        { visible: vis.length, boxes: boxes.map((x) => [x.t, x.b, r1(ringGap(x.b))]) });
      const labelEls = [...lc.querySelectorAll(".kit-lc-label")];
      add(`${id}.lifecycle-labels-real-faces`, labelEls.every((l) => getComputedStyle(l).fontFamily.includes("IBM Plex Mono") && ["500", "700"].includes(getComputedStyle(l).fontWeight) && getComputedStyle(l).fontSynthesisWeight === "none"), null);
      add(`${id}.review-authorize-execute-verify-distinct`, ["Review", "Authorize", "Execute", "Verify"].every((n) => nodes.filter((x) => x.getAttribute("data-kit-step") === n).length === 1 && labelEls.filter((x) => x.textContent === n).length === 1)
        && new Set(["Review", "Authorize", "Execute", "Verify"].map((n) => nodes.find((x) => x.getAttribute("data-kit-step") === n).getAttribute("cx") + "," + nodes.find((x) => x.getAttribute("data-kit-step") === n).getAttribute("cy"))).size === 4, null);
      if (E.microcards) {
        const cards = all(".kit-mc");
        const cb = cards.map((c) => ({ t: c.textContent, b: authored(c), op: r1(op(c)) }));
        const labelsAll = [...lc.querySelectorAll(".kit-lc-label, .kit-lc-pair")].map(authored);
        add(`${id}.microcards-exact-and-clear`, JSON.stringify(cb.map((c) => c.t)) === JSON.stringify(CARDS) && cb.every((c) => c.op === 1 && labelsAll.every((l) => !hit(c.b, l, 4)) && ringGap(c.b) > 12 && inside([c.b[0], c.b[1], c.b[2] + 6, c.b[3] + 6], [64, 36, 1152, 594])), cb);
      }
    }
    if (E.overlay) {
      seek(0.5);
      const lc = q(`#${P}lco`), nodes = [...lc.querySelectorAll(".kit-lc-node")];
      const states = nodes.map((n) => n.getAttribute("data-kit-state"));
      const idx = NAMES.indexOf(E.overlay);
      add(`${id}.overlay-current-step`, q(`#${P}lco-current`).textContent === E.overlay && nodes.length === 14
        && states.every((s, i) => (i === idx ? /current|executing/.test(s) : s === "neutral")) && inside(authored(q(`#${P}lco-current`)), [930, 100, 260, 260]),
        { label: q(`#${P}lco-current`).textContent, states });
      seek(S.duration - 1 / FPS);
      add(`${id}.overlay-cyan-extinguished-at-stop`, nodes.every((n) => n.getAttribute("data-kit-state") !== "executing"), nodes[idx].getAttribute("data-kit-state"));
    }
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out };
}
