// HK-03 scene builder: writes compositions/hk-h3a-lifecycle.html (H-027-H-036, host 52/10, scene-local 0-10).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited), replaces the SCENE- prefix with
// hk-h3a-lifecycle-, adds the scene-owned lifecycle micro-artifacts (KIT-04 D18) and appends every helper call to ONE
// paused timeline. Frame 0 equals HK-02's last frame (KIT-05f D8): camera wide, lifecycle undrawn, static orbit.
//   node work/build-hk03.mjs            (run from demo/video/hackathon/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h3a-lifecycle';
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
const r3 = (n) => Math.round(n * 1000) / 1000;

const stage = read('assets/kit/snippets/stage.html');
const identity = read('assets/kit/snippets/identity.html');
const fonts = read('assets/kit/snippets/fonts.css');
const camera = read('assets/kit/snippets/camera.js');

// ------------------------------------------------------------------ kit geometry (authored px, identity.html header)
const C = [640, 330], R = 230;
const NAMES = ['Observe', 'Understand', 'Review', 'Publish', 'Compile', 'Simulate', 'Authorize', 'Execute', 'Verify',
  'Diagnose', 'Correct', 'Repair', 'Re-evaluate', 'Release'];
const clockXY = (deg) => [C[0] + R * Math.sin(deg * Math.PI / 180), C[1] - R * Math.cos(deg * Math.PI / 180)];
const NODE = Object.fromEntries(NAMES.map((n, i) => [n, clockXY((i - 3) * 360 / 14)]));
const nodeBox = (n) => [NODE[n][0] - 9, NODE[n][1] - 9, 18, 18];

// Lifecycle block. One scene change: the `Authorize · Execute` pair moves 30 px down (top 320 -> 350) so the
// storyboard's execution card near (935,330) sits above it ("Authorize · Execute sits below", H-032).
const P3_FROM = 'id="SCENE-lc-p3" class="kit-lc-pair" data-kit-steps="Authorize,Execute" style="left:888px; top:320px;';
let LC = block(identity, 'lifecycle');
if (!LC.includes(P3_FROM)) throw new Error('lifecycle p3 markup changed in the kit; re-check the H-032 layout');
LC = LC.replace(P3_FROM, P3_FROM.replace('top:320px', 'top:350px'));

// Label boxes read from the (scene) lifecycle markup: [x, y, w, 20].
const boxOf = (re) => { const m = LC.match(re); if (!m) throw new Error(`no box for ${re}`); return [+m[1], +m[2], +m[3], 20]; };
const SINGLE = Object.fromEntries(NAMES.map((n, i) => [n, boxOf(new RegExp(`id="SCENE-lc-l${i + 1}"[^>]*style="left:([\\d.]+)px; top:([\\d.]+)px; width:([\\d.]+)px`))]));
const PAIRS = [['Review', 'Publish'], ['Compile', 'Simulate'], ['Authorize', 'Execute'], ['Verify', 'Diagnose'], ['Correct', 'Repair'], ['Re-evaluate', 'Release']];
const PAIR = Object.fromEntries(PAIRS.map((p, i) => [p.join(' · '), boxOf(new RegExp(`id="SCENE-lc-p${i + 1}"[^>]*style="left:([\\d.]+)px; top:([\\d.]+)px; width:([\\d.]+)px`))]));
const HEADING = [640 - 92.2, 412, 184.4, 24];          // 16 chars x (9.6 + 1.92 tracking) centred on x640
const ORBIT = [640 - 66.7, 330 - 66.7, 133.4, 133.4];

