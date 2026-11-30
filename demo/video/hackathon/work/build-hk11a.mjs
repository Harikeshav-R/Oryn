// HK-11a scene builder: writes compositions/hk-h4f0-agent-run.html (H-091A-H-091D, host 117/5, scene-local 0-5). Copies
// the kit stage block (style + script) from assets/kit/snippets/ (synced, never edited), replaces the SCENE- prefix with
// hk-h4f0-agent-run-, and mounts the real capture hk-h4f0-agent-run.mp4 (150 frames, silent, 30 fps; captured 2026-11-30,
// owner re-cut: the agent is shown doing Priya's Gmail -> NetSuite work on INV-48210 before the eleven-invoice job) once,
// full frame from scene time 0 with data-media-start 0. Every beat is the product's: the agent bar and its four step
// chips, the agent pointer, the typing, the PO panel, the neutral `Submitted · Not yet verified` status. The storyboard
// specifies no camera (every MOTION line is product motion; "Unless specified, the camera is 1.0 scale") and
// H-091A's transition is a hard cut, so the scene appends no camera move and no transition: its one paused timeline
// stays empty and camera.js / transitions.js are not copied. The scene draws nothing over the capture and paints no
// cyan (the capture's own running indicator is the only cyan, f0-98).
//   node work/build-hk11a.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4f0-agent-run';
const P = `${ID}-`;
const FPS = 30, SCENE_DUR = 5, FRAMES = 150, FILM0 = 117;
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1].replace(/^<!--[\s\S]*?-->\n/, '');
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const onGrid = (t) => Math.abs(Math.round(t * FPS) - t * FPS) < 1e-6;
const r3 = (n) => Math.round(n * 1000) / 1000;

const stage = read('assets/kit/snippets/stage.html');
const fonts = read('assets/kit/snippets/fonts.css');

