// HK-05 scene builder: writes compositions/hk-h3c-bob.html (H-048-H-056, host 73/9, scene-local 0-9).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage, camera.js, identity.html `wordmark`,
// evidence.html `bob-handoff` + `bob-frame` (KIT-05c) and transitions.js (KIT-05f), replaces the SCENE- prefix with
// hk-h3c-bob-, and appends every helper call to ONE paused timeline in time order (kitBobFrameBuild first).
// H-048 is a hard cut from HK-04's held frame, so frame 0 is this scene's own first frame; the H-055 -> H-056 zoom-through
// stays inside this scene (KIT-05f D2/D8) and the last frame is hk-h4a-enroll frame 0 at full frame, where HK-06 starts.
//   node work/build-hk05.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h3c-bob';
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
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
const onGrid = (t) => Math.abs(Math.round(t * 30) - t * 30) < 1e-6;

const stage = read('assets/kit/snippets/stage.html');
const identity = read('assets/kit/snippets/identity.html');
const evidence = read('assets/kit/snippets/evidence.html');
const fonts = read('assets/kit/snippets/fonts.css');
const camera = read('assets/kit/snippets/camera.js');
const transitions = read('assets/kit/snippets/transitions.js');

// ------------------------------------------------------------------ real sources (BOB-14 and the SC02 capture)
// The three BOB-14 exports are copied unchanged (KIT-05c notes); the SC02 still is hk-h4a-enroll frame 0, extracted with
// ffmpeg select=eq(n\,0) -fps_mode passthrough (a project-local asset, never a seek command in the timeline).
const FOOTAGE = { 'bob-enter.mov': 46, 'bob-code.mov': 585, 'bob-review.mov': 497 };
for (const f of Object.keys(FOOTAGE)) {
  const mine = join(ROOT, 'assets/footage', f), orig = join(ROOT, '../footage', f);
  if (!existsSync(mine)) throw new Error(`missing assets/footage/${f}: copy it unchanged from demo/video/footage/ (BOB-14)`);
  if (existsSync(orig) && sha(mine) !== sha(orig)) throw new Error(`assets/footage/${f} differs from the BOB-14 export; never re-encode it`);
}
const ENROLL = 'assets/clips/hackathon/hk-h4a-enroll-f0.png';
if (!existsSync(join(ROOT, ENROLL))) throw new Error(`missing ${ENROLL} (hk-h4a-enroll frame 0)`);

// ------------------------------------------------------------------ slots: KIT-05c D2 in-points (owner), never inferred
// slot -> clip id, file, scene-local window, data-media-start, source frames shown. Editable in Studio as trims
// (data-media-start); the source files are the data-var-src keys. A new in-point re-opens KIT-05c D8 (OCR re-scan).
const SLOTS = [
  { slot: 'BOB_CAPTURE', v: 'bob-v1', file: 'bob-enter.mov', start: 0, dur: 1, media: 0.5 },
  { slot: 'BOB_BUILD', v: 'bob-v2', file: 'bob-code.mov', start: 1, dur: 1, media: 0 },
  { slot: 'BOB_REVIEW_REQUEST', v: 'bob-v3', file: 'bob-review.mov', start: 2, dur: 1, media: 0 },
  { slot: 'BOB_REVIEW_RESULT', v: 'bob-v4', file: 'bob-review.mov', start: 3, dur: 2, media: 12.066667 },
  { slot: 'BOB_OUTCOME', v: 'bob-v5', file: 'bob-review.mov', start: 5, dur: 3, media: 13.566667 },
];
for (const s of SLOTS) {
  const first = Math.round(s.media * 30), last = Math.round((s.media + s.dur) * 30) - 1;
  if (last > FOOTAGE[s.file] - 1) throw new Error(`${s.slot}: window runs past the end of ${s.file}`);
  s.frames = [first, last];
}

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const LAYER = 'position:absolute; left:0; top:0; width:1280px; height:720px;';

