/* KIT-03 type DOM QA (STG-04, STG-05, STG-16, FRT-06). Evaluate as a function in a type harness composition page
   (http://localhost:<port>/api/projects/harness-type-<cut>/preview). Returns { ok, checks: [{id, ok, detail}] }.
   The preview mounts scenes lazily around the playhead, so each scene is reached with the runtime seek first.
   Read-only apart from seeking and one detached probe host for the subtitle-fit test. Reload afterwards. */
async () => {
  const out = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const FPS = 30;
  const r1 = (n) => Math.round(n * 10) / 10;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const H = () => window.__kitTypeHarness || {};
  const hosts = [...document.querySelectorAll("[data-composition-id][data-start]")].filter((e) => e.getAttribute("data-composition-id") !== "main")
    .map((e) => ({ id: e.getAttribute("data-composition-id"), start: +e.getAttribute("data-start") }));
  const mount = async (id, t) => {
    window.__player.renderSeek(t);
    for (let i = 0; i < 50 && !(H()[id] && window.__timelines[id] && document.querySelector(`#${H()[id].prefix}stage`)); i++) await sleep(100);
    return H()[id];
  };
  await document.fonts.ready;

  // Fonts: real faces for every weight the kit renders; no synthesis anywhere in the type layer.
  const loaded = [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family.replace(/"/g, "")} ${f.weight}`);
  const need = ["IBM Plex Mono 400", "IBM Plex Mono 500", "IBM Plex Mono 600", "IBM Plex Mono 700", "Space Grotesk 700"];
  add("fonts.real-faces-loaded", need.every((n) => loaded.includes(n)), { need, loaded: [...new Set(loaded)] });
  const typeEls = [...document.querySelectorAll(".kit-k, .kit-lt, .kit-sub-cue")];
  add("fonts.no-synthesis", typeEls.length > 0 && typeEls.every((el) => getComputedStyle(el).fontSynthesisWeight === "none"), typeEls.length);
  add("network.no-remote", performance.getEntriesByType("resource").every((r) => r.name.startsWith(location.origin)), null);
  add("composition.no-guides-or-slate", !/ACTION SAFE|TITLE SAFE|\bslate\b|kit-slate/i.test([...document.querySelectorAll("[data-composition-id]")].map((e) => e.innerHTML).join("")), null);

  let fitFn = null;
  for (const { id, start } of hosts) {
    const S = await mount(id, start + 0.5);
    add(`${id}.mounted`, !!S, { start });
    if (!S) continue;
    fitFn = fitFn || S.fit;
    const P = S.prefix, tl = window.__timelines[id];
    const q = (s) => document.querySelector(s);
    const stage = q(`#${P}stage`);
    const last = Math.round(S.duration * FPS) - 1;
    const seek = (t) => tl.seek(t, false);
    const sb = () => stage.getBoundingClientRect();
    const authored = (el) => { const s = sb(), k = 1280 / s.width, r = el.getBoundingClientRect(); return [r1((r.left - s.left) * k), r1((r.top - s.top) * k), r1(r.width * k), r1(r.height * k)]; };
    const hit = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
    const inside = (a, b) => a[0] >= b[0] - 0.5 && a[1] >= b[1] - 0.5 && a[0] + a[2] <= b[0] + b[2] + 0.5 && a[1] + a[3] <= b[1] + b[3] + 0.5;
    const F = S.frame;

    // Timeline contract: one paused finite timeline; tweens never touch a .clip or a banned property.
    const kids = tl.getChildren(true, true, false);
    const targets = [...new Set(kids.flatMap((c) => c.targets()))];
    const banned = ["display", "visibility", "autoAlpha", "left", "top", "width", "height", "filter"];
    add(`${id}.timeline-contract`, tl.vars.paused === true && Number.isFinite(tl.duration()) && tl.duration() <= S.duration && kids.every((c) => c.repeat() === 0)
      && targets.every((t) => !t.classList || !t.classList.contains("clip")) && kids.every((c) => Object.keys(c.vars).every((k) => !banned.includes(k))),
      { duration: tl.duration(), tweens: kids.length, targets: targets.length });

    // Determinism: every frame by a linear pass, a reverse pass and 300 seeded random seeks gives identical state.
    const state = () => targets.map((t) => { const cs = getComputedStyle(t); return [cs.clipPath, cs.opacity, cs.transform, cs.fontWeight].join("|"); }).join(";");
    const linear = [];
    for (let f = 0; f <= last; f++) { seek(f / FPS); linear.push(state()); }
    let rev = 0, rnd = 0, seed = 20261122;
    for (let f = last; f >= 0; f--) { seek(f / FPS); if (state() !== linear[f]) rev++; }
    for (let i = 0; i < 300; i++) { seed = (seed * 1103515245 + 12345) % 2147483648; const f = seed % (last + 1); seek(f / FPS); if (state() !== linear[f]) rnd++; }
    add(`${id}.seek-reproduces`, rev === 0 && rnd === 0, { frames: last + 1, reverseMismatch: rev, randomMismatch: rnd });

    // Typed lines: the visible character count, read back from the clip, never decreases while typing and ends complete.
    const typed = [...stage.querySelectorAll(".kit-k-line")].filter((l) => targets.includes(l) && kids.some((c) => c.targets().includes(l) && "clipPath" in c.vars) && !l.classList.contains("kit-k-noise"));
    const counts = typed.map((l) => {
      const cs = getComputedStyle(l), size = parseFloat(cs.fontSize), cell = size * 0.6 + (parseFloat(cs.letterSpacing) || 0);
      const padL = parseFloat(cs.paddingLeft), padR = parseFloat(cs.paddingRight), n = Array.from(l.textContent).length, W = padL + n * cell + padR;
      const seq = [];
      for (let f = 0; f <= last; f++) {
        seek(f / FPS);
        const m = getComputedStyle(l).clipPath.match(/inset\(([-\d.]+)px(?: ([-\d.]+)px)?/);
        const right = m ? parseFloat(m[2] ?? m[1]) : 0;
        seq.push(right >= W - 0.01 ? 0 : Math.min(n, Math.round((W - padL - right) / cell)));
      }
      const firstFull = seq.indexOf(n);
      const mono = seq.slice(0, firstFull < 0 ? seq.length : firstFull + 1).every((c, i, a) => i === 0 || c >= a[i - 1]);
      return { id: l.id, n, firstFull, mono, text: l.textContent };
    });
    if (counts.length) add(`${id}.typed-partial-text`, counts.every((c) => c.mono && c.firstFull >= 0), counts);

    // Settled layout per line: copy matches the cut, geometry stays in its box and off face and strip.
    const settle = S.expect.settle || {};
    const geo = [];
    for (const [lid, t] of Object.entries(settle)) {
      seek(t + 1 / FPS);
      const block = q(`#${P}${lid}`).closest(".kit-k");
      for (const l of block.querySelectorAll(".kit-k-line:not(.kit-k-noise):not(.kit-k-from)")) {
        const a = authored(l), footage = block.dataset.tone === "footage";
        geo.push({ id: l.id, text: l.textContent, box: a, ok: !hit(a, F.strip) && (!footage || (inside(a, F.typeArea) && !hit(a, F.subject))) });
      }
    }
    if (geo.length) add(`${id}.type-clear-of-face-and-strip`, geo.every((g) => g.ok), geo);
    const want = [...(S.expect.hook || []), ...(S.expect.stage || [])];
    if (want.length) {
      const have = [...stage.querySelectorAll(".kit-k-line:not(.kit-k-noise):not(.kit-k-from)")].map((l) => l.textContent);
      add(`${id}.copy-exact`, want.every((w) => have.includes(w)) && have.every((h) => want.includes(h)), { want, have });
    }

    // Actual bold: weight-swapped and bold words compute to 700 at their settled time; Plex Mono advance unchanged.
    if (S.expect.bold) {
      seek(S.expect.boldAt ?? S.duration - 1 / FPS);
      const b = S.expect.bold.map((bid) => { const el = q(`#${P}${bid}`); return { id: bid, weight: getComputedStyle(el).fontWeight }; });
      add(`${id}.bold-is-700`, b.every((x) => x.weight === "700") && document.fonts.check('700 48px "IBM Plex Mono"'), b);
    }

    // STG-04 lower-third: exact copy and rectangle; 6 px shadow ends above y630; never on the face or the strip.
    if (S.expect.lowerThird) {
      const L = S.expect.lowerThird;
      seek(L.settled + 1 / FPS);
      const cards = [...stage.querySelectorAll(".kit-lt")];
      const rows = cards.map((card) => {
        const a = authored(card), spec = F.lowerThird[L.cut], cs = getComputedStyle(card);
        const name = card.querySelector(".kit-lt-name").textContent, school = card.querySelector(".kit-lt-school").textContent;
        const credit = card.querySelector(".kit-lt-credit");
        const creditShown = !!credit && getComputedStyle(credit).display !== "none";
        return { id: card.id, box: a, shadowBottom: a[1] + a[3] + F.shadow, shadow: cs.boxShadow, name, school, credit: creditShown ? credit.textContent : null,
          ok: Math.abs(a[0] - spec[0]) < 0.6 && Math.abs(a[1] - spec[1]) < 0.6 && Math.abs(a[2] - spec[2]) < 0.6 && Math.abs(a[3] - spec[3]) < 0.6
            && a[1] + a[3] + F.shadow < 630 && !hit([a[0], a[1], a[2] + F.shadow, a[3] + F.shadow], F.subject) && !hit([a[0], a[1], a[2] + F.shadow, a[3] + F.shadow], F.strip)
            && name === L.name && school === L.school && (L.credit === undefined ? !creditShown || card.dataset.credit === "on" : true)
            && /6px 6px 0px/.test(cs.boxShadow) && cs.borderTopWidth === "2px" };
      });
      add(`${id}.lower-third`, rows.length > 0 && rows.every((r) => r.ok), rows);
      if (L.credit) add(`${id}.lower-third-credit`, rows.some((r) => r.credit === L.credit), rows.map((r) => r.credit));
    }

    // STG-05 scramble: noise rows carry no letter or digit; final rows read exactly; all noise gone after the lock.
    if (S.expect.scramble) {
      const rowsOk = S.expect.scramble.map((sid) => {
        const line = q(`#${P}${sid}`), row = line.parentElement;
        const noise = [...row.querySelectorAll(".kit-k-noise")].map((n) => n.textContent);
        const from = row.querySelector(".kit-k-from").textContent;
        return { id: sid, text: line.textContent, from, noise, ok: noise.length === 3 && noise.every((n) => !/[A-Za-z0-9]/.test(n) && Array.from(n).length === Array.from(line.textContent).length) };
      });
      seek(S.duration - 1 / FPS);
      const after = S.expect.scramble.every((sid) => [...q(`#${P}${sid}`).parentElement.querySelectorAll(".kit-k-noise")].every((n) => getComputedStyle(n).opacity === "0"));
      add(`${id}.scramble-no-secret-finite`, rowsOk.every((r) => r.ok) && after, rowsOk);
    }
    if (S.expect.reduced) {
      const R = S.expect.reduced;
      seek(R.at + 1 / FPS);
      const vis = R.lines.map((lid) => { const el = q(`#${P}${lid}`), cs = getComputedStyle(el); return { id: lid, clip: cs.clipPath, opacity: cs.opacity }; });
      const noiseHidden = [...q(`#${P}${R.lines[2]}`).parentElement.querySelectorAll(".kit-k-noise")].every((n) => getComputedStyle(n).opacity === "0");
      add(`${id}.reduced-motion-final-at-once`, vis.every((x) => (x.clip === "none" || /inset\(0px( 0px)*\)/.test(x.clip)) && x.opacity === "1") && noiseHidden
        && getComputedStyle(q(`#${P}${R.bold}`)).fontWeight === "700", vis);
    }
    if (S.expect.override) {
      const el = q(`#${P}${S.expect.override.id}`);
      seek(S.duration - 1 / FPS);
      const cs = getComputedStyle(el), w = el.getBoundingClientRect().width * 1280 / sb().width;
      const calc = Array.from(el.textContent).length * (parseFloat(cs.fontSize) * 0.6 + parseFloat(cs.letterSpacing));
      add(`${id}.variable-override-typed`, el.textContent === S.expect.override.text && Math.abs(w - calc) < 1, { text: el.textContent, width: r1(w), calc: r1(calc) });
    }

    // FRT-06: host geometry, cue style, one line, and silence = nothing drawn (runtime seek path).
    const host = q(`#${P}captions`);
    const hs = getComputedStyle(host);
    add(`${id}.subtitle-host`, JSON.stringify(authored(host)) === JSON.stringify([128, 630, 1024, 58]) && hs.zIndex === "80" && hs.backgroundColor === "rgba(0, 0, 0, 0)"
      && host.parentElement === stage && !host.closest(".kit-world"), { box: authored(host), z: hs.zIndex, bg: hs.backgroundColor });
    const cues = [...host.querySelectorAll(".kit-sub-cue")];
    if (cues.length) {
      const st = cues.map((c) => { const cs = getComputedStyle(c); return { id: c.id, entry: c.dataset.kitEntry, text: c.textContent, size: cs.fontSize, ok: cs.fontFamily.includes("IBM Plex Mono") && cs.fontWeight === "600"
        && parseFloat(cs.fontSize) >= 13 && parseFloat(cs.fontSize) <= 15 && cs.color === "rgb(255, 255, 255)" && cs.backgroundColor === "rgb(10, 10, 10)" && cs.whiteSpace === "nowrap"
        && c.scrollWidth <= c.clientWidth && JSON.stringify(authored(c)) === JSON.stringify([128, 630, 1024, 58]) }; });
      add(`${id}.subtitle-cues`, st.every((x) => x.ok), st);
    }
    if (window.__player && typeof window.__player.renderSeek === "function") {
      const windows = cues.map((c) => [+c.dataset.start, +c.dataset.start + +c.dataset.duration]);
      const probes = [];
      for (let f = 0; f <= last; f += 5) probes.push(f);
      probes.push(last);
      const bad = [];
      for (const f of probes) {
        const t = f / FPS;
        window.__player.renderSeek(S.absStart + t);
        await sleep(16);
        const visible = cues.filter((c) => c.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
        const expect = cues.filter((c, i) => t >= windows[i][0] - 1e-6 && t < windows[i][1] - 1e-6);
        if (visible.length !== expect.length || visible.some((c) => !expect.includes(c))) bad.push({ f, visible: visible.map((c) => c.id), expect: expect.map((c) => c.id) });
      }
      add(`${id}.subtitle-one-cue-or-blank`, bad.length === 0, { probes: probes.length, bad: bad.slice(0, 8) });
    }
  }

  // kitSubtitleFit: a cue too long for one line at 13 px throws instead of wrapping or shrinking further.
  const first = fitFn ? { fit: fitFn } : null;
  if (first) {
    const probe = document.createElement("div");
    probe.className = "kit-sub";
    probe.innerHTML = `<p id="qa-long" class="kit-sub-cue">${"x".repeat(129)}</p><p id="qa-mid" class="kit-sub-cue">${"x".repeat(115)}</p>`;
    let err = null;
    try { first.fit(probe); } catch (e) { err = e.message; }
    probe.querySelector("#qa-long").remove();
    const sizes = first.fit(probe);
    add("subtitle-fit.one-line-or-throw", /does not fit one line/.test(err || "") && sizes["qa-mid"] === 14, { err, sizes });
  }
  window.__player.renderSeek(0);
  return { ok: out.every((c) => c.ok), checks: out };
}