// ------------------------------------------------------------------ the real capture, copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4f0-agent-run.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4f0-agent-run.json';
const SHA = { [CLIP]: 'cf95dfdd319036ac458b9817509a2a382559015dd708fde182d926777c9b16a0', [SIDE]: '2fc4e201deca3b82db5a728e3da61a829082b148db0745e75afd618a1892b54c' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the capture export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('sidecar is not the 150-frame 30 fps authored-css-1280x720 capture the slot expects');
}
const rectAt = (name, f) => {
  if (!sidecar.anchors[name]) throw new Error(`anchor ${name} is not in the sidecar`);
  const s = sidecar.anchors[name][f];
  if (!s || s.frame !== f) throw new Error(`${name}: no sample for frame ${f}`);
  return s.visible && s.rect ? s.rect : null;
};
const cursorAt = (f) => sidecar.cursor[f];
const within = (c, r) => !!r && c.visible && c.x >= r.x && c.x <= r.x + r.width && c.y >= r.y && c.y <= r.y + r.height;
const runs = (name) => {
  const out = [];
  for (const s of sidecar.anchors[name]) {
    const on = !!(s.visible && s.rect);
    if (on && out.length && out[out.length - 1][1] === s.frame - 1) out[out.length - 1][1] = s.frame;
    else if (on) out.push([s.frame, s.frame]);
  }
  return out;
};
const visibleOn = (name, a, b) => { for (let f = a; f <= b; f++) if (!rectAt(name, f)) return false; return true; };
const hiddenOn = (name, a, b) => { for (let f = a; f <= b; f++) if (rectAt(name, f)) return false; return true; };
const pressAt = (f, name, rectFrame = f) => cursorAt(f).phase === 'press' && within(cursorAt(f), rectAt(name, rectFrame));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Frames are the capture's own landing frames (decoded stills, work/hk11a-snaps/); each must exist in the sidecar or
// the step stops.
const F = {
  attachPress: 12, pdfOpen: [15, 19], totalOutline: 22, chip1: 27,
  nsCut: 30, invoiceTyped: [33, 44], amountTyped: [45, 57], chip2: 57,
  matchPress: 66, poOpen: [69, 74], matched: 75, chip3: 78,
  submitPress: 93, submitted: 96, chip4: 99,
  cyan: [[0, 98]],
  cuts: [12, 15, 19, 22, 27, 30, 33, 44, 45, 57, 66, 69, 74, 75, 78, 93, 96, 99],
  pointer: [12, 66, 93],
};
const GMAIL = ['attachment', 'invoice-total'];
const BAR = ['agent-bar', 'agent-chip-1', 'agent-chip-2', 'agent-chip-3', 'agent-chip-4'];
const BILL = ['erp-invoice-field', 'erp-total-field', 'erp-match-action', 'erp-submit'];
const PRESSES = [F.attachPress, F.matchPress, F.submitPress];
const BEATS = {
  'H-091A f0-29 Gmail INV-48210: attachment and total visible; the agent presses the attachment at f12': () => GMAIL.every((a) => visibleOn(a, F.pdfOpen[1] + 1, 29)) && pressAt(F.attachPress, 'attachment', F.attachPress - 1),
  'H-091A the agent bar and four step chips are on screen the whole clip': () => BAR.every((a) => visibleOn(a, 0, FRAMES - 1)),
  'H-091B f30 hard cut to the NetSuite bill: fields typed f33-57, Gmail anchors gone': () => BILL.every((a) => visibleOn(a, F.nsCut, FRAMES - 1)) && GMAIL.every((a) => hiddenOn(a, F.nsCut, FRAMES - 1)),
  'H-091C the agent presses Match purchase order at f66; the PO panel is up from f69': () => pressAt(F.matchPress, 'erp-match-action', F.matchPress - 1) && visibleOn('erp-po', F.poOpen[1] + 1, FRAMES - 1) && hiddenOn('erp-po', F.nsCut, F.matchPress),
  'H-091D the agent presses Submit bill at f93; the neutral status is up from f96': () => pressAt(F.submitPress, 'erp-submit', F.submitPress - 1) && visibleOn('erp-status', F.submitted, FRAMES - 1) && hiddenOn('erp-status', F.nsCut, F.submitPress),
  'H-091D the agent pointer is gone once the run stops (f105-149)': () => range(105, FRAMES - 1).every((f) => !cursorAt(f).visible),
  'presses only on the three agent presses': () => sidecar.cursor.every((c) => c.phase !== 'press' || PRESSES.some((p) => c.frame >= p && c.frame <= p + 2)),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}": stop and ask`);

// Capture cyan (running dot and agent pointer ring, measured on the decoded frames): f0-98. The scene paints none.
const CYAN = F.cyan;