// ------------------------------------------------------------------ scene artifacts (KIT-04 D18: scene work)
// Every card is a stage card (.kit-card: 2 px ink, 6 px hard shadow). Cards without exact storyboard/inventory copy are
// textless and abstract; the kit microcards carry their exact labels (GAP-STG-H-lifecycle). Boxes are outer [x, y, w, h].
const ART = {
  desk: [196, 232, 120, 80],       // H-028 desktop card with the consent toggle (upper-left arc, left of Observe)
  src: [344, 60, 64, 52],          // H-029 source card (centre x376)
  evd: [494, 192, 72, 52],         // H-029 evidence card (centre x530, inside the ring)
  def: [912, 150, 56, 72],         // H-031 definition sheet (right of the orbit)
  grid: [984, 160, 64, 52],        // H-031 miniature test grid
  exec: [900, 298, 72, 40],        // H-032 execution card near (935,330), right of the approval gate
  inc: [892, 446, 52, 48],         // H-033 incident frame (question circle, decision 9: no triangle)
  grid2: [478, 438, 52, 40],       // H-035 test grid reappears on the lower-left arc
};
const MC = {                       // kit microcards: exact labels; glyph cards widened by 28 px (20 px glyph + 8 px gap)
  suggested: { box: [188, 84, 136, 44], glyph: 'person' },     // H-030 reviewer card, upper-left (KIT-04 D18)
  owner: { box: [1006, 232, 148, 44] },                         // H-032 (kit position)
  readback: { box: [1000, 420, 192, 44] },                      // H-033 independent evidence (kit position)
  correction: { box: [828, 566, 192, 44], glyph: 'person' },    // H-034 human correction (bottom arc, right)
  bounded: { box: [288, 566, 176, 44], glyph: 'sheet' },        // H-034 bounded repair sheet (bottom arc, left)
  regression: { box: [112, 376, 164, 44] },                     // H-035 (kit position)
};
// Gates: white-filled, 2 px ink outlined bars laid radially across the ring (a visible interruption of the path).
const GATE = {
  auth: { deg: 84, len: 40, th: 10 },    // H-032: after Authorize (77.1 deg), before the execution card
  rel: { deg: 247, len: 40, th: 10 },    // H-035: after Re-evaluate (231.4 deg), before Release (257.1 deg)
};
const gateGeom = (g) => {
  const [x, y] = clockXY(g.deg);
  const ang = Math.atan2(y - C[1], x - C[0]) * 180 / Math.PI;    // radial direction
  const ux = Math.cos(ang * Math.PI / 180), uy = Math.sin(ang * Math.PI / 180);
  const hx = Math.abs(ux) * g.len / 2 + Math.abs(uy) * g.th / 2 + 1, hy = Math.abs(uy) * g.len / 2 + Math.abs(ux) * g.th / 2 + 1;
  return { x: r3(x), y: r3(y), ang: r3(ang), box: [x - hx, y - hy, 2 * hx, 2 * hy] };
};
const GATES = Object.fromEntries(Object.entries(GATE).map(([k, g]) => [k, gateGeom(g)]));
// Connectors (1.5 px ink, drawn by stroke-dashoffset on pathLength 360).
const LINES = {
  src: { pts: [[408, 80], [494, 200]], ends: ['src', 'evd'] },                                   // H-029
  fix: { pts: [[924, 610], [924, 624], [376, 624], [376, 610]], ends: ['correction', 'bounded'] },  // H-034
};

// ------------------------------------------------------------------ build-time layout guards
const shadowed = (b) => [b[0], b[1], b[2] + 6, b[3] + 6];
const overlap = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const boxes = [];
NAMES.forEach((n) => { boxes.push([`label ${n}`, SINGLE[n]]); boxes.push([`node ${n}`, nodeBox(n)]); });
Object.entries(PAIR).forEach(([k, b]) => boxes.push([`pair ${k}`, b]));
boxes.push(['heading', HEADING], ['orbit', ORBIT]);
Object.entries(ART).forEach(([k, b]) => boxes.push([`art ${k}`, shadowed(b)]));
Object.entries(MC).forEach(([k, m]) => boxes.push([`mc ${k}`, shadowed(m.box)]));
Object.entries(GATES).forEach(([k, g]) => boxes.push([`gate ${k}`, g.box]));
const nodeLabelPairs = new Set(NAMES.map((n) => `label ${n}|node ${n}`));
for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
  const [a, ba] = boxes[i], [b, bb] = boxes[j];
  if (!overlap(ba, bb)) continue;
  // Allowed: a single label and the pair label of the same step never coexist (H-036 dips pairs -> singles); gates
  // cross the ring line by design (nodes are checked).
  const pairOf = (lbl) => Object.keys(PAIR).find((k) => k.split(' · ').includes(lbl));
  const isSP = (x, y) => x.startsWith('label ') && y.startsWith('pair ') && y === `pair ${pairOf(x.slice(6))}`;
  if (isSP(a, b) || isSP(b, a) || nodeLabelPairs.has(`${a}|${b}`)) continue;
  if ((a.startsWith('label ') && b.startsWith('pair ')) || (a.startsWith('pair ') && b.startsWith('label '))) {
    const lbl = a.startsWith('label ') ? a.slice(6) : b.slice(6);
    if (!['Observe', 'Understand'].includes(lbl)) continue;   // pairs and the other singles never coexist
  }
  throw new Error(`layout collision: ${a} ${ba.map(r3)} vs ${b} ${bb.map(r3)}`);
}
const segHits = (p, q, b) => {       // segment vs box (sampled every 0.5 px)
  const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * 2);
  for (let i = 0; i <= n; i++) {
    const x = p[0] + (q[0] - p[0]) * i / n, y = p[1] + (q[1] - p[1]) * i / n;
    if (x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[3]) return true;
  }
  return false;
};
for (const [k, l] of Object.entries(LINES)) {
  const own = l.ends.flatMap((e) => [`art ${e}`, `mc ${e}`]);
  for (const [name, b] of boxes) {
    if (own.includes(name)) continue;
    for (let i = 1; i < l.pts.length; i++) if (segHits(l.pts[i - 1], l.pts[i], b)) throw new Error(`connector ${k} crosses ${name}`);
  }
  for (const pt of l.pts) if (pt[1] >= 630) throw new Error(`connector ${k} enters the reserved caption strip`);
}
for (const [name, b] of boxes) if (b[1] + b[3] > 630) throw new Error(`${name} reaches the reserved strip y630 (wide pose)`);

