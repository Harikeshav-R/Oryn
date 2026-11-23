/* KIT-05a diagrams DOM QA (STG-06, STG-07, GAP-STG-H-mismatch / -stat / -sources). Evaluate as a function in the diagrams
   harness composition page (http://localhost:<port>/api/projects/harness-diagrams-hackathon/preview) at a 1920x1080
   viewport. Returns { ok, checks: [{id, ok, detail}], reading: [...] }. The preview mounts scenes lazily around the
   playhead, so each scene is reached with the runtime seek first. Read-only apart from seeking. Reload afterwards. */
async () => {
  const out = [];
  const reading = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30;
  const r1 = (n) => Math.round(n * 10) / 10;
  const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol;
  const nearBox = (a, b, tol = 0.6) => a.every((v, i) => near(v, b[i], tol));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitDgHarness || {};
  const CYAN = "rgb(47, 216, 255)";
  const TRACE = "rgb(110, 110, 104)";
  const STRIP = [128, 630, 1024, 58];
  const URL = "https://payablesplace.ardentpartners.com/2026/10/this-webinar-reveals-the-numbers-behind-smarter-faster-ap/";
  const SOURCE = "Ardent Partners · Payables Place · 2026";
  const MCK = "McKinsey Global Institute, 2012: about 19% of interaction workers' workweek spent searching for and gathering information";
  // Lines whose storyboard window is shorter than 0.3 s per word (reported, not failed): H-025 source, H-138 card.
  const LIMITED = [MCK, "19.9% of invoices require manual exception handling", SOURCE + "@hk-exception"];
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 60 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  await document.fonts.ready;

  const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  const need = ["IBM Plex Mono 500", "IBM Plex Mono 600", "Space Grotesk 500", "Space Grotesk 700"];
  add("fonts.real-faces-loaded", need.every((n) => loaded.includes(n)), { need, loaded: [...new Set(loaded)] });
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);
  add("composition.no-guides", !/ACTION SAFE|TITLE SAFE/.test([...document.querySelectorAll("[data-composition-id]")].map((e) => e.innerHTML).join("")), null);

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
    const authored = (el) => { const s = sb(), k = 1280 / s.width, r = el.getBoundingClientRect(); return [r1((r.left - s.left) * k), r1((r.top - s.top) * k), r1(r.width * k), r1(r.height * k)]; };
    const hit = (a, b, pad = 0) => a[0] < b[0] + b[2] + pad && b[0] < a[0] + a[2] + pad && a[1] < b[1] + b[3] + pad && b[1] < a[1] + a[3] + pad;
    const inside = (a, b, tol = 0.6) => a[0] >= b[0] - tol && a[1] >= b[1] - tol && a[0] + a[2] <= b[0] + b[2] + tol && a[1] + a[3] <= b[1] + b[3] + tol;
    const op = (el) => { let o = 1; for (let e = el; e && e !== stage; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity); return o; };
    const shown = (el) => !!el && el.getBoundingClientRect().width > 0 && op(el) > 0.99;
    const all = (sel) => [...stage.querySelectorAll(sel)];
    const dash = (el) => parseFloat(getComputedStyle(el).strokeDashoffset);
    const css = (el, p) => getComputedStyle(el)[p];
    const font = (el) => { const c = getComputedStyle(el); return `${c.fontFamily.replace(/"/g, "").split(",")[0]} ${c.fontWeight} ${c.fontSize}`; };
    const center = (b) => [b[0] + b[2] / 2, b[1] + b[3] / 2];

    // Timeline contract: one paused finite timeline; tweens never touch a .clip or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration + 1e-6 && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || !t.classList.contains("clip")) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    // Per-frame invariants on the linear pass (no cyan, text clear of the subtitle band), the state string for
    // determinism and per-line reading windows.
    const watch = [...new Set(targets.concat(all(".kit-dg-draw, .kq-marker, .kit-dg")))];
    const state = () => watch.map((t) => { const cs = getComputedStyle(t); return [cs.opacity, cs.transform, cs.strokeDashoffset].join("|"); }).join(";");
    const lineSel = ".kit-role-id, .kit-stat-num, .kit-stat-unit, .kit-stat-caption, .kit-dg-source, .kit-why-text, .kit-inv-text, .kit-fail-tag, .kit-fail-label, .kit-fail-status, .kit-sheet-supplier, .kit-sheet-fee-label, .kit-statx-head, .kit-fs-row";
    const lines = all(lineSel);
    const runs = new Map(lines.map((l) => [l, { cur: 0, best: 0 }]));
    const bad = { cyan: [], strip: [] };
    const linear = [];
    for (let f = 0; f <= last; f++) {
      seek(f / FPS);
      linear.push(state());
      const cyanEls = all("*").filter((el) => { const cs = getComputedStyle(el); return [cs.fill, cs.stroke, cs.color, cs.backgroundColor, cs.borderTopColor].includes(CYAN) && op(el) > 0.01; });
      if (cyanEls.length) bad.cyan.push({ f, els: cyanEls.map((e) => e.id || e.className.baseVal || e.className) });
      for (const l of lines) {
        const r = runs.get(l), vis = shown(l);
        r.cur = vis ? r.cur + 1 : 0; r.best = Math.max(r.best, r.cur);
        if ((f % 2 === 0 || f === last) && op(l) > 0.01 && l.getBoundingClientRect().width > 0 && hit(authored(l), STRIP)) bad.strip.push({ f, el: l.id || l.textContent, box: authored(l) });
      }
    }
    let rev = 0, rnd = 0, seed = 20261122;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    for (let i = 0; i < 300; i++) { seed = (seed * 1103515245 + 12345) % 2147483648; const f = seed % (last + 1); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, watched: watch.length, reverseMismatch: rev, randomMismatch: rnd });
    add(`${id}.no-cyan`, bad.cyan.length === 0, bad.cyan.slice(0, 4));
    add(`${id}.text-clear-of-subtitle-band`, bad.strip.length === 0, bad.strip.slice(0, 6));
    if (!S.qaOnly) {
      const rows = lines.filter((l) => runs.get(l).best > 0).map((l) => {
        const text = l.textContent.trim(), words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
        const hold = runs.get(l).best / FPS, needS = Math.round(0.3 * words * 100) / 100;
        const limited = LIMITED.includes(text) || LIMITED.includes(`${text}@${id}`);
        return { scene: id, text, words, hold: Math.round(hold * 100) / 100, need: needS, ok: hold + 1e-6 >= needS, limited };
      });
      reading.push(...rows);
      add(`${id}.settled-lines-readable`, rows.every((r) => r.ok || r.limited), rows.filter((r) => !r.ok));
    }

    // Only stage cards carry the 6 px hard shadow; fields, slips, sheets, path boxes and evidence frames stay flat.
    seek(Math.min(S.duration - 1 / FPS, 1.0));
    const shadowed = all("*").filter((el) => /6px 6px 0px/.test(css(el, "boxShadow")));
    add(`${id}.shadow-only-on-stage-cards`, shadowed.every((el) => el.classList.contains("kit-card")) && all(".kit-fail-field, .kit-slip, .kit-sheet, .kit-fp-box, .kit-dg-hatch").every((el) => css(el, "boxShadow") === "none"), shadowed.filter((el) => !el.classList.contains("kit-card")).map((el) => el.id));

    // ---------------------------------------------------------------- STG-06 roles
    if (E.roles) {
      seek(E.roles.settledAt);
      const c1 = q(`#${P}role-1`), c2 = q(`#${P}role-2`), n1 = q(`#${P}role-1-id`), n2 = q(`#${P}role-2-id`);
      const slips = [1, 2, 3].map((i) => q(`#${P}slip-${i}`));
      const name = n1.querySelector(".kit-role-name"), title = n1.querySelector(".kit-role-title");
      add(`${id}.roles-exact-and-placed`, n1.textContent === "Priya Nair · AP Specialist" && n2.textContent === "Marcus Webb · AP Manager"
        && nearBox(authored(c1), [180, 220, 300, 160]) && nearBox(authored(c2), [810, 220, 300, 160]) && inside(authored(n1), authored(c1)) && inside(authored(n2), authored(c2))
        && font(name) === "Space Grotesk 700 24px" && font(title) === "IBM Plex Mono 500 13px" && slips.every((s) => { const b = authored(s); return b[0] > 480 && b[0] + b[2] < 810 && b[1] >= 220 && b[1] + b[3] <= 380 && shown(s); }),
        { c1: authored(c1), c2: authored(c2), name: font(name), title: font(title), slips: slips.map(authored) });
    }

    // ---------------------------------------------------------------- STG-06 cost / time card
    if (E.stat) {
      const card = q(`#${P}stat`), num = q(`#${P}stat-num`), unit = q(`#${P}stat-unit`), dur = q(`#${P}stat-dur`), src = q(`#${P}stat-source`);
      const cap = q(`#${P}stat-caption`), rule = q(`#${P}stat-rule`), col2 = q(`#${P}stat-col-2`), cost = q(`#${P}stat-cost`);
      seek(E.stat.aloneAt);
      const a = { num: authored(num), src: authored(src), col2: r1(op(col2)), rule: r1(op(rule)), cap: r1(op(cap)) };
      add(`${id}.stat-cost-alone`, num.textContent === "$9.90" && unit.textContent === "/ invoice" && cost.textContent === "$9.90 / invoice" && shown(num) && shown(unit) && shown(src)
        && a.col2 === 0 && a.rule === 0 && a.cap === 0 && near(a.num[3], 62 * 64 / 56, 0.8) && near(center(a.num)[0], 640, 2), a);
      seek(E.stat.bothAt);
      const b = { card: authored(card), num: authored(num), dur: authored(dur), src: authored(src), cap: authored(cap), rule: authored(rule) };
      add(`${id}.stat-two-equal-columns`, nearBox(b.card, [280, 180, 720, 330]) && near(b.num[3], 62, 0.6) && near(center(b.num)[0], 461, 2) && near(center(b.dur)[0], 819, 2)
        && near(b.rule[0], 639, 1) && dur.textContent === "11.6 days" && font(num) === "Space Grotesk 700 56px" && font(dur) === "Space Grotesk 700 56px"
        && inside(b.num, [282, 182, 358, 326]) && inside(b.dur, [640, 182, 358, 326]) && shown(dur) && shown(cap) && shown(num) && shown(unit), b);
      add(`${id}.stat-source-legible-inset-24`, src.textContent === SOURCE && near(b.src[0], 304) && near(b.src[1] + b.src[3], 486) && parseFloat(css(src, "fontSize")) >= 11
        && /IBM Plex Mono/.test(css(src, "fontFamily")) && card.getAttribute("data-kit-source-url") === URL && cap.textContent === "Average processing cost and time per invoice"
        && !hit(b.cap, b.src) && b.cap[1] + b.cap[3] <= b.src[1], { src: b.src, cap: b.cap, font: font(src) });
      add(`${id}.stat-not-attributed-to-oryn`, !/\bOryn\b/.test(card.textContent) && /2026/.test(src.textContent), null);
    }

    // ---------------------------------------------------------------- STG-07 click vs result, mismatch
    if (E.failure) {
      const F = E.failure;
      const fc = q(`#${P}fc`), left = q(`#${P}fc-left`), right = q(`#${P}fc-right`), fm = q(`#${P}fm`);
      const checks = [1, 2, 3].map((i) => q(`#${P}fc-check-${i}`));
      const resultSide = (t) => t.closest && (t.closest(".kit-fc-right") || t.closest(".kit-fm-result") || t.closest(".kit-fc-result"));
      const rightState = () => [...right.querySelectorAll("*")].concat([right]).map((e) => [css(e, "opacity"), css(e, "transform"), e.getBoundingClientRect().width].join("|")).join(";");
      seek(F.checkWindow[0] + 0.15); const mid = rightState();
      seek(F.clickAt); const settled = rightState();
      add(`${id}.result-side-never-animated-by-checks`, targets.every((t) => !resultSide(t)) && mid === settled, { midEqualsSettled: mid === settled });
      const L = authored(left), R = authored(right);
      const res = q(`#${P}fc-result`);
      const bars = [q(`#${P}fc-bar-1`), q(`#${P}fc-bar-2`)].map(authored);
      add(`${id}.click-check-separate-from-result`, nearBox(L, [130, 180, 430, 320]) && nearBox(R, [720, 180, 430, 320]) && L[0] + L[2] + 6 < R[0]
        && checks.every((c) => dash(c) === 0 && inside(authored(c), L)) && fc.querySelectorAll(".kit-fc-right .kit-dg-check").length === 0
        && q(`#${P}fc-click`).textContent === "Clicks complete" && inside(authored(q(`#${P}fc-click`)), L) && shown(q(`#${P}fc-tag`)) && q(`#${P}fc-tag`).textContent === "Illustrative comparison"
        && res.textContent === "Result not verified" && shown(res) && inside(authored(res), R) && !!res.querySelector(".kit-dg-q") && Math.abs(bars[0][2] - bars[1][2]) >= 40,
        { L, R, bars, checks: checks.map(dash) });
      seek(F.mismatchAt);
      const segs = [q(`#${P}fm-link-1`), q(`#${P}fm-link-2`)];
      const svgBox = authored(q(`#${P}fm-link`));
      const segX = segs.map((s) => { const bb = s.getBBox(); return [svgBox[0] + bb.x, svgBox[0] + bb.x + bb.width]; });
      const fmRes = q(`#${P}fm-result`), visRes = [...fmRes.children].filter((c) => c.getBoundingClientRect().width > 0).map(authored);
      const resBox = [Math.min(...visRes.map((b) => b[0])), visRes[0][1], Math.max(...visRes.map((b) => b[0] + b[2])) - Math.min(...visRes.map((b) => b[0])), visRes[0][3]];
      add(`${id}.mismatch-abstract-broken-neutral`, r1(op(fc)) === 0 && r1(op(fm)) === 1 && near(segX[0][0], 570) && near(segX[0][1], 628) && near(segX[1][0], 652) && near(segX[1][1], 710)
        && segs.every((s) => css(s, "stroke") === TRACE) && near(svgBox[1] + 12, 302) && parseFloat(css(q(`#${P}fm-bar-1`), "width")) - parseFloat(css(q(`#${P}fm-bar-2`), "width")) >= 100
        && !/[0-9$]/.test(fm.innerText) && fmRes.innerText.trim() === "Result not verified" && near(center(resBox)[0], 640, 2) && resBox[1] >= 506,
        { segX, svgBox, resBox, text: fmRes.innerText.trim() });
      seek(F.settledAt);
      add(`${id}.connector-drawn-camera-1.1`, segs.every((s) => dash(s) === 0) && near(gsap.getProperty(world, "scale"), 1.1, 0.001), { dash: segs.map(dash), scale: gsap.getProperty(world, "scale") });
    }

    // ---------------------------------------------------------------- STG-07 Kestrel sheets and idle path
    if (E.doc) {
      seek(0.5);
      const v1 = q(`#${P}doc-v1`), v2 = q(`#${P}doc-v2`);
      const before = { v2: r1(op(v2)), marker: r1(op(q(`#${P}kq-wipe`))) };
      seek(E.doc.settledAt);
      const fee = authored(q(`#${P}doc-fee`)), sub = authored(q(`#${P}doc-subtotal`)), tot = authored(q(`#${P}doc-total`)), V2 = authored(v2);
      const texts = [...q(`#${P}doc`).querySelectorAll("p")].map((p) => p.textContent);
      add(`${id}.doc-static-states-and-fee`, before.v2 === 0 && before.marker === 1 && shown(v1) && shown(v2) && nearBox(authored(v1), [300, 155, 330, 440]) && nearBox(V2, [600, 130, 360, 460])
        && JSON.stringify(texts) === JSON.stringify(["Kestrel Components", "Kestrel Components", "Handling fee $38.50"]) && dash(q(`#${P}doc-fee-rect`)) === 0
        && inside(fee, V2) && fee[1] >= sub[1] + sub[3] && fee[1] - (sub[1] + sub[3]) <= 20 && tot[1] >= fee[1] + fee[3] && css(q(`#${P}doc-fee-rect`), "stroke") === "rgb(10, 10, 10)",
        { before, fee, sub, tot, texts });
    }
    if (E.path) {
      const pth = E.path;
      seek(pth.settledAt);
      const reveal = q(`#${P}fp-reveal`), res = q(`#${P}fp-result`), doc = q(`#${P}doc`), link = q(`#${P}fp-link`);
      const fpEnds = kids.filter((c) => c.targets().some((t) => t.closest && t.closest(`#${P}fp`))).map((c) => c.startTime() + c.duration());
      const revealEnd = Math.max(...kids.filter((c) => c.targets().includes(reveal)).map((c) => c.startTime() + c.duration()));
      add(`${id}.path-draws-then-stops-neutral`, dash(reveal) === 0 && near(revealEnd, pth.end, 1e-6) && Math.max(...fpEnds) <= pth.end + 0.2 + 1e-6 && css(link, "stroke") === TRACE
        && /H730M770/.test(link.getAttribute("d")) && res.textContent === "Result not verified" && shown(res) && !!res.querySelector(".kit-dg-q")
        && near(op(doc), 0.2, 0.01) && near(gsap.getProperty(doc, "scale"), 0.9, 0.001) && all(".kit-fp-box").length === 3,
        { revealEnd, lastFp: Math.max(...fpEnds), doc: r1(op(doc)), res: authored(res) });
    }

    // ---------------------------------------------------------------- GAP-STG-H-sources and H-026
    if (E.why) {
      seek(E.why.at);
      const mck = q(`#${P}why-src-1`), gar = q(`#${P}why-src-2`), card = q(`#${P}why`), crops = [1, 2, 3].map((i) => q(`#${P}crop-${i}`));
      const mr = document.createRange(); mr.selectNodeContents(mck); const tr = mr.getBoundingClientRect(), s0 = sb(), k0 = 1280 / s0.width;
      const mb = [r1((tr.left - s0.left) * k0), r1((tr.top - s0.top) * k0), r1(tr.width * k0), r1(tr.height * k0)], moved = crops.map((c) => r1(Math.hypot(gsap.getProperty(c, "x"), gsap.getProperty(c, "y"))));
      add(`${id}.sources-verified-scoped-readable`, q(`#${P}why-text`).textContent === "Why?" && shown(card) && mck.textContent === MCK && shown(mck) && gar.getBoundingClientRect().width === 0
        && q(`#${P}why-group`).getAttribute("data-kit-gartner") === "off" && parseFloat(css(mck, "fontSize")) >= 11 && /IBM Plex Mono/.test(css(mck, "fontFamily"))
        && mb[0] >= 64 && mb[0] + mb[2] <= 1216 && mb[1] + mb[3] <= 630 && !hit(mb, authored(card), 4) && crops.every((c) => !hit(mb, authored(c), 4)) && moved.every((m) => near(m, 30, 0.2)),
        { mck: mb, moved, gartnerShown: gar.getBoundingClientRect().width > 0 });
    }
    if (E.investigation) {
      seek(E.investigation.at);
      const g2 = q(`#${P}inv-group`), txt = q(`#${P}inv-text`);
      add(`${id}.investigation-unresolved`, r1(op(q(`#${P}why-group`))) === 0 && r1(op(g2)) === 1 && q(`#${P}inv-role-id`).textContent === "Priya Nair · AP Specialist"
        && txt.textContent === "Investigation required" && font(txt) === "Space Grotesk 700 22px" && shown(g2.querySelector(".kit-dg-q")) && all(".kit-dg-check").every((c) => op(c) < 0.01)
        && [1, 2, 3].every((i) => near(op(q(`#${P}crop-${i}`)), 0.15, 0.01)), { crops: [1, 2, 3].map((i) => r1(op(q(`#${P}crop-${i}`)) * 100) / 100) });
    }

    // ---------------------------------------------------------------- QA-only variants, reduced motion, guards
    if (E.variants) {
      const V = E.variants;
      seek(V.a);
      const aR = q(`#${P}a-fc-right`);
      const evFrame = css(aR, "boxShadow") === "none" && css(aR, "borderTopWidth") === "1px" && css(aR, "backgroundColor") === "rgba(0, 0, 0, 0)" && shown(aR) && aR.innerText.trim() === "";
      add(`${id}.h012-check-and-empty-evidence`, dash(q(`#${P}a-fc-check-0`)) === 0 && shown(q(`#${P}a-fc-click`)) && q(`#${P}a-fc-click`).textContent === "Clicks complete" && evFrame, { evFrame });
      seek(V.b);
      add(`${id}.l017-click-completed`, shown(q(`#${P}b-fc-click-1`)) && q(`#${P}b-fc-click-1`).textContent === "Click completed" && q(`#${P}b-fc-click`).getBoundingClientRect().width === 0
        && dash(q(`#${P}b-fc-check-0`)) === 0 && q(`#${P}b-fc-right`).innerText.trim() === "", null);
      seek(V.c);
      const oc = q(`#${P}c-fc-outcome`);
      add(`${id}.l018-business-outcome-unverified`, shown(oc) && oc.textContent === "Business outcome: unverified" && !!oc.querySelector(".kit-dg-q") && shown(q(`#${P}c-fc-divider`))
        && css(q(`#${P}c-fc-right`), "boxShadow") === "none" && near(gsap.getProperty(q(`#${P}c-fc-right`), "x"), 0, 0.01), { box: authored(oc) });
      seek(V.d);
      const row = q(`#${P}d-fs-row`), hatch = row.querySelector(".kit-dg-hatch"), label = row.querySelector("span");
      add(`${id}.l022-unverified-hatch-beside-label`, shown(row) && label.textContent === "Unverified" && !hit(authored(hatch), authored(label)) && /repeating-linear-gradient/.test(css(hatch, "backgroundImage")), { hatch: authored(hatch), label: authored(label) });
      seek(V.e);
      const fld = q(`#${P}e-fm-field`), res = q(`#${P}e-fm-result`);
      add(`${id}.labelled-mismatch-variant`, shown(fld) && fld.textContent === "Amount mismatch" && shown(fld.querySelector(".kit-dg-ne")) && res.innerText.trim() === "Business result: mismatch"
        && shown(res.querySelector(".kit-fm-ne")) && res.querySelector(".kit-fm-q").getBoundingClientRect().width === 0, { result: res.innerText.trim() });
    }
    if (E.reduced) add(`${id}.reduced-no-motion`, kids.every((c) => c.duration() === 0), kids.map((c) => c.duration()).filter((d) => d > 0));
    if (E.apiErrors) {
      const want = [/amount or identifier/, /check sits only beside the click/, /mismatch or unverified/, /primary-source verification/, /McKinsey line/, /data-kit-source-url/, /source year/, /directly after the subtotal/, /frame grid/, /kitStatIn/];
      add(`${id}.api-refuses-untruthful-frames`, S.errors && S.errors.length === want.length && want.every((re, i) => re.test(S.errors[i] || "")), S.errors);
    }
    if (E.statx) {
      seek(E.statx.at);
      const card = q(`#${P}statx`), head = q(`#${P}statx-head`), src = q(`#${P}statx-source`), hb = authored(head), sbx = authored(src);
      add(`${id}.exception-stat-and-source-together`, head.textContent === "19.9% of invoices require manual exception handling" && src.textContent === SOURCE && shown(head) && shown(src)
        && font(head) === "Space Grotesk 700 32px" && hb[3] <= 2 * 38 + 1 && nearBox(authored(card), [280, 180, 720, 330]) && inside(hb, authored(card)) && near(sbx[0], 304) && near(sbx[1] + sbx[3], 486)
        && card.getAttribute("data-kit-source-url") === URL, { head: hb, src: sbx });
    }
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out, reading };
}
