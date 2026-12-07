// HK-07 scene builder: writes compositions/hk-h4b-observe.html (H-063-H-069, host 88/7, scene-local 0-7).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage (style + script) and camera.js, replaces
// the SCENE- prefix with hk-h4b-observe-, mounts the real CAP clip hk-h4b-observe.mp4 (210 frames, silent, 30 fps) once,
// full frame inside the world from scene time 0 with data-media-start 0, and appends six camera.js moves on the world
// wrapper to ONE paused timeline. The only element drawn over the capture is the owner-approved GAP-STG-H-d1overlay
// provenance label `Demonstration D1 · Priya · Mon 09:14` (a timed world-space clip over the empty band above the
// NetSuite cards, 89.0-90.0). The clip's own UI timing, recorded pointer, clicks, consent, typing and hard cuts
// (f30 = film 89, f48 = 89.6, f60 = 90, f120 = 92, f180 = 94) play as recorded. Frame 0 is the clip's frame 0, wide.
//   node work/build-hk07.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4b-observe';
const P = `${ID}-`;
const FPS = 30, F = 1 / 30, SCENE_DUR = 7, FRAMES = 210, FILM0 = 88;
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

// ------------------------------------------------------------------ the real capture (CAP-03), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4b-observe.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4b-observe.json';
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-03)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP-03 export; never re-encode it`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('hk-h4b-observe sidecar is not the 210-frame 30 fps authored-css-1280x720 capture the slot expects');
}
const rectAt = (name, f) => {
  if (!sidecar.anchors[name]) throw new Error(`anchor ${name} is not in the sidecar`);
  const s = sidecar.anchors[name][f];
  if (!s || s.frame !== f) throw new Error(`${name}: no sample for frame ${f}`);
  return s.visible && s.rect ? s.rect : null;
};
const cursorAt = (f) => sidecar.cursor[f];
const runs = (name) => {
  const out = [];
  for (const s of sidecar.anchors[name]) {
    const on = !!(s.visible && s.rect);
    if (on && out.length && out[out.length - 1][1] === s.frame - 1) out[out.length - 1][1] = s.frame;
    else if (on) out.push([s.frame, s.frame]);
  }
  return out;
};

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Each must exist in the capture, or the step stops (CAP-03). Frames read from the sidecar and the decoded frames.
const BEATS = {
  'consent banner before indicator': () => rectAt('meeting-consent', 60) && rectAt('consent-action', 76) && !rectAt('recording-indicator', 76) && rectAt('recording-indicator', 77),
  'consent press f77 on consent-action': () => cursorAt(77).phase === 'press' && (() => { const r = rectAt('consent-action', 76), c = cursorAt(77); return c.x >= r.x && c.x <= r.x + r.width && c.y >= r.y && c.y <= r.y + r.height; })(),
  'Dana quote in window': () => rectAt('quote-dana', 90) && rectAt('quote-dana', 119),
  'deadline press f147': () => cursorAt(147).phase === 'press' && (() => { const r = rectAt('deadline', 147), c = cursorAt(147); return c.x >= r.x && c.x <= r.x + r.width && c.y >= r.y && c.y <= r.y + r.height; })(),
  'Confirm press f173': () => cursorAt(173).phase === 'press' && (() => { const r = rectAt('confirm-commitment', 173), c = cursorAt(173); return c.x >= r.x && c.x <= r.x + r.width && c.y >= r.y && c.y <= r.y + r.height; })(),
  'reminder on Kestrel record': () => rectAt('hud-reminder', 180) && rectAt('vendor-record', 180) && !rectAt('hud-reminder', 179),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-03): stop and ask`);

