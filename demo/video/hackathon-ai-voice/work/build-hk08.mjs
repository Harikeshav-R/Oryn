// HK-08 scene builder: writes compositions/hk-h4c-playbook.html (H-070-H-076 + the H-077 zoom-through, host 95/7,
// scene-local 0-7). Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage (style + script),
// camera.js and transitions.js, replaces the SCENE- prefix with hk-h4c-playbook-, mounts the real CAP-04 clip
// hk-h4c-playbook.mp4 (210 frames, silent, 30 fps; re-captured 2026-11-24, owner: the product now records the H-070 row
// entrance, the H-071 panel slide, the H-073 menu fade and the H-076 scroll) once, full frame from scene time 0 with
// data-media-start 0, appends three camera.js moves on the world wrapper and one kitTransition zoom-through to ONE paused
// timeline. The scene draws nothing over the capture; the only other medium is hk-h4d-agent frame 0 (PNG still) inside the
// zoom-through's incoming layer, so HK-09 starts on exactly that frame with the camera wide (KIT-05f D8, owner-approved for
// HK-08 on 2026-11-23). The clip's own UI timing, recorded pointer, clicks, role change, drawer, publication, scroll and
// hard cut (f150 = 100.0) play as recorded. Frame 0 is the clip's frame 0 (inbox shell, no rows yet), wide.
//   node work/build-hk08.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4c-playbook';
const P = `${ID}-`;
const FPS = 30, F = 1 / 30, SCENE_DUR = 7, FRAMES = 210, FILM0 = 95;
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
const transitions = read('assets/kit/snippets/transitions.js');

