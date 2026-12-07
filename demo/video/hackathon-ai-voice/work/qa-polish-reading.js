/* HK-polish reading-hold QA (work only; never mounted). Evaluate in http://127.0.0.1:<port>/api/projects/hackathon/preview as
   ((src))(sceneId, sceneStartSec, sceneDurSec). Seeks the player (renderSeek) on every frame of the scene slot and, for every text unit
   (the nearest non-inline ancestor of each text node), records: alpha chain, in-frame, safe boxes, delivered font px, motion between frames.
   Reports per unit: first visible, the longest settled run (alpha >= .95, in frame, moving < 3 px/frame) against 0.3 s per word, safe-box
   and caption-strip hits, and simultaneous collisions between units. Text of the product captures is raster and is not seen here. */
(async (ID, T0, DUR) => {
  const FPS = 30, W = 1920, H = 1080;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(T0 + 0.5);
  await sleep(300);
  const host = document.getElementById(ID);
  if (!host) return { error: "host missing " + ID };
  const wc = (s) => (s.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}$%]/u.test(w))).length;
  const units = new Map();
  const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (!n.nodeValue.trim()) continue;
    let p = n.parentElement;
    if (!p || /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(p.tagName)) continue;
    while (p && p !== host && getComputedStyle(p).display === "inline") p = p.parentElement;
    if (p && !units.has(p)) units.set(p, null);
  }
  const list = Array.from(units.keys()).filter((e) => {
    // drop visually hidden source metadata (.kit-dg-src / .kit-ev-src) and a unit when a descendant unit exists (keep the leaves)
    if (e.closest(".kit-dg-src, .kit-ev-src")) return false;
    return !Array.from(units.keys()).some((o) => o !== e && e.contains(o));
  }).map((e) => ({
    e, id: e.id || (e.className && e.className.toString().split(" ")[0]) || e.tagName,
    text: (e.textContent || "").replace(/\s+/g, " ").trim(), prev: null, run: 0, runStart: 0, runs: [], first: null, last: null,
    fontMin: 1e9, fontMax: 0, out90: 0, out80: 0, strip: 0, outFrame: 0, shownFrames: 0, lrun: 0, lStart: 0, lruns: [],
  }));
  for (const u of list) u.words = wc(u.text);
  const trk = (u, s, l, f) => {
    if (s) { if (u.run === 0) u.runStart = f; u.run++; } else if (u.run) { u.runs.push([u.runStart, u.runStart + u.run - 1]); u.run = 0; }
    if (l) { if (u.lrun === 0) u.lStart = f; u.lrun++; } else if (u.lrun) { u.lruns.push([u.lStart, u.lStart + u.lrun - 1]); u.lrun = 0; }
  };
  const frames = Math.round(DUR * FPS);
  const collisions = new Map();
  for (let f = 0; f < frames; f++) {
    await window.__player.renderSeek(T0 + f / FPS);
    const cache = new Map();
    const alpha = (e) => {
      if (!e || e === document.documentElement) return 1;
      if (cache.has(e)) return cache.get(e);
      const cs = getComputedStyle(e);
      let a = 1;
      if (cs.display === "none" || cs.visibility === "hidden") a = 0;
      else a = parseFloat(cs.opacity) * alpha(e.parentElement);
      cache.set(e, a);
      return a;
    };
    const vis = [];
    for (const u of list) {
      const a = alpha(u.e);
      let st = null;
      if (a > 0.02) {
        const er = u.e.getBoundingClientRect();
        const rg = document.createRange(); rg.selectNodeContents(u.e);
        const r = rg.getBoundingClientRect();
        if (r.width > 0.5 && r.height > 0.5) {
          const cs = getComputedStyle(u.e);
          const sc = u.e.offsetWidth > 0 ? er.width / u.e.offsetWidth : 1;
          const px = parseFloat(cs.fontSize) * sc;
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          st = { a, r, px, cx, cy };
          const inF = r.left >= -0.5 && r.top >= -0.5 && r.right <= W + 0.5 && r.bottom <= H + 0.5;
          let still = true;
          if (u.prev) still = Math.abs(cx - u.prev.cx) < 3 && Math.abs(cy - u.prev.cy) < 3 && Math.abs(r.width - u.prev.r.width) / r.width < 0.015;
          const settled = a >= 0.95 && inF && still;
          if (u.first === null) u.first = f;
          u.last = f;
          if (a >= 0.95) {
            u.shownFrames++;
            u.fontMin = Math.min(u.fontMin, px); u.fontMax = Math.max(u.fontMax, px);
            if (!inF) u.outFrame++;
            if (r.left < 96 || r.top < 54 || r.right > 1824 || r.bottom > 1026) u.out90++;
            if (r.left < 192 || r.top < 108 || r.right > 1728 || r.bottom > 972) u.out80++;
            if (r.right > 192 && r.left < 1728 && r.bottom > 945 && r.top < 1032) u.strip++;
          }
          if (settled) {
            if (r.left < 96 || r.top < 54 || r.right > 1824 || r.bottom > 1026) u.sOut90 = (u.sOut90 || 0) + 1;
            if (r.left < 192 || r.top < 108 || r.right > 1728 || r.bottom > 972) u.sOut80 = (u.sOut80 || 0) + 1;
          }
          const loose = a >= 0.95 && inF && (!u.prev || (Math.abs(cx - u.prev.cx) < 10 && Math.abs(cy - u.prev.cy) < 10 && Math.abs(r.width - u.prev.r.width) / r.width < 0.05));
          trk(u, settled, loose, f);
          if (a >= 0.5) vis.push(u);
        } else trk(u, false, false, f);
      } else trk(u, false, false, f);
      u.prev = st;
    }
    for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
      const a = vis[i].prev.r, b = vis[j].prev.r;
      const ix = Math.min(a.right, b.right) - Math.max(a.left, b.left), iy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ix > 2 && iy > 2 && ix * iy > 0.04 * Math.min(a.width * a.height, b.width * b.height)) {
        const k = vis[i].id + " x " + vis[j].id;
        const c = collisions.get(k) || { n: 0, first: f, last: f };
        c.n++; c.last = f; collisions.set(k, c);
      }
    }
  }
  for (const u of list) { trk(u, false, false, frames); }
  await window.__player.renderSeek(T0 + 0.5);
  const fx = (f) => +(f / FPS).toFixed(3);
  const out = list.filter((u) => u.first !== null).map((u) => {
    const best = u.runs.reduce((b, r) => (r[1] - r[0] > (b ? b[1] - b[0] : -1) ? r : b), null);
    const bestSec = best ? (best[1] - best[0] + 1) / FPS : 0;
    const lbest = u.lruns.reduce((b, r) => (r[1] - r[0] > (b ? b[1] - b[0] : -1) ? r : b), null);
    const lSec = lbest ? (lbest[1] - lbest[0] + 1) / FPS : 0;
    return {
      id: u.id, text: u.text.slice(0, 70), words: u.words, first: fx(u.first), last: fx(u.last + 1),
      best: best ? [fx(best[0]), fx(best[1] + 1)] : null, bestSec: +bestSec.toFixed(2), need: +(0.3 * u.words).toFixed(2),
      ok: bestSec + 1e-6 >= 0.3 * u.words, runs: u.runs.length, looseBest: lbest ? [fx(lbest[0]), fx(lbest[1] + 1)] : null, looseSec: +lSec.toFixed(2), looseOk: lSec + 1e-6 >= 0.3 * u.words,
      px: u.fontMax ? [Math.round(u.fontMin * 10) / 10, Math.round(u.fontMax * 10) / 10] : null,
      out90: u.out90, out80: u.out80, sOut90: u.sOut90 || 0, sOut80: u.sOut80 || 0, strip: u.strip, outFrame: u.outFrame,
    };
  });
  return { ID, T0, DUR, units: out, collisions: Array.from(collisions, ([k, c]) => ({ k, n: c.n, from: fx(c.first), to: fx(c.last + 1) })) };
})
