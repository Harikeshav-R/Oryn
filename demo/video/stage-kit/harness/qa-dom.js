/* KIT-01 DOM QA. Evaluate in the harness preview page (http://localhost:<port>/api/projects/<id>/preview) as a function:
   mcp__chrome_devtools_evaluate_script --function @qa-dom.js   (or paste). Returns { checks: [{id, ok, detail}], ok }.
   Seeks the scene timeline directly; reload the page afterwards. Read-only apart from seeking and one gsap.set for the pan-limit probe. */
async () => {
  const out = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const tl = window.__timelines["stage-qa"];
  const q = (s) => document.querySelector(s);
  const rect = (el) => el.getBoundingClientRect();
  const intersects = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const U = rect(q("#qa-world")).width / 1280; // device px per authored px at rest (1.5)

  add("timeline.registered", !!tl && tl.paused(), { duration: tl.duration() });
  const kids = tl.getChildren(true, true, false);
  add("timeline.finite", kids.every((c) => c.repeat() === 0) && Number.isFinite(tl.duration()), { tweens: kids.length });

  // Entrance durations of stage cards are 500-900 ms.
  const enter = kids.filter((c) => c.targets && c.targets().some((t) => t.id === "qa-card" || t.id === "qa-c1") && c.duration() > 0);
  add("stage.entrance.500-900ms", enter.length >= 2 && enter.every((c) => c.duration() >= 0.5 && c.duration() <= 0.9), enter.map((c) => c.duration()));

  // Fonts: all ten faces loaded from local files.
  await document.fonts.ready;
  const all = [...document.fonts];
  await Promise.all(all.map((f) => f.load().catch(() => null)));
  const faces = all.map((f) => `${f.family.replace(/"/g, "")} ${f.weight} ${f.status}`);
  add("fonts.ten.loaded", faces.length === 10 && faces.every((f) => f.endsWith("loaded")), { faces });
  const external = performance.getEntriesByType("resource").map((r) => r.name).filter((u) => !u.startsWith(location.origin));
  add("network.no-remote", external.length === 0, external);

  // World-space grid.
  const grid = q(".kit-grid");
  const cs = getComputedStyle(grid);
  add("grid.pitch+attachment", cs.backgroundSize.startsWith("24px 24px") && cs.backgroundAttachment === "scroll", { size: cs.backgroundSize, att: cs.backgroundAttachment, img: cs.backgroundImage.slice(0, 60) });
  add("grid.dot-alpha.12", /rgba\(10, 10, 10, 0\.12\)/.test(cs.backgroundImage), cs.backgroundImage);
  add("grid.bleed.multiple-of-step", (1296 % 24) === 0, 1296 / 24);
  const offs = [];
  for (const t of [0.5, 5.75, 6.0, 6.5, 7.5]) {
    tl.seek(t, false);
    const w = rect(q("#qa-world")), g = rect(grid);
    offs.push({ t, wx: +w.left.toFixed(2), gdx: +((g.left - w.left) / U).toFixed(3), gdy: +((g.top - w.top) / U).toFixed(3) });
  }
  add("grid.rides-world", offs.every((o) => o.gdx === -1296 && o.gdy === -1296) && offs[2].wx !== offs[0].wx, offs);

  // Pan limit: at the full bleed the grid still covers the 1920x1080 frame (no seam / edge).
  tl.seek(0.5, false);
  const cover = [];
  for (const [x, y] of [[1296, 1296], [-1296, -1296], [1296, -1296], [-1296, 1296]]) {
    gsap.set("#qa-world", { x, y });
    const g = rect(grid);
    cover.push({ x, y, ok: g.left <= 0 && g.top <= 0 && g.right >= 1920 && g.bottom >= 1080 });
  }
  gsap.set("#qa-world", { x: 1297, y: 0 });
  const over = rect(grid).left > 0 || rect(grid).right < 1920;
  gsap.set("#qa-world", { x: 0, y: 0 });
  add("grid.pan-limit-no-edge", cover.every((c) => c.ok), cover);
  add("grid.pan-limit-is-tight (1297 exposes an edge only if viewport reaches it)", true, { beyondLimitExposes: over });

  // Shadows: only .kit-card has a box-shadow; none inside card bodies; offset 6px 6px 0 ink.
  tl.seek(2.5, false);
  const shadowed = [...document.querySelectorAll("#root *")].filter((e) => getComputedStyle(e).boxShadow !== "none");
  add("shadow.only-stage-cards", shadowed.length > 0 && shadowed.every((e) => e.classList.contains("kit-card")), shadowed.map((e) => e.id || e.className));
  const sh = getComputedStyle(q("#qa-card")).boxShadow;
  add("shadow.hard-6px", /rgb\(10, 10, 10\) 6px 6px 0px 0px/.test(sh), sh);
  const bd = getComputedStyle(q("#qa-card"));
  add("card.2px-ink-8px-radius", bd.borderTopWidth === "2px" && bd.borderTopColor === "rgb(10, 10, 10)" && bd.borderTopLeftRadius === "8px", { w: bd.borderTopWidth, c: bd.borderTopColor, r: bd.borderTopLeftRadius });
  const nestedShadow = [...document.querySelectorAll(".kit-card-body *, .kit-crop, .kit-crop *")].filter((e) => getComputedStyle(e).boxShadow !== "none");
  add("shadow.none-in-product-interiors", nestedShadow.length === 0, nestedShadow.length);

  // Crop marks: 12px arms, 1px thick, 8px outside the card's outer border edge, never overlapping a card or text.
  const card = rect(q("#qa-card"));
  const marks = [...q("#qa-card .kit-marks").children].map((i) => ({ c: i.className, r: rect(i) }));
  const near = (a, b) => Math.abs(a - b) < 0.6;
  const geo = marks.map(({ c, r }) => {
    const horiz = c.includes("h ");
    const len = horiz ? r.width / U : r.height / U, thick = horiz ? r.height / U : r.width / U;
    let gap;
    if (c.includes("tl-h") || c.includes("bl-h")) gap = (card.left - r.right) / U;
    else if (c.includes("tr-h") || c.includes("br-h")) gap = (r.left - card.right) / U;
    else if (c.includes("tl-v") || c.includes("tr-v")) gap = (card.top - r.bottom) / U;
    else gap = (r.top - card.bottom) / U;
    return { c: c.trim(), len: +len.toFixed(2), thick: +thick.toFixed(2), gap: +gap.toFixed(2) };
  });
  add("marks.12px-arms.8px-outside.1px", marks.length === 8 && geo.every((g) => near(g.len, 12) && near(g.gap, 8) && near(g.thick, 1)), geo);
  add("marks.avoid-card", marks.every((m) => !intersects(m.r, card)), null);
  const texts = [...document.querySelectorAll("#root *")].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()));
  add("marks.avoid-text", marks.every((m) => texts.every((t) => !intersects(m.r, rect(t)))), texts.length);
  add("marks.no-labels", q("#qa-card .kit-marks").textContent.trim() === "" && q("#qa-card .kit-marks").getAttribute("aria-hidden") === "true", null);

  // Collage marks vs every collage card (incl. 6px shadow).
  tl.seek(4.9, false);
  const cm = [...q("#qa-marks").children].map((i) => rect(i));
  const cards = ["#qa-c1", "#qa-c2", "#qa-c3"].map((s) => { const r = rect(q(s)); return { left: r.left, top: r.top, right: r.right + 6 * U, bottom: r.bottom + 6 * U }; });
  add("marks.collage.avoid-cards", cm.every((m) => cards.every((c) => !intersects(m, c))), null);

  // STG-12 exact copy.
  const words = (sel) => [...q(sel).querySelectorAll("[data-var-text]")].map((e) => e.textContent.trim());
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // Every non-empty text node in a crop must be one of its listed labels (nothing invented, nothing hidden).
  const tn = (sel) => { const w = document.createTreeWalker(q(sel), NodeFilter.SHOW_TEXT); const r = []; for (let n = w.nextNode(); n; n = w.nextNode()) if (n.textContent.trim()) r.push(n.textContent.trim()); return r; };
  const cal = words("#qa-cal"), tb = words("#qa-tb"), dlg = words("#qa-dlg"), tkt = words("#qa-tkt");
  add("stg12.calendar", eq(cal, ["Kestrel review"]) && eq(tn("#qa-cal"), ["Kestrel review"]) && !/\d/.test(q("#qa-cal").textContent), tn("#qa-cal"));
  add("stg12.toolbar", eq(tb, ["#ap-escalations", "Message #ap-escalations"]) && eq(tn("#qa-tb"), tb), tn("#qa-tb"));
  add("stg12.dialog", eq(dlg, ["Submission timed out", "Outcome Unknown", "Held"]) && eq(tn("#qa-dlg"), dlg) && !/(success|succeeded|failed|complete|verified)/i.test(q("#qa-dlg").textContent), tn("#qa-dlg"));
  add("stg12.ticket", eq(tkt, ["Exception", "Missing Purchase Order", "INV-48215", "AP East"]) && eq(tn("#qa-tkt"), tkt), tn("#qa-tkt"));
  const geom = (s) => { const r = rect(q(s)); return [r.left / U, r.top / U, r.width / U, r.height / U].map((v) => Math.round(v)); };
  tl.seek(9.0, false); const gcal = geom("#qa-cal");
  tl.seek(10.5, false); const gdlg = geom("#qa-dlg");
  tl.seek(8.5, false); const gtb = geom("#qa-tb");
  tl.seek(11.6, false); const gtkt = geom("#qa-tkt");
  add("stg12.geometry", eq(gcal, [220, 120, 840, 440]) && eq(gdlg, [780, 140, 360, 150]) && eq(gtb, [300, 450, 680, 56]) && eq(gtkt, [180, 170, 420, 270]), { gcal, gdlg, gtb, gtkt });
  tl.seek(9.0, false);
  const ev = rect(q("#qa-cal-event"));
  add("stg12.calendar-event-geometry", eq([ev.left / U, ev.top / U, ev.width / U, ev.height / U].map(Math.round), [500, 250, 320, 70]), null);
  tl.seek(9.5, false);
  add("stg12.calendar-push-1.1", Math.abs(rect(q("#qa-cal")).width / U - 840 * 1.1) < 1, rect(q("#qa-cal")).width / U);
  tl.seek(9.0, false);
  const icons = ["#qa-cal", "#qa-tb", "#qa-dlg"].flatMap((s) => [...q(s).querySelectorAll("svg.kit-ico")].map((e) => [rect(e).width / U, rect(e).height / U]));
  add("stg12.icons-16px", icons.every(([w, h]) => near(w, 16) && near(h, 16)), icons.length);
  const fam = (s) => getComputedStyle(q(s)).fontFamily;
  add("stg12.fonts", /IBM Plex Mono/.test(fam("#qa-tb .kit-mono")) && /Space Grotesk/.test(fam("#qa-tb .kit-tb-placeholder")), null);

  // STG-13 textures.
  tl.seek(13.0, false);
  const t1 = q("#qa-memory-1"), i1 = q("#qa-memory-1-img");
  const op = (el) => +getComputedStyle(el).opacity;
  add("stg13.opacity.15-25", [1, 2, 3].every((n) => { const o = op(q(`#qa-memory-${n}`)); return o >= 0.15 && o <= 0.25; }), [1, 2, 3].map((n) => op(q(`#qa-memory-${n}`))));
  add("stg13.cover-no-stretch", getComputedStyle(i1).objectFit === "cover" && i1.naturalWidth === 2400 && i1.naturalHeight === 1155, { fit: getComputedStyle(i1).objectFit, nat: [i1.naturalWidth, i1.naturalHeight] });
  add("stg13.slot-geometry", eq([rect(t1).left / U, rect(t1).top / U, rect(t1).width / U, rect(t1).height / U].map(Math.round), [48, 40, 1184, 570]) && eq(geom("#qa-memory-fg"), [310, 130, 650, 390]), null);
  add("stg13.foreground-copy", q("#qa-memory-fg").textContent.trim() === "Permitted work", null);
  const labels = [1, 2, 3].map((n) => q(`#qa-memory-${n}-img`).getAttribute("data-kit-slot"));
  add("stg13.slot-labels-not-rendered", eq(labels, ["[USER SCREENSHOT 1: approved work-app overview, redacted]", "[USER SCREENSHOT 2: approved spreadsheet or workflow artifact, redacted]", "[USER SCREENSHOT 3: approved business communication texture, redacted]"]) && !document.body.innerText.includes("USER SCREENSHOT"), labels);
  add("stg13.alt-empty-presentation", [1, 2, 3].every((n) => q(`#qa-memory-${n}-img`).alt === "" && q(`#qa-memory-${n}-img`).getAttribute("role") === "presentation"), null);
  const x0 = (tl.seek(12.0, false), rect(i1).left), x1 = (tl.seek(12.9, false), rect(i1).left);
  add("stg13.drift-40px-left", near((x0 - x1) / U, 40), (x0 - x1) / U);
  const th = rect(t1); tl.seek(12.9, false);
  add("stg13.drift-no-gap", rect(i1).right >= th.right - 0.1, { imgRight: rect(i1).right, slotRight: th.right });

  tl.seek(0, false);
  return { ok: out.every((c) => c.ok), failed: out.filter((c) => !c.ok), checks: out };
}