// ------------------------------------------------------------------ camera: none (full frame f0-149)
const STRIP = [128, 630, 1024, 58];
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const box = (r) => [r.x, r.y, r.width, r.height];
const RELIED = [
  { frames: [0, FRAMES - 1], anchors: BAR },
  { frames: [F.pdfOpen[1] + 1, 29], anchors: GMAIL },
  { frames: [F.nsCut, FRAMES - 1], anchors: BILL },
  { frames: [F.poOpen[1] + 1, FRAMES - 1], anchors: ['erp-po'] },
  { frames: [F.submitted, FRAMES - 1], anchors: ['erp-status'] },
];
for (let f = 0; f < FRAMES; f++) {
  const list = [];
  for (const g of RELIED) if (f >= g.frames[0] && f <= g.frames[1]) list.push(...g.anchors.map((a) => [a, rectAt(a, f)]));
  for (const [a, r] of list) {
    if (!r) throw new Error(`relied anchor ${a} is not visible on frame ${f}`);
    if (hits(box(r), STRIP)) throw new Error(`${a} enters the caption strip at frame ${f}`);
  }
}
const clickView = F.pointer.map((f) => {
  const c = cursorAt(f);
  if (!c.visible || c.x < 0 || c.x > 1280 || c.y < 0 || c.y > 720) throw new Error(`recorded pointer off screen at frame ${f}`);
  if (hits([c.x, c.y, 1, 1], STRIP)) throw new Error(`recorded pointer in the caption strip at frame ${f}`);
  return { frame: f, film: r3(FILM0 + f / FPS), at: [c.x, c.y], phase: c.phase };
});

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      <video id="SCENE-clip" class="clip hk11a-clip" data-start="0" data-duration="5" data-media-start="0" data-track-index="1" data-var-src="clip-h4f0-agent-run" src="${CLIP}" muted playsinline></video>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline (empty: no camera, no transition)
const CALLS = `
    var tl = gsap.timeline({ paused: true });

    /* H-091A (0-1, film 117.0, hard cut in from H-091 Deploy): SC05 Gmail INV-48210 Brightwater Industrial; the agent bar
       (Supplier Invoice Reconciler v1.0 · Stage 3 Supervised Assist, chips 1 Read / 2 Fill / 3 Match / 4 Submit, Running)
       is up from f0; the agent pointer travels to the attachment and presses f12; the invoice document opens f15-19;
       the total is outlined from f22; chip 1 checked f27. H-091B (1-2): f30 hard cut to the NetSuite Vendor Bill; the agent
       types INV-48210 f33-44 and $6,240.00 f45-57; chip 2 checked f57. H-091C (2-3): the agent presses Match purchase
       order f66; the PO-1031 panel opens f69-74 and reads Matched f75; chip 3 checked f78. H-091D (3-5): the agent presses
       Submit bill f93; Submitted · Not yet verified (neutral, open ring) from f96; the bar reads Stopped and chip 4 is
       checked f99; the agent pointer is gone f105-149. Cyan f0-98 only. Camera wide throughout; the scene appends no tween.
       H-092 (HK-11) continues at 122.0 on its own clip. */

    /* Build-time facts for QA (read by work/qa-hk11a.js); no playback logic reads them. */
    window.__hk11a = { cuts: ${JSON.stringify(F.cuts)}, cyan: ${JSON.stringify(CYAN)}, pointer: ${JSON.stringify(clickView)} };
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk11a-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [{ id: 'clip-h4f0-agent-run', type: 'string', label: 'Clip hk-h4f0-agent-run (150 frames)', default: CLIP }];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4f0-agent-run","type":"string","label":"Clip hk-h4f0-agent-run (150 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4f0-agent-run default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-11a): H4 agent run on INV-48210, H-091A-H-091D, film 01:57-02:02, host 117/5, local 0-5. GENERATED by
  work/build-hk11a.mjs from assets/kit/snippets/ (stage); edit the builder and re-run it rather than this file. Clip:
  ${CLIP} (150 frames, captured 2026-11-30, copied unchanged, mounted once from frame 0). Full frame throughout: no
  camera move, no transition, nothing drawn over the capture; the only pointer is the recorded agent pointer. The scene
  paints no cyan. No audio, no captions.
  Decisions: work/HK-11a-notes.md, work/HK-11a-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars)}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) if (!onGrid(+m[2])) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
const media = [...body.matchAll(/<(video|img|audio|svg|canvas)\b[^>]*>/g)].map((m) => m[0]);
if (media.length !== 1 || !/^<video/.test(media[0])) throw new Error('exactly one medium: the capture');
const v = media[0];
if (!/\sid="/.test(v) || !/class="clip/.test(v) || !/\smuted[\s>]/.test(v) || !/\splaysinline[\s>]/.test(v)) throw new Error('video needs id, class clip, muted, playsinline');
if (/data-has-audio|autoplay|\sloop|controls|data-playback-rate|filter/.test(v)) throw new Error('video carries audio, playback control or a filter');
if (!/data-start="0" data-duration="5" data-media-start="0"/.test(v) || !/data-var-src="clip-h4f0-agent-run"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(|kitVerifiedRingClose|kitCameraToAnchor/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: the scene paints none; only the capture executes');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-11a (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer|privacy-mask|kit-mask|kit-card|kq-|kit-ring|identity|ring/.test(body)) throw new Error('no synthetic pointer, ring, stage pill, card, mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB)`);
console.log(JSON.stringify(clickView));
const RUNS = [...BAR, ...GMAIL, ...BILL, 'erp-po', 'erp-status'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