// H-055 SC02 window: the real frame 0 in the flat window behind the frame. It stays on screen through the H-056
// zoom-through (7.0-8.6) because the outgoing layer carries it until the aperture fills the frame; the variable moves
// with the asset (HK-00 D4).
const KIT_HANDOFF_IMG = 'data-start="7" data-duration="1" data-track-index="2" data-var-src="enroll-frame" src="assets/clips/hk-h4a-enroll-f0.png"';
let handoff = block(evidence, 'bob-handoff');
if (!handoff.includes(KIT_HANDOFF_IMG)) throw new Error('evidence.html bob-handoff markup changed; re-check the H-055/H-056 timing');
handoff = handoff.replace(KIT_HANDOFF_IMG, `data-start="7" data-duration="1.6" data-track-index="2" data-var-src="enroll-frame" src="${ENROLL}"`);

let frame = block(evidence, 'bob-frame');
for (const s of SLOTS) {
  const re = new RegExp(`<video id="SCENE-${s.v}" class="clip kit-bob-video" data-start="${s.start}" data-duration="${s.dur}" data-media-start="${s.media}" data-track-index="3" data-var-src="([^"]+)" src="assets/footage/${s.file.replace('.', '\\.')}" muted playsinline></video>`);
  if (!re.test(frame)) throw new Error(`evidence.html ${s.v} differs from the KIT-05c D2 in-point (${s.slot}); never change an owner in-point here`);
  // The slot name rides on the clip as a data attribute (Studio-visible, never drawn).
  frame = frame.replace(`<video id="SCENE-${s.v}" class="clip kit-bob-video"`, `<video id="SCENE-${s.v}" class="clip kit-bob-video" data-bob-slot="${s.slot}"`);
}

const WM_FROM = 'class="kit-wm" style="--kit-wm-cx:640px; --kit-wm-cy:330px;"';
let wordmark = block(identity, 'wordmark');
if (!wordmark.includes(WM_FROM)) throw new Error('identity.html wordmark markup changed; update the overlay placement');
wordmark = wordmark.replace(WM_FROM, 'class="kit-wm" data-align="start" style="--kit-wm-x:96px; --kit-wm-cy:96px;"');