// ------------------------------------------------------------------ camera plan (scene-local s; 0 = film 88.0)
// Storyboard ms as whole frames (HK-03 D8): 600 ms -> 18 f. camera.js: power2.inOut, 0.6-1.1 s, scale 1.0-1.8, first call
// sets the wide pose at 0, moves never overlap, no clamp, never reduced (KIT-02 D6-D9 owner). `relied`: what the viewer
// must read or see clicked during the hold after the landing (guarded below). `rectFrame` / `shift`: the H-064 pan's
// start pose is the sidecar PO anchor (`po-total`, read on the pan's landing frame f41) offset 100 authored px left on
// screen, so the pan itself is exactly 100 px right at constant scale and lands centred on the real anchor.
const FULL = { x: 0, y: 0, width: 1280, height: 720 };
const PAN_SCALE = 1.15, PAN_PX = 100;
const MOVES = [
  { entry: 'H-063', anchor: 'po-total', rectFrame: 41, shift: -PAN_PX, at: 5 * F, dur: 18 * F, scale: PAN_SCALE, relied: [] },
  { entry: 'H-063/H-064 pan', anchor: 'po-total', at: 23 * F, dur: 18 * F, scale: PAN_SCALE, relied: ['po-total'] },
  { entry: 'H-064/H-065', anchor: null, at: 41 * F, dur: 18 * F, scale: 1,
    relied: ['tracker-row-inv-48203', 'meeting-consent', 'consent-action', 'recording-indicator', 'tile-dana', 'tile-priya', 'quote-dana',
      'deadline', 'commitment-status', 'meeting-source', 'commitment-caveat', 'confirm-commitment'] },
  { entry: 'H-067/H-068', anchor: 'deadline', at: 132 * F, dur: 18 * F, scale: 1.8, relied: ['deadline', 'meeting-source', 'commitment-caveat'] },
  { entry: 'H-068/H-069', anchor: null, at: 163 * F, dur: 18 * F, scale: 1, relied: ['vendor-name', 'hud-reminder'] },
  { entry: 'H-069', anchor: 'vendor-record', at: 181 * F, dur: 18 * F, scale: 1.1, relied: ['vendor-name', 'hud-reminder', 'hud-dismiss'] },
];
const ACTION = [64, 36, 1152, 648];
const STRIP = [128, 630, 1024, 58];
const pose = (rect, s) => ({ x: 640 - s * (rect.x + rect.width / 2), y: 360 - s * (rect.y + rect.height / 2), scale: s });
const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2); // GSAP power2.inOut
const view = (p, r) => [p.x + p.scale * r.x, p.y + p.scale * r.y, p.scale * r.width, p.scale * r.height];
const inside = (a, b) => a[0] >= b[0] - 1e-6 && a[1] >= b[1] - 1e-6 && a[0] + a[2] <= b[0] + b[2] + 1e-6 && a[1] + a[3] <= b[1] + b[3] + 1e-6;
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const shifted = (r, dxWorld) => ({ x: r.x + dxWorld, y: r.y, width: r.width, height: r.height });

