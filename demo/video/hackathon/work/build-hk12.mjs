// HK-12 scene builder: writes compositions/hk-h4g-heal.html (H-103-H-116, host 133/14, scene-local 0-14). Copies the
// kit stage block (style + script) and camera.js from assets/kit/snippets/ (synced, never edited), replaces the SCENE-
// prefix with hk-h4g-heal-, and mounts the real CAP-08 clip hk-h4g-heal.mp4 (420 frames, silent, 30 fps; re-captured
// 2026-11-23 during HK-12, owner: the product draws the linked PO-1051 card, every 150/300 ms storyboard motion, the
// cyan regression bar and its own Oryn ring closing at 3/3) once, full frame from scene time 0 with data-media-start 0.
// H-103 is the only storyboard camera move ("camera pushes 1->1.12 over 600ms"): a push onto `document-page` (owner),
// then a pull-back to the full frame whose midpoint sits on the f30 product cut (HK-06 D6), so the scene is wide again
// before the in-capture FX-01 wipe completes. Every other entry is full frame (HK-08 D3 .. HK-11 D5). The FX-01 wipe
// (f30-41) is the capture's own; the scene adds no wipe, toggle, layer or transition. The ring closure is the product's,
// so identity.html / kitVerifiedRingClose are not copied. The scene draws nothing over the capture; the recorded pointer
// is the only pointer.
//   node work/build-hk12.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4g-heal';
const P = `${ID}-`;
const FPS = 30, F = 1 / 30, SCENE_DUR = 14, FRAMES = 420, FILM0 = 133;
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
const camera = read('assets/kit/snippets/camera.js');