// ------------------------------------------------------------------ entries: timing, focus, camera (scene-local s)
// Node path: KIT-04 D10 (owner decision D1 in work/HK-03-deviations.md). HK-02's incoming frame holds the node at 324 deg;
// H-027 +40 (follows the drawing arc), H-028 +40, then +30 per entry at its start (500 ms), ending at 614 = 254 deg, short
// of the 284-316 deg gap (kitOrbitCheckPath throws if a path ever crosses it). Illustrative, never the 25.714 deg spacing.
const NODE_ANGLES = [324, 364, 404, 434, 464, 494, 524, 554, 584, 614];
const NODE_PATH = NODE_ANGLES.slice(1).map((to, i) => (i === 0
  ? { at: 0, duration: 0.7, from: NODE_ANGLES[0], to, ease: 'expo.out' }
  : { at: i, duration: 0.5, from: NODE_ANGLES[i], to, ease: 'power2.inOut' }));
const ENTRIES = [
  { id: 'H-028', t: 1, names: ['Observe'], label: SINGLE.Observe },
  { id: 'H-029', t: 2, names: ['Understand'], label: SINGLE.Understand },
  { id: 'H-030', t: 3, names: ['Review', 'Publish'], label: PAIR['Review · Publish'] },
  { id: 'H-031', t: 4, names: ['Compile', 'Simulate'], label: PAIR['Compile · Simulate'] },
  { id: 'H-032', t: 5, names: ['Authorize', 'Execute'], label: PAIR['Authorize · Execute'] },
  { id: 'H-033', t: 6, names: ['Verify', 'Diagnose'], label: PAIR['Verify · Diagnose'] },
  { id: 'H-034', t: 7, names: ['Correct', 'Repair'], label: PAIR['Correct · Repair'] },
  { id: 'H-035', t: 8, names: ['Re-evaluate', 'Release'], label: PAIR['Re-evaluate · Release'] },
];
const SCALE = 1.2;
const SAFE = [64, 36, 1216, 630];   // action-safe left/top/right, bottom = reserved caption strip top
const union = (list) => {
  const x0 = Math.min(...list.map((b) => b[0])), y0 = Math.min(...list.map((b) => b[1]));
  const x1 = Math.max(...list.map((b) => b[0] + b[2])), y1 = Math.max(...list.map((b) => b[1] + b[3]));
  return [x0, y0, x1 - x0, y1 - y0];
};
const toView = (b, cx, cy, s = SCALE) => [640 + (b[0] - cx) * s, 360 + (b[1] - cy) * s, b[2] * s, b[3] * s];
const fits = (v) => v[0] >= SAFE[0] && v[1] >= SAFE[1] && v[0] + v[2] <= SAFE[2] && v[1] + v[3] <= SAFE[3];
// The reserved caption strip [128,630,1024,58] (viewport) stays clear of every label, node, card, gate and connector
// on screen; only the ring stroke may pass behind it (accepted framing, KIT-05c D9 precedent).
const STRIP = [128, 630, 1024, 58];
const inStrip = (v) => overlap(v, STRIP);
const lineBox = (k) => union(LINES[k].pts.map((p) => [p[0] - 1, p[1] - 1, 2, 2]));
const S = shadowed;
const ADDS = {   // boxes each entry adds to the screen (cards with their 6 px shadow, gates, connectors)
  'H-028': [S(ART.desk)], 'H-029': [S(ART.src), S(ART.evd), lineBox('src')], 'H-030': [S(MC.suggested.box)],
  'H-031': [S(ART.def), S(ART.grid)], 'H-032': [GATES.auth.box, S(ART.exec), S(MC.owner.box)], 'H-033': [S(ART.inc), S(MC.readback.box)],
  'H-034': [S(MC.correction.box), S(MC.bounded.box), lineBox('fix')], 'H-035': [S(ART.grid2), GATES.rel.box, S(MC.regression.box)],
};
const present = [HEADING, ORBIT];
const WIDE = { cx: 640, cy: 360, s: 1 };
let prevPose = WIDE;
const ease2 = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);   // power2.inOut
// Every sampled frame of a camera move keeps the strip clear. `old` boxes are on screen for the whole move; `fresh`
// boxes fade in from the entry start, so they count from 0.1 s (sample 5 of 30 over the 0.6 s move).
const moveClear = (a, b, old, fresh = [], freshFrom = 5) => {
  for (let i = 0; i <= 30; i++) {
    const u = ease2(i / 30);
    // camera.js interpolates x, y and scale; express the pose as viewport = world * s + offset
    const oa = [640 - a.cx * a.s, 360 - a.cy * a.s], ob = [640 - b.cx * b.s, 360 - b.cy * b.s];
    const s = a.s + (b.s - a.s) * u, ox = oa[0] + (ob[0] - oa[0]) * u, oy = oa[1] + (ob[1] - oa[1]) * u;
    for (const w of i >= freshFrom ? old.concat(fresh) : old) if (inStrip([w[0] * s + ox, w[1] * s + oy, w[2] * s, w[3] * s])) return false;
  }
  return true;
};
for (const e of ENTRIES) {
  const adds = [...e.names.map(nodeBox), e.label, ...ADDS[e.id]];
  const old = present.slice();
  present.push(...adds);
  const f = union(adds);
  const fc = [f[0] + f[2] / 2, f[1] + f[3] / 2];
  // Halfway between the ring centre and the focus keeps the orbit in frame; lean toward the focus and shift vertically
  // only as far as needed to fit the safe frame and keep the caption strip clear during and after the move.
  let found = null;
  for (let w = 0.5; w <= 1.0001 && !found; w += 0.05) {
    for (let k = 0; k <= 240 && !found; k += 2) for (const dy of k ? [k, -k] : [0]) {
      const cx = C[0] + (fc[0] - C[0]) * w, cy = C[1] + (fc[1] - C[1]) * w + dy;
      const cand = { cx, cy, s: SCALE };
      const last = e === ENTRIES[ENTRIES.length - 1];
      // The last pose also has to survive the H-036 pull-back (singles fade in from 9.167 s = sample 7 of 30 over 0.7 s).
      if (fits(toView(f, cx, cy)) && moveClear(prevPose, cand, old, adds) &&
        (!last || moveClear(cand, WIDE, old.concat(adds), NAMES.map((n) => SINGLE[n]), 7))) { found = { cx, cy, w, dy }; break; }
    }
  }
  if (!found) throw new Error(`${e.id}: no ${SCALE} pose fits the focus and keeps the caption strip clear`);
  const pose = { cx: found.cx, cy: found.cy, s: SCALE };
  prevPose = pose;
  e.cam = [r3(found.cx - 1), r3(found.cy - 1), 2, 2];
  e.focusBox = f.map(r3);
  e.view = toView(f, found.cx, found.cy).map(r3);
  e.lean = [r3(found.w), found.dy];
}
// H-036 pull-back to wide: everything incl. the fourteen singles (from 9.167 s) stays clear on every sampled frame.
if (!moveClear(prevPose, WIDE, present, NAMES.map((n) => SINGLE[n]), 7)) throw new Error('H-036 pull-back crosses the caption strip');

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const FULL = 'left:0; top:0; width:1280px; height:720px;';
const card = (cid, b, inner) =>
  `<div id="SCENE-${cid}" class="kit-card hk3-card" style="--kit-x:${b[0]}px; --kit-y:${b[1]}px; --kit-w:${b[2]}px; --kit-h:${b[3]}px;" data-layout-allow-overlap><div class="kit-card-body">${inner}</div></div>`;
