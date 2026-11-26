// HK-13 scene builder: writes compositions/hk-h4h-breadth.html (H-117-H-132, host 142/16, scene-local 0-16). Copies the
// kit stage block (style + script), camera.js, montage.html's style and memory-slot-1 / memory-slot-2 texture elements and
// evidence.html's style, script and memory-collage group from assets/kit/snippets/ (synced, never edited), replaces the
// SCENE- prefix with hk-h4h-breadth-, and mounts the real CAP-09 clip hk-h4h-breadth.mp4 (480 frames, silent, 30 fps;
// re-captured 2026-11-24 during HK-13, owner: the product draws every storyboard motion the first capture lacked and no
// warning triangle outside Needs Revalidation) once, full frame from scene time 0 with data-media-start 0.
// Camera (owner, HK-13 D4/D6): H-118 pans 90 px toward the selected Reconciler at scale 1 (f30-48), holds, and returns to
// the full frame f72-90 so the f90 hard cut is wide; H-132 hard-cuts to 1.05 on the outcome panels and settles to 1 over
// 700 ms with expo.out (the storyboard's cubic-bezier(.16,1,.3,1)), a seek-safe world fromTo outside camera.js (camera.js
// eases power2.inOut only and cannot cut into a pose). H-128 is the one stage beat: the kit memory collage (two dimmed
// texture frames, two `Reviewed evidence` cards, kitMemDrift) covers f330-359 with hard cuts both sides. Nothing else is
// drawn over the capture; the recorded pointer is the only pointer.
//   node work/build-hk13.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4h-breadth';
const P = `${ID}-`;
const FPS = 30, F = 1 / 30, SCENE_DUR = 16, FRAMES = 480, FILM0 = 142;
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
const montage = read('assets/kit/snippets/montage.html');
const evidence = read('assets/kit/snippets/evidence.html');

