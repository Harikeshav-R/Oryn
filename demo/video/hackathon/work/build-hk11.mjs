// HK-11 scene builder: writes compositions/hk-h4f-job.html (H-092-H-102, host 117/11, scene-local 0-11). Copies the
// kit stage block (style + script) from assets/kit/snippets/ (synced, never edited), replaces the SCENE- prefix with
// hk-h4f-job-, and mounts the real CAP-07 clip hk-h4f-job.mp4 (330 frames, silent, 30 fps; re-captured 2026-11-23
// during HK-11, owner: Start job pressed inside H-092, INV-48210 independent readback with the product's own Oryn ring
// closing 400 ms and holding, escalations 150 ms apart, Approve press scale and `Pending verification` at 750 ms, the
// readback before the 150 ms summary swap, the 400 ms Kestrel paper slide) once, full frame from scene time 0 with
// data-media-start 0. The storyboard specifies no camera for H-092-H-102 (every MOTION line is product motion; "Unless
// specified, the camera is 1.0 scale"; HK-08 D3, HK-09 D5, HK-10 D5), H-092 is a hard cut, H-103's TRANSITION is
// "continuous" (no crossing named by an outgoing entry) and the H-104 wipe lives inside HK-12's clip, so the scene
// appends no camera move and no transition: its one paused timeline stays empty and camera.js / identity.html /
// transitions.js are not copied (no dead helpers; the ring closure is the product's, so kitVerifiedRingClose is not
// called). The scene draws nothing over the capture; the recorded pointer is the only pointer.
//   node work/build-hk11.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4f-job';
const P = `${ID}-`;
const FPS = 30, SCENE_DUR = 11, FRAMES = 330, FILM0 = 117;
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

