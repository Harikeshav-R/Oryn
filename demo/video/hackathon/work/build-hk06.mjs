// HK-06 scene builder: writes compositions/hk-h4a-enroll.html (H-057-H-062, host 82/6, scene-local 0-6).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage (style + script) and camera.js, replaces
// the SCENE- prefix with hk-h4a-enroll-, mounts the real CAP clip hk-h4a-enroll.mp4 (180 frames, silent, 30 fps) once,
// full frame inside the world from scene time 0 with data-media-start 0, and appends seven camera.js moves on the world
// wrapper to ONE paused timeline. Nothing is drawn over the clip: no pointer, mask, caption, label or effect. The clip's
// own UI timing, recorded pointer, clicks, 150 ms panel transitions, the H-060 My Privacy entrance (f105-109), the H-061
// hatch sweep (f121-135) and hard cuts (f90 = film 85, f150 = film 87) play as recorded. Frame 0 equals HK-05's last
// frame (hk-h4a-enroll frame 0 at full frame, camera wide).
//   node work/build-hk06.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4a-enroll';
const P = `${ID}-`;
const FPS = 30, F = 1 / 30, SCENE_DUR = 6;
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

// ------------------------------------------------------------------ the real capture (CAP-02 re-capture 2026-11-24), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4a-enroll.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4a-enroll.json';
const SHA = { [CLIP]: '06006ab16c30c6291017319400acd94384544762ab51feaf66c5a60682c5520b', [SIDE]: 'eb1d20e92438119eb3dfcc32e76f6c67a67ea69c7fa78290edbe77f6fd0e7af4' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-02)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP-02 export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-02 re-capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== 180 || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('hk-h4a-enroll sidecar is not the 180-frame 30 fps authored-css-1280x720 capture the slot expects');
}
const rectAt = (name, f) => {
  const s = sidecar.anchors[name][f];
  if (!s || s.frame !== f) throw new Error(`${name}: no sample for frame ${f}`);
  return s.visible && s.rect ? s.rect : null;
};
const cursorAt = (f) => sidecar.cursor[f];
const visibleOn = (name, a, b) => { for (let f = a; f <= b; f++) if (!rectAt(name, f)) return false; return true; };
const hiddenOn = (name, a, b) => { for (let f = a; f <= b; f++) if (rectAt(name, f)) return false; return true; };

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Sidecar-checkable parts are asserted below; the pixel parts were measured on the decoded frames (work/HK-06-deviations.md
// D14). CAP-02 re-capture (2026-11-24): H-060 My Privacy content slides in 16 px with a fade (f105 at opacity 0, f106-109,
// static from f110; anchors sit at their rest boxes from f105); H-061 hatch masks opaque f105-120 (no value is ever
// visible), then stroke reveal left to right per row: BANK ACCT f121-130 (settled f131), TAX ID f123-132 (f133), CARD
// f125-134 (f135). Mask boxes x1079-1240, rows y212-238 / 252-278 / 292-318 (hatch ink x1081-1238).
const F_ = {
  privacyPress: 105, privacyEntrance: [105, 109], privacyRest: 110,
  sweep: { masksOpaque: [105, 120], 'BANK ACCT': [121, 131], 'TAX ID': [123, 133], CARD: [125, 135] },
  // Windows where the decoded picture changes beyond the pointer (1/4-res frame-diff scan, pointer box masked): notice
  // expand 13-16, 32-33, I understand 46-48, Capture and sharing 57-60, Work applications 68-70, Work scope 79-82, hard
  // cut 90, My Privacy entrance 105-109, pointer hidden 120, sweep 122-133, hard cut 150, popover 164-166, hover 178-179.
  cuts: [[13, 16], [32, 33], [46, 48], [57, 60], [68, 70], [79, 82], [90, 90], [105, 109], [120, 120], [122, 133], [150, 150], [164, 166], [178, 179]],
  // Capture cyan (r<140, g>150, b>190) at the identity pose: Slack logo in the Work scope list f81-89 (x344-359) and in
  // the browser chrome f150-179 (y32-111). Product capture, never painted (HK-02 D11). 0 px elsewhere.
  cyan: [[81, 89], [150, 179]],
  pointerHidden: [120, 149],
};
const BEATS = {
  'H-060 My Privacy anchors at their rest boxes from the press (f105) to the f150 cut': () => ['nav-my-privacy', 'exclusions', 'masked-fields', 'privacy-pause', 'delete-local-history'].every((a) => visibleOn(a, F_.privacyPress, 149))
    && hiddenOn('masked-fields', 0, F_.privacyPress - 1),
  'H-060 My Privacy pressed f105-107 on the nav item': () => [105, 106, 107].every((f) => cursorAt(f).phase === 'press') && (() => { const c = cursorAt(105), r = rectAt('nav-my-privacy', 104); return c.x >= r.x && c.x <= r.x + r.width && c.y >= r.y && c.y <= r.y + r.height; })(),
  'H-061 no pointer over the sweep (f120-149)': () => sidecar.cursor.filter((c) => !c.visible).map((c) => c.frame).join() === Array.from({ length: 30 }, (_, k) => 120 + k).join(),
  'presses only f13-15 and f105-107': () => sidecar.cursor.filter((c) => c.phase === 'press').map((c) => c.frame).join() === '13,14,15,105,106,107',
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the recorded beat "${k}" (CAP-02): stop and ask`);

// ------------------------------------------------------------------ camera plan (scene-local s; 0 = film 82.0)
// Storyboard ms as whole frames (HK-03 D8): 600 ms -> 18 f, 700 ms -> 21 f. camera.js: power2.inOut, 0.6-1.1 s,
// scale 1.0-1.8, first call sets the wide pose at 0, moves never overlap, no clamp, never reduced (KIT-02 D6-D9 owner).
// `relied`: what the viewer must read or see clicked during the hold after the landing (guarded below: inside the
// action-safe box and clear of the caption strip on every hold frame where the anchor is visible).
const FULL = { x: 0, y: 0, width: 1280, height: 720 };
const MOVES = [
  { entry: 'H-057', anchor: 'notice', at: 0, dur: 18 * F, scale: 1.15, relied: ['notice', 'review-notice', 'understand'] },
  { entry: 'H-058', anchor: null, at: 1, dur: 18 * F, scale: 1, relied: ['understand', 'continue'] },
  { entry: 'H-059', anchor: 'sharing-consent', at: 1.9, dur: 21 * F, scale: 1.35, relied: ['capture-consent', 'work-applications', 'sharing-consent', 'continue'] },
  { entry: 'H-059/H-060', anchor: null, at: 2.7, dur: 18 * F, scale: 1, relied: ['nav-my-privacy', 'exclusions', 'masked-fields', 'privacy-pause', 'delete-local-history'] },
  { entry: 'H-061', anchor: 'masked-fields', at: 4, dur: 18 * F, scale: 1.8, relied: ['masked-fields'] },
  { entry: 'H-061/H-062', anchor: null, at: 4.7, dur: 18 * F, scale: 1, relied: [] },
  { entry: 'H-062', anchor: 'pause-observation', at: 5.3, dur: 18 * F, scale: 1.8, relied: ['companion-menu', 'pause-observation'] },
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
for (const [i, m] of MOVES.entries()) {
  if (!onGrid(m.at) || !onGrid(m.dur)) throw new Error(`${m.entry}: off the 30 fps grid`);
  if (m.dur < 0.6 - 1e-9 || m.dur > 1.1 + 1e-9 || m.scale < 1 || m.scale > 1.8) throw new Error(`${m.entry}: outside camera.js ranges`);
  if (m.at < prev.end - 1e-9) throw new Error(`${m.entry}: overlaps the previous move`);
  const land = Math.round((m.at + m.dur) * FPS); // kitCameraFrameAt(SIDECAR, at + duration, 0)
  const rect = m.anchor ? rectAt(m.anchor, land) : FULL;
  if (!rect) throw new Error(`${m.entry}: anchor ${m.anchor} is not visible on its landing frame ${land}`);
  const p = pose(rect, m.scale);
  const box = [-p.x / p.scale, -p.y / p.scale, 1280 / p.scale, 720 / p.scale];
  const holdEnd = i + 1 < MOVES.length ? MOVES[i + 1].at : SCENE_DUR;
  for (let f = land; f < Math.round(holdEnd * FPS); f++) {
    for (const a of m.relied) {
      const r = rectAt(a, f);
      if (!r) continue;
      const v = view(p, r);
      // At the wide pose the frame is the capture's own layout (its nav rail sits at x24); only pushed framings are ours.
      if (m.scale > 1 && !inside(v, ACTION)) throw new Error(`${m.entry}: ${a} leaves the action-safe box at frame ${f} (${v.map(r3)})`);
      if (hits(v, STRIP)) throw new Error(`${m.entry}: ${a} enters the caption strip at frame ${f} (${v.map(r3)})`);
    }
  }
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
// Every recorded click and the H-062 hover stay on screen and out of the caption strip under the camera, mid-move too.
// Click frames read from the capture (press phases f13-15 / f105-107; UI changes f46, f57, f68, f79, f163).
const CLICKS = [13, 46, 56, 68, 78, 105, 162, 176];
const clickView = CLICKS.map((f) => {
  const c = cursorAt(f), p = poseAt(f / FPS);
  const v = [p.x + p.scale * c.x, p.y + p.scale * c.y];
  if (!c.visible || v[0] < 0 || v[0] > 1280 || v[1] < 0 || v[1] > 720) throw new Error(`recorded pointer off screen at frame ${f}`);
  if (v[1] >= STRIP[1] && v[1] <= STRIP[1] + STRIP[3] && v[0] >= STRIP[0] && v[0] <= STRIP[0] + STRIP[2]) throw new Error(`recorded click in the caption strip at frame ${f}`);
  return { frame: f, film: r3(82 + f / FPS), recorded: [c.x, c.y], view: v.map(r3), phase: c.phase };
});

// H-061: the recorded sweep (f121-135) runs during the push onto masked-fields. The three mask rows (measured ink box,
// authored px) must stay whole on screen and clear of the strip on every sweep frame under the eased pose, and the 1.8
// landing must come after the last row settles, so the hold shows the finished hatch.
const MASK_ROWS = { x: 1079, y: 212, width: 162, height: 107 };
const h061 = plan.find((m) => m.anchor === 'masked-fields');
if (h061.land < F_.sweep.CARD[1]) throw new Error('H-061 lands before the CARD row settles');
const sweepView = [];
for (let f = F_.sweep['BANK ACCT'][0]; f <= F_.sweep.CARD[1]; f++) {
  const p = poseAt(f / FPS), v = view(p, MASK_ROWS);
  if (!inside(v, [0, 0, 1280, 720]) || hits(v, STRIP)) throw new Error(`H-061 mask rows off screen or in the strip at sweep frame ${f} (${v.map(r3)})`);
  sweepView.push({ frame: f, film: r3(82 + f / FPS), scale: r3(p.scale), view: v.map((n) => Math.round(n)) });
}

// Inline only the anchors the moves use, sidecar-shaped with full per-frame arrays (KIT-02 D9); never fetched.
const USED = plan.filter((m) => m.anchor).map((m) => m.anchor);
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
      <video id="SCENE-clip" class="clip hk6-clip" data-start="0" data-duration="6" data-media-start="0" data-track-index="1" data-var-src="clip-h4a-enroll" src="${CLIP}" muted playsinline></video>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline
const call = (m) => {
  const rect = m.anchor ? `kitCameraAnchorRect(SIDECAR, "${m.anchor}", kitCameraFrameAt(SIDECAR, ${r3(m.at + m.dur)}, 0))` : 'KIT_CAMERA_FULL';
  return `out.camera.push(kitCameraToAnchor(tl, W, ${rect}, { at: ${m.at}, duration: ${Math.round(m.dur * FPS)} * F, scale: ${m.scale} }));`;
};
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* 600 ms -> 18 f, 700 ms -> 21 f */
    var W = "#SCENE-world", out = { camera: [] };

    /* H-057 (0-1, film 82): continuity cut onto the live clip at frame 0 (HK-05's last frame); the recorded pointer
       clicks Review notice (f13-15) and the notice expands (f14-16). Camera wide -> notice, 1.15. */
    ${call(plan[0])}

    /* H-058 (1-2): I understand (f46), Accept and continue (f56-57); camera returns to the full frame so Priya Nair,
       the notice, the footer and its click stay in frame and above the caption strip with no dot grid exposed. */
    ${call(plan[1])}

    /* H-059 (2-3): Capture and sharing (from f57): Work applications click (f68), Continue (f78), Work scope panel
       slide (f79-82). Camera 1.35 on the sharing-consent card, landing on f78: the capture checkboxes, the separate
       Organizational contribution choice and the Continue click all stay in frame, clear of the strip. */
    ${call(plan[2])}

    /* H-059 -> H-060: pull back to the full frame through the clip's hard cut at f90 (film 85.0 = the move's
       midpoint); My Privacy click f105-107, the page slides in 16 px with a fade (f105-109, static from f110) and is
       shown wide (exclusions, retention, delete, pause). */
    ${call(plan[3])}

    /* H-061 (4-5): the protected-field masks, opaque from f105, sweep their hatch left to right (BANK ACCT f121-130,
       TAX ID f123-132, CARD f125-134, product-drawn) while the camera pushes 1 -> 1.8 on masked-fields (lands f138). */
    ${call(plan[4])}

    /* H-061 -> H-062: pull back to the full frame through the clip's hard cut to the desktop at f150 (film 87.0 = the
       move's midpoint), so the cut lands on the menu bar and desktop rather than an empty slice of the page. */
    ${call(plan[5])}

    /* H-062 (5-6): tray click f162, the Oryn popover opens f163-166; camera 1 -> 1.8 on Pause observation, landing on
       f177 while the recorded pointer hovers it (f176-179) without clicking. */
    ${call(plan[6])}

    /* Build-time schedule for QA (read by work/qa-hk06.js); no playback logic reads it. */
    out.anchors = ${JSON.stringify(plan.map((m) => m.anchor))};
    out.sidecar = SIDECAR;
    window.__hk06 = out;
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK6_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored), the box HK-05's last frame used. */
    .hk6-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [{ id: 'clip-h4a-enroll', type: 'string', label: 'Clip hk-h4a-enroll (180 frames)', default: CLIP }];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4a-enroll","type":"string","label":"Clip hk-h4a-enroll (180 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4a-enroll default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-06): H4 enrollment and privacy, H-057-H-062, film 01:22-01:28, host 82/6, scene-local 0-6.
  GENERATED by work/build-hk06.mjs from assets/kit/snippets/ (stage, camera.js); edit the builder and re-run it rather
  than this file. Clip: ${CLIP} (180 frames, copied unchanged, mounted once from frame 0). Sidecar anchors inlined:
  ${USED.join(', ')}. Nothing is drawn over the capture; the only pointer is the recorded one. No cyan is drawn, no
  audio, no captions. Decisions and deviations: work/HK-06-notes.md, work/HK-06-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK6_STYLE}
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
const media = [...body.matchAll(/<(video|img|audio)\b[^>]*>/g)].map((m) => m[0]);
if (media.length !== 1 || !/^<video/.test(media[0])) throw new Error('exactly one medium: the capture');
const v = media[0];
if (!/\sid="/.test(v) || !/class="clip/.test(v) || !/\smuted[\s>]/.test(v) || !/\splaysinline[\s>]/.test(v)) throw new Error('video needs id, class clip, muted, playsinline');
if (/data-has-audio|autoplay|\sloop|controls|data-playback-rate|filter/.test(v)) throw new Error('video carries audio, playback control or a filter');
if (!/data-start="0" data-duration="6" data-media-start="0"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
// The world wrapper holding the clip is untimed; nothing timed wraps the video.
if (/class="[^"]*\bclip\b[^"]*"[^>]*>\s*(?:<div[^>]*>\s*)*<video/.test(body.replace(/<video[^>]*><\/video>/, '')) || /kit-world[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found "${texts[0]}"`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK6_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: observation is passive, nothing executes');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-06 (HK-00 D2)');
if (/filter\s*:/.test(HK6_STYLE)) throw new Error('no CSS filters on footage');
if (/cursor|pointer|privacy-mask|kit-mask|kq-/.test(body)) throw new Error('no synthetic pointer, stage mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB); anchors ${USED.join(', ')}`);
console.log(JSON.stringify(plan.map((m) => ({ entry: m.entry, anchor: m.anchor || 'KIT_CAMERA_FULL', film: [r3(82 + m.at), r3(82 + m.at + m.dur)], landFrame: m.land,
  rect: m.rect, scale: m.scale, pose: m.pose, worldBox: m.worldBox, gridPx: m.grid }))));
console.log(JSON.stringify(clickView));
console.log(JSON.stringify({ h061Sweep: sweepView.filter((s) => [121, 123, 125, 128, 131, 133, 135].includes(s.frame)) }));
