// HK-02 scene builder: writes compositions/hk-h2-problem.html (H-014-H-026, host 26/26, local 0-26).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited), replaces the SCENE- prefix with
// hk-h2-problem-, inlines the two sidecar anchors the camera uses, and appends every helper call to ONE paused timeline.
//   node work/build-hk02.mjs            (run from demo/video/hackathon/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h2-problem';
const P = `${ID}-`;
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1].replace(/^<!--[\s\S]*?-->\n/, '');
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');

const stage = read('assets/kit/snippets/stage.html');
const identity = read('assets/kit/snippets/identity.html');
const diagrams = read('assets/kit/snippets/diagrams.html');
const fonts = read('assets/kit/snippets/fonts.css');
const camera = read('assets/kit/snippets/camera.js');
const transitions = read('assets/kit/snippets/transitions.js');
const sidecar = JSON.parse(read('assets/clips/hackathon/hk-h2-problem.json'));

// ------------------------------------------------------------------ measured / sidecar geometry (authored px)
const CLIP = 'assets/clips/hackathon/hk-h2-problem.mp4';
const STILL_149 = 'assets/clips/hackathon/hk-h2-problem-f149.png';
const ANCHORS = ['document-page', 'tracker-row-inv-48210'];
// Ink boxes of `INV-48210` on the real frames (2560 px frames, dark-pixel bbox / 2; method reproduces KIT-05f D9's
// owner-measured NetSuite rect exactly). PDF viewer record f18-59; NetSuite vendor-bill record f60-89 (KIT-05f D9).
const REC_PDF = [1124, 281.5, 63.5, 8.5];
const REC_BILL = [266, 243.5, 63.5, 8.5];
// H-015 in-layer: the NetSuite video sits so its bill record lands exactly on the PDF record (identity match pose).
const NS = { x: REC_PDF[0] - REC_BILL[0], y: REC_PDF[1] - REC_BILL[1] };            // (858, 38)
const GM = { x: 478 - 720, y: 0 };                                                    // Gmail video: viewer x720 -> world 478
// H-016 tracker video: tracker-row-inv-48210 centre (520, 226) lands at the pan target (895.652, 398).
const PAN_SCALE = 1.15;
const P1C = [1000, 398];                                                               // document-page centre (camera A)
const P3C = [P1C[0] - 120 / PAN_SCALE, P1C[1]];                                        // 120 px left at 1.15
const TR = { x: +(P3C[0] - 520).toFixed(3), y: P3C[1] - 226, width: 1280, height: 720 };

for (const a of ANCHORS) if (!sidecar.anchors[a] || sidecar.anchors[a].length !== sidecar.frameCount) throw new Error(`sidecar anchor ${a} missing or partial`);
const SIDECAR = {
  cut: sidecar.cut, clipId: sidecar.clipId, fps: sidecar.fps, width: sidecar.width, height: sidecar.height,
  coordinateSpace: sidecar.coordinateSpace, frameCount: sidecar.frameCount, durationSeconds: sidecar.durationSeconds,
  anchors: Object.fromEntries(ANCHORS.map((a) => [a, sidecar.anchors[a]])),
};

// ------------------------------------------------------------------ markup helpers
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const FULL = 'left:0; top:0; width:1280px; height:720px;';
let track = 1;
const media = (vid, start, dur, mediaStart, x, y, w = 1280, h = 720) =>
  `<video id="SCENE-${vid}" class="clip hkp-media" data-start="${start}" data-duration="${dur}" data-media-start="${mediaStart}" data-track-index="${track++}" data-var-src="clip-h2-problem" src="${CLIP}" muted playsinline style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;"></video>`;
const still = (sid, src, start, dur, x, y, w = 1280, h = 720) =>
  `<img id="SCENE-${sid}" class="clip hkp-media" data-start="${start}" data-duration="${dur}" data-track-index="${track++}" src="${src}" alt="" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;">`;
// Flat product window (1 px hairline, no stage shadow): the content box starts 1 px inside the border.
const win = (wid, x, y, w, h, inner) =>
  `<div id="SCENE-${wid}" class="hkp-win" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;" data-layout-allow-overlap data-layout-allow-overflow>${inner}</div>`;
