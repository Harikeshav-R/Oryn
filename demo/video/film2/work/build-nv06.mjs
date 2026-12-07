/* F2-NV-06 generator: writes compositions/n06-run.html (deterministic; no clock, no randomness, no network).
   Run from demo/video/film2:  node work/build-nv06.mjs
   Inputs: assets/clips/f2-n6-agent-{detail,wall}.json (sidecar anchors), assets/kit/snippets/{fonts.css,stage.html,
   transitions.js,film2-wall.html}, work/film2-highlight.js. Kit text is copied by named line ranges / kit blocks; the A5 fade
   has the owner-approved 2026-12-07 detail-opacity patch below. */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(resolve(root, p), 'utf8');
const lines = (p, a, b) => read(p).split('\n').slice(a - 1, b).join('\n');
const block = (p, name) => {
  const text = read(p);
  const m = new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`).exec(text);
  if (!m) throw new Error(`missing kit block ${name} in ${p}`);
  return m[1];
};
const inner = (html, tag) => {
  const m = new RegExp(`<${tag}[^>]*>\\n?([\\s\\S]*?)\\n?</${tag}>`).exec(html);
  if (!m) throw new Error(`missing <${tag}>`);
  return m[1];
};

const TRANSITIONS = 'assets/kit/snippets/transitions.js';
const HL = read('work/film2-highlight.js').trimEnd();
const FONTS = read('assets/kit/snippets/fonts.css').trimEnd();
const RAIL_STYLE = inner(block('assets/kit/snippets/stage.html', 'film2-rail-style'), 'style');
const RAIL_MARKUP = block('assets/kit/snippets/stage.html', 'film2-rail');
const RAIL_SCRIPT = inner(block('assets/kit/snippets/stage.html', 'film2-rail-script'), 'script');
const WALL_STYLE = inner(block('assets/kit/snippets/film2-wall.html', 'style'), 'style')
  .split('\n').filter((l) => /^\.kit-f2-(badge,\.kit-f2-compare|compare) /.test(l)).join('\n');
if (WALL_STYLE.split('\n').length !== 2) throw new Error('badge/compare style lines not found');
/* Kit transitions.js: shared primitives 116-241, kitTrCheck 604-619, the A5 fade 654-665, badge and card 681-692.
   Hold detail opaque while the wall fades above it, then hide detail at the end (at once with reduced motion).
   This scene-local owner patch avoids background bleed without changing the protected kit. */
const detailTween = 'kitTrTween(H, tl, detail, { opacity: 1 }, { opacity: 0 }, at, span, "power2.inOut");';
const detailStep = 'kitTrStep(H, tl, detail, { opacity: 1 }, { opacity: 0 }, at + span);';
const fade = lines(TRANSITIONS, 654, 665);
if (fade.split(detailTween).length !== 2) throw new Error('expected detail opacity tween not found exactly once in kit fade');
const KIT_TR = [lines(TRANSITIONS, 116, 241), lines(TRANSITIONS, 604, 619), fade.replace(detailTween, detailStep), lines(TRANSITIONS, 681, 692)].join('\n\n');

const sidecars = {
  detail: JSON.parse(read('assets/clips/f2-n6-agent-detail.json')),
  wall: JSON.parse(read('assets/clips/f2-n6-agent-wall.json')),
};
const slice = (clip, names, a, b) => {
  const s = sidecars[clip];
  if (b >= s.frameCount) throw new Error('frame range outside clip');
  const anchors = {};
  for (const n of names) {
    if (!Object.hasOwn(s.anchors, n)) throw new Error(`unknown anchor ${n}`);
    anchors[n] = s.anchors[n].slice(a, b + 1);
  }
  return { clipId: s.clipId, fps: s.fps, coordinateSpace: s.coordinateSpace, frameStart: a, frameEnd: b, anchors };
};

/* Highlight calls: scene-local seconds. Detail clip starts at scene 0 (clip frame = 30 * t); wall clip starts at scene 24
   (clip frame = 30 * (t - 24)). Each call: [clip, anchors, from, to, options, comment]. Windows follow the storyboard `motion`
   spans (A4): the highlight is on over the old camera move's start..end; handoffs replace pans. */
const WALL = 24;
const calls = [
  /* S-601 (96-99): `detail-window` is the whole frame (rect 0,0,1280,720 reaches y720, outside the y600 rule): not drawn, D1. */
  { clip: 'detail', anchor: 'invoice-email', from: 0.5, to: 1.5, ease: 'power2.out', note: 'S-601 push to invoice-email 96.5-97.5' },
  { clip: 'detail', anchor: 'invoice-email', handoffTo: 'po-number', from: 3, to: 4, ease: 'power2.inOut', note: 'S-602 pan 99.0-100.0' },
  { clip: 'detail', anchor: 'po-total', from: 6, to: 7, ease: 'power2.out', note: 'S-603 frame po-total 102.0-103.0' },
  { clip: 'detail', anchor: 'authorization-line', from: 9, to: 10, ease: 'power2.inOut', note: 'S-604 frame authorization-line 105.0-106.0' },
  { clip: 'detail', anchor: 'bill-reference', from: 12, to: 13, ease: 'power2.out', note: 'S-605 frame bill-reference 108.0-109.0' },
  { clip: 'detail', anchor: 'bill-reference', handoffTo: 'bill-amount', from: 15, to: 15.5, ease: 'power2.inOut', note: 'S-606 pan 111.0-111.5' },
  { clip: 'detail', anchor: 'submit-bill', from: 18, to: 19, ease: 'power2.out', note: 'S-607 frame submit-bill 114.0-115.0' },
  { clip: 'wall', anchor: 'agent-wall', from: 27, to: 31 - 1 / 30, ease: 'none', note: 'S-610 agent-wall 123.0-127.0' },
  { clip: 'wall', anchor: 'job-header', from: 31, to: 33 - 1 / 30, ease: 'power2.inOut', note: 'S-611 push to job-header 127.0-129.0' },
  { clip: 'wall', anchor: 'job-header', handoffTo: 'agent-wall', from: 33, to: 35 - 1 / 30, ease: 'power2.inOut', note: 'S-611 return to agent-wall by 131.0' },
  { clip: 'wall', anchor: 'wall-tile-10-held', from: 35.5, to: 39 - 1 / 30, ease: 'power2.out', dim: 0.55, note: 'S-612 tile 10 held 131.5-135.0' },
  { clip: 'wall', anchor: 'wall-tile-10-held', handoffTo: 'agent-wall', from: 39, to: 40 - 1 / 30, ease: 'power2.inOut', dim: 0.55, note: 'S-612 pull back to agent-wall by 136.0' },
  { clip: 'wall', anchor: 'job-header', from: 40, to: 41, ease: 'power2.out', note: 'S-613 frame job-header 136.0-137.0' },
];
const lit = (v) => JSON.stringify(v);
const num = (v) => String(Math.round(v * 1e6) / 1e6);
const seen = { detail: 0, wall: 0 };
/* Consecutive calls on one layer alternate between two wrappers (a, b): a call's end-hide and the next call's first sample can share a
   frame time, and GSAP applies equal-time sets in insertion order forward but reversed backward, so they must never touch the same elements. */
const hlScript = calls.map((c) => {
  const wrapper = `#n06-run-${c.clip}-highlight-${'ab'[seen[c.clip]++ % 2]}`;
  const offset = c.clip === 'wall' ? WALL : 0;
  const first = Math.ceil((c.from - offset) * 30 - 1e-8);
  const last = Math.floor((c.to - offset) * 30 + 1e-8);
  const names = c.handoffTo ? [c.anchor, c.handoffTo] : [c.anchor];
  const s = slice(c.clip, names, first, last);
  const opts = [`anchor:hl.anchor(${lit(c.anchor)})`];
  if (c.handoffTo) opts.push(`handoffTo:${lit(c.handoffTo)}`);
  opts.push(`from:${num(c.from)}`, `to:${num(c.to)}`, `ease:${lit(c.ease)}`);
  if (c.dim) opts.push(`dim:${c.dim}`);
  return [
    `/* ${c.note} · ${c.clip} f${first}-f${last} */`,
    `hl = f2HlBuild({wrapper:document.querySelector(${lit(wrapper)}),product:document.querySelector(${lit('#n06-run-' + c.clip + '-video')}),slice:${lit(s)},clipStart:${offset}});`,
    `f2Hl(tl,{${opts.join(',')}});`,
  ].join('\n');
}).join('\n');