// ------------------------------------------------------------------ the real capture (CAP-09), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4h-breadth.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4h-breadth.json';
const SHA = { [CLIP]: '784285f3d2ec626eae6b692b4f4b6dd6bf6765a55fc8a35b80f0d275c4b069da', [SIDE]: '7402e9164f88de8fd75f09ff706f28551b74ffd69224bfc602bc07d2bff7fabc' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-09)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-09 capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('sidecar is not the 480-frame 30 fps authored-css-1280x720 capture the slot expects');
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
const noPointer = (a, b) => range(a, b).every((f) => !cursorAt(f).visible);

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Each must exist in the capture, or the step stops (CAP-09). Frames come from the sidecar; the strings, the product motion
// and the cyan intervals were read on the decoded frames (zoom crops in work/hk13-snaps/). The first capture lacked seven
// storyboard motions and drew two decision-9 triangles; the owner chose a re-capture with the product drawing all of them
// (work/HK-13-deviations.md D1-D2).
const F_ = {
  selectPress: 14, edges: [14, 18], detail: [66, 70], edgeRest: 75,
  policyCut: 90, policyCard: [90, 101], impactHover: 103, glyphs: [120, 124], impactAgentHover: 136,
  hudCut: 150, hud: [151, 155], guidePress: 165,
  hubCut: 180, stopGlyph: [180, 184], blockedHover: 195,
  versionCut: 210, comparePress: 224, diff: [224, 228],
  ccCut: 240, panels: [240, 251], exceptionsHover: 256,
  auditCut: 270, exportPress: 285, drawer: [285, 289],
  notifyCut: 300, toast: [306, 329], bellPress: 313,
  collage: [330, 359],
  matrixCut: 360, rows: [360, 377], rowHover: 406, scroll: [420, 438],
  summaryCut: 450,
  // Frames where the decoded picture changes beyond the pointer (screen and product state changes); media seeks are
  // checked at +-1 f around each.
  cuts: [14, 66, 67, 90, 92, 102, 120, 121, 150, 151, 165, 180, 181, 210, 224, 240, 242, 252, 270, 285, 300, 306, 330, 360, 361, 378, 406, 420, 421, 439, 450],
  // Capture cyan (r<140, g>150, b>190) at the identity pose: browser-chrome tab icons f150-209 (y32-98; product chrome,
  // HK-07 D11) and the app brand marks in the matrix rows f362-449 (x289-304; Google Sheets / Zoom / Chrome marks).
  // 0 px on every other frame; nothing in the scene executes here.
  cyan: [[150, 209], [362, 449]],
  // Ink boxes measured on the decoded frames (authored px) where a relied sidecar anchor is a panel reaching the strip.
  measured: {
    // After the product's 80 px scroll the row anchors are hidden (CAP-09); the Zoom / HubSpot / Chrome rows' ink box on the
    // settled frames f439-449 (decoded f445): rows y334-496, label column to the last capability column.
    'SC36 Zoom / HubSpot / Chrome rows (scrolled)': { rect: { x: 280, y: 334, width: 920, height: 162 }, frames: [[439, 449]] },
    // `map-detail` [920,480,304,172] is the card, whose bottom border reaches y652; its text (Supplier Invoice Reconciler,
    // AP-RULE-009 · Evidence, INC-0042 · Evidence, Close) is ink y501-603 (decoded f80).
    'SC16 detail card text': { rect: { x: 934, y: 498, width: 228, height: 108 }, frames: [[70, 89]] },
    // H-132 lower panels (decoded f460): Incidents `1 contained incident` / `INC-0042 · Closed` / `Separate incident
    // population` ink y478-549; Release state `v1.1 · Expanded` / `Repaired - Validated` ink y487-541. On f450-452 of the
    // 1.05 cut (owner: centred on cc-verified + cc-exceptions) the Incidents third line dips up to 7 px into the strip;
    // H-132 has no subtitle ("TEXT: ... no subtitle"), so these two boxes are guarded on screen only (strip: false; logged).
    'SC33 Incidents text': { rect: { x: 303, y: 476, width: 200, height: 76 }, frames: [[450, 479]], strip: false },
    'SC33 Release state text': { rect: { x: 792, y: 485, width: 146, height: 59 }, frames: [[450, 479]], strip: false },
  },
  // Recorded presses (first frame) and hovers whose view position is guarded.
  pointer: [14, 75, 89, 103, 136, 165, 195, 224, 256, 285, 313, 406],
};
const MAP = ['map-workflow', 'map-rule-009', 'map-rule-017', 'map-agent', 'map-incident'];
const POLICY = ['policy-diff', 'policy-effective', 'impact-playbook', 'impact-agent', 'impact-tests', 'review-boundary-tests'];
const VERSIONS = ['version-playbook', 'version-v01', 'version-v02', 'version-v10', 'version-v11', 'version-compare-evaluation', 'version-compare-repair', 'restore-previous'];
const CC = ['cc-verified', 'cc-exceptions', 'cc-incidents', 'cc-release'];
const NOTICES = ['notice-N-01', 'notice-N-02', 'notice-N-03', 'notice-N-04', 'notice-N-05'];
const ROWS = ['cap-row-gmail', 'cap-row-netsuite', 'cap-row-google-sheets', 'cap-row-slack', 'cap-row-zoom', 'cap-row-hubspot', 'cap-row-chrome'];
// Allowed presses (first frame of each press) and the anchor each must land on (rect of the frame before when the
// landing changes the screen). Request approval, Submit and Restore are never pressed.
const PRESSES = [
  [F_.selectPress, 'map-agent'], [F_.guidePress, 'guide-me', F_.guidePress - 1], [F_.comparePress, 'version-compare-evaluation'],
  [F_.exportPress, 'audit-export', F_.exportPress - 1], [F_.bellPress, 'bell'],
];
const BEATS = {
  'H-117 Operations Map: workflow, rules, agent, incident f0-89; Reconciler selected at f14': () => MAP.every((a) => visibleOn(a, 0, 89)) && pressAt(F_.selectPress, 'map-agent'),
  'H-119 detail card absent until its slide, settled from f70 to f89': () => hiddenOn('map-detail', 0, F_.detail[0] - 1) && visibleOn('map-detail', F_.detail[1], 89),
  'H-119 pointer along the highlighted edge (travel f61-75, rests at the edge to f89)': () => range(61, 74).every((f) => cursorAt(f).phase === 'travel')
    && range(F_.edgeRest, 89).every((f) => cursorAt(f).visible && cursorAt(f).x === 844 && cursorAt(f).y === 247),
  'H-120/H-121 policy change, impact rows and boundary-tests button f90-149': () => POLICY.every((a) => visibleOn(a, F_.policyCut, 149)),
  'H-121 proposed boundary tests from the glyph resolve': () => visibleOn('boundary-tests', F_.glyphs[1], 149),
  'H-121 impacted items hovered': () => hoverOn('impact-agent', F_.impactAgentHover, 149),
  'H-122 one peer-fix HUD over the NetSuite form; Guide Me pressed': () => ['hud-peer-fix', 'tax-validation', 'tax-id-field'].every((a) => visibleOn(a, F_.hud[1], 179)),
  'H-123 12% draft, blocked panel and Request approval f180-209; blocked action hovered, never pressed': () => ['discount-draft', 'discount-field', 'blocked-action', 'blocked-submit', 'request-approval'].every((a) => visibleOn(a, F_.hubCut, 209))
    && hoverOn('blocked-action', F_.blockedHover, 209) && hiddenOn('approval-requested', 0, FRAMES - 1),
  'H-124 five version records, v0.1 vs v0.2 compared, rollback control': () => VERSIONS.every((a) => visibleOn(a, F_.versionCut, 239)) && visibleOn('version-comparison', F_.diff[1], 239)
    && hiddenOn('version-restore-dialog', 0, FRAMES - 1),
  'H-125 four command-center panels; exceptions hovered': () => CC.every((a) => visibleOn(a, F_.ccCut, 269)) && hoverOn('cc-exceptions', F_.exceptionsHover, 269),
  'H-126 audit history and export drawer, nothing exported': () => ['audit-export', 'audit-table'].every((a) => visibleOn(a, F_.auditCut, F_.exportPress - 1))
    && visibleOn('audit-drawer', F_.drawer[1], 299) && hiddenOn('audit-complete', 0, FRAMES - 1) && hiddenOn('audit-confirm', 0, FRAMES - 1),
  'H-127 notification centre, one toast': () => [...NOTICES, 'notifications'].every((a) => visibleOn(a, F_.notifyCut, 329)) && visibleOn('notification-toast', F_.toast[0], F_.toast[1]),
  'H-128 no recorded pointer under the stage collage': () => noPointer(F_.collage[0], F_.collage[1]),
  // Row anchors are hidden from the product's scroll (f420): their boxes would move; the scrolled rows are MEASURED instead.
  'H-129-H-131 capability matrix f360-449, rows assembled by f377 and scrolled by f420-438; NetSuite row hovered; no pointer after f420': () =>
    ['capability-matrix', 'cap-headers', 'cap-extras'].every((a) => visibleOn(a, F_.rows[1], 449)) && ROWS.every((a) => visibleOn(a, F_.rows[1], F_.scroll[0] - 1) && hiddenOn(a, F_.scroll[0], 449))
    && ROWS.every((a, i) => hiddenOn(a, 0, F_.matrixCut + 2 * i - 1)) && hoverOn('cap-row-netsuite', F_.rowHover, 419) && noPointer(420, 449),
  'H-132 command center again f450-479, settled, no pointer': () => CC.every((a) => visibleOn(a, F_.summaryCut, FRAMES - 1)) && noPointer(F_.summaryCut, FRAMES - 1),
  'presses only where the storyboard allows, on their anchors': () => PRESSES.every(([f, a, rf]) => pressAt(f, a, rf ?? f))
    && sidecar.cursor.every((c) => c.phase !== 'press' || PRESSES.some(([p]) => c.frame >= p && c.frame <= p + 2)),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-09): stop and ask`);

// ------------------------------------------------------------------ camera plan (scene-local s; 0 = film 142.0)
// Storyboard ms as whole frames (HK-03 D8): 600 ms -> 18 f, 700 ms -> 21 f. camera.js: power2.inOut, 0.6-1.1 s, scale
// 1.0-1.8, first call sets the wide pose at 0, moves never overlap, no clamp, never reduced (KIT-02 D6-D9 owner).
// H-118 (owner D4): a 90 px pan toward the selected `map-agent` at scale 1, f30-48 (the whole of 600 ms inside H-118's
// first 18 frames), hold, return to the full frame f72-90 (lands on the f90 hard cut, so SC31 enters wide). The pan is
// horizontal: the agent's centre is right of the viewport centre, so the world moves 90 px left (90 px of dot grid on the
// right edge). H-132 (owner D6): see SETTLE below. Every other entry is full frame.
const FULL = { x: 0, y: 0, width: 1280, height: 720 };
const agent = rectAt('map-agent', 48);
const PAN = 90 * Math.sign(agent.x + agent.width / 2 - 640);
const PAN_RECT = { x: PAN, y: 0, width: 1280, height: 720 };
const MOVES = [
  { entry: 'H-118 pan 90 px toward map-agent', anchor: 'map-agent', rect: PAN_RECT, at: 30 * F, dur: 18 * F, scale: 1 },
  { entry: 'H-119 return to wide (lands on the f90 cut)', anchor: null, rect: FULL, at: 72 * F, dur: 18 * F, scale: 1 },
];
// H-132: hard cut to scale 1.05 centred on the outcome panels (union of cc-verified and cc-exceptions on f450: the 8 / 2 /
// 0 / 1 lines under JOB-0117 · Partially Complete), then 1.05 -> 1 over 21 f with expo.out. cubic-bezier(.16,1,.3,1) is
// the CSS approximation of easeOutExpo; GSAP's expo.out differs from it by at most 0.012 in progress (0.0002 in scale).
const unionRect = (names, f) => {
  const rs = names.map((n) => rectAt(n, f));
  const x0 = Math.min(...rs.map((r) => r.x)), y0 = Math.min(...rs.map((r) => r.y));
  const x1 = Math.max(...rs.map((r) => r.x + r.width)), y1 = Math.max(...rs.map((r) => r.y + r.height));
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
};
const SETTLE = { entry: 'H-132 cut to 1.05, settle to 1 (expo.out)', anchors: ['cc-verified', 'cc-exceptions'], at: F_.summaryCut * F, dur: 21 * F, scale: 1.05 };
SETTLE.rect = unionRect(SETTLE.anchors, F_.summaryCut);
const ACTION = [64, 36, 1152, 648];
const STRIP = [128, 630, 1024, 58];
const pose = (rect, s) => ({ x: 640 - s * (rect.x + rect.width / 2), y: 360 - s * (rect.y + rect.height / 2), scale: s });
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2); // GSAP power2.inOut
const expoOut = (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p)); // GSAP expo.out
const view = (p, r) => [p.x + p.scale * r.x, p.y + p.scale * r.y, p.scale * r.width, p.scale * r.height];
const inside = (a, b) => a[0] >= b[0] - 1e-6 && a[1] >= b[1] - 1e-6 && a[0] + a[2] <= b[0] + b[2] + 1e-6 && a[1] + a[3] <= b[1] + b[3] + 1e-6;
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const gridOf = (p) => {
  const wb = [-p.x / p.scale, -p.y / p.scale, 1280 / p.scale, 720 / p.scale];
  return { left: r3(Math.max(0, -wb[0]) * p.scale), top: r3(Math.max(0, -wb[1]) * p.scale),
    right: r3(Math.max(0, wb[0] + wb[2] - 1280) * p.scale), bottom: r3(Math.max(0, wb[1] + wb[3] - 720) * p.scale) };
};

let prev = { x: 0, y: 0, scale: 1, end: 0 };
const plan = [];
for (const m of MOVES) {
  if (!onGrid(m.at) || !onGrid(m.dur)) throw new Error(`${m.entry}: off the 30 fps grid`);
  if (m.at <= 0) throw new Error(`${m.entry}: nothing but the wide hold sits at exactly 0 (seek safety)`);
  if (m.dur < 0.6 - 1e-9 || m.dur > 1.1 + 1e-9 || m.scale < 1 || m.scale > 1.8) throw new Error(`${m.entry}: outside camera.js ranges`);
  if (m.at < prev.end - 1e-9) throw new Error(`${m.entry}: overlaps the previous move`);
  const land = Math.round((m.at + m.dur) * FPS);
  if (m.anchor && !rectAt(m.anchor, land)) throw new Error(`${m.entry}: anchor ${m.anchor} is not visible on frame ${land}`);
  const p = pose(m.rect, m.scale);
  plan.push({ ...m, land, pose: { x: r3(p.x), y: r3(p.y), scale: p.scale }, from: { x: prev.x, y: prev.y, scale: prev.scale }, grid: gridOf(p) });
  prev = { ...p, end: m.at + m.dur };
}
if (SETTLE.at < prev.end - 1e-9 || !onGrid(SETTLE.at) || !onGrid(SETTLE.dur)) throw new Error('H-132 settle overlaps or is off the grid');
SETTLE.pose = pose(SETTLE.rect, SETTLE.scale);
SETTLE.pose = { x: r3(SETTLE.pose.x), y: r3(SETTLE.pose.y), scale: SETTLE.scale };
SETTLE.grid = gridOf(SETTLE.pose);
const poseAt = (t) => {
  let cur = { x: 0, y: 0, scale: 1 };
  for (const m of plan) {
    if (t < m.at) break;
    const u = Math.min(1, (t - m.at) / m.dur), e = ease(u);
    cur = { x: m.from.x + (m.pose.x - m.from.x) * e, y: m.from.y + (m.pose.y - m.from.y) * e, scale: m.from.scale + (m.pose.scale - m.from.scale) * e };
  }
  if (t >= SETTLE.at - 1e-9) {
    const u = (t - SETTLE.at) / SETTLE.dur, e = expoOut(u > 1 - 1e-9 ? 1 : u);
    cur = { x: SETTLE.pose.x * (1 - e), y: SETTLE.pose.y * (1 - e), scale: SETTLE.scale + (1 - SETTLE.scale) * e };
  }
  return cur;
};
const isWide = (p) => Math.abs(p.scale - 1) < 1e-9 && Math.abs(p.x) < 1e-9 && Math.abs(p.y) < 1e-9;
// The pan is 90 px at scale 1 over 18 f inside H-118, toward the agent; wide on f0-30, on the f90 cut and to f449; the
// H-132 settle is exactly 1.05 -> 1 over 21 f from the f450 cut.
if (plan[0].from.scale !== 1 || plan[0].pose.scale !== 1 || Math.abs(Math.hypot(plan[0].pose.x, plan[0].pose.y) - 90) > 1e-9 || Math.round(plan[0].at * FPS) !== 30 || plan[0].land !== 48) throw new Error('H-118 pan must be 90 px over f30-48 at scale 1');
const agentView = (f) => { const p = poseAt(f * F), r = rectAt('map-agent', f); return Math.abs(p.x + r.x + r.width / 2 - 640); };
if (!(agentView(48) < agentView(30))) throw new Error('the H-118 pan must bring the selected agent toward the centre');
if (plan[1].anchor !== null || plan[1].land !== F_.policyCut) throw new Error('the return must land wide on the f90 cut');
for (const f of [...range(0, 30), ...range(F_.policyCut, F_.summaryCut - 1)]) if (!isWide(poseAt(f * F))) throw new Error(`not wide at frame ${f}`);
if (Math.abs(poseAt(F_.summaryCut * F).scale - 1.05) > 1e-9 || Math.round(SETTLE.dur * FPS) !== 21 || !isWide(poseAt((F_.summaryCut + 21) * F))) throw new Error('H-132 must cut to 1.05 on f450 and be wide from f471');

// Relied anchors and measured text: on screen and clear of the strip on every frame; inside action-safe on every frame
// whose pose is not the identity.
const MEASURED = F_.measured;
const RELIED = [
  { frames: [0, 89], anchors: MAP },
  { frames: [F_.policyCut, 149], anchors: POLICY },
  { frames: [F_.glyphs[1], 149], anchors: ['boundary-tests'] },
  { frames: [F_.hud[1], 179], anchors: ['hud-peer-fix', 'tax-validation', 'tax-id-field'] },
  { frames: [F_.hubCut, 209], anchors: ['discount-draft', 'blocked-action', 'request-approval'] },
  { frames: [F_.versionCut, 239], anchors: VERSIONS },
  { frames: [F_.diff[1], 239], anchors: ['version-comparison'] },
  { frames: [F_.panels[1], 269], anchors: CC },
  { frames: [F_.auditCut, 299], anchors: ['audit-export', 'audit-table'] },
  { frames: [F_.notifyCut, 329], anchors: [...NOTICES, 'filter-all', 'filter-approvals', 'filter-incidents', 'filter-reminders'] },
  { frames: [F_.toast[0] + 4, F_.toast[1]], anchors: ['notification-toast'] },
  { frames: [F_.rows[1], F_.scroll[0] - 1], anchors: ['cap-headers', ...ROWS.slice(0, 4)] },
  { frames: [F_.scroll[1], 449], anchors: ['cap-headers'] },
  // At the 1.05 cut the lower panels' boxes reach y704; their text is guarded through MEASURED.
  { frames: [F_.summaryCut, FRAMES - 1], anchors: ['cc-verified', 'cc-exceptions'] },
];
const edgeLog = [], stripLog = [];
for (let f = 0; f < FRAMES; f++) {
  const p = poseAt(f * F);
  const list = [];
  for (const g of RELIED) if (f >= g.frames[0] && f <= g.frames[1]) list.push(...g.anchors.map((a) => [a, rectAt(a, f), true]));
  for (const [k, m] of Object.entries(MEASURED)) if (m.frames.some(([a, b]) => f >= a && f <= b)) list.push([k, m.rect, m.strip !== false]);
  for (const [a, r, guardStrip] of list) {
    if (!r) throw new Error(`relied anchor ${a} is not visible on frame ${f}`);
    const v = view(p, r);
    if (!inside(v, [0, 0, 1280, 720])) throw new Error(`${a} leaves the frame at frame ${f} (${v.map(r3)})`);
    if (!isWide(p) && !inside(v, ACTION)) edgeLog.push([f, a, v.map(r3)]);
    if (hits(v, STRIP)) {
      if (guardStrip) throw new Error(`${a} enters the caption strip at frame ${f} (${v.map(r3)})`);
      stripLog.push([f, a, r3(v[1] + v[3] - STRIP[1])]);
    }
  }
}
// On the moved poses the relied text the entry is about may not sit further outside action-safe than it does at the full
// frame (the capture's own layout puts INC-0042 [1080,400,160,64] 24 px right of action-safe when wide; the pan moves it
// inward): the graph nodes during the pan (H-118/H-119), the outcome panels during the settle (H-132).
const box = (r) => [r.x, r.y, r.width, r.height];
const overflow = (v) => Math.max(0, ACTION[0] - v[0], ACTION[1] - v[1], v[0] + v[2] - ACTION[0] - ACTION[2], v[1] + v[3] - ACTION[1] - ACTION[3]);
for (const [f, a, v] of edgeLog) {
  if (!((f < F_.policyCut && MAP.includes(a)) || (f >= F_.summaryCut && ['cc-verified', 'cc-exceptions'].includes(a)))) continue;
  if (overflow(v) > overflow(box(rectAt(a, f))) + 1e-6) throw new Error(`${a} leaves the action-safe box at frame ${f} (${v})`);
}
// Every recorded press and hover stays on screen and out of the caption strip under the eased pose.
const clickView = F_.pointer.map((f) => {
  const c = cursorAt(f), p = poseAt(f * F), v = [p.x + p.scale * c.x, p.y + p.scale * c.y];
  if (!c.visible || v[0] < 0 || v[0] > 1280 || v[1] < 0 || v[1] > 720) throw new Error(`recorded pointer off screen at frame ${f}`);
  if (hits([v[0], v[1], 1, 1], STRIP)) throw new Error(`recorded pointer in the caption strip at frame ${f} (${v.map(r3)})`);
  return { frame: f, film: r3(FILM0 + f * F), recorded: [c.x, c.y], view: v.map(r3), phase: c.phase };
});

// Inline only the anchors the camera uses, sidecar-shaped with full per-frame arrays (KIT-02 D9); never fetched.
const USED = [...new Set([...plan.filter((m) => m.anchor).map((m) => m.anchor), ...SETTLE.anchors])];
const SIDECAR = {
  cut: sidecar.cut, clipId: sidecar.clipId, fps: sidecar.fps, width: sidecar.width, height: sidecar.height,
  coordinateSpace: sidecar.coordinateSpace, frameCount: sidecar.frameCount, durationSeconds: sidecar.durationSeconds,
  anchors: Object.fromEntries(USED.map((a) => [a, sidecar.anchors[a]])),
};

// ------------------------------------------------------------------ H-128 stage collage (GAP-STG-H-memory, STG-13)
// The kit group, unchanged, with montage.html's memory-slot-1 / memory-slot-2 `.kit-texture` elements pasted into the frame
// bodies (KIT-05d D2 geometry: --kit-x:0; --kit-y:0; --kit-w:496px; --kit-h:256px; opacity .2). The textures are the
// owner-accepted blurred stand-ins (KIT-01 D1; slots.json `accepted-standin-final`): not user screenshots, never evidence,
// no slot label rendered (the labels stay in data-kit-slot attributes). It sits in a timed full-frame wrapper above the
// clip from f330 to f359 (hard cut in at 153.0, hard cut out at 154.0) with its own bone grid; the camera is wide there.
const texture = (n) => {
  const m = block(montage, `memory-slot-${n}`).match(new RegExp(`<div id="SCENE-memory-${n}" class="kit-texture"[^>]*>[\\s\\S]*?</div>`));
  if (!m) throw new Error(`montage memory-slot-${n} texture element not found`);
  return m[0].replace(/style="[^"]*"/, 'style="--kit-x:0px; --kit-y:0px; --kit-w:496px; --kit-h:256px; --kit-texture-opacity:.2;"');
};
const mem = block(evidence, 'memory-collage')
  .replace('<!-- montage memory-slot-1 .kit-texture -->', texture(1))
  .replace('<!-- montage memory-slot-2 .kit-texture -->', texture(2));
if (/<!-- montage/.test(mem)) throw new Error('texture slots not pasted');
const H128 = { start: F_.collage[0] * F, dur: (F_.collage[1] - F_.collage[0] + 1) * F, drift: { at: (F_.collage[0] + 3) * F, duration: 18 * F, distance: 20 } };

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      <video id="SCENE-clip" class="clip hk13-clip" data-start="0" data-duration="16" data-media-start="0" data-track-index="1" data-var-src="clip-h4h-breadth" src="${CLIP}" muted playsinline></video>
      <div id="SCENE-h128" class="clip hk13-h128" data-start="${r3(H128.start)}" data-duration="${r3(H128.dur)}" data-track-index="2" data-layout-allow-overlap>
        ${GRID}
${mem.split('\n').map((l) => `        ${l}`).join('\n')}
      </div>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline
const call = (m) => {
  const rect = m.anchor
    ? `(function (a) { return { x: ${Math.abs(PAN)} * Math.sign(a.x + a.width / 2 - 640), y: 0, width: 1280, height: 720 }; })(kitCameraAnchorRect(SIDECAR, "${m.anchor}", kitCameraFrameAt(SIDECAR, ${m.land} * F, 0)))`
    : 'KIT_CAMERA_FULL';
  return `out.camera.push(kitCameraToAnchor(tl, W, ${rect}, { at: ${Math.round(m.at * FPS)} * F, duration: ${Math.round(m.dur * FPS)} * F, scale: ${m.scale} }));`;
};
const settleRect = `kitCameraAnchorRect(SIDECAR, "cc-verified", ${F_.summaryCut}), kitCameraAnchorRect(SIDECAR, "cc-exceptions", ${F_.summaryCut})`;
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* 600 ms -> 18 f, 700 ms -> 21 f */
    var W = "#SCENE-world", out = { camera: [] };

    /* H-117 (0-1, film 142.0, hard cut from HK-12's last frame): the Operations Map, workflow, AP-RULE-009 / AP-RULE-017,
       Supplier Invoice Reconciler and INC-0042; the recorded pointer selects the Reconciler at f14 and the product darkens
       its edges over 150 ms (neutral ink, no cyan). */

    /* H-118 (1-2): camera pans 90 px over 600 ms toward the selected agent (the pan rect is the full frame shifted 90 px
       toward map-agent's centre on the landing frame f48); Workflow · Rule · Agent · Incident. */
    ${call(plan[0])}

    /* H-119 (2-3): the product slides the detail card in (f66-70) citing AP-RULE-009 and INC-0042 with separate evidence
       links; the recorded pointer runs along the highlighted edge. Back to the full frame, landing on the f90 cut. */
    ${call(plan[1])}

    /* H-120-H-127 (3-11): full frame; every motion is the product's (change card 400 ms, glyph resolve 150 ms, HUD 150 ms,
       stop glyph 150 ms, diff 150 ms, panels settle 400 ms, audit drawer 150 ms, one toast 150 ms). */

    /* H-128 (11-12): the stage memory collage (#SCENE-h128, timed f330-359): two dimmed texture frames drift 20 px apart on
       separate planes over 600 ms; two separate fictional \`Reviewed evidence\` cards. */
    out.mem = kitMemDrift(tl, "#SCENE-mem", { at: ${Math.round(H128.drift.at * FPS)} * F, duration: ${Math.round(H128.drift.duration * FPS)} * F, distance: ${H128.drift.distance} });

    /* H-129-H-131 (12-15): full frame; the product assembles the matrix rows (70 ms stagger), outlines the hovered NetSuite
       row and scrolls the matrix up 80 px over 600 ms. */

    /* H-132 (15-16): hard cut back to the Command Center (JOB-0117 · Partially Complete, 8 Verified Complete · 2 Escalated ·
       0 Approval Required · 1 Outcome Unknown). The camera cuts to 1.05 centred on the outcome panels and settles to 1 over
       700 ms with expo.out: an instant fromTo (wide -> 1.05) then the settle, both explicit, after camera.js's wide hold at 0.
       Seek-safe: no tl.set, both ends written, nothing at exactly 0, the two changes of the transform on f450 are one instant
       change and one tween starting from its end state. */
    var SR = kitCameraPose((function (a, b) {
      var x0 = Math.min(a.x, b.x), y0 = Math.min(a.y, b.y), x1 = Math.max(a.x + a.width, b.x + b.width), y1 = Math.max(a.y + a.height, b.y + b.height);
      return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
    })(${settleRect}), { scale: ${SETTLE.scale} });
    tl.fromTo(W, { x: 0, y: 0, scale: 1, transformOrigin: "0px 0px" }, { x: SR.x, y: SR.y, scale: SR.scale, transformOrigin: "0px 0px", duration: 0, ease: "none", immediateRender: false }, ${F_.summaryCut} * F);
    tl.fromTo(W, { x: SR.x, y: SR.y, scale: SR.scale, transformOrigin: "0px 0px" }, { x: 0, y: 0, scale: 1, transformOrigin: "0px 0px", duration: 21 * F, ease: "expo.out", immediateRender: false }, ${F_.summaryCut} * F);
    out.settle = { at: ${F_.summaryCut} * F, duration: 21 * F, from: SR };

    /* Build-time facts for QA (read by work/qa-hk13.js); no playback logic reads them. */
    out.moves = ${JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor, rect: m.rect, land: m.land, pose: m.pose })))};
    out.settlePlan = ${JSON.stringify({ rect: SETTLE.rect, pose: SETTLE.pose, frame: F_.summaryCut })};
    out.sidecar = SIDECAR;
    out.cuts = ${JSON.stringify(F_.cuts)};
    out.cyan = ${JSON.stringify(F_.cyan)};
    out.collage = ${JSON.stringify(F_.collage)};
    out.pointer = ${JSON.stringify(clickView)};
    window.__hk13 = out;
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK13_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk13-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }
    /* H-128 stage collage: a full-frame bone field above the clip (its own grid, aligned with the world grid). */
    .hk13-h128 { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; z-index: 2; }`;