// Stage card (2 px ink, 6 px hard shadow, kit-card): body = [bx, by, bw, bh] in the parent's coordinates.
const card = (cid, bx, by, bw, bh, inner) =>
  `<div id="SCENE-${cid}" class="kit-card" style="--kit-x:${bx - 2}px; --kit-y:${by - 2}px; --kit-w:${bw + 4}px; --kit-h:${bh + 4}px;" data-layout-allow-overlap data-layout-allow-overflow><div class="kit-card-body">${inner}</div></div>`;
const layer = (lid, inner, grid = true) =>
  `<div id="SCENE-${lid}" class="hkp-layer" style="${FULL}" data-layout-allow-overlap data-layout-allow-overflow>${grid ? GRID : ''}${inner}</div>`;
const dg = (name) => block(diagrams, name);
// H-020 is static by the storyboard ("MOTION: static; no number change"): the 3 s the Ardent card holds (36.77-39.80 s) are deliberate.
const statHeld = (s) => {
  const from = '<div id="SCENE-stat" class="kit-card kit-stat"';
  if (!s.includes(from)) throw new Error('stat card root moved in the kit; update the data-hold marker');
  return s.replace(from, `${from} data-hold`);
};
const id = (name) => block(identity, name);
const EDGE = (() => {
  const lines = transitions.match(/^\/\*[\s\S]*?\*\//)[0].split('\n');
  const a = lines.findIndex((l) => l.includes('<svg id="SCENE-doc-edge"'));
  return lines.slice(a, a + 3).map((l) => l.trim()).join(' ').replace(/\s+/g, ' ').replace(/> </g, '><');
})();
const docWithEdge = (s) => {
  const out = s.replace(/(\n {2}<\/div>\n<\/div>)$/, `\n  </div>\n  ${EDGE}\n</div>`);
  if (out === s) throw new Error('failure-doc: edge insertion point not found');
  return out;
};

// ------------------------------------------------------------------ world
// H-014 (0-2): the clip itself, full frame (frames 0-59).
const L1 = layer('l1', media('v-h014', 0, 2, 0, 0, 0));
// H-015 (2-4): split composition in world coordinates for the 1.15 PDF framing. Left column: Gmail invoice viewer
// (static frames 30-59, twice) above an `AP Exceptions Tracker` sliver (frames 90-149; the crop holds only the title
// row, which is static there). Right: NetSuite vendor bill (static frames 60-89, twice), posed so its `INV-48210` lands
// on the PDF's; the crop starts below the app header and left of the bill panel (clip [224,124]-[1280,580]).
const W1 = win('w-pdf', 477, 131, 562, 450,
  media('v-pdf-a', 2, 1, 1, GM.x - 478, GM.y - 132) + media('v-pdf-b', 3, 1, 1, GM.x - 478, GM.y - 132));
const W3 = win('w-sheet', 477, 589, 562, 40, media('v-sheet', 2, 2, 3, 0, 590 - 76 - 590));
const W2 = win('w-erp', NS.x + 223, NS.y + 123, 1058, 458,
  media('v-erp-a', 2, 1, 2, -224, -124) + media('v-erp-b', 3, 1, 2, -224, -124));
const L2 = layer('l2', `<div id="SCENE-col-1" class="hkp-col" style="${FULL}">${W1}${W3}</div><div id="SCENE-col-2" class="hkp-col" style="${FULL}">${W2}</div>`);
// H-016 (4-6): two floating stage frames. Tracker (frames 120-149 live, then the real frame 149 held as a still;
// columns Invoice-Owner, rows 1-6, clip [0,76]-[836,352]); Slack #ap-escalations header and two messages (frames 180-239,
// cursor hidden by the capture; clip [220,76]-[776,284]) at native scale.
const TB = { x: TR.x, y: 248, w: 836, h: 276 };
const L3 = layer('l3',
  card('trk', TB.x, TB.y, TB.w, TB.h,
    media('v-trk', 4, 1, 4, TR.x - TB.x, TR.y - TB.y) + still('s-trk', STILL_149, 5, 1, TR.x - TB.x, TR.y - TB.y)) +
  card('slk', 848, 120, 556, 208, media('v-slk', 4, 2, 6, -220, -76)), false);
// H-025 / H-026 crops: flat windows of real frames behind `Why?` (Gmail Kestrel message f660-779 at its own time,
// NetSuite bill f480-539 twice, Slack f180-299), 0.75 scale.
const CROPS = [
  win('crop-1', 72, 72, 300, 170, media('v-crop-gm', 22, 4, 22, -142.5, -142.5, 960, 540)),
  win('crop-2', 908, 72, 300, 170, media('v-crop-ns-a', 22, 2, 16, -180, -112.5, 960, 540) + media('v-crop-ns-b', 24, 2, 16, -180, -112.5, 960, 540)),
  win('crop-3', 940, 404, 276, 130, media('v-crop-sl', 22, 4, 6, -165, -57, 960, 540)),
].join('');
const WORLD = [
  GRID,
  `<div id="SCENE-g12" class="hkp-group" style="${FULL}" data-layout-allow-overlap>${L1}${L2}</div>`,
  L3,
  dg('roles'), statHeld(dg('stat')), dg('failure-click'), dg('failure-mismatch'), docWithEdge(dg('failure-doc')), dg('failure-path'),
  `<div id="SCENE-gend" class="hkp-group" style="${FULL}" data-layout-allow-overlap>${layer('tr-a', CROPS + dg('why') + dg('investigation'))}${layer('tr-b', id('lifecycle') + id('orbit'))}</div>`,
];

// ------------------------------------------------------------------ timeline (scene-local seconds; 26.0 = film 52.0)
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var W = "#SCENE-world";
    function hk02Move(el, from, to, at, duration) { kitDgTween("hk02", tl, document.querySelector(el), from, to, at, duration, "power2.inOut"); }

    /* H-014 (0-2): camera 1 -> 1.15 toward the PDF (sidecar document-page at the landing frame 45). */
    var camA = kitCameraToAnchor(tl, W, kitCameraAnchorRect(SIDECAR, "document-page", kitCameraFrameAt(SIDECAR, 1.5, 0)), { at: 0.6, duration: 0.9, scale: ${PAN_SCALE} });

    /* H-015 (2-4): match cut on INV-48210, PDF record -> NetSuite vendor-bill record (identity pose by layout);
       the two windows then slide 30 px in opposing directions over 600 ms. */
    var mc = kitTransition(tl, "match-cut", { out: "#SCENE-l1", in: "#SCENE-l2" }, { at: 2, outRect: ${JSON.stringify(REC_PDF)}, inRect: ${JSON.stringify([NS.x + REC_BILL[0], NS.y + REC_BILL[1], REC_BILL[2], REC_BILL[3]])}, scale: 1 });
    hk02Move("#SCENE-col-1", { x: 0 }, { x: -30 }, 2, 0.6);
    hk02Move("#SCENE-col-2", { x: 0 }, { x: 30 }, 2, 0.6);

    /* H-016 (4-6): hard cut to the tracker and Slack frames; camera pans 120 px left over 700 ms (same scale), landing
       with tracker-row-inv-48210 (placed tracker video) at the frame centre; back to wide before the H-017 cut. */
    kitDgFade(tl, ["#SCENE-g12"], { at: 4, from: 1, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-l3"], { at: 4, from: 0, to: 1, duration: 0 });
    var camC = kitCameraToAnchor(tl, W, kitCameraAnchorRect(SIDECAR, "tracker-row-inv-48210", kitCameraFrameAt(SIDECAR, 4.7, 0), ${JSON.stringify(TR)}), { at: 4, duration: 0.7, scale: ${PAN_SCALE} });
    var camD = kitCameraToAnchor(tl, W, KIT_CAMERA_FULL, { at: 5.4, duration: 0.6, scale: 1 });
    kitDgFade(tl, ["#SCENE-l3"], { at: 6, from: 1, to: 0, duration: 0 });

    /* H-017 (6-8): role cards rise 10 px, 500 ms, 80 ms stagger; slips follow. */
    kitDgRise(tl, ["#SCENE-role-1", "#SCENE-role-2"], { at: 6, dy: 10, duration: 0.5, stagger: 0.08 });
    kitDgRise(tl, ["#SCENE-slip-1", "#SCENE-slip-2", "#SCENE-slip-3"], { at: 6.16, dy: 10, duration: 0.5, stagger: 0.08 });
    kitDgFade(tl, ["#SCENE-roles"], { at: 8, from: 1, to: 0, duration: 0 });

    /* H-018-H-020 (8-14): Ardent statistic; source line on the card throughout. */
    kitDgFade(tl, ["#SCENE-stat-group"], { at: 8, from: 0, to: 1, duration: 0 });
    kitStatIn(tl, "#SCENE-stat", { at: 8 });
    kitStatBroaden(tl, "#SCENE-stat", { at: 10 });
    kitDgFade(tl, ["#SCENE-stat-group"], { at: 14, from: 1, to: 0, duration: 0 });

    /* H-021 (14-16): click checks 100 ms apart; result side static. No cursor, no click (KIT-05a D22). */
    kitDgFade(tl, ["#SCENE-fc"], { at: 14, from: 0, to: 1, duration: 0 });
    kitFailChecks(tl, "#SCENE-fc", { at: 14.1, gap: 0.1, duration: 0.2 });
    kitDgFade(tl, ["#SCENE-fc"], { at: 16, from: 1, to: 0, duration: 0 });

    /* H-022 (16-18): broken connector 500 ms, camera 1 -> 1.1 (diagrams header rect), glitch +100 ms seed 22. */
    kitDgFade(tl, ["#SCENE-fm"], { at: 16, from: 0, to: 1, duration: 0 });
    kitFailConnector(tl, "#SCENE-fm", { at: 16, duration: 0.5 });
    var camE = kitCameraToAnchor(tl, W, { x: 639, y: 339, width: 2, height: 2 }, { at: 16, duration: 1.1, scale: 1.1 });
    kitDgFade(tl, ["#SCENE-fm"], { at: 18, from: 1, to: 0, duration: 0 });

    /* H-023 (18-20): paper wipe on the stage sheets (KIT-05f D3), fee rectangle after it. */
    kitDgFade(tl, ["#SCENE-doc"], { at: 18, from: 0, to: 1, duration: 0 });
    kitDocFee(tl, "#SCENE-doc", { at: 18.6, duration: 0.3 });

    /* H-024 (20-22): document recedes, path draws 600 ms and stops, label holds. */
    kitDgFade(tl, ["#SCENE-fp"], { at: 20, duration: 0.15 });
    kitDgRecede(tl, "#SCENE-doc", { at: 20, duration: 0.6 });
    kitFailPath(tl, "#SCENE-fp", { at: 20, duration: 0.6 });
    kitDgFade(tl, ["#SCENE-fp-result"], { at: 20.6, duration: 0.2 });
    kitDgFade(tl, ["#SCENE-doc"], { at: 22, from: 0.2, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-fp"], { at: 22, from: 1, to: 0, duration: 0 });

    /* H-025 (22-24): Why? + McKinsey line (Gartner OFF, KIT-05a D22); crops drift outward 30 px / 700 ms while the
       camera returns 1.1 -> 1. H-026 (24-26): Priya + Investigation required; crops 1 -> .15 over 600 ms. */
    kitWhySources("#SCENE-why-group");
    kitDgFade(tl, ["#SCENE-gend"], { at: 22, from: 0, to: 1, duration: 0 });
    kitDgDrift(tl, ["#SCENE-crop-1", "#SCENE-crop-2", "#SCENE-crop-3"], { at: 22, distance: 30, duration: 0.7 });
    var camG = kitCameraToAnchor(tl, W, KIT_CAMERA_FULL, { at: 22, duration: 0.7, scale: 1 });
    kitDgFade(tl, ["#SCENE-why-group"], { at: 24, from: 1, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-inv-group"], { at: 24, from: 0, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-crop-1", "#SCENE-crop-2", "#SCENE-crop-3"], { at: 24, from: 1, to: 0.15, duration: 0.6 });

    /* Incoming H-027 first frame (KIT-05f D8): lifecycle undrawn + orbit, exactly HK-03's frame 0. The orbit node is held
       at 324 deg from scene time 0 (a zero-duration kit hold, no motion), the start of KIT-04 D10's lifecycle path, so HK-03
       can advance it 324 -> 614 deg without crossing the open gap (owner decision, work/HK-03-deviations.md D1). */
    kitLifecycleSetup(tl, "#SCENE-lc", { labels: "pairs", drawn: false, revealed: [], link: false });
    kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: 0, duration: 0, from: 324, to: 324 });

    /* Kit transitions after the helpers that animate the same scene (KIT-05f notes). */
    var glitch22 = kitTransition(tl, "glitch", { el: "#SCENE-fm-result" }, { at: 16.1, seed: 22 });
    var wipe23 = kitTransition(tl, "paper-wipe", { out: "#SCENE-doc-v1", in: "#SCENE-doc-v2", edge: "#SCENE-doc-edge" }, { at: 18, duration: 0.6, outFrom: [175, 0], inFrom: [120, 0], slant: 24 });
    var glitch24 = kitTransition(tl, "glitch", { el: "#SCENE-fp .kit-fp-svg" }, { at: 20.5, seed: 24 });
    var zoom26 = kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 25.7, duration: 0.3, scale: 1.5, origin: [810, 320], aperture: [662, 242, 296, 156], radius: 6 });
    var trCheck = kitTrCheck(tl);

    /* Build-time schedule for QA (read by work/qa-hk02.js); no playback logic reads it. */
    window.__hk02 = { camera: [camA, camC, camD, camE, camG], transitions: { matchCut: mc, glitch22: glitch22, wipe23: wipe23, glitch24: glitch24, zoom26: zoom26 }, trCheck: trCheck };
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local styles
const HKP_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* HK-02 layers: untimed full-frame wrappers inside the world (camera moves the world, kit helpers move these). */
    .hkp-layer, .hkp-group, .hkp-col { position: absolute; }
    .hkp-win { position: absolute; box-sizing: border-box; background: #FFFFFF; border: 1px solid #DFDFD8; border-radius: 6px; overflow: hidden; }
    .hkp-media { position: absolute; display: block; margin: 0; object-fit: fill; }
    /* HK-polish: the Ardent caption and legal source line are 19 px authored (28.5 px delivered, the 28 px reading floor); the kit's 14 / 12 px
       gave 21 / 18 px delivered. They sit 10 px higher (caption 22 / 246, source 22 / 278; kit 256 / 288) so the larger type keeps 24 px under it;
       45 characters span 513 of the card's 716 px. */
    .kit-stat .kit-stat-caption, .kit-stat .kit-dg-source { font-size: 19px; line-height: 24px; }
    #SCENE-stat-caption { top: 246px; }
    #SCENE-stat-source { top: 278px; }`;

const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="hk-h2-problem">
    <div id="SCENE-world" class="kit-world">
      ${WORLD.join('\n      ')}
    </div>
  </div>`;

function collectVars(markup) {
  const out = new Map([['clip-h2-problem', { id: 'clip-h2-problem', type: 'string', label: 'Clip hk-h2-problem (780 frames)', default: CLIP }]]);
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (!out.has(m[1])) out.set(m[1], { id: m[1], type: 'string', label: m[1].replace(/-/g, ' '), default: m[2] });
  }
  return [...out.values()];
}
const vars = collectVars(body);
for (const k of ['stat-cost', 'stat-duration', 'stat-source', 'failure-label']) if (!vars.some((v) => v.id === k)) throw new Error(`binding ${k} missing`);

const header = `<!--
  hk-h2-problem (HK-02): H2 Problem, H-014-H-026, film 00:26-00:52, host 26/26, scene-local 0-26.
  GENERATED by work/build-hk02.mjs from assets/kit/snippets/ (stage, camera.js, identity, diagrams, transitions.js);
  edit the builder and re-run it rather than this file. Clip: assets/clips/hackathon/hk-h2-problem.mp4 (780 frames,
  copied unchanged) + the real frame 149 as a still. Sidecar anchors inlined: ${ANCHORS.join(', ')}.
  Decisions and deviations: work/HK-02-notes.md, work/HK-02-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HKP_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(identity, 'style'))}
${styleBody(block(diagrams, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${scriptBody(block(identity, 'script'))}
${scriptBody(block(diagrams, 'script'))}
${transitions}
    var SIDECAR = ${JSON.stringify(SIDECAR)};
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) {
  if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
}
// Whole file: no clocks, randomness, fetches or media control. Scene calls: additionally no tl.set / gsap.set (the
// only zero-duration writes are the kit primitives' fromTo holds and camera.js's own frame-0 wide pose).
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|onUpdate|reduced:\s*true/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
const idStyle = styleBody(block(identity, 'style')).replaceAll('SCENE-', P);
if (/2FD8FF|47,\s*216,\s*255/i.test(file.replace(idStyle, ''))) throw new Error('cyan outside identity.html\'s executing-node rule');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/<audio\b|kit-sub/.test(body)) throw new Error('no audio or caption host in HK-02');
writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB), ${vars.length} variables, ${track - 1} timed media`);
console.log(JSON.stringify({ NS, GM, TR, P3C }));