const hlParts = '<i top></i><i bottom></i><i left></i><i right></i><i outline></i><span label></span>';

const html = `<!--
  n06-run: Run, film 1:36-2:24 (96.0-144.0 s), host 96/48, local 0-48, S-601 to S-614.
  GENERATED by work/build-nv06.mjs (F2-NV-06); edit the generator, not this file.
  Authored 1280x720, scaled by 1.5 to 1920x1080. One paused GSAP timeline, registered under "n06-run".
  Product (silent 2560x1440, camera locked at 1.00): f2-n6-agent-detail f0-f719 over scene 0-24 (film 96-120),
  f2-n6-agent-wall f0-f719 over scene 24-48 (film 120-144). Detail f719 is held by assets/clips/f2-n6-agent-detail-f719.png
  at scene 24-25 under the A5 cross-fade (kitFilm2DetailToWallFade, 120.0-121.0). Rail: Run active, Watch/Learn done, in place at 0.
-->
<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    ${FONTS.replace(/\n/g, '\n    ')}
    #n06-run-stage { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; transform: scale(1.5); transform-origin: 0 0; pointer-events: none; }
    #n06-run-world { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; }
    .n06-run-layer { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; }
    #n06-run-detail { z-index: 1; }
    #n06-run-wall { z-index: 2; }
    .n06-run-media { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; }
    .n06-run-highlight { position: absolute; inset: 0; pointer-events: none; z-index: 20; }
    .n06-run-highlight > * { position: absolute; opacity: 0; box-sizing: border-box; }
    .n06-run-highlight [outline] { border: 2px solid #0A0A0A; border-radius: 4px; }
    .n06-run-highlight [top], .n06-run-highlight [bottom], .n06-run-highlight [left], .n06-run-highlight [right] { background: #0A0A0A; }
    .n06-run-highlight [label] { font: 600 19px/1.2 'IBM Plex Mono', monospace; color: #FFFFFF; background: #0A0A0A; padding: 2px 6px; white-space: nowrap; }
    ${WALL_STYLE.replace(/\n/g, '\n    ')}
    /* WALL_BADGE_SLOT x372-512, y72-104, between the wall's own title and its Processed counter (x524). */
    #n06-run-badge { position: absolute; z-index: 30; left: 372px; top: 72px; width: 140px; height: 32px; padding: 0; display: flex; align-items: center; justify-content: center; font-size: 19px; line-height: 1; opacity: 0; }
    #n06-run-compare { z-index: 30; opacity: 0; }
    /* The detail run bar (title tail and four step pills, authored x276-1032, y0-54) sits under the rail's band (x332-948, y16-44): this
       white plate, a stage-layer sibling of the product video and part of the detail layer, keeps the two from printing over each other (D2). */
    #n06-run-rail-plate { position: absolute; left: 276px; top: 0; width: 756px; height: 54px; background: #FFFFFF; z-index: 10; }
    ${RAIL_STYLE.trim().replace(/\n/g, '\n    ')}
  </style>
  <div id="root" data-composition-id="n06-run" data-width="1920" data-height="1080">
    <div id="n06-run-stage" data-kit-state="n06-run">
      <div id="n06-run-world">
        <div id="n06-run-detail" class="n06-run-layer">
          <video id="n06-run-detail-video" class="clip n06-run-media" data-start="0" data-duration="24" data-media-start="0" data-track-index="1" muted playsinline src="assets/clips/f2-n6-agent-detail.mp4"></video>
          <img id="n06-run-detail-hold" class="clip n06-run-media" data-start="24" data-duration="1" data-track-index="2" alt="" src="assets/clips/f2-n6-agent-detail-f719.png">
          <div id="n06-run-detail-highlight-a" class="n06-run-highlight" aria-hidden="true">${hlParts}</div>
          <div id="n06-run-detail-highlight-b" class="n06-run-highlight" aria-hidden="true">${hlParts}</div>
          <div id="n06-run-rail-plate" aria-hidden="true"></div>
        </div>
        <div id="n06-run-wall" class="n06-run-layer">
          <video id="n06-run-wall-video" class="clip n06-run-media" data-start="24" data-duration="24" data-media-start="0" data-track-index="3" muted playsinline src="assets/clips/f2-n6-agent-wall.mp4"></video>
          <div id="n06-run-wall-highlight-a" class="n06-run-highlight" aria-hidden="true">${hlParts}</div>
          <div id="n06-run-wall-highlight-b" class="n06-run-highlight" aria-hidden="true">${hlParts}</div>
        </div>
        <div id="n06-run-badge" class="kit-f2-badge" data-var-text="time-badge">38 min</div>
        <div id="n06-run-compare" class="kit-f2-compare"><span data-var-text="agent-time">38 min</span><br>vs<br><span data-var-text="manual-time">~32 hours by hand</span></div>
      </div>
      ${RAIL_MARKUP.replace('SCENE-rail', 'n06-run-rail')}
    </div>
  </div>
  <script>
    /* kit: film2-rail-script (stage.html), verbatim */
    ${RAIL_SCRIPT.trim().replace(/\n/g, '\n    ')}

    /* kit: transitions.js primitives, kitTrCheck, kitFilm2DetailToWallFade, kitFilm2TimeBadgeIn, kitFilm2CompareIn (verbatim ranges) */
    ${KIT_TR.replace(/\n/g, '\n    ')}

    ${HL.replace(/\n/g, '\n    ')}

    window.__timelines = window.__timelines || {};
    var tl = gsap.timeline({ paused: true });
    var hl;
    /* Rail: Run active, Watch and Learn done; already in place at scene start (no slide). */
    kitFilm2RailSetup(tl, "#n06-run-rail", [{ at: 0, active: "Run" }]);
    tl.fromTo("#n06-run-rail", { opacity: 1 }, { opacity: 1, duration: 0, immediateRender: true }, 0);
    /* Highlights (A4): sidecar anchors, camera locked at 1.00. */
    ${hlScript.replace(/\n/g, '\n    ')}
    /* S-609 (A5): detail f719 held under the wall, cross-fade 120.0-121.0 (scene 24-25), nothing scaled. */
    kitFilm2DetailToWallFade(tl, { detail: "#n06-run-detail", wall: "#n06-run-wall" }, { at: 24, duration: 1 });
    /* S-613: 38 min badge at 136.0 (scene 40) in the wall's badge slot. S-614: wall to 60% and comparison card at 141.0 (scene 45). */
    kitFilm2TimeBadgeIn(tl, "#n06-run-badge", { at: 40 });
    kitFilm2CompareIn(tl, { wall: "#n06-run-wall", card: "#n06-run-compare" }, { at: 45 });
    kitTrCheck(tl);
    window.__timelines["n06-run"] = tl;
  </script>
</template>
`;
writeFileSync(resolve(root, 'compositions/n06-run.html'), html);
console.log(`wrote compositions/n06-run.html (${html.length} bytes, ${calls.length} highlight calls)`);