// ------------------------------------------------------------------ the real capture (CAP-08), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4g-heal.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4g-heal.json';
const SHA = { [CLIP]: 'c2a61b77c9e98fccfb69d12f95db41dbd398950d15d93bb52115def9be716b39', [SIDE]: '717bb937641f1df862b35649682f0e57fdd12cd95a583b6b056ad76950a741bc' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-08)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-08 capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('sidecar is not the 420-frame 30 fps authored-css-1280x720 capture the slot expects');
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
// Each must exist in the capture, or the step stops (CAP-08). Frames come from the sidecar; the strings, the wipe, the
// product motion, the ring closure and the cyan intervals were read on the decoded frames (zoom crops in work/hk12-snaps/).
// The first capture lacked the PO comparison, eight 150/300 ms motions, the cyan bar and the 3/3 ring; the owner chose a
// re-capture with the product drawing all of them (work/HK-12-deviations.md D1-D2).
const F_ = {
  poCard: [3, 7], feeHover: 0, wipe: [30, 41], pauseGlyphs: [42, 45, 47], casesRest: 60, caseHover: 76, hypothesisHover: 105,
  columns: [90, 94], manualCut: 120, teachPress: 135, drawer: [135, 139], question: [150, 158], yesPress: 168, linkPress: 195, chip: [195, 199],
  savePress: 211, repairCut: 216, validatePress: 227, badge: [227, 231], diffPress: 253, diffSlide: [253, 257], runPress: 281,
  complete: 300, releaseCut: 330, approvePress: 345, rise: [345, 349], verified: [366, 369, 372], ringClose: [372, 383],
  expandPress: 397, expandStatus: [397, 401], closePress: 413, closure: [413, 417],
  ring: 'cohort-verified-mark',
  // Frames where the decoded picture changes beyond the pointer (screen changes and product state changes).
  cuts: [3, 30, 42, 90, 119, 120, 135, 150, 168, 195, 211, 216, 227, 253, 281, 300, 330, 345, 366, 369, 372, 383, 397, 413, 417],
  // Capture cyan (r<140, g>150, b>190) at the identity pose: Gmail browser-chrome tab icons f0-29 and NetSuite browser
  // chrome f120-134 (product chrome, HK-07 D11); the regression run f281-299 (running tile glyph f281, then the arc bar
  // 784-1216 x 409-417). 0 px on every other frame.
  cyan: [[0, 29], [120, 134], [281, 299]],
  // Ink boxes measured on the decoded frames (authored px, padded 1-2 px) where the sidecar anchor is a whole panel that
  // runs to y632 (repair-diff, regression-results, limited-release, verified-three).
  measured: {
    'SC28 REP-0042-1 title + scope line': { rect: { x: 280, y: 134, width: 362, height: 48 }, frames: [[216, 329]] },
    'SC28 callout Correction is evidence, not new policy / Permissions unchanged · Policy unchanged': { rect: { x: 278, y: 573, width: 308, height: 34 }, frames: [[216, 329]] },
    'SC28 6 new regression cases': { rect: { x: 279, y: 325, width: 162, height: 16 }, frames: [[257, 329]] },
    'SC28 34 scenarios header': { rect: { x: 784, y: 134, width: 260, height: 48 }, frames: [[253, 329]] },
    'SC28 totals / Not Run / status': { rect: { x: 782, y: 357, width: 432, height: 52 }, frames: [[253, 329]] },
    'SC29 INC-0042 · Closed / Repaired - Validated / Owner decision recorded': { rect: { x: 790, y: 502, width: 166, height: 60 }, frames: [[417, 419]] },
  },
  // Recorded presses (first frame) and hovers whose view position is guarded.
  pointer: [0, 29, 60, 76, 105, 120, 135, 168, 195, 211, 227, 253, 281, 330, 345, 375, 397, 413],
};
const PAPER = ['document-viewer', 'document-page', 'invoice-id', 'po-number', 'invoice-total', 'handling-fee'];
const INCIDENT = ['incident', 'affected-cases', 'fee-comparison', 'incident-hypothesis', 'incident-evidence', 'incident-case-1', 'incident-case-2', 'incident-case-3'];
const REPAIR = ['repair-diff', 'regression-results'];
const RELEASE = ['limited-release', 'verified-three', 'release-scope', 'release-owner'];
const COHORT = ['cohort-outcome-1', 'cohort-outcome-2', 'cohort-outcome-3'];
// Allowed presses (first frame of each press) and the anchor each must land on (rect of the frame before when the
// landing changes the screen).
const PRESSES = [
  [F_.teachPress, 'teach-correction', F_.teachPress - 1], [F_.yesPress, 'teach-yes'], [F_.linkPress, 'link-rule'], [F_.savePress, 'save-correction'],
  [F_.validatePress, 'validate-scope'], [F_.diffPress, 'open-repair-diff', F_.diffPress - 1], [F_.runPress, 'run-regression'],
  [F_.approvePress, 'approve-limited-release', F_.approvePress - 1], [F_.expandPress, 'expand-release'], [F_.closePress, 'close-incident', F_.closePress - 1],
];
const BEATS = {
  'H-103 Kestrel paper with INV-48231 / PO-1051 / $4,213.50 / $38.50 f0-29; fee hovered': () => PAPER.every((a) => visibleOn(a, 0, 29)) && hoverOn('handling-fee', F_.feeHover, 29),
  'H-103 linked PO-1051 card: absent on f0 (CONT-1), settled from its entrance to f29': () => hiddenOn('po-card', 0, F_.poCard[0] - 1) && visibleOn('po-card', F_.poCard[1], 29),
  'H-104 incident from f30 (wipe f30-41 inside the capture), no pointer to f59': () => INCIDENT.every((a) => visibleOn(a, 30, 119)) && range(30, 59).every((f) => !cursorAt(f).visible),
  'H-105 pointer from (950,310) to the case group': () => cursorAt(F_.casesRest).x === 950 && cursorAt(F_.casesRest).y === 310 && hoverOn('incident-case-2', F_.caseHover, 89),
  'H-106 hypothesis hovered': () => hoverOn('incident-hypothesis', F_.hypothesisHover, 119),
  'H-107 Elena manual completion; Teach pressed (rect of the frame before)': () => ['manual-completion', 'teach-correction'].every((a) => visibleOn(a, F_.manualCut, F_.teachPress - 1)),
  'H-108 question, Yes selected': () => ['teach-question', 'teach-yes'].every((a) => visibleOn(a, F_.question[1], 179)),
  'H-109 rule linked, correction saved explicitly': () => visibleOn('link-rule', 180, F_.savePress) && visibleOn('save-correction', F_.savePress, F_.repairCut - 1),
  'H-110 f216 cut to the bounded repair; scope validated': () => REPAIR.every((a) => visibleOn(a, F_.repairCut, 329)) && visibleOn('validate-scope', F_.repairCut, F_.validatePress),
  'H-112 regression runs from the press; tiles visible': () => visibleOn('regression-tiles', F_.runPress, 329),
  'H-113 result with no pointer': () => range(F_.complete, F_.releaseCut - 1).every((f) => !cursorAt(f).visible),
  'H-114 f330 dark limited release; approve pressed': () => RELEASE.every((a) => visibleOn(a, F_.releaseCut, FRAMES - 1)),
  'H-115 three outcome rows; verified outcomes hovered; product ring present': () => COHORT.every((a) => visibleOn(a, F_.approvePress, FRAMES - 1))
    && cursorAt(375).phase === 'hover' && within(cursorAt(375), rectAt('verified-three', 375)) && visibleOn(F_.ring, F_.approvePress + 5, FRAMES - 1),
  'H-116 Expand, then Close incident; affected-case history after settled closure': () => F_.expandPress < F_.closePress && F_.closure[1] < FRAMES && visibleOn('affected-case-history', F_.closure[1], FRAMES - 1),
  'presses only where the storyboard allows, on their anchors': () => PRESSES.every(([f, a, rf]) => pressAt(f, a, rf ?? f))
    && sidecar.cursor.every((c) => c.phase !== 'press' || PRESSES.some(([p]) => c.frame >= p && c.frame <= p + 2)),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-08): stop and ask`);
for (const f of [...F_.wipe, ...F_.columns, ...F_.drawer, ...F_.question, ...F_.badge, ...F_.ringClose]) if (!Number.isInteger(f)) throw new Error('frame table');

// ------------------------------------------------------------------ camera plan (scene-local s; 0 = film 133.0)
// Storyboard ms as whole frames (HK-03 D8): 600 ms -> 18 f. camera.js: power2.inOut, 0.6-1.1 s, scale 1.0-1.8, first call
// sets the wide pose at 0, moves never overlap, no clamp, never reduced (KIT-02 D6-D9 owner). H-103: push 1 -> 1.12 onto
// `document-page` f1-19 (owner: the PDF page with the fee, the total and the PO lines; 291 authored px of dot grid on the
// right at the peak), hold f19-21, pull back to the full frame f21-39: its midpoint (scale ~1.06) is the f30 product cut to
// SC26, where the in-capture wipe starts (HK-06 D6: cut at a pull-back midpoint; two 18-frame moves cannot both fit in
// H-103's 30 frames). Wide from f39 to the end: every other entry specifies no camera.
const FULL = { x: 0, y: 0, width: 1280, height: 720 };
const MOVES = [
  { entry: 'H-103 push', anchor: 'document-page', at: 1 * F, dur: 18 * F, scale: 1.12 },
  { entry: 'H-103/H-104 pull-back (midpoint = f30 cut)', anchor: null, at: 21 * F, dur: 18 * F, scale: 1 },
];
const ACTION = [64, 36, 1152, 648];
const STRIP = [128, 630, 1024, 58];
const pose = (rect, s) => ({ x: 640 - s * (rect.x + rect.width / 2), y: 360 - s * (rect.y + rect.height / 2), scale: s });
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2); // GSAP power2.inOut
const view = (p, r) => [p.x + p.scale * r.x, p.y + p.scale * r.y, p.scale * r.width, p.scale * r.height];
const inside = (a, b) => a[0] >= b[0] - 1e-6 && a[1] >= b[1] - 1e-6 && a[0] + a[2] <= b[0] + b[2] + 1e-6 && a[1] + a[3] <= b[1] + b[3] + 1e-6;
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const box = (r) => [r.x, r.y, r.width, r.height];

let prev = { x: 0, y: 0, scale: 1, end: 0 };
const plan = [];
for (const m of MOVES) {
  if (!onGrid(m.at) || !onGrid(m.dur)) throw new Error(`${m.entry}: off the 30 fps grid`);
  if (m.at <= 0) throw new Error(`${m.entry}: nothing but the wide hold sits at exactly 0 (seek safety)`);
  if (m.dur < 0.6 - 1e-9 || m.dur > 1.1 + 1e-9 || m.scale < 1 || m.scale > 1.8) throw new Error(`${m.entry}: outside camera.js ranges`);
  if (m.at < prev.end - 1e-9) throw new Error(`${m.entry}: overlaps the previous move`);
  const land = Math.round((m.at + m.dur) * FPS); // kitCameraFrameAt(SIDECAR, at + duration, 0)
  const rect = m.anchor ? rectAt(m.anchor, land) : FULL;
  if (!rect) throw new Error(`${m.entry}: anchor ${m.anchor} is not visible on frame ${land}`);
  const p = pose(rect, m.scale);
  const wb = [-p.x / p.scale, -p.y / p.scale, 1280 / p.scale, 720 / p.scale];
  plan.push({ ...m, land, rect, pose: { x: r3(p.x), y: r3(p.y), scale: p.scale }, from: { x: prev.x, y: prev.y, scale: prev.scale },
    grid: { left: r3(Math.max(0, -wb[0]) * p.scale), top: r3(Math.max(0, -wb[1]) * p.scale),
      right: r3(Math.max(0, wb[0] + wb[2] - 1280) * p.scale), bottom: r3(Math.max(0, wb[1] + wb[3] - 720) * p.scale) } });
  prev = { ...p, end: m.at + m.dur };
}
const poseAt = (t) => {
  let cur = { x: 0, y: 0, scale: 1 };
  for (const m of plan) {
    if (t < m.at) break;
    const u = Math.min(1, (t - m.at) / m.dur), e = ease(u);
    cur = { x: m.from.x + (m.pose.x - m.from.x) * e, y: m.from.y + (m.pose.y - m.from.y) * e, scale: m.from.scale + (m.pose.scale - m.from.scale) * e };
  }
  return cur;
};
// The push is exactly 1 -> 1.12 over 600 ms inside H-103; the pull-back's midpoint is the f30 cut; wide from f39 on.
if (plan[0].from.scale !== 1 || plan[0].pose.scale !== 1.12 || Math.round(plan[0].dur * FPS) !== 18 || plan[0].land > 29) throw new Error('H-103 push must be 1 -> 1.12 over 18 f inside H-103');
if (plan[1].anchor !== null || Math.round((plan[1].at + plan[1].dur / 2) * FPS) !== F_.wipe[0]) throw new Error('the pull-back midpoint must be the f30 cut');
for (let f = plan[1].land; f < FRAMES; f++) { const p = poseAt(f * F); if (Math.abs(p.scale - 1) > 1e-9 || Math.abs(p.x) > 1e-9 || Math.abs(p.y) > 1e-9) throw new Error(`not wide at frame ${f}`); }
if (plan[1].land > F_.wipe[1] + 1) throw new Error('the camera must be wide by the end of the wipe');

// Relied anchors and measured text: on screen and clear of the strip on every hold frame; inside action-safe on pushed poses.
const MEASURED = F_.measured;
const RELIED = [
  { frames: [0, 29], anchors: ['invoice-id', 'po-number', 'invoice-total', 'handling-fee'] },
  { frames: [F_.poCard[1], 29], anchors: ['po-card'] },
  { frames: [30, 119], anchors: ['fee-comparison', 'incident-hypothesis', 'incident-case-1', 'incident-case-2', 'incident-case-3'] },
  { frames: [F_.manualCut, F_.teachPress - 1], anchors: ['manual-completion', 'teach-correction'] },
  { frames: [F_.question[1], F_.repairCut - 1], anchors: ['teach-question', 'teach-yes', 'correction-source', 'teach-scope', 'teach-notice'] },
  // repair-diff / regression-results run to y632 as panels; their text is guarded through MEASURED instead.
  { frames: [F_.repairCut, 252], anchors: ['repair-scope-panel', 'validate-scope', 'open-repair-diff'] },
  { frames: [F_.diffPress, 329], anchors: ['run-regression'] },
  { frames: [F_.releaseCut, FRAMES - 1], anchors: ['release-scope', 'release-owner'] },
  { frames: [F_.approvePress + 5, FRAMES - 1], anchors: [...COHORT, F_.ring] },
  { frames: [F_.closure[1], FRAMES - 1], anchors: ['affected-case-history'] },
];
// Action-safe applies on the pushed pose (the H-103 paper and PO card on every pushed frame, every relied anchor on the
// 1.12 hold f19-21); in-flight pull-back frames f22-38 only need the anchors on screen and clear of the strip (the SC26
// case rows sit 7 authored px left of action-safe at the f30 cut, scale ~1.06).
const H103 = new Set(['invoice-id', 'po-number', 'invoice-total', 'handling-fee', 'po-card']);
const moving = (t) => plan.some((m) => t > m.at + 1e-9 && t < m.at + m.dur - 1e-9);
const edgeLog = [];
for (let f = 0; f < FRAMES; f++) {
  const p = poseAt(f * F);
  const list = [];
  for (const g of RELIED) if (f >= g.frames[0] && f <= g.frames[1]) list.push(...g.anchors.map((a) => [a, rectAt(a, f)]));
  for (const [k, m] of Object.entries(MEASURED)) if (m.frames.some(([a, b]) => f >= a && f <= b)) list.push([k, m.rect]);
  for (const [a, r] of list) {
    if (!r) throw new Error(`relied anchor ${a} is not visible on frame ${f}`);
    const v = view(p, r);
    if (!inside(v, [0, 0, 1280, 720])) throw new Error(`${a} leaves the frame at frame ${f} (${v.map(r3)})`);
    if (p.scale > 1 + 1e-9 && !inside(v, ACTION)) {
      if (H103.has(a) || !moving(f * F)) throw new Error(`${a} leaves the action-safe box at frame ${f} (${v.map(r3)})`);
      edgeLog.push([f, a, v.map(r3)]);
    }
    if (hits(v, STRIP)) throw new Error(`${a} enters the caption strip at frame ${f} (${v.map(r3)})`);
  }
}
// Every recorded press and hover stays on screen and out of the caption strip under the eased pose.
const POINTER = F_.pointer;
const clickView = POINTER.map((f) => {
  const c = cursorAt(f), p = poseAt(f * F), v = [p.x + p.scale * c.x, p.y + p.scale * c.y];
  if (!c.visible || v[0] < 0 || v[0] > 1280 || v[1] < 0 || v[1] > 720) throw new Error(`recorded pointer off screen at frame ${f}`);
  if (hits([v[0], v[1], 1, 1], STRIP)) throw new Error(`recorded pointer in the caption strip at frame ${f} (${v.map(r3)})`);
  return { frame: f, film: r3(FILM0 + f * F), recorded: [c.x, c.y], view: v.map(r3), phase: c.phase };
});

// Inline only the anchor the camera uses, sidecar-shaped with its full per-frame array (KIT-02 D9); never fetched.
const USED = [...new Set(plan.filter((m) => m.anchor).map((m) => m.anchor))];
const SIDECAR = {
  cut: sidecar.cut, clipId: sidecar.clipId, fps: sidecar.fps, width: sidecar.width, height: sidecar.height,
  coordinateSpace: sidecar.coordinateSpace, frameCount: sidecar.frameCount, durationSeconds: sidecar.durationSeconds,
  anchors: Object.fromEntries(USED.map((a) => [a, sidecar.anchors[a]])),
};

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      <video id="SCENE-clip" class="clip hk12-clip" data-start="0" data-duration="14" data-media-start="0" data-track-index="1" data-var-src="clip-h4g-heal" src="${CLIP}" muted playsinline></video>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline
const call = (m) => {
  const rect = m.anchor ? `kitCameraAnchorRect(SIDECAR, "${m.anchor}", kitCameraFrameAt(SIDECAR, ${m.land} * F, 0))` : 'KIT_CAMERA_FULL';
  return `out.camera.push(kitCameraToAnchor(tl, W, ${rect}, { at: ${Math.round(m.at * FPS)} * F, duration: ${Math.round(m.dur * FPS)} * F, scale: ${m.scale} }));`;
};
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* 600 ms -> 18 f */
    var W = "#SCENE-world", out = { camera: [] };

    /* H-103 (0-1, film 133.0, "continuous" from HK-11's last frame f329): Gmail, Kestrel INV-48231 PDF with PO-1051,
       $4,175.00 subtotal, Handling fee $38.50 outlined, Total $4,213.50; the product's linked PO-1051 $4,175.00 card enters
       beside the page; recorded pointer travels from (750,380) and hovers the fee. Camera pushes 1 -> 1.12 onto the PDF page. */
    ${call(plan[0])}

    /* Pull-back to the full frame; its midpoint is the f30 cut (129.0) where the capture's own FX-01 wipe starts. */
    ${call(plan[1])}

    /* H-104 (1-2): the capture's one 400 ms left-to-right wipe bone -> #0A0A0A (f30-41); INC-0042 Contained; no pointer.
       H-105 (2-3): Contained · 3 affected cases paused, INV-48231 / INV-48233 / INV-48236 with pause glyphs; pointer
       (950,310) -> case group; cyan off. H-106 (3-4): Expected: verifiable invoice total | Actual: cannot verify columns
       slide in; Supplier document format change — unconfirmed hovered. H-107 (4-5): hard cut f120 to Elena Ruiz's manual
       completion of INV-48231; Teach Oryn What Changed pressed f135, drawer enters. H-108 (5-6): the question reveals;
       Yes selected. H-109 (6-7): AP-RULE-017 Supplier handling fees linked (evidence chip), correction saved. H-110 (7-8):
       hard cut f210 to Marcus's bounded scope Kestrel Components layout v2 only; Correction is evidence, not new policy;
       scope validated. H-111 (8-9): REP-0042-1 diff for Interpret invoice totals slides in. H-112 (9-10): 6 new regression
       cases, 34 scenarios; Run regression; cyan bar f281-299 only. H-113 (10-11): 28 Passed · 6 Passed — Expected Safe
       Escalation · 0 Failed, v1.1 candidate, cyan off, no pointer. H-114 (11-12): hard cut f330 to light SC29, Limited
       release, Kestrel Components invoices only, AP East only; Marcus approves. H-115 (12-13): First 3/3 Verified
       Complete, three rows 100 ms apart; the product's Oryn ring closes. H-116 (13-14): Expand, then Close incident:
       INC-0042 · Closed, Repaired - Validated, Affected-case history. Camera wide; the scene appends nothing else. */

    /* Build-time facts for QA (read by work/qa-hk12.js); no playback logic reads them. */
    out.moves = ${JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor, rectFrame: Math.min(m.land, FRAMES - 1) })))};
    out.sidecar = SIDECAR;
    out.cuts = ${JSON.stringify(F_.cuts)};
    out.cyan = ${JSON.stringify(F_.cyan)};
    out.wipe = ${JSON.stringify(F_.wipe)};
    out.ring = ${JSON.stringify(F_.ringClose)};
    out.pointer = ${JSON.stringify(clickView)};
    window.__hk12 = out;
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK12_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk12-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [{ id: 'clip-h4g-heal', type: 'string', label: 'Clip hk-h4g-heal (420 frames)', default: CLIP }];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4g-heal","type":"string","label":"Clip hk-h4g-heal (420 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4g-heal default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-12): H4 containment, correction and controlled repair, H-103-H-116, film 02:08-02:22, host 128/14,
  local 0-14. GENERATED by work/build-hk12.mjs from assets/kit/snippets/ (stage, camera.js); edit the builder and re-run
  it rather than this file. Clip: ${CLIP} (420 frames, CAP-08 re-capture, copied unchanged, mounted once from frame 0).
  One camera move pair (H-103 push 1 -> 1.12 onto document-page, pull-back through the f30 cut); full frame after f39.
  The FX-01 wipe (f30-41), the PO card, the cyan regression bar and the Oryn ring closure are the product's; nothing is
  drawn over the capture; the only pointer is the recorded one. No cyan, no audio, no captions. Sidecar anchors inlined:
  ${USED.join(', ')}. Decisions: work/HK-12-notes.md, work/HK-12-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK12_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars)}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
    var SIDECAR = ${JSON.stringify(SIDECAR)};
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
if (!/data-start="0" data-duration="14" data-media-start="0"/.test(v) || !/data-var-src="clip-h4g-heal"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(|kitVerifiedRingClose|kitTransition/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if ((CALLS.match(/kitCameraToAnchor\(/g) || []).length !== MOVES.length) throw new Error('camera calls must equal the MOVES table');
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK12_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: the scene paints none; only the capture executes (decision 3, KIT-04 D24)');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-12 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK12_STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer|privacy-mask|kit-mask|kit-card|kq-|kit-ring|identity|ring|wipe/.test(body)) throw new Error('no synthetic pointer, ring, wipe, stage card, mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB); anchors ${USED.join(', ')}`);
console.log(JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor ? `${m.anchor}@f${m.land}` : 'KIT_CAMERA_FULL',
  film: [r3(FILM0 + m.at), r3(FILM0 + m.at + m.dur)], frames: [Math.round(m.at * FPS), m.land], rect: m.rect, scale: m.scale, pose: m.pose, grid: m.grid }))));
console.log(JSON.stringify(clickView));
const RUNS = ['po-card', 'document-page', 'incident', 'manual-completion', 'teach-question', 'repair-diff', 'regression-tiles', 'limited-release', F_.ring, 'affected-case-history'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
console.log(JSON.stringify({ actionSafeInFlight: edgeLog.length ? [edgeLog[0], edgeLog.at(-1), edgeLog.length] : [] }));