const mark = (x, y, w, h = 6) => `<i class="hk3-mark" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;"></i>`;
// Original outlined glyphs (KIT-05a / KIT-05b convention: 1.5 px ink, no fill; never a check, seal or triangle).
const GLYPH = {
  person: '<svg class="hk3-glyph" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="6.5" r="3.5"/><path d="M3.5 17.5c0-4 2.9-6 6.5-6s6.5 2 6.5 6"/></svg>',
  sheet: '<svg class="hk3-glyph" viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3h8v14H6z"/><path d="M8.5 7h3M8.5 10h3"/><path d="M2 6V2h4M14 2h4v4M18 14v4h-4M6 18H2v-4"/></svg>',
  question: '<svg class="hk3-glyph hk3-glyph--24" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.25"/><path d="M7.7 7.7a2.4 2.4 0 1 1 3.5 2.2c-.8.4-1.2.9-1.2 1.8v.4"/><circle class="hk3-dot" cx="10" cy="14.6" r="1"/></svg>',
};
const gridSvg = (w, h) => {   // abstract 3x3 test grid (KIT-05f D11 convention: ink lines, no numbers)
  const x0 = 8, y0 = 8, cw = (w - 16) / 3, ch = (h - 16) / 3, lines = [];
  for (let i = 0; i <= 3; i++) lines.push(`M${r3(x0 + i * cw)} ${y0}V${r3(y0 + 3 * ch)}`, `M${x0} ${r3(y0 + i * ch)}H${r3(x0 + 3 * cw)}`);
  return `<svg class="hk3-grid" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${lines.join('')}"/></svg>`;
};
const IN = (b) => [b[2] - 4, b[3] - 4];   // card body size (2 px border)
const ARTS = [
  // H-028 desktop: a window with a title bar and two field marks, consent shown as an "on" toggle (no check, no text).
  card('a-desk', ART.desk, `<span class="hk3-win" style="left:10px; top:8px; width:96px; height:40px;"></span>${mark(18, 24, 52)}${mark(18, 34, 34)}<span class="hk3-toggle" style="left:10px; top:56px;"><i></i></span>${mark(44, 60, 40)}`),
  card('a-src', ART.src, `${mark(8, 10, 44)}${mark(8, 20, 36)}${mark(8, 30, 44)}${mark(8, 40, 24)}`),
  card('a-evd', ART.evd, `<svg class="hk3-glyph" style="position:absolute; left:8px; top:14px;" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5h7l3 3v12H5z"/><path d="M12 2.5v3h3"/></svg>${mark(34, 16, 26)}${mark(34, 26, 20)}`),
  card('a-def', ART.def, `${mark(8, 10, 36, 6)}${mark(8, 22, 28)}${mark(14, 32, 26)}${mark(14, 42, 22)}${mark(8, 52, 32)}`),
  card('a-grid', ART.grid, gridSvg(...IN(ART.grid))),
  card('a-exec', ART.exec, `<i class="hk3-block" style="left:8px; top:10px;"></i>${mark(28, 10, 32)}${mark(28, 20, 22)}`),
  card('a-inc', ART.inc, `<span class="hk3-center">${GLYPH.question}</span>`),
  card('a-grid2', ART.grid2, gridSvg(...IN(ART.grid2))),
].map((s) => `      ${s}`).join('\n');
const gateRect = (k) => {
  const g = GATES[k], G = GATE[k];
  return `<rect id="SCENE-gate-${k}" class="hk3-gate" x="${r3(g.x - G.len / 2)}" y="${r3(g.y - G.th / 2)}" width="${G.len}" height="${G.th}" rx="2" transform="rotate(${g.ang} ${g.x} ${g.y})" pathLength="360"/>`;
};
const linePath = (k) => `<path id="SCENE-ln-${k}" class="hk3-line" d="M${LINES[k].pts.map((p) => p.join(' ')).join(' L')}" pathLength="360"/>`;
const ART_SVG = `<svg id="SCENE-art-svg" class="hk3-svg" viewBox="0 0 1280 720" aria-hidden="true">${linePath('src')}${linePath('fix')}${gateRect('auth')}${gateRect('rel')}</svg>`;