// ------------------------------------------------------------------ the real capture (CAP-07), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4f-job.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4f-job.json';
const SHA = { [CLIP]: 'ec10fe8a7c2415dd804314c8660f6e584dca95fa9ee9b86fb86e78ae54d1e965', [SIDE]: '2216c2695fc860e5a1446efc30b32c1ac224d6d5064c2c7b2c68c91b40d28de6' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-07)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-07 capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('sidecar is not the 330-frame 30 fps authored-css-1280x720 capture the slot expects');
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
const hoverOn = (name, a, b) => { for (let f = a; f <= b; f++) if (cursorAt(f).phase !== 'hover' || !within(cursorAt(f), rectAt(name, f))) return false; return true; };
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Each must exist in the capture, or the step stops (CAP-07). Frames come from the sidecar; the strings, the ring
// closure and the cyan intervals were read on the decoded frames (zoom crops in work/hk11-snaps/). The first capture had
// no first-case readback or ring, its Start press in H-093 and the H-100 readback on the swap frame; the owner chose a
// re-capture (work/HK-11-deviations.md D1-D2).
const F = {
  scopePress: 11, startPress: 27, tableCut: 30, firstVerified: 50, readback1Anchors: ['case-readback', 'verified-mark'],
  // The product's Oryn ring beside the INV-48210 readback: open f50-59, closes f60-72 (400 ms), closed from f72 and never
  // reopens (hold >= 400 ms: f72-84 and beyond). Measured on the decoded frames.
  ringClose: [60, 72],
  unknownPress: 161, approvalRowPress: 193, approvePress: 225, pendingShown: 232, readbackLine: 245, readbackCheck: 249, swap: [254, 254],
  investigateHover: 286, feeHover: 316,
  // Frames where the decoded picture changes beyond the pointer (screen changes and product state changes).
  cuts: [12, 27, 30, 50, 60, 72, 96, 101, 120, 161, 180, 194, 225, 232, 240, 245, 249, 254, 270, 300, 312],
  // Capture cyan: running glyphs f29-119 (flickering), Gmail browser-chrome tab icons f300-329.
  cyan: [[29, 119], [300, 329]],
  measured: { 'SC23 Pending verification text': { rect: { x: 838, y: 595, width: 302, height: 28 }, frames: [[232, 239]] } },
  pointer: [11, 27, 50, 105, 135, 161, 193, 225, 228, 239, 270, 286, 298, 300, 316, 329],
};
const QUEUE = ['jobs-queue', 'job-row', 'confirm-job-scope', 'job-preflight'];
const DIALOG = ['job-scope-dialog', 'start-job', 'cancel-job-start'];
const TABLE = ['job-progress', 'job-table', ...range(48210, 48220).map((n) => `case-row-inv-${n}`)];
const SUMMARY = ['job-summary', 'summary-status', 'summary-snapshot', 'summary-verified', 'summary-escalated', 'summary-approval', 'summary-unknown', 'summary-readback'];
const UNKNOWN = ['unknown-case', 'unknown-hold', 'resubmit-unavailable', 'unknown-evidence', 'investigate'];
const APPROVAL = ['approval-drawer', 'approval-diff', 'approval-authority', 'approval-evidence', 'approve', 'readback'];
const PAPER = ['message-pane', 'document-viewer', 'document-page', 'invoice-id', 'po-number', 'invoice-total', 'handling-fee'];
const READBACK1 = F.readback1Anchors;
const PRESSES = [F.scopePress, F.startPress, F.unknownPress, F.approvalRowPress, F.approvePress];
const BEATS = {
  'H-092 queue with JOB-0117 from f0; scope press opens the dialog': () => QUEUE.every((a) => visibleOn(a, 0, F.scopePress - 1)) && pressAt(F.scopePress, 'confirm-job-scope', F.scopePress - 1)
    && DIALOG.every((a) => visibleOn(a, F.scopePress + 1, F.startPress - 1)),
  'H-092 Start job pressed inside H-092 (rect of the frame before)': () => F.startPress < 30 && pressAt(F.startPress, 'start-job', F.startPress - 1),
  'H-093 the f30 cut opens the case table; first row hovered when verified': () => F.tableCut === 30 && TABLE.every((a) => visibleOn(a, 30, 119)) && hiddenOn('jobs-queue', 30, FRAMES - 1)
    && hoverOn('case-row-inv-48210', F.firstVerified, 89),
  'H-094 first-case readback evidence and its ring visible before the closure': () => READBACK1.every((a) => visibleOn(a, F.firstVerified, 119)) && F.ringClose[0] > F.firstVerified,
  'H-095 pointer on the first escalation': () => hoverOn('case-row-inv-48215', 105, 119),
  'H-096 f120 cut to the stopped summary; hover': () => SUMMARY.every((a) => visibleOn(a, 120, 160)) && hiddenOn('job-table', 120, 160) && cursorAt(135).phase === 'hover',
  'H-097 press on the unknown card opens SC24 for INV-48220': () => pressAt(F.unknownPress, 'summary-unknown', F.unknownPress - 1) && UNKNOWN.every((a) => visibleOn(a, F.unknownPress, 179)),
  'H-098 f180 cut; press on the approval row opens SC23': () => pressAt(F.approvalRowPress, 'approval-row') && APPROVAL.every((a) => visibleOn(a, F.approvalRowPress, 239)),
  'H-099 Approve pressed once at f225': () => pressAt(F.approvePress, 'approve'),
  'H-100 f240 summary with no pointer': () => SUMMARY.every((a) => visibleOn(a, 240, 269)) && range(240, 269).every((f) => !cursorAt(f).visible),
  'H-100 pending, then the readback line, then its check, then the count swap without an opacity dip': () => hiddenOn('summary-readback-check', 240, F.readbackCheck - 1)
    && visibleOn('summary-readback-check', F.readbackCheck, 269) && F.readbackLine < F.readbackCheck && F.readbackCheck < F.swap[0],
  'H-099 Pending verification shown after the press (750 ms), before readback': () => F.pendingShown === F.approvePress + 7 && visibleOn('readback', F.pendingShown, 239),
  'H-101 f270 unknown drawer again; Investigate hovered, never pressed': () => UNKNOWN.every((a) => visibleOn(a, 270, 299)) && cursorAt(F.investigateHover).phase === 'hover'
    && within(cursorAt(F.investigateHover), rectAt('investigate', F.investigateHover)),
  'H-102 f300 Kestrel invoice; pointer reaches the handling fee': () => PAPER.every((a) => visibleOn(a, 300, 329)) && hoverOn('handling-fee', F.feeHover, 329),
  'presses only where the storyboard allows (no retry, no Reject, no Investigate)': () => sidecar.cursor.every((c) => c.phase !== 'press' || PRESSES.some((p) => c.frame >= p && c.frame <= p + 2))
    && sidecar.cursor.every((c) => c.phase !== 'press' || !['investigate', 'reject', 'request-changes', 'cancel-job-start'].some((a) => within(c, rectAt(a, c.frame)))),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-07): stop and ask`);

// Capture cyan (r<140, g>150, b>190) measured on every decoded frame at the identity pose (product running glyphs while
// the job executes; the Gmail browser chrome's tab icons on the Kestrel frames, product chrome). The scene paints none.
const CYAN = F.cyan;

// Text measured on the decoded frames (ink boxes, authored px; static over their runs). The strip guard uses these
// where a sidecar anchor runs into the strip at the full frame.
const MEASURED = F.measured;

// ------------------------------------------------------------------ camera: none (full frame f0-329)
const STRIP = [128, 630, 1024, 58];
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const box = (r) => [r.x, r.y, r.width, r.height];
const RELIED = [
  { frames: [0, F.scopePress - 1], anchors: ['job-row', 'confirm-job-scope'] },
  { frames: [F.scopePress + 1, F.startPress - 1], anchors: ['start-job', 'cancel-job-start'] },
  { frames: [30, 119], anchors: TABLE },
  { frames: [F.firstVerified, 119], anchors: READBACK1 },
  { frames: [120, 160], anchors: SUMMARY },
  { frames: [F.unknownPress, 179], anchors: ['unknown-hold', 'resubmit-unavailable'] },
  { frames: [180, 239], anchors: TABLE },
  { frames: [F.approvalRowPress, 239], anchors: ['approval-diff', 'approval-authority', 'approval-evidence'] },
  { frames: [240, 269], anchors: SUMMARY },
  { frames: [270, 299], anchors: ['unknown-hold', 'resubmit-unavailable'] },
  { frames: [300, 329], anchors: ['invoice-id', 'po-number', 'handling-fee', 'invoice-total'] },
];
for (let f = 0; f < FRAMES; f++) {
  const list = [];
  for (const g of RELIED) if (f >= g.frames[0] && f <= g.frames[1]) list.push(...g.anchors.map((a) => [a, rectAt(a, f)]));
  for (const [k, m] of Object.entries(MEASURED)) if (m.frames.some(([a, b]) => f >= a && f <= b)) list.push([k, m.rect]);
  for (const [a, r] of list) {
    if (!r) throw new Error(`relied anchor ${a} is not visible on frame ${f}`);
    if (hits(box(r), STRIP)) throw new Error(`${a} enters the caption strip at frame ${f}`);
  }
}
// Recorded presses and hovers at the full frame. The Approve press (and the Investigate hover) tip sits on y688, the
// strip's bottom edge; the strip is half-open [630,688), so the tip is just below it (guarded exactly).
const POINTER = F.pointer;
const clickView = POINTER.map((f) => {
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
      <video id="SCENE-clip" class="clip hk11-clip" data-start="0" data-duration="11" data-media-start="0" data-track-index="1" data-var-src="clip-h4f-job" src="${CLIP}" muted playsinline></video>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline (empty: no camera, no transition)
const CALLS = `
    var tl = gsap.timeline({ paused: true });

    /* H-092 (0-1, film 117.0, hard cut in from HK-10's Deploy press): SC21 Jobs, JOB-0117 Supplier Invoice Reconciler v1.0
       AP East 11 invoices, Selection fixed; recorded pointer from (1190,606) presses Confirm job scope f11 (scope dialog
       f12-22) and Start job f23 (117.767): queue running, cyan from f23. H-093 (1-2): f30 cut to SC22, INV-48210
       Brightwater $6,240.00 PO-1031 first row running, others Queued; pointer hovers the first row f50-89.
       H-094 (2-3): f50 INV-48210 Verified Complete with its Independent NetSuite readback line and the product's open Oryn
       ring; ring closes f60-72 (119.0-119.4) and stays closed; six more verified f62-72 (7 Verified Complete).
       H-095 (3-4): INV-48215 f96, INV-48218 f101 Escalated: Missing Purchase Order; INV-48219 f108, INV-48220 f112.
       H-096 (4-5): f120 cut to SC25 Partially Complete 7/2/1/1, cyan gone; hover approval card. H-097 (5-6): press f161 on
       the unknown card opens SC24 INV-48220 Outcome Unknown · ERP submit timed out · Held. H-098 (6-7): f180 cut (Daniel);
       press f193 opens SC23 INV-48219 $18,420.00 / PO-1042 $17,980.00 / $440.00 / 2.45% / Daniel Okafor · Tier 3.
       H-099 (7-8): Approve press f225 (scaled f225-227), Pending verification from f232. H-100 (8-9): f240 SC25 pending,
       readback line f245, check f249, snapshot swap f254-259 to 8/2/0/1, no pointer. H-101 (9-10): f270 SC24 again, Held ·
       Reconciliation required · Not resubmitted, Investigate hovered f286, never pressed. H-102 (10-11): f300 cut to Gmail,
       Kestrel INV-48231 paper slides f300-311, pointer to the $38.50 handling fee f316, outline from f316. Camera wide
       throughout; the scene appends no tween. H-103 (HK-12) continues at 128.0 on its own clip (TRANSITION "continuous"). */

    /* Build-time facts for QA (read by work/qa-hk11.js); no playback logic reads them. */
    window.__hk11 = { cuts: ${JSON.stringify(F.cuts)}, cyan: ${JSON.stringify(CYAN)}, ring: ${JSON.stringify(F.ringClose)}, pointer: ${JSON.stringify(clickView)} };
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK11_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk11-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [{ id: 'clip-h4f-job', type: 'string', label: 'Clip hk-h4f-job (330 frames)', default: CLIP }];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4f-job","type":"string","label":"Clip hk-h4f-job (330 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4f-job default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-11): H4 supervised job, exceptions, approval and readback, H-092-H-102, film 01:57-02:08, host 117/11,
  local 0-11. GENERATED by work/build-hk11.mjs from assets/kit/snippets/ (stage); edit the builder and re-run it rather
  than this file. Clip: ${CLIP} (330 frames, CAP-07 re-capture, copied unchanged, mounted once from frame 0). Full
  frame throughout: no camera move, no transition, nothing drawn over the capture; the only pointer is the recorded one;
  the Oryn ring closure is the product's. The scene paints no cyan. No audio, no captions.
  Decisions: work/HK-11-notes.md, work/HK-11-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK11_STYLE}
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
if (!/data-start="0" data-duration="11" data-media-start="0"/.test(v) || !/data-var-src="clip-h4f-job"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(|kitVerifiedRingClose|kitCameraToAnchor/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK11_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: the scene paints none; only the capture executes (decision 3, KIT-04 D24)');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-11 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK11_STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer|privacy-mask|kit-mask|kit-card|kq-|kit-ring|identity|ring/.test(body)) throw new Error('no synthetic pointer, ring, stage pill, card, mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB)`);
console.log(JSON.stringify(clickView));
const RUNS = ['jobs-queue', 'job-scope-dialog', 'job-table', ...READBACK1, 'job-summary', 'unknown-case', 'approval-drawer', 'document-page'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