const vars = [
  { id: 'clip-h4h-breadth', type: 'string', label: 'Clip hk-h4h-breadth (480 frames)', default: CLIP },
  { id: 'memory-1', type: 'image', label: 'Texture slot 1', default: 'assets/kit/textures/texture-1-work-app.png' },
  { id: 'memory-2', type: 'image', label: 'Texture slot 2', default: 'assets/kit/textures/texture-2-grid.png' },
  { id: 'memory-label', type: 'string', label: 'Memory card label', default: 'Reviewed evidence' },
];
const index = read('index.html');
for (const v of vars.slice(0, 3)) {
  if (!index.includes(JSON.stringify(v))) throw new Error(`root ${v.id} default differs; scene and root defaults must match (HK-00 D5)`);
}
for (const n of [1, 2]) if (!existsSync(join(ROOT, vars[n].default))) throw new Error(`missing texture ${vars[n].default} (KIT-01)`);

const header = `<!--
  ${ID} (HK-13): H4 breadth montage and command center, H-117-H-132, film 02:22-02:38, host 142/16, local 0-16.
  GENERATED by work/build-hk13.mjs from assets/kit/snippets/ (stage, camera.js, montage, evidence); edit the builder and
  re-run it rather than this file. Clip: ${CLIP} (480 frames, CAP-09 re-capture, copied unchanged, mounted once from
  frame 0). Camera: H-118 pan 90 px at scale 1 (f30-48), return wide f72-90; H-132 cut to 1.05 on the outcome panels,
  settle to 1 over 21 f (expo.out). H-128 (f330-359) is the kit memory collage over the capture (owner-accepted stand-in
  textures, never evidence). Every other motion is the product's; the only pointer is the recorded one. No cyan, no audio,
  no captions. Sidecar anchors inlined: ${USED.join(', ')}. Decisions: work/HK-13-notes.md, work/HK-13-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK13_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(montage, 'style'))}
${styleBody(block(evidence, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars)}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${scriptBody(block(evidence, 'script'))}
    var SIDECAR = ${JSON.stringify(SIDECAR)};
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) if (!onGrid(+m[2])) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
const media = [...body.matchAll(/<(video|audio|canvas)\b[^>]*>/g)].map((m) => m[0]);
if (media.length !== 1 || !/^<video/.test(media[0])) throw new Error('exactly one moving medium: the capture');
const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
if (imgs.length !== 2 || !imgs.every((i) => /data-var-src="memory-[12]"/.test(i) && /alt=""/.test(i) && /role="presentation"/.test(i))) throw new Error('exactly the two memory textures as images (alt "", presentation)');
const v = media[0];
if (!/\sid="/.test(v) || !/class="clip/.test(v) || !/\smuted[\s>]/.test(v) || !/\splaysinline[\s>]/.test(v)) throw new Error('video needs id, class clip, muted, playsinline');
if (/data-has-audio|autoplay|\sloop|controls|data-playback-rate|filter/.test(v)) throw new Error('video carries audio, playback control or a filter');
if (!/data-start="0" data-duration="16" data-media-start="0"/.test(v) || !/data-var-src="clip-h4h-breadth"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
// The only text the scene draws: the two `Reviewed evidence` labels inside the H-128 collage.
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length !== 2 || !texts.every((t) => t === 'Reviewed evidence')) throw new Error(`the scene draws only the two \`Reviewed evidence\` labels; found ${JSON.stringify(texts)}`);
if (/USER SCREENSHOT/.test(body.replace(/data-kit-slot="[^"]*"/g, ''))) throw new Error('slot labels are never rendered');
const outside = body.replace(/<div id="SCENE-h128"[\s\S]*$/, '');
if (/kit-card|kit-mem|<img/.test(outside)) throw new Error('stage cards and textures live only inside the H-128 wrapper');
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from)\(|kitVerifiedRingClose|kitTransition/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if ((CALLS.match(/kitCameraToAnchor\(/g) || []).length !== MOVES.length) throw new Error('camera calls must equal the MOVES table');
if ((CALLS.match(/tl\.fromTo\(W,/g) || []).length !== 2) throw new Error('the H-132 cut and settle are the only hand-written world tweens');
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK13_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: the scene paints none (decision 3, KIT-04 D24)');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-13 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK13_STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer-|privacy-mask|kit-mask|kq-|kit-ring|identity|wipe/.test(body)) throw new Error('no synthetic pointer, ring, wipe, mask or harness element');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB); anchors ${USED.join(', ')}`);
console.log(JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor ? `${m.anchor}@f${m.land}` : 'KIT_CAMERA_FULL',
  film: [r3(FILM0 + m.at), r3(FILM0 + m.at + m.dur)], frames: [Math.round(m.at * FPS), m.land], rect: m.rect, pose: m.pose, grid: m.grid }))));
console.log(JSON.stringify({ settle: { film: [r3(FILM0 + SETTLE.at), r3(FILM0 + SETTLE.at + SETTLE.dur)], rect: SETTLE.rect, pose: SETTLE.pose, grid: SETTLE.grid } }));
console.log(JSON.stringify(clickView));
console.log(JSON.stringify({ stripLog }));
console.log(JSON.stringify({ actionSafeOnMovedPoses: edgeLog.length ? [edgeLog[0], edgeLog.at(-1), edgeLog.length, [...new Set(edgeLog.map((e) => e[1]))]] : [] }));
const RUNS = ['map-detail', 'policy-diff', 'boundary-tests', 'hud-peer-fix', 'blocked-action', 'version-comparison', 'cc-verified', 'audit-drawer', 'notification-toast', 'capability-matrix', 'cap-row-zoom'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