// Microcards: the kit block, repositioned for this scene, glyph cards widened (labels unchanged, exact copy).
let MCS = block(identity, 'microcards');
for (const [k, m] of Object.entries(MC)) {
  const re = new RegExp(`(<div id="SCENE-mc-${k}" class="kit-card kit-mc") style="[^"]*">(<span class="kit-mc-label">[^<]+</span>)</div>`);
  if (!re.test(MCS)) throw new Error(`microcard ${k} markup changed in the kit`);
  const [x, y, w, h] = m.box;
  MCS = MCS.replace(re, `$1 style="--kit-x:${x}px; --kit-y:${y}px; --kit-w:${w}px; --kit-h:${h}px;" data-layout-allow-overlap>${m.glyph ? GLYPH[m.glyph] : ''}$2</div>`);
}

const WORLD = [
  GRID,
  LC,
  block(identity, 'orbit'),
  `<div id="SCENE-art" class="hk3-layer" style="${FULL}" data-layout-allow-overlap data-layout-allow-overflow>\n      ${ART_SVG}\n${ARTS}\n    </div>`,
  MCS,
];

// ------------------------------------------------------------------ timeline (scene-local seconds; 0 = film 52.0)
const E = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
const cam = (e) => `kitCameraToAnchor(tl, W, ${JSON.stringify({ x: e.cam[0], y: e.cam[1], width: 2, height: 2 })}, { at: ${e.t}, duration: 0.6, scale: ${SCALE} })`;
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* quantum: storyboard ms are whole frames (150 ms -> 5 frames, 60 ms -> 2, 350 ms -> 10) */
    var W = "#SCENE-world", LCR = "#SCENE-lc", ORB = "#SCENE-orbit";
    var $ = function (s) { return document.querySelector(s); };
    /* Scene-owned artifact strokes through identity.html's primitive (hold at 0, fromTo both ends, no overlap). */
    function hk03Draw(sel, at, duration, extra) {
      var from = Object.assign({ strokeDashoffset: 360 }, extra ? extra.from : {}), to = Object.assign({ strokeDashoffset: 0 }, extra ? extra.to : {});
      kitIdTween("hk03Draw", tl, $(sel), from, to, at, duration, "power2.inOut");
    }

    /* H-027 (0-1): frame 0 = HK-02's last frame (KIT-05f D8): wide, undrawn ring, no labels, open orbit with the node held
       at 324 deg, heading on. The ring draws clockwise from Observe over 0.7 s; the dark node follows it and holds. */
    kitLifecycleSetup(tl, LCR, { labels: "pairs", drawn: false, revealed: [], link: false });
    kitLifecycleDraw(tl, LCR, { at: 0, duration: 0.7 });

    /* Node: KIT-04 D10 illustrative advances, one per entry (H-027 +40, H-028 +40, H-029-H-035 +30), ink, never in the gap. */
    ${NODE_PATH.map((p) => `kitOrbitNodeTravel(tl, ORB, ${JSON.stringify(p)});`).join('\n    ')}

    /* H-028 (1-2): Observe +100 ms; desktop card with the consent toggle on the upper-left arc; node advances. */
    var cams = [${cam(E['H-028'])}];
    kitLifecycleReveal(tl, LCR, ["Observe"], { at: 1.1 });
    kitLifecycleCardsIn(tl, ["#SCENE-a-desk"], { at: 1.1, duration: 0.4 });

    /* H-029 (2-3): Understand; source and evidence cards flank the second segment; the line draws 500 ms. */
    cams.push(${cam(E['H-029'])});
    kitLifecycleReveal(tl, LCR, ["Understand"], { at: 2 });
    kitLifecycleCardsIn(tl, ["#SCENE-a-src", "#SCENE-a-evd"], { at: 2, duration: 0.4, stagger: 2 * F });
    hk03Draw("#SCENE-ln-src", 2.2, 0.5);

    /* H-030 (3-4): Review · Publish; the Suggested reviewer card enters 400 ms (upper-left: no room above, KIT-04 D18). */
    cams.push(${cam(E['H-030'])});
    kitLifecycleReveal(tl, LCR, ["Review", "Publish"], { at: 3, stagger: 5 * F });
    kitLifecycleCardsIn(tl, ["#SCENE-mc-suggested"], { at: 3, duration: 0.4 });

    /* H-031 (4-5): two nodes pop 150 ms apart; definition sheet and miniature test grid right of the orbit. */
    cams.push(${cam(E['H-031'])});
    kitLifecycleReveal(tl, LCR, ["Compile", "Simulate"], { at: 4, stagger: 5 * F });
    kitLifecycleCardsIn(tl, ["#SCENE-a-def", "#SCENE-a-grid"], { at: 4, duration: 0.4, stagger: 2 * F });

    /* H-032 (5-6): the approval gate draws 350 ms across the path, then the execution card; Owner approval. No cyan. */
    cams.push(${cam(E['H-032'])});
    kitLifecycleReveal(tl, LCR, ["Authorize", "Execute"], { at: 5, stagger: 5 * F });
    hk03Draw("#SCENE-gate-auth", 5, 10 * F, { from: { fillOpacity: 0 }, to: { fillOpacity: 1 } });
    kitLifecycleCardsIn(tl, ["#SCENE-mc-owner"], { at: 5, duration: 0.4 });
    kitLifecycleCardsIn(tl, ["#SCENE-a-exec"], { at: 5.2, duration: 0.4 });

    /* H-033 (6-7): independent readback and the incident frame reveal 500 ms, apart from the execution card. */
    cams.push(${cam(E['H-033'])});
    kitLifecycleReveal(tl, LCR, ["Verify", "Diagnose"], { at: 6, stagger: 5 * F });
    kitLifecycleCardsIn(tl, ["#SCENE-a-inc", "#SCENE-mc-readback"], { at: 6, duration: 0.5, stagger: 2 * F });

    /* H-034 (7-8): Human correction and Bounded change slide 8 px on the bottom arc; the line joins them, 500 ms. */
    cams.push(${cam(E['H-034'])});
    kitLifecycleReveal(tl, LCR, ["Correct", "Repair"], { at: 7, stagger: 5 * F });
    kitLifecycleCardsIn(tl, ["#SCENE-mc-correction", "#SCENE-mc-bounded"], { at: 7, duration: 0.5, dy: 8, stagger: 2 * F });
    hk03Draw("#SCENE-ln-fix", 7.2, 0.5);

    /* H-035 (8-9): test grid reappears on the lower-left arc before the release gate; Regression suite; node travels. */
    cams.push(${cam(E['H-035'])});
    kitLifecycleReveal(tl, LCR, ["Re-evaluate", "Release"], { at: 8, stagger: 5 * F });
    kitLifecycleCardsIn(tl, ["#SCENE-a-grid2", "#SCENE-mc-regression"], { at: 8, duration: 0.4, stagger: 2 * F });
    hk03Draw("#SCENE-gate-rel", 8.2, 10 * F, { from: { fillOpacity: 0 }, to: { fillOpacity: 1 } });

    /* H-036 (9-10): camera 1.2 -> 1 over 700 ms; pairs dip to the fourteen single labels; release -> observe link. */
    cams.push(kitCameraToAnchor(tl, W, KIT_CAMERA_FULL, { at: 9, duration: 0.7, scale: 1 }));
    var labels36 = kitLifecycleLabels(tl, LCR, { at: 9, to: "single", out: 5 * F, "in": 0.2 });
    kitLifecycleLinkIn(tl, LCR, { at: 9.2 });

    /* Build-time schedule for QA (read by work/qa-hk03.js); no playback logic reads it. */
    window.__hk03 = { camera: cams, labels36: labels36, nodePath: ${JSON.stringify(NODE_PATH)}, entries: ${JSON.stringify(ENTRIES.map((e) => ({ id: e.id, t: e.t, cam: e.cam, focus: e.focusBox, view: e.view })))} };
    window.__timelines["${ID}"] = tl;`;

// Every literal time in the calls sits on the 30 fps grid.
for (const m of CALLS.matchAll(/\b(?:at|duration|stagger)"?:\s*([\d.]+)/g)) {
  if (Math.abs(Math.round(+m[1] * 30) - +m[1] * 30) > 1e-6) throw new Error(`time ${m[0]} is off the 30 fps grid`);
}
for (const m of CALLS.matchAll(/hk03Draw\("[^"]+", ([\d.]+), ([\d.]+)/g)) {
  for (const v of [m[1], m[2]]) if (Math.abs(Math.round(+v * 30) - +v * 30) > 1e-6) throw new Error(`hk03Draw time ${v} off grid`);
}

// ------------------------------------------------------------------ scene-local styles
const HK3_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* HK-03 scene artifacts (KIT-04 D18): untimed full-frame layer inside the world; kit helpers animate the cards. */
    .hk3-layer { position: absolute; }
    .hk3-svg { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; overflow: visible; }
    /* dash 360 + gap 400 on pathLength 360: at offset 360 the whole path sits inside the gap (no join sliver at the end). */
    .hk3-line { fill: none; stroke: var(--kit-ink); stroke-width: 1.5; stroke-linejoin: miter; stroke-dasharray: 360 400; }
    .hk3-gate { fill: #FFFFFF; stroke: var(--kit-ink); stroke-width: 2; stroke-dasharray: 360 400; }
    .hk3-mark { position: absolute; display: block; border-radius: 2px; background: #D5D5CE; }
    .hk3-win { position: absolute; display: block; box-sizing: border-box; border: 1px solid var(--kit-ink); border-top-width: 6px; border-radius: 3px; }
    .hk3-toggle { position: absolute; display: block; box-sizing: border-box; width: 26px; height: 14px; border: 1.5px solid var(--kit-ink); border-radius: 7px; }
    .hk3-toggle i { position: absolute; display: block; right: 1.5px; top: 1.5px; width: 8px; height: 8px; border-radius: 50%; background: var(--kit-ink); }
    .hk3-block { position: absolute; display: block; width: 12px; height: 12px; border-radius: 2px; background: var(--kit-ink); }
    .hk3-grid { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
    .hk3-grid path { fill: none; stroke: var(--kit-ink); stroke-width: 1.5; }
    .hk3-center { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
    .hk3-glyph { display: block; flex: none; width: 20px; height: 20px; overflow: visible; }
    .hk3-glyph--24 { width: 24px; height: 24px; }
    .hk3-glyph * { fill: none; stroke: var(--kit-ink); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
    .hk3-glyph .hk3-dot { fill: var(--kit-ink); stroke: none; }
    .kit-mc .hk3-glyph { margin-right: 8px; }`;