let prev = { x: 0, y: 0, scale: 1, end: 0 };
const plan = [];
for (const [i, m] of MOVES.entries()) {
  if (!onGrid(m.at) || !onGrid(m.dur)) throw new Error(`${m.entry}: off the 30 fps grid`);
  if (m.dur < 0.6 - 1e-9 || m.dur > 1.1 + 1e-9 || m.scale < 1 || m.scale > 1.8) throw new Error(`${m.entry}: outside camera.js ranges`);
  if (m.at < prev.end - 1e-9) throw new Error(`${m.entry}: overlaps the previous move`);
  const land = Math.round((m.at + m.dur) * FPS); // kitCameraFrameAt(SIDECAR, at + duration, 0)
  const rectFrame = m.rectFrame ?? land;
  const base = m.anchor ? rectAt(m.anchor, rectFrame) : FULL;
  if (!base) throw new Error(`${m.entry}: anchor ${m.anchor} is not visible on frame ${rectFrame}`);
  const rect = m.shift ? shifted(base, m.shift / m.scale) : base;
  const p = pose(rect, m.scale);
  const box = [-p.x / p.scale, -p.y / p.scale, 1280 / p.scale, 720 / p.scale];
  const holdEnd = i + 1 < MOVES.length ? MOVES[i + 1].at : SCENE_DUR;
  for (let f = land; f < Math.round(holdEnd * FPS); f++) {
    for (const a of m.relied) {
      const r = rectAt(a, f);
      if (!r) continue;
      const v = view(p, r);
      // At the wide pose the frame is the capture's own layout; only pushed framings are ours.
      if (m.scale > 1 && !inside(v, ACTION)) throw new Error(`${m.entry}: ${a} leaves the action-safe box at frame ${f} (${v.map(r3)})`);
      if (hits(v, STRIP)) throw new Error(`${m.entry}: ${a} enters the caption strip at frame ${f} (${v.map(r3)})`);
    }
  }
  plan.push({ ...m, land, rectFrame, rect, pose: { x: r3(p.x), y: r3(p.y), scale: p.scale }, from: { x: r3(prev.x), y: r3(prev.y), scale: prev.scale },
    worldBox: box.map(r3), grid: { left: r3(Math.max(0, -box[0]) * p.scale), top: r3(Math.max(0, -box[1]) * p.scale),
      right: r3(Math.max(0, box[0] + box[2] - 1280) * p.scale), bottom: r3(Math.max(0, box[1] + box[3] - 720) * p.scale) } });
  prev = { ...p, end: m.at + m.dur };
}
// The H-064 pan is a pure 100 px pan to the right: same scale and y, x lower by exactly 100 authored px.
{
  const pan = plan[1];
  if (pan.from.scale !== pan.pose.scale || Math.abs(pan.from.y - pan.pose.y) > 1e-3 || Math.abs(pan.from.x - pan.pose.x - PAN_PX) > 1e-3) {
    throw new Error(`H-064 pan is not exactly ${PAN_PX} px right: ${JSON.stringify([pan.from, pan.pose])}`);
  }
  if (Math.round(pan.at * FPS) > 30 || pan.land < 30 || pan.land > 47) throw new Error('H-064 pan must cross the f30 cut and land on a NetSuite frame');
}
// H-066 "camera locked": no move overlaps film 91.0-92.0 (frames 90-119).
for (const m of plan) if (m.at < 120 * F - 1e-9 && m.at + m.dur > 90 * F + 1e-9) throw new Error(`${m.entry}: camera moves during H-066`);
const poseAt = (t) => {
  let cur = { x: 0, y: 0, scale: 1 };
  for (const m of plan) {
    if (t < m.at) break;
    const u = Math.min(1, (t - m.at) / m.dur), e = ease(u);
    cur = { x: m.from.x + (m.pose.x - m.from.x) * e, y: m.from.y + (m.pose.y - m.from.y) * e, scale: m.from.scale + (m.pose.scale - m.from.scale) * e };
  }
  return cur;
};
// Every recorded press and hover stays on screen and out of the caption strip under the camera, mid-move too.
// Presses: attachment f15, consent f77, deadline f147, Confirm f173. Hovers: PO panel f45, vendor name f196.
const POINTER = [15, 45, 77, 147, 173, 196];
const clickView = POINTER.map((f) => {
  const c = cursorAt(f), p = poseAt(f / FPS);
  const v = [p.x + p.scale * c.x, p.y + p.scale * c.y];
  if (!c.visible || v[0] < 0 || v[0] > 1280 || v[1] < 0 || v[1] > 720) throw new Error(`recorded pointer off screen at frame ${f}`);
  if (v[1] >= STRIP[1] && v[1] <= STRIP[1] + STRIP[3] && v[0] >= STRIP[0] && v[0] <= STRIP[0] + STRIP[2]) throw new Error(`recorded pointer in the caption strip at frame ${f}`);
  return { frame: f, film: r3(FILM0 + f / FPS), recorded: [c.x, c.y], view: v.map(r3), phase: c.phase };
});