// ------------------------------------------------------------------ the real captures (CAP-04, CAP for H-077), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4c-playbook.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4c-playbook.json';
const NEXT_CLIP = 'assets/clips/hackathon/hk-h4d-agent.mp4';
const NEXT_SIDE = 'assets/clips/hackathon/hk-h4d-agent.json';
const NEXT_F0 = 'assets/clips/hackathon/hk-h4d-agent-f0.png';
// The CAP-04 re-capture (2026-11-24) the MEASURED boxes and SCROLL offsets below were read on.
const SHA = { [CLIP]: 'be15d0cd58cf64f34c4e6cafbdf4d88cb39bf218b90316cd459b6ec7188b72de', [SIDE]: 'c830b77c7abf5417e87d32819f8916d72f8bb39ac5f0da1528aefe4ce7c3b2fe' };
for (const rel of [CLIP, SIDE, NEXT_CLIP, NEXT_SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-04)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP export; never re-encode it`);
  if (SHA[rel] && sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-04 re-capture this scene was built and measured on; re-run the analysis`);
}
// The incoming still must be the exact first frame of hk-h4d-agent.mp4 (ffmpeg select=eq(n,0), passthrough; KIT-05f D8).
{
  if (!existsSync(join(ROOT, NEXT_F0))) throw new Error(`missing ${NEXT_F0}: extract frame 0 of ${NEXT_CLIP} with ffmpeg select=eq(n\\,0)`);
  const tmp = mkdtempSync(join(tmpdir(), 'hk08-'));
  try {
    const p = join(tmp, 'f0.png');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', join(ROOT, NEXT_CLIP), '-vf', 'select=eq(n\\,0)', '-fps_mode', 'passthrough', '-frames:v', '1', p]);
    if (sha(p) !== sha(join(ROOT, NEXT_F0))) throw new Error(`${NEXT_F0} is not frame 0 of ${NEXT_CLIP}; re-extract it`);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}
const sidecar = JSON.parse(read(SIDE));
const nextSide = JSON.parse(read(NEXT_SIDE));
for (const s of [sidecar, nextSide]) {
  if (s.fps !== FPS || s.frameCount !== FRAMES || s.durationSeconds !== SCENE_DUR || s.coordinateSpace !== 'authored-css-1280x720') {
    throw new Error(`${s.clipId} sidecar is not the 210-frame 30 fps authored-css-1280x720 capture the slot expects`);
  }
}
const rectAt = (name, f) => {
  if (!sidecar.anchors[name]) throw new Error(`anchor ${name} is not in the sidecar`);
  const s = sidecar.anchors[name][f];
  if (!s || s.frame !== f) throw new Error(`${name}: no sample for frame ${f}`);
  return s.visible && s.rect ? s.rect : null;
};
const cursorAt = (f) => sidecar.cursor[f];
const within = (c, r) => !!r && c.x >= r.x && c.x <= r.x + r.width && c.y >= r.y && c.y <= r.y + r.height;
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

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Each must exist in the capture, or the step stops (CAP-04). Frames read from the sidecar; the strings and motion were
// read on the decoded frames (zoom crops in work/hk08-snaps/). The CAP-04 re-capture (2026-11-24) records the four motion
// beats the first capture lacked (work/HK-08-deviations.md D1): H-070 rows fade in 100 ms apart (D1 f2-5, D2 f5-8, D3
// f8-11; anchors appear at rest on f1 / f4 / f7 at opacity 0), H-071 candidate content slides 16 px in from the right with a
// fade f34-38 (0 % on f34), H-073 menu fades out after the instant role switch at f120, H-076 left column scrolls
// 40 px under the fixed title f181-193 (owner / status / steps / exceptions anchors hidden from f180).
const BEATS = {
  'H-070 three demonstration rows enter 100 ms apart (f1, f4, f7) and stay through the entry': () => ['candidate-row', 'discovery-filters'].every((a) => visibleOn(a, 0, 29))
    && ['demo-row-d1', 'demo-row-d2', 'demo-row-d3'].every((a, i) => runs(a).length === 1 && runs(a)[0][0] === 1 + 3 * i && runs(a)[0][1] === 33),
  'H-071 candidate press f34 on the candidate row, candidate from f34': () => cursorAt(34).phase === 'press' && within(cursorAt(34), rectAt('candidate-row', 33))
    && !rectAt('candidate-title', 33) && ['candidate-title', 'candidate-confidence', 'candidate-uncertainty', 'demo-card-d1', 'demo-card-d2', 'demo-card-d3'].every((a) => visibleOn(a, 34, 149)),
  'H-072 recorded hover on evidence link D1 f75': () => ['hover', 'travel'].includes(cursorAt(75).phase) && within(cursorAt(75), rectAt('evidence-link-d1', 75)),
  'H-073 role selector press f104, Marcus option press f120': () => cursorAt(104).phase === 'press' && within(cursorAt(104), rectAt('role-selector', 104))
    && cursorAt(120).phase === 'press' && within(cursorAt(120), rectAt('role-option-marcus', 119)) && !rectAt('role-option-marcus', 120),
  'H-074 rule-link press f136 opens the AP-RULE-009 drawer': () => cursorAt(136).phase === 'press' && within(cursorAt(136), rectAt('rule-link', 135))
    && !rectAt('rule-drawer', 135) && visibleOn('rule-drawer', 136, 149),
  'H-075 hard cut to the playbook f150, Publish press f166, status until the scroll': () => !rectAt('playbook', 149) && visibleOn('playbook', 150, 209)
    && cursorAt(166).phase === 'press' && within(cursorAt(166), rectAt('publish', 166)) && visibleOn('playbook-status', 150, 179),
  'H-076 four sections, the scroll from f180 + recorded hover on Evidence f195': () => ['playbook-steps', 'playbook-exceptions'].every((a) => visibleOn(a, 150, 179) && !rectAt(a, 180))
    && ['playbook-decisions', 'playbook-evidence'].every((a) => visibleOn(a, 150, 209)) && within(cursorAt(195), rectAt('playbook-evidence', 195)),
  'H-077 zoom-through anchor Agent Factory on screen': () => visibleOn('agent-factory', 150, 209),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-04): stop and ask`);

// H-076 scroll: the left column's offset (authored px, upward) per frame, matched on the decoded frames against the
// pre-scroll column (f179); 0 through f180, settled 40 from f193. Content above y 168 is clipped under the fixed title.
const SCROLL = [0, 0.5, 2.5, 6.5, 13, 20.5, 26.5, 31, 34, 36.5, 38, 39, 39.5]; // f180-192; 40 from f193
const scrollAt = (f) => (f < 180 ? 0 : f - 180 < SCROLL.length ? SCROLL[f - 180] : 40);
// Text lines measured on the decoded frames (dark-ink boxes, authored px, at rest; `scroll` boxes ride the H-076 scroll).
// Used by the strip guard where the sidecar anchor is a whole panel (drawer), runs into the strip at the full frame
// (Exceptions) or is hidden during the scroll (owner / status / steps from f180).
const MEASURED = {
  'drawer AP-RULE-009 heading': { rect: { x: 824.5, y: 31, width: 120, height: 14 }, frames: [140, 149] },
  'drawer 2.00% sentence': { rect: { x: 825, y: 100.5, width: 409.5, height: 33.5 }, frames: [140, 149] },
  'Steps heading': { rect: { x: 280.5, y: 224.5, width: 43, height: 15 }, frames: [180, 191], scroll: true },
  'Steps lines': { rect: { x: 280.5, y: 270, width: 414, height: 193 }, frames: [180, 191], scroll: true },
  'Exceptions heading': { rect: { x: 281, y: 512.5, width: 83, height: 15 }, frames: [150, 191], scroll: true },
};
const measuredAt = (m, f) => (m.scroll ? { ...m.rect, y: m.rect.y - scrollAt(f) } : m.rect);

// ------------------------------------------------------------------ camera plan (scene-local s; 0 = film 95.0)
// Storyboard ms as whole frames (HK-03 D8): 600 ms -> 18 f. camera.js: power2.inOut, 0.6-1.1 s, scale 1.0-1.8, first call
// sets the wide pose at 0, moves never overlap, no clamp, never reduced (KIT-02 D6-D9 owner). H-070-H-074 specify no
// camera ("Unless specified, the camera is 1.0 scale"): wide f0-149. H-075: the f150 cut lands wide, then a 1.0 move onto
// `playbook` lifts the recorded Publish press (988,654) out of the caption strip (to y 622 at f166) and excludes the
// navigation; H-076: 1 -> 1.08 on `playbook` (the anchor that keeps `· v1.0` visible, D4); the return to the full frame
// runs under the H-077 zoom-through so the scene's last frame is HK-09's frame 0 at the wide pose (D5).
const FULL = { x: 0, y: 0, width: 1280, height: 720 };
const WIDE_RELIED = {
  inbox: { frames: [0, 33], anchors: ['candidate-row', 'discovery-filters'] },
  // H-070 rows from their recorded entrance (f1 / f4 / f7, 100 ms apart; at rest boxes, opacity ramps over 4 f).
  rowD1: { frames: [1, 33], anchors: ['demo-row-d1'] },
  rowD2: { frames: [4, 33], anchors: ['demo-row-d2'] },
  rowD3: { frames: [7, 33], anchors: ['demo-row-d3'] },
  candidate: { frames: [34, 149], anchors: ['candidate-title', 'candidate-confidence', 'candidate-uncertainty', 'demo-card-d1', 'demo-card-d2', 'role-selector'] },
  candidateRight: { frames: [34, 135], anchors: ['candidate-evidence', 'evidence-link-d1', 'evidence-link-d2', 'evidence-link-d3', 'rule-link'] },
  menu: { frames: [104, 119], anchors: ['role-option-marcus'] },
};
const PLAYBOOK_RELIED = ['playbook-title', 'playbook-decisions', 'playbook-evidence', 'rule-009', 'rule-017', 'demo-link-d1', 'demo-link-d2', 'demo-link-d3'];
// Hidden from f180 by the H-076 scroll (owner / status scroll off under the fixed title; steps ride MEASURED from f180).
const PRESCROLL_RELIED = { frames: [150, 179], anchors: ['playbook-owner', 'playbook-status', 'playbook-steps'] };
const MOVES = [
  { entry: 'H-075', anchor: 'playbook', at: 150 * F, dur: 18 * F, scale: 1 },
  { entry: 'H-075/H-076 push', anchor: 'playbook', at: 174 * F, dur: 18 * F, scale: 1.08 },
  { entry: 'H-077 return (under the zoom-through)', anchor: null, at: 192 * F, dur: 18 * F, scale: 1 },
];
const ACTION = [64, 36, 1152, 648];
const STRIP = [128, 630, 1024, 58];
const pose = (rect, s) => ({ x: 640 - s * (rect.x + rect.width / 2), y: 360 - s * (rect.y + rect.height / 2), scale: s });
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2); // GSAP power2.inOut
const view = (p, r) => [p.x + p.scale * r.x, p.y + p.scale * r.y, p.scale * r.width, p.scale * r.height];
const inside = (a, b) => a[0] >= b[0] - 1e-6 && a[1] >= b[1] - 1e-6 && a[0] + a[2] <= b[0] + b[2] + 1e-6 && a[1] + a[3] <= b[1] + b[3] + 1e-6;
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

let prev = { x: 0, y: 0, scale: 1, end: 0 };
const plan = [];
for (const m of MOVES) {
  if (!onGrid(m.at) || !onGrid(m.dur)) throw new Error(`${m.entry}: off the 30 fps grid`);
  if (m.dur < 0.6 - 1e-9 || m.dur > 1.1 + 1e-9 || m.scale < 1 || m.scale > 1.8) throw new Error(`${m.entry}: outside camera.js ranges`);
  if (m.at < prev.end - 1e-9) throw new Error(`${m.entry}: overlaps the previous move`);
  if (m.at + m.dur > SCENE_DUR + 1e-9) throw new Error(`${m.entry}: ends after the scene`);
  const land = Math.round((m.at + m.dur) * FPS); // kitCameraFrameAt(SIDECAR, at + duration, 0)
  const rect = m.anchor ? rectAt(m.anchor, land) : FULL;
  if (!rect) throw new Error(`${m.entry}: anchor ${m.anchor} is not visible on frame ${land}`);
  const p = pose(rect, m.scale);
  const box = [-p.x / p.scale, -p.y / p.scale, 1280 / p.scale, 720 / p.scale];
  plan.push({ ...m, land, rect, pose: { x: r3(p.x), y: r3(p.y), scale: p.scale }, from: { x: r3(prev.x), y: r3(prev.y), scale: prev.scale },
    worldBox: box.map(r3), grid: { left: r3(Math.max(0, -box[0]) * p.scale), top: r3(Math.max(0, -box[1]) * p.scale),
      right: r3(Math.max(0, box[0] + box[2] - 1280) * p.scale), bottom: r3(Math.max(0, box[1] + box[3] - 720) * p.scale) } });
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
// H-070-H-074 (f0-149) stay wide: the storyboard specifies no camera there.
for (const m of plan) if (m.at < 150 * F - 1e-9) throw new Error(`${m.entry}: camera moves before the H-075 cut`);
// The H-076 push is exactly 1 -> 1.08 on one anchor (scale-only push about the anchor centre).
if (plan[1].from.scale !== 1 || plan[1].pose.scale !== 1.08 || plan[0].anchor !== plan[1].anchor) throw new Error('H-076 must push 1 -> 1.08 on the H-075 anchor');
// The scene ends wide: the last move lands on the full frame exactly at 7.0.
if (plan.at(-1).anchor !== null || Math.abs(plan.at(-1).at + plan.at(-1).dur - SCENE_DUR) > 1e-9) throw new Error('the camera must reach the wide pose exactly at 7.0');

// ------------------------------------------------------------------ H-077 zoom-through (KIT-05f D5-D8; owner 2026-11-23)
// Outgoing = the capture (with its own grid) in #SCENE-tr-out; incoming = hk-h4d-agent frame 0 in #SCENE-tr-in. Both are
// world layers (transitions.js refuses a layer that holds the world). The camera returns to the wide pose under the zoom,
// so at 7.0 the incoming layer is the full frame wide. Aperture = the recorded `Agent Factory` button (the control that
// opens SC17, inventory SC15 P(1080,630)), origin its centre, radius = the product button's 6 px.
const ZOOM = { at: 192 * F, dur: 18 * F, scale: 1.8, inFrom: 1.2, inTo: 1, radius: 6 };
const zr = rectAt('agent-factory', 192);
ZOOM.aperture = [zr.x, zr.y, zr.width, zr.height];
ZOOM.origin = [zr.x + zr.width / 2, zr.y + zr.height / 2];
if (!onGrid(ZOOM.at) || !onGrid(ZOOM.dur) || ZOOM.dur < 0.3 || ZOOM.dur > 0.9 || ZOOM.scale < 1 || ZOOM.scale > 1.8) throw new Error('zoom-through outside KIT-05f ranges');
if (Math.abs(ZOOM.at + ZOOM.dur - SCENE_DUR) > 1e-9) throw new Error('the zoom-through must end exactly at 7.0 (KIT-05f D8)');
for (let f = Math.round(ZOOM.at * FPS); f < FRAMES; f++) if (JSON.stringify(rectAt('agent-factory', f)) !== JSON.stringify(zr)) throw new Error(`agent-factory moves during the zoom (f${f})`);
const zoomAt = (t) => {
  const u = Math.max(0, Math.min(1, (t - ZOOM.at) / ZOOM.dur)), e = t < ZOOM.at ? 0 : ease(u);
  const [ax, ay, aw, ah] = ZOOM.aperture, [ox, oy] = ZOOM.origin;
  const lx = (x) => ox + (x - ox) / ZOOM.inFrom, ly = (y) => oy + (y - oy) / ZOOM.inFrom;
  const L0 = [lx(ax), ly(ay), lx(ax + aw), ly(ay + ah)];
  const L = [L0[0] * (1 - e), L0[1] * (1 - e), L0[2] + (1280 - L0[2]) * e, L0[3] + (720 - L0[3]) * e];
  const sIn = ZOOM.inFrom + (ZOOM.inTo - ZOOM.inFrom) * e, sOut = 1 + (ZOOM.scale - 1) * e;
  const inMap = (x, y) => [ox + (x - ox) * sIn, oy + (y - oy) * sIn];
  const a = inMap(L[0], L[1]), b = inMap(L[2], L[3]);
  return { e, on: t >= ZOOM.at - 1e-9, ap: [a[0], a[1], b[0], b[1]], outMap: (x, y) => [ox + (x - ox) * sOut, oy + (y - oy) * sOut], inMap };
};
const toScreen = (p, xy) => [p.x + p.scale * xy[0], p.y + p.scale * xy[1]];

// Every recorded press and hover stays on screen and out of the caption strip under the camera (and the zoom), mid-move too.
// Presses: candidate row f34, role selector f104, Marcus f120, rule link f136, Publish f166. Hovers: candidate row f18,
// evidence link D1 f75, Evidence f195.
const POINTER = [18, 34, 75, 104, 120, 136, 166, 195];
const clickView = POINTER.map((f) => {
  const c = cursorAt(f), t = f / FPS, p = poseAt(t), z = zoomAt(t);
  const v = toScreen(p, z.on ? z.outMap(c.x, c.y) : [c.x, c.y]);
  if (!c.visible || v[0] < 0 || v[0] > 1280 || v[1] < 0 || v[1] > 720) throw new Error(`recorded pointer off screen at frame ${f}`);
  if (v[1] >= STRIP[1] && v[1] <= STRIP[1] + STRIP[3] && v[0] >= STRIP[0] && v[0] <= STRIP[0] + STRIP[2]) throw new Error(`recorded pointer in the caption strip at frame ${f} (${v.map(r3)})`);
  return { frame: f, film: r3(FILM0 + t), recorded: [c.x, c.y], view: v.map(r3), phase: c.phase };
});
// Relied anchors: on screen and clear of the strip on every frame before the zoom; inside action-safe on pushed poses.
const relied = (f) => {
  const out = [];
  for (const g of Object.values(WIDE_RELIED)) if (f >= g.frames[0] && f <= g.frames[1]) out.push(...g.anchors.map((a) => [a, rectAt(a, f)]));
  if (f >= 150) out.push(...PLAYBOOK_RELIED.map((a) => [a, rectAt(a, f)]));
  if (f >= PRESCROLL_RELIED.frames[0] && f <= PRESCROLL_RELIED.frames[1]) out.push(...PRESCROLL_RELIED.anchors.map((a) => [a, rectAt(a, f)]));
  for (const [k, m] of Object.entries(MEASURED)) if (f >= m.frames[0] && f <= m.frames[1]) out.push([k, measuredAt(m, f)]);
  return out;
};
for (let f = 0; f < Math.round(ZOOM.at * FPS); f++) {
  const p = poseAt(f / FPS);
  for (const [a, r] of relied(f)) {
    if (!r) throw new Error(`relied anchor ${a} is not visible on frame ${f}`);
    const v = view(p, r);
    if (!inside(v, [0, 0, 1280, 720])) throw new Error(`${a} leaves the frame at frame ${f} (${v.map(r3)})`);
    if (p.scale > 1 + 1e-9 && !inside(v, ACTION)) throw new Error(`${a} leaves the action-safe box at frame ${f} (${v.map(r3)})`);
    if (hits(v, STRIP)) throw new Error(`${a} enters the caption strip at frame ${f} (${v.map(r3)})`);
  }
}
// Exactly one pointer: during the zoom the outgoing recorded pointer and hk-h4d-agent's recorded pointer (frame 0) are
// never visible together (pointer box: tip -1 .. +13 x +21 px, authored).
const inPtr = nextSide.cursor[0];
if (!inPtr.visible) throw new Error('hk-h4d-agent frame 0 pointer state changed; re-check the one-pointer rule');
const pbox = (xy) => [xy[0] - 1, xy[1] - 1, xy[0] + 13, xy[1] + 21];
const zoomFrames = [];
for (let f = Math.round(ZOOM.at * FPS); f < FRAMES; f++) {
  const t = f / FPS, p = poseAt(t), z = zoomAt(t), c = cursorAt(f);
  const a = [...toScreen(p, z.ap.slice(0, 2)), ...toScreen(p, z.ap.slice(2))];
  const o = pbox(toScreen(p, z.outMap(c.x, c.y))), i = pbox(toScreen(p, z.inMap(inPtr.x, inPtr.y)));
  const onScr = (b) => b[2] > 0 && b[0] < 1280 && b[3] > 0 && b[1] < 720;
  const outVis = c.visible && onScr(o) && !(o[0] >= a[0] && o[1] >= a[1] && o[2] <= a[2] && o[3] <= a[3]);
  const inVis = onScr(i) && i[0] < a[2] && a[0] < i[2] && i[1] < a[3] && a[1] < i[3];
  if (outVis && inVis) throw new Error(`two pointers on screen at frame ${f}; raise inFrom`);
  zoomFrames.push({ f, e: r3(z.e), aperture: a.map(r3), outPointer: outVis, inPointer: inVis });
}

// Inline only the anchors the moves use, sidecar-shaped with full per-frame arrays (KIT-02 D9); never fetched.
const USED = [...new Set(plan.filter((m) => m.anchor).map((m) => m.anchor).concat(['agent-factory']))];
const SIDECAR = {
  cut: sidecar.cut, clipId: sidecar.clipId, fps: sidecar.fps, width: sidecar.width, height: sidecar.height,
  coordinateSpace: sidecar.coordinateSpace, frameCount: sidecar.frameCount, durationSeconds: sidecar.durationSeconds,
  anchors: Object.fromEntries(USED.map((a) => [a, sidecar.anchors[a]])),
};

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const LAYER = 'position:absolute; left:0; top:0; width:1280px; height:720px;';
const IN_START = ZOOM.at, IN_DUR = SCENE_DUR - ZOOM.at;
const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      <div id="SCENE-tr-out" style="${LAYER}" data-layout-allow-overlap>
        ${GRID}
        <video id="SCENE-clip" class="clip hk8-clip" data-start="0" data-duration="7" data-media-start="0" data-track-index="1" data-var-src="clip-h4c-playbook" src="${CLIP}" muted playsinline></video>
      </div>
      <div id="SCENE-tr-in" style="${LAYER}" data-layout-allow-overlap>
        ${GRID}
        <img id="SCENE-agent-f0" class="clip hk8-still" data-start="${r3(IN_START)}" data-duration="${r3(IN_DUR)}" data-track-index="2" data-var-src="agent-frame" src="${NEXT_F0}" alt="">
      </div>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline
const call = (m) => {
  const rect = m.anchor ? `kitCameraAnchorRect(SIDECAR, "${m.anchor}", kitCameraFrameAt(SIDECAR, ${Math.round((m.at + m.dur) * FPS)} * F, 0))` : 'KIT_CAMERA_FULL';
  return `out.camera.push(kitCameraToAnchor(tl, W, ${rect}, { at: ${Math.round(m.at * FPS)} * F, duration: ${Math.round(m.dur * FPS)} * F, scale: ${m.scale} }));`;
};
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* 600 ms -> 18 f */
    var W = "#SCENE-world", out = { camera: [] };

    /* H-070 (0-1, film 95): hard cut onto the clip's frame 0, wide: the Workflow Discovery shell with the candidate row; the
       three demonstration rows (D1 Priya Nair Mon 09:14 INV-48203, D2 Priya Nair Mon 10:02 INV-48204, D3 Jamal Carter
       Tue 13:40 INV-48207) fade in 100 ms apart in the capture (D1 f2-5, D2 f5-8, D3 f8-11). Recorded pointer
       (280,240) -> candidate row (hover f18).
       H-071 (1-2): press f34; the capture's candidate content (title, Suggested, Confidence: Medium) slides 16 px in from
       the right with a fade inside the shell, f34 (0 %) -> f38 (at rest).
       H-072 (2-3): Variance exception rule: unverified until SME review; hover on evidence link D1 f75.
       H-073 (3-4): role selector press f104, Marcus Webb (Workflow Owner) press f116; selector reads Marcus Webb ·
       Workflow Owner from f116 and the menu fades out f116-120. H-074 (4-5): rule link press f135, AP-RULE-009 drawer
       slides in f135-139. Camera wide throughout (the storyboard specifies none). */

    /* H-075 (5-6): the capture's hard cut to the playbook at f150 lands wide; 1.0 move onto the playbook panel (f150-168)
       so the recorded Publish press (f166) sits above the caption strip; status crossfade to Approved for Guidance f166-169. */
    ${call(plan[0])}

    /* H-075 -> H-076: camera pushes 1 -> 1.08 on the same panel (f174-192): title and v1.0 stay in frame, the navigation
       stays out; the capture's left column scrolls 40 px under the fixed title (f181-193: owner / status line leaves,
       Steps / Exceptions rise), Decisions / Evidence stay; the recorded pointer reaches Evidence (hover f195). */
    ${call(plan[1])}

    /* H-077 crossing (KIT-05f D8): back to the full frame (f192-210) under the zoom-through, so 7.0 is HK-09's frame 0 wide. */
    ${call(plan[2])}

    /* Zoom through the playbook's Agent Factory button (f192-210, 1 -> 1.8): hk-h4d-agent frame 0 opens from the button's
       box to the full frame, settling 1.2 -> 1; the outgoing layer is cut at 7.0 (the scene's end). */
    out.zoom = kitTransition(tl, "zoom-through", { out: "#SCENE-tr-out", in: "#SCENE-tr-in" },
      { at: ${Math.round(ZOOM.at * FPS)} * F, duration: ${Math.round(ZOOM.dur * FPS)} * F, scale: ${ZOOM.scale}, origin: ${JSON.stringify(ZOOM.origin)}, aperture: ${JSON.stringify(ZOOM.aperture)}, radius: ${ZOOM.radius}, inFrom: ${ZOOM.inFrom}, inTo: ${ZOOM.inTo} });
    kitTrCheck(tl);

    /* Build-time schedule for QA (read by work/qa-hk08.js); no playback logic reads it. */
    out.moves = ${JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor, rectFrame: Math.min(m.land, FRAMES - 1) })))};
    out.sidecar = SIDECAR;
    window.__hk08 = out;
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK8_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored) and hk-h4d-agent frame 0 at the same box. */
    .hk8-clip, .hk8-still { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [
  { id: 'clip-h4c-playbook', type: 'string', label: 'Clip hk-h4c-playbook (210 frames)', default: CLIP },
  { id: 'agent-frame', type: 'image', label: 'SC17 Agent Factory frame 0 (hk-h4d-agent f0)', default: NEXT_F0 },
];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4c-playbook","type":"string","label":"Clip hk-h4c-playbook (210 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4c-playbook default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-08): H4 candidate and playbook, H-070-H-076 + the H-077 zoom-through, film 01:35-01:42, host 95/7, local 0-7.
  GENERATED by work/build-hk08.mjs from assets/kit/snippets/ (stage, camera.js, transitions.js); edit the builder and
  re-run it rather than this file. Clip: ${CLIP} (210 frames, copied unchanged, mounted once from frame 0). Incoming
  layer: ${NEXT_F0} (frame 0 of hk-h4d-agent.mp4). Sidecar anchors inlined: ${USED.join(', ')}. Nothing is drawn over
  the capture; the only pointer is the recorded one. No cyan, no audio, no captions. Decisions: work/HK-08-notes.md,
  work/HK-08-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK8_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars)}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${transitions}
    var SIDECAR = ${JSON.stringify(SIDECAR)};
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) if (!onGrid(+m[2])) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
const media = [...body.matchAll(/<(video|img|audio|svg|canvas)\b[^>]*>/g)].map((m) => m[0]);
if (media.length !== 2 || !/^<video/.test(media[0]) || !/^<img/.test(media[1])) throw new Error('exactly two media: the capture and the incoming frame-0 still');
const v = media[0];
if (!/\sid="/.test(v) || !/class="clip/.test(v) || !/\smuted[\s>]/.test(v) || !/\splaysinline[\s>]/.test(v)) throw new Error('video needs id, class clip, muted, playsinline');
if (/data-has-audio|autoplay|\sloop|controls|data-playback-rate|filter/.test(v)) throw new Error('video carries audio, playback control or a filter');
if (!/data-start="0" data-duration="7" data-media-start="0"/.test(v) || !/data-var-src="clip-h4c-playbook"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (!new RegExp(`data-start="${r3(IN_START)}" data-duration="${r3(IN_DUR)}"`).test(media[1]) || r3(IN_START + IN_DUR) !== SCENE_DUR) throw new Error('the incoming still shows from the zoom start to the scene end');
// The world wrapper holding the clip is untimed; nothing timed wraps the video.
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body) || /tr-(out|in)"[^>]*data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK8_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: review and publication are neutral, nothing executes');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-08 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK8_STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer|privacy-mask|kit-mask|kit-card|kq-/.test(body)) throw new Error('no synthetic pointer, stage card, mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');
if ((CALLS.match(/kitTrCheck\(tl\)/g) || []).length !== 1 || CALLS.lastIndexOf('kitTrCheck') < CALLS.lastIndexOf('kitTransition(')) throw new Error('kitTrCheck(tl) once, last');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB); anchors ${USED.join(', ')}`);
console.log(JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor ? `${m.anchor}@f${m.land}` : 'KIT_CAMERA_FULL',
  film: [r3(FILM0 + m.at), r3(FILM0 + m.at + m.dur)], frames: [Math.round(m.at * FPS), m.land], rect: m.rect, scale: m.scale, pose: m.pose, grid: m.grid }))));
console.log(JSON.stringify({ zoom: { ...ZOOM, film: [r3(FILM0 + ZOOM.at), r3(FILM0 + ZOOM.at + ZOOM.dur)] } }));
console.log(JSON.stringify(clickView));
console.log(JSON.stringify(zoomFrames.filter((z) => z.outPointer || z.inPointer).map((z) => [z.f, z.outPointer ? 'out' : 'in'])));
const RUNS = ['demo-row-d1', 'demo-row-d2', 'demo-row-d3', 'candidate-title', 'candidate-uncertainty', 'role-option-marcus', 'rule-drawer', 'playbook', 'playbook-status', 'playbook-steps', 'playbook-evidence', 'agent-factory'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