const indent = (s, n) => s.split('\n').join('\n' + ' '.repeat(n));
const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      <div id="SCENE-tr-out" style="${LAYER}" data-layout-allow-overlap>
        ${GRID}
        ${indent(handoff, 8)}
        ${indent(frame, 8)}
      </div>
      <div id="SCENE-tr-in" style="${LAYER}" data-layout-allow-overlap>
        ${GRID}
        <img id="SCENE-sc02" class="clip hk5-sc02" data-start="8" data-duration="1" data-track-index="4" data-var-src="enroll-frame" src="${ENROLL}" alt="">
      </div>
    </div>
    ${indent(wordmark, 4)}
  </div>`;

// ------------------------------------------------------------------ timeline (scene-local seconds; 0 = film 73.0)
// Storyboard ms as whole frames (HK-03 D8): 700 ms -> 21 f, 600 ms -> 18 f, 400 ms -> 12 f, 200 ms -> 6 f (all exact).
// H-051's 500 ms settle is camera.js's 0.6 s floor (18 f, KIT-05c D9).
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* 700 ms -> 21 f, 600 ms -> 18 f, 400 ms -> 12 f, 200 ms -> 6 f */
    var W = "#SCENE-world", BOB = "#SCENE-bob", out = { camera: [] };

    /* Truth rules first (KIT-05c D13): recordings only inside the card, muted, in-points inside the files, facts verbatim
       and hidden. Throws instead of drawing an untruthful frame. */
    out.facts = kitBobFrameBuild(BOB).facts;

    /* H-048 (0-1, film 73): hard cut onto [BOB_CAPTURE] (bob-enter.mov frames 15-44, Bob Shell 2.1.0 welcome) in the
       2 px ink / 6 px shadow stage card; camera 1 -> 1.05 over 700 ms toward the Bob panel. */
    out.camera.push(kitBobCamera(tl, W, "bob-panel", { at: 0, duration: 21 * F, scale: 1.05 }));

    /* H-049 (1-2): [BOB_BUILD] slot = bob-code.mov frames 0-29 (the BOB-09 prompt; Bob verified, made no edit, KIT-05c
       D3); pan 600 ms to the real prompt, editor chrome kept. */
    out.camera.push(kitBobCamera(tl, W, "prompt", { at: 1, duration: 18 * F, scale: 1.05 }));

    /* H-050 (2-3): [BOB_REVIEW_REQUEST] bob-review.mov frames 0-29 (request + gh pr diff command); 1.05 -> 1.18, 700 ms. */
    out.camera.push(kitBobCamera(tl, W, "request", { at: 2, duration: 21 * F, scale: 1.18 }));

    /* H-051 (3-4): [BOB_REVIEW_RESULT] bob-review.mov frames 362-421 (final response, real time then held); settle at 1.18. */
    out.camera.push(kitBobCamera(tl, W, "response", { at: 3, duration: 18 * F, scale: 1.18 }));

    /* H-052 (4-5): the same response, 1.18 -> 1.22 over 700 ms onto the Summary / Done lines. */
    out.camera.push(kitBobCamera(tl, W, "summary-done", { at: 4, duration: 21 * F, scale: 1.22 }));

    /* H-053 (5-6): [BOB_OUTCOME] bob-review.mov frames 407-496 (the held final frame: Bob's no-findings line and the
       Done line); pan 600 ms placing the outcome on (640,300). H-054 (6-7): locked camera, no call. */
    out.camera.push(kitBobCamera(tl, W, "outcome", { at: 5, duration: 18 * F, scale: 1.22, view: [640, 300] }));

    /* H-055 (7-8): the frame contracts 1 -> .65 toward frame-right over 700 ms, exposing the real SC02 frame 0 in its flat
       window; the camera returns 1.22 -> 1 with it (KIT-05c D9); Oryn (identity wordmark) at x96, letters 12 px inward. */
    out.camera.push(kitCameraToAnchor(tl, W, KIT_CAMERA_FULL, { at: 7, duration: 21 * F, scale: 1 }));
    out.handoff = kitBobHandoff(tl, BOB, { at: 7, duration: 21 * F });
    out.oryn = kitBobOryn(tl, "#SCENE-wm", { at: 7.2, duration: 12 * F });

    /* H-056 (8-9): the overlay fades with the transition (GAP-STG-H-handoff, 200 ms), and the camera zooms through the
       shrunken frame onto SC02 frame 0, 600 ms, 1.6, the incoming frame settling 1.05 -> 1 (KIT-05f D2/D5/D8 owner).
       The zoom moves the owned wrapper around both Bob groups (#SCENE-tr-out), never .kit-bob-card (kitBobHandoff owns
       it). Aperture = the frame's interior at its H-055 end pose; origin = its centre. */
    out.orynOut = kitIdFade(tl, ["#SCENE-wm"], { at: 8, duration: 6 * F, from: 1, to: 0 });
    var b = out.handoff.box, s = KIT_BOB.handoff.scale;
    var card = document.querySelector("#SCENE-bob-card"), cs = getComputedStyle(card);
    var bw = parseFloat(cs.borderTopWidth) * s, rad = Math.max(0, (parseFloat(cs.borderTopLeftRadius) - parseFloat(cs.borderTopWidth)) * s);
    out.aperture = [b[0] + bw, b[1] + bw, b[2] - 2 * bw, b[3] - 2 * bw].map(function (n) { return Math.round(n * 1000) / 1000; });
    out.origin = [Math.round((b[0] + b[2] / 2) * 1000) / 1000, Math.round((b[1] + b[3] / 2) * 1000) / 1000];
    out.zoom = kitTransition(tl, "zoom-through", { out: "#SCENE-tr-out", in: "#SCENE-tr-in" },
      { at: 8, duration: 18 * F, scale: 1.6, origin: out.origin, aperture: out.aperture, radius: Math.round(rad * 1000) / 1000, inFrom: 1.05, inTo: 1 });
    kitTrCheck(tl);

    /* Build-time schedule for QA (read by work/qa-hk05.js); no playback logic reads it. */
    window.__hk05 = out;
    window.__timelines["${ID}"] = tl;`;