const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${WORLD.join('\n      ')}
    </div>
  </div>`;

// Variables: every bound key plus `wordmark` (declared with the root default; no H-027-H-036 entry draws it).
function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (!out.has(m[1])) out.set(m[1], { id: m[1], type: 'string', label: m[1].replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()), default: m[2] });
  }
  out.set('wordmark', { id: 'wordmark', type: 'string', label: 'Wordmark', default: 'Oryn' });
  return [...out.values()];
}
const vars = collectVars(body);
if (!vars.some((v) => v.id === 'lifecycle-heading' && v.default === 'CLOSED LIFECYCLE')) throw new Error('lifecycle-heading binding missing');

// Exact copy: the only visible strings are the fourteen names, the six pairs, the heading and the six microcard labels.
const ALLOWED = new Set([...NAMES, ...PAIRS.map((p) => p.join(' · ')), 'CLOSED LIFECYCLE', 'Suggested', 'Owner approval',
  'Independent readback', 'Human correction', 'Bounded change', 'Regression suite']);
for (const m of body.replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/>([^<>]+)</g)) {
  const t = m[1].replace(/&middot;/g, '·').trim();
  if (t && !ALLOWED.has(t)) throw new Error(`text not in the storyboard/inventory copy: "${t}"`);
}
if (/Verified|Approved|\blive\b|in production|real data|✓|✔/i.test(body)) throw new Error('forbidden wording or check glyph');

const header = `<!--
  ${ID} (HK-03): H3 closed lifecycle, H-027-H-036, film 00:52-01:02, host 52/10, scene-local 0-10.
  GENERATED by work/build-hk03.mjs from assets/kit/snippets/ (stage, camera.js, identity: lifecycle, orbit, microcards)
  plus the scene-owned lifecycle artifacts (KIT-04 D18); edit the builder and re-run it rather than this file.
  Frame 0 = HK-02's last frame (KIT-05f D8). No zoom-through here (HK-02 owns H-026 -> H-027). No cyan, no captions.
  Decisions and deviations: work/HK-03-notes.md, work/HK-03-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK3_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(identity, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${scriptBody(block(identity, 'script'))}
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) {
  if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
}
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|kitVerifiedRingClose|executing/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
const idStyle = styleBody(block(identity, 'style')).replaceAll('SCENE-', P);
if (/2FD8FF|47,\s*216,\s*255/i.test(file.replace(idStyle, ''))) throw new Error('cyan outside identity.html\'s executing-node rule');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/<audio\b|kit-sub|class="clip/.test(body)) throw new Error('no audio, caption host or timed clip in HK-03');
if (/filter\s*:/.test(HK3_STYLE)) throw new Error('no CSS filters');
writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB), ${vars.length} variables`);
console.log(JSON.stringify({ gates: GATES, entries: ENTRIES.map((e) => ({ id: e.id, cam: e.cam, view: e.view })) }));