// ------------------------------------------------------------------ GAP-STG-H-d1overlay provenance label (owner gap)
// World-space (it pans with the capture, "keeping overlay synchronized"), 12 px IBM Plex Mono 500 in authored world px,
// ink on white with the stage's 2 px ink outline and radius 4, no shadow (not a card). Placed on the empty bone band
// between the NetSuite header (y<=122) and the cards (y>=152), left-aligned with the PO card (`erp-po` x). The band was
// pixel-checked on every frame 30-59 (no product text or rule under [728,125,280,24]; darkest RGB channel 216/255).
// Timed as its own clip 1.0-2.0 (film 89.0-90.0): appears on the f30 hard cut, gone on the f60 hard cut.
const D1_TEXT = 'Demonstration D1 · Priya · Mon 09:14';
const po = rectAt('erp-po', 30);
const D1 = { x: po.x, y: 125, width: 280, height: 24, start: 30, end: 60 };
if (po.y - (D1.y + D1.height) < 3 || D1.y < 122) throw new Error('D1 label leaves the empty band above the NetSuite cards');
for (let f = D1.start; f < D1.end; f++) {
  const v = view(poseAt(f / FPS), D1);
  if (!inside(v, ACTION) || hits(v, STRIP)) throw new Error(`D1 label leaves action-safe or meets the strip at frame ${f} (${v.map(r3)})`);
}

// Inline only the anchors the moves use, sidecar-shaped with full per-frame arrays (KIT-02 D9); never fetched.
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
      <video id="SCENE-clip" class="clip hk7-clip" data-start="0" data-duration="7" data-media-start="0" data-track-index="1" data-var-src="clip-h4b-observe" src="${CLIP}" muted playsinline></video>
      <p id="SCENE-d1" class="clip hk7-d1" data-start="${r3(D1.start / FPS)}" data-duration="${r3((D1.end - D1.start) / FPS)}" data-track-index="2" data-var-text="d1-provenance" data-layout-allow-overlap>${D1_TEXT}</p>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline
const call = (m) => {
  let rect = m.anchor ? `kitCameraAnchorRect(SIDECAR, "${m.anchor}", kitCameraFrameAt(SIDECAR, ${r3(m.rectFrame / FPS)}, 0))` : 'KIT_CAMERA_FULL';
  if (m.shift) rect = `hk7Shift(${rect}, ${m.shift} / ${m.scale})`;
  return `out.camera.push(kitCameraToAnchor(tl, W, ${rect}, { at: ${Math.round(m.at * FPS)} * F, duration: ${Math.round(m.dur * FPS)} * F, scale: ${m.scale} }));`;
};
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* 600 ms -> 18 f */
    var W = "#SCENE-world", out = { camera: [] };
    /* Screen-space offset of a sidecar rectangle (world px = screen px / scale); used only for the H-064 pan start. */
    function hk7Shift(r, dx) { return { x: r.x + dx, y: r.y, width: r.width, height: r.height }; }

    /* H-063 (0-1, film 88): hard cut onto the clip's frame 0, wide. Recorded pointer travels to the attachment
       INV-48203 and presses it (f15-17); the PDF opens (f15-17). Camera 1 -> 1.15, landing (f23) on the H-064 pan's
       start pose: po-total (read on f41) 100 px left of centre. The message (INV-48203, Priya Nair · Mon 09:14) and the
       PDF (Brightwater Industrial, INV-48203) stay in frame. */
    ${call(plan[0])}

    /* H-064 (1-2): the 100 px pan right at 1.15 (18 f), across the clip's hard cut to NetSuite at f30 (film 89.0):
       INV-48203 is on screen on both sides of the cut (PDF, then the vendor bill). Lands centred on po-total (f41)
       while the recorded pointer rests on the Purchase order panel (f45). The D1 label is on from f30. */
    ${call(plan[1])}

    /* H-064 -> H-065: pull back to the full frame (f41-59) through the clip's cut to the AP Exceptions Tracker (f48),
       landing on f59 with the INV-48203 row in frame; the meeting cut (f60 = 90.0) lands wide. */
    ${call(plan[2])}

    /* H-065 / H-066 / H-067 (2-4.4) wide: Meeting capture: consent required, consent press f77, Recording only from
       f77; Dana's quote from f90 (camera locked 91-92); the meeting review card from f120. */

    /* H-067 -> H-068: 1 -> 1.8 on the deadline field (f132-150), landing as the recorded pointer presses it (f147);
       Fri 17:00 is selected, then typed to Fri 12:00 (f150-170). */
    ${call(plan[3])}

    /* H-068: pull back to the full frame (f163-181): Confirm press f173 stays on screen above the strip; Confirmed
       Commitment from f176; the vendor cut f180 lands on the near-wide pose. */
    ${call(plan[4])}

    /* H-069 (6-7): Kestrel vendor record with one reminder card; 1 -> 1.1 on vendor-record (f181-199) keeps the vendor
       name, the recorded hover (f196) and the whole reminder inside the action-safe box. Ends here; hard cut at 95. */
    ${call(plan[5])}

    /* Build-time schedule for QA (read by work/qa-hk07.js); no playback logic reads it. */
    out.moves = ${JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor, rectFrame: m.rectFrame, shift: m.shift || 0 })))};
    out.d1 = ${JSON.stringify(D1)};
    out.sidecar = SIDECAR;
    window.__hk07 = out;
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK7_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk7-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }
    /* GAP-STG-H-d1overlay: neutral ink provenance label on a light backing, stage outline, no shadow, world px. */
    .hk7-d1 { position: absolute; left: ${D1.x}px; top: ${D1.y}px; box-sizing: border-box; height: ${D1.height}px; margin: 0;
      padding: 2px 8px; border: 2px solid var(--kit-ink); border-radius: 4px; background: var(--kit-white); color: var(--kit-ink);
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 12px; line-height: 16px; white-space: nowrap; }`;

const vars = [
  { id: 'clip-h4b-observe', type: 'string', label: 'Clip hk-h4b-observe (210 frames)', default: CLIP },
  { id: 'd1-provenance', type: 'string', label: 'D1 provenance label (GAP-STG-H-d1overlay)', default: D1_TEXT },
];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4b-observe","type":"string","label":"Clip hk-h4b-observe (210 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4b-observe default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-07): H4 observation to commitment, H-063-H-069, film 01:28-01:35, host 88/7, scene-local 0-7.
  GENERATED by work/build-hk07.mjs from assets/kit/snippets/ (stage, camera.js); edit the builder and re-run it rather
  than this file. Clip: ${CLIP} (210 frames, copied unchanged, mounted once from frame 0). Sidecar anchors inlined:
  ${USED.join(', ')}. The only stage element over the capture is the GAP-STG-H-d1overlay label (89.0-90.0); the only
  pointer is the recorded one. No cyan is drawn, no audio, no captions. Decisions: work/HK-07-notes.md, work/HK-07-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK7_STYLE}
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
if (!/data-start="0" data-duration="7" data-media-start="0"/.test(v) || !/data-var-src="clip-h4b-observe"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
// The world wrapper holding the clip is untimed; nothing timed wraps the video.
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length !== 1 || texts[0] !== D1_TEXT) throw new Error(`only the storyboard D1 label may be drawn; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK7_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: observation is passive, nothing executes');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-07 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK7_STYLE)) throw new Error('no CSS filters on footage; the label is not a card (no shadow)');
if (/cursor|pointer|privacy-mask|kit-mask|kq-/.test(body)) throw new Error('no synthetic pointer, stage mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB); anchors ${USED.join(', ')}`);
console.log(JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor ? `${m.anchor}@f${m.rectFrame}${m.shift ? ` ${m.shift}px` : ''}` : 'KIT_CAMERA_FULL',
  film: [r3(FILM0 + m.at), r3(FILM0 + m.at + m.dur)], frames: [Math.round(m.at * FPS), m.land], rect: m.rect, scale: m.scale, pose: m.pose, grid: m.grid }))));
console.log(JSON.stringify(clickView));
const RUNS = ['meeting-consent', 'consent-action', 'recording-indicator', 'quote-dana', 'deadline', 'confirm-commitment', 'commitment-status', 'hud-reminder', 'erp-po', 'po-total', 'tracker-row-inv-48203'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