// Every literal time in the calls sits on the 30 fps grid (F-expressions are whole frames by construction).
for (const m of CALLS.matchAll(/\b(?:at|duration)"?:\s*([\d.]+)(?!\s*\*)/g)) {
  if (!onGrid(+m[1])) throw new Error(`time ${m[0]} is off the 30 fps grid`);
}
// Helper order: kitBobFrameBuild first, then every timed call in time order; camera never above 1.22.
const firstCall = CALLS.split('\n').find((l) => /kit\w+\(/.test(l));
if (!firstCall.includes('kitBobFrameBuild')) throw new Error('kitBobFrameBuild must be the first kit call');
const order = [...CALLS.matchAll(/kit(?:Bob\w+|CameraToAnchor|IdFade|Transition)\([^;]*?at: ([\d.]+)/g)].map((m) => +m[1]);
for (let i = 1; i < order.length; i++) if (order[i] < order[i - 1]) throw new Error('helpers out of time order');
// Scales: camera 1.0-1.22 (owner KIT-05c D1); only the H-056 zoom-through layer reaches 1.6 (KIT-05f D5 harness value).
for (const m of CALLS.matchAll(/scale: ([\d.]+)/g)) if (+m[1] > 1.22 && +m[1] !== 1.6) throw new Error(`scale ${m[1]} outside 1-1.22 (camera) / 1.6 (zoom)`);
if ([...CALLS.matchAll(/kitBobCamera\([^)]*scale: ([\d.]+)/g)].some((m) => +m[1] > 1.22)) throw new Error('Bob camera above 1.22 (KIT-05c owner D1)');
if ((CALLS.match(/kitTrCheck\(tl\)/g) || []).length !== 1 || CALLS.lastIndexOf('kitTrCheck') < CALLS.lastIndexOf('kitTransition(')) throw new Error('kitTrCheck(tl) once, last');
if (/kitBobHandoff\([^)]*\)[\s\S]*kitBobHandoff\(/.test(CALLS) || /\.kit-bob-card"[^\n]*kitTransition|"#SCENE-bob-card"\s*\}/.test(CALLS)) throw new Error('the card transform belongs to kitBobHandoff only');

// ------------------------------------------------------------------ scene-local styles
const HK5_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* SC02 frame 0 at full frame (2560x1440 -> 1280x720 authored), exactly where HK-06 mounts the live clip. */
    .hk5-sc02 { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; }`;

// ------------------------------------------------------------------ variables (exactly the keys the scene binds)
const LABELS = {
  'bob-footage': 'Bob review recording', 'bob-footage-2': 'Bob welcome recording', 'bob-footage-3': 'Bob build-session recording',
  'enroll-frame': 'SC02 enrollment frame 0', 'bob-review-result': 'Bob review result (metadata)', 'bob-outcome': 'Bob outcome (metadata)',
  wordmark: 'Wordmark',
};
const vars = new Map();
for (const m of body.matchAll(/data-var-src="([^"]+)"[^>]*?src="([^"]+)"/g)) if (!vars.has(m[1])) vars.set(m[1], { id: m[1], type: 'string', label: LABELS[m[1]], default: m[2] });
for (const m of body.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) if (!vars.has(m[1])) vars.set(m[1], { id: m[1], type: 'string', label: LABELS[m[1]], default: m[2] });
const EXPECT = { 'bob-footage': 'assets/footage/bob-review.mov', 'bob-footage-2': 'assets/footage/bob-enter.mov', 'bob-footage-3': 'assets/footage/bob-code.mov',
  'enroll-frame': ENROLL, 'bob-review-result': 'Summary: no findings across all five areas.', 'bob-outcome': 'Done · 2m 35s', wordmark: 'Oryn' };
if ([...vars.keys()].sort().join() !== Object.keys(EXPECT).sort().join()) throw new Error(`unexpected variable keys: ${[...vars.keys()]}`);
for (const [k, v] of Object.entries(EXPECT)) if (vars.get(k).default !== v) throw new Error(`${k} default "${vars.get(k).default}", expected "${v}"`);
const varList = Object.keys(EXPECT).map((k) => vars.get(k));

// ------------------------------------------------------------------ copy: nothing but the recording's own text
// Drawn text: identity's `Oryn` (its letter cells). The two facts are hidden .kit-ev-src metadata (KIT-05c owner D6).
const ALLOWED = new Set(['Oryn', 'r', 'y', 'n', 'Summary: no findings across all five areas.', 'Done · 2m 35s']);
const texts = [...body.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<!--[\s\S]*?-->/g, '').matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
for (const t of texts) if (!ALLOWED.has(t)) throw new Error(`text not in the storyboard / recorded copy: "${t}"`);
for (const id of ['bob-result', 'bob-outcome']) if (!new RegExp(`id="SCENE-${id}" class="kit-ev-src"`).test(body)) throw new Error(`${id} must stay hidden metadata`);
const attrs = [...body.matchAll(/\b(?:alt|title|aria-label)="([^"]*)"/g)].map((m) => m[1]).join('\n');
if (/verified|fixed|passed|\bbuilt\b|\bbuild\b|success|✓|✔|☑|✅/i.test(texts.join('\n') + '\n' + attrs)) throw new Error('forbidden wording or check glyph on screen');

const header = `<!--
  ${ID} (HK-05): H3 IBM Bob review, H-048-H-056, film 01:13-01:22, host 73/9, scene-local 0-9.
  GENERATED by work/build-hk05.mjs from assets/kit/snippets/ (stage, camera.js, identity wordmark, evidence Bob frame
  KIT-05c, transitions.js KIT-05f); edit the builder and re-run it rather than this file.
  The recordings are the unaltered BOB-14 exports (assets/footage/); nothing is drawn over them. H-048 is a hard cut;
  the H-055 -> H-056 zoom-through ends on hk-h4a-enroll frame 0 at full frame (HK-06's first frame). No cyan, no audio,
  no captions. Decisions and deviations: work/HK-05-notes.md, work/HK-05-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK5_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(identity, 'style'))}
${styleBody(block(evidence, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(varList).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${scriptBody(block(identity, 'script'))}
${scriptBody(block(evidence, 'script'))}
${transitions}
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) {
  if (!onGrid(+m[2]) && Math.abs(+m[2] * 30 - Math.round(+m[2] * 30)) > 1e-4) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
}
const media = [...body.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(video|img|audio)\b[^>]*>/g)].map((m) => m[0]);
for (const tag of media) {
  if (/^<audio/.test(tag)) throw new Error('no audio in HK-05 (the recordings are silent; SFX are AUD-01)');
  if (!/\sid="/.test(tag) || !/class="clip/.test(tag)) throw new Error(`media needs an id and class clip: ${tag}`);
  if (/^<video/.test(tag) && (!/\smuted[\s>]/.test(tag) || !/\splaysinline[\s>]/.test(tag))) throw new Error(`video must be muted playsinline: ${tag}`);
  if (/data-has-audio|autoplay|\sloop|controls|data-playback-rate/.test(tag)) throw new Error(`media carries audio or playback control: ${tag}`);
  const src = tag.match(/\ssrc="([^"]+)"/)[1];
  if (!/^assets\//.test(src) || !existsSync(join(ROOT, src))) throw new Error(`media src missing: ${src}`);
}
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|kitVerifiedRingClose|executing/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
// identity.html's style block carries the KIT-04 executing-node rule (lifecycle only, not mounted here); everything this
// scene draws or styles must be cyan-free.
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK5_STYLE + CALLS + styleBody(block(evidence, 'style')) + styleBody(block(stage, 'style')))) throw new Error('cyan: nothing executes in the Bob scene');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"/.test(body)) throw new Error('no caption host in HK-05 (HK-00 D2)');
if (/filter\s*:/.test(HK5_STYLE)) throw new Error('no CSS filters');
if (/cursor|pointer-svg|kq-/.test(body.replace(/pointer-events:\s*\w+/g, ''))) throw new Error('no synthetic cursor or harness element');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB), ${varList.length} variables`);
console.log(JSON.stringify(SLOTS.map((s) => ({ slot: s.slot, clip: P + s.v, file: s.file, local: [s.start, s.start + s.dur], film: [73 + s.start, 73 + s.start + s.dur], mediaStart: s.media, frames: s.frames }))));
