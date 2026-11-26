// HK-09 scene builder: writes compositions/hk-h4d-agent.html (H-077-H-083, host 102/7, scene-local 0-7). Copies the
// kit stage block (style + script) from assets/kit/snippets/ (synced, never edited), replaces the SCENE- prefix with
// hk-h4d-agent-, and mounts the real CAP-05 clip hk-h4d-agent.mp4 (210 frames, silent, 30 fps; re-captured 2026-11-23
// with the SC18 cut at f120, owner) once, full frame from scene time 0 with data-media-start 0. The storyboard specifies
// no camera for H-077-H-083 ("Unless specified, the camera is 1.0 scale"; HK-08 D3), the H-077 zoom-through is HK-08's
// (HK-08 D5, KIT-05f D8) and H-084 enters by hard cut, so the scene appends no camera move and no transition: its one
// paused timeline stays empty and camera.js / transitions.js / end-card.html are not copied (no dead helpers). The scene
// draws nothing over the capture; typing, generated rows, the f120 hard cut, Stage 3 outline, gate rows, the 5/5 press
// and the drawer are the product's recorded frames, with its recorded pointer. Frame 0 is the clip's frame 0, wide.
//   node work/build-hk09.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4d-agent';
const P = `${ID}-`;
const FPS = 30, SCENE_DUR = 7, FRAMES = 210, FILM0 = 102;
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

// ------------------------------------------------------------------ the real capture (CAP-05), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4d-agent.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4d-agent.json';
const SHA = { [CLIP]: '2aec0a1dbddb978bd28624d9a8dddc8948b174f811cd6f905cfb5ed84343f20c', [SIDE]: 'f675ec87751242c859b7ac77d782ffd5137173478f2f4890ea56858841e0ab4c' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-05)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-05 capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('sidecar is not the 210-frame 30 fps authored-css-1280x720 capture the slot expects');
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

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Each must exist in the capture, or the step stops (CAP-05). Frames come from the sidecar; the strings were read on the
// decoded frames (zoom crops in work/hk09-snaps/). The first capture lacked H-079 (rows only f87-89); the owner chose a
// re-capture with the SC18 cut moved to f120 (work/HK-09-deviations.md D1).
const SECTIONS = ['section-purpose', 'section-inputs', 'section-actions', 'section-rules', 'section-outputs', 'section-stopping-points'];
const SC18 = ['scope', 'risk', 'risk-tier', 'tier-4', 'autonomy-ladder', 'gate', 'gate-examples', 'gate-scenarios', 'gate-edge', 'gate-owner', 'gate-provenance'];
const LADDER = [0, 1, 2, 3, 4, 5].map((n) => `ladder-stage-${n}`);
const CUT = 120;
const BEATS = {
  'H-077 empty field, recorded press f11 inside the intent field': () => visibleOn('intent', 0, 11) && cursorAt(11).phase === 'press' && within(cursorAt(11), rectAt('intent', 11))
    && SECTIONS.every((a) => hiddenOn(a, 0, 86)),
  'H-078 intent field through the typing, no SC18 before the cut': () => visibleOn('intent', 12, CUT - 1) && SC18.every((a) => hiddenOn(a, 0, CUT - 1)),
  'H-079 six rows + Unverified branch on screen f87 to the cut (>= 1 s)': () => [...SECTIONS, 'unverified-branch', 'branch-evidence'].every((a) => visibleOn(a, 87, CUT - 1) && hiddenOn(a, CUT, FRAMES - 1))
    && CUT - 87 >= 30,
  'H-079 recorded pointer on the unverified branch': () => [106, 119].every((f) => cursorAt(f).phase === 'hover' && within(cursorAt(f), rectAt('unverified-branch', f))),
  'H-080 hard cut to SC18 at f120; pointer reaches the scope panel': () => SC18.every((a) => visibleOn(a, CUT, 193)) && within(cursorAt(136), rectAt('scope', 136)),
  'H-081 six ladder levels; pointer hovers Stage 3': () => LADDER.every((a) => visibleOn(a, CUT, FRAMES - 1)) && cursorAt(158).phase === 'hover' && within(cursorAt(158), rectAt('ladder-stage-3', 158)),
  'H-082 no pointer over the gate rows': () => { for (let f = 165; f <= 181; f++) if (cursorAt(f).visible) return false; return true; },
  'H-083 press f194 on 5/5 opens the evidence drawer': () => cursorAt(194).phase === 'press' && within(cursorAt(194), rectAt('gate-examples', 193))
    && hiddenOn('gate-examples', 194, FRAMES - 1) && hiddenOn('rule-drawer', 0, 193) && visibleOn('rule-drawer', 194, FRAMES - 1),
  'approve-release and deploy are never pressed': () => sidecar.cursor.every((c) => c.phase !== 'press' || (!within(c, rectAt('approve-release', c.frame)) && !within(c, rectAt('deploy', c.frame)))),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-05): stop and ask`);

// Text measured on the decoded frames (dark-ink boxes, authored px; static over their runs). The strip guard uses these
// where the sidecar anchor runs into the strip at the full frame (Stage 5 row ends y638; its label ends y629).
const MEASURED = {
  'Stage 5 label': { rect: { x: 279, y: 617, width: 448, height: 13 }, frames: [CUT, 193] },
};

// ------------------------------------------------------------------ camera: none (full frame f0-209)
// H-077-H-083 specify no camera; the full frame keeps the whole SC17 card and the whole SC18 page (scope, risk, ladder,
// gate, provenance) readable together, and every recorded press and hover stays above the strip. Guards below check
// that at the identity pose.
const STRIP = [128, 630, 1024, 58];
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const box = (r) => [r.x, r.y, r.width, r.height];
const RELIED = [
  { frames: [0, CUT - 1], anchors: ['intent', 'continue'] },
  { frames: [87, CUT - 1], anchors: ['agent-sections', ...SECTIONS, 'unverified-branch', 'branch-evidence'] },
  { frames: [CUT, 193], anchors: ['scope', 'scope-team', 'scope-apps', 'scope-queue', 'scope-agent', 'scope-action', 'scope-authority', 'risk', 'risk-tier', 'tier-4',
    'ladder-stage-0', 'ladder-stage-1', 'ladder-stage-2', 'ladder-stage-3', 'ladder-stage-4', 'gate', 'gate-examples', 'gate-scenarios', 'gate-edge', 'gate-owner', 'gate-provenance'] },
];
for (let f = 0; f < FRAMES; f++) {
  const list = [];
  for (const g of RELIED) if (f >= g.frames[0] && f <= g.frames[1]) list.push(...g.anchors.map((a) => [a, rectAt(a, f)]));
  for (const [k, m] of Object.entries(MEASURED)) if (f >= m.frames[0] && f <= m.frames[1]) list.push([k, m.rect]);
  for (const [a, r] of list) {
    if (!r) throw new Error(`relied anchor ${a} is not visible on frame ${f}`);
    if (hits(box(r), STRIP)) throw new Error(`${a} enters the caption strip at frame ${f}`);
  }
}
const POINTER = [11, 106, 136, 158, 194];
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
      <video id="SCENE-clip" class="clip hk9-clip" data-start="0" data-duration="7" data-media-start="0" data-track-index="1" data-var-src="clip-h4d-agent" src="${CLIP}" muted playsinline></video>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline (empty: no camera, no transition)
const CALLS = `
    var tl = gsap.timeline({ paused: true });

    /* H-077 (0-0.4, film 102.0): the clip's frame 0, wide (HK-08's zoom-through ended on this frame at 102.0). Create Agent
       with an empty field; recorded pointer (700,400) -> field, press f11 (744,196), focus outline f12-14.
       H-078 (0.4-2.9): the exact intent types into the fixed-height field f12-86 (34 characters a second); pointer hidden.
       H-079 (2.9-4.0): Create Agent · v0.1; Purpose, Inputs, Actions, Rules, Outputs, Stopping points and Unverified branch
       appear f87-100 and hold to f119; pointer returns f90 and hovers the branch from f106.
       H-080 (4.0-4.767): the capture's hard cut to Scope and gates at f120; Tier 3 - Consequential with read Tier 0,
       tag/stage Tier 1/2, post/approve variance Tier 3; pointer to the scope panel (hover f136).
       H-081 (4.767-5.5): six ladder levels, Stage 3 neutral rail; pointer hovers Stage 3 (outline f143-164).
       H-082 (5.5-6.067): 5/5 verified human examples checked; 28/25, 6/5 and Owner approval hollow, Pending; no pointer.
       H-083 (6.067-7.0): pointer to the 5/5 row, press f194 opens Verified human examples (3 observed this week + 2
       SME-verified archived cases). Camera wide throughout; the scene appends no tween. H-084 enters by hard cut at 109.0. */

    /* Build-time facts for QA (read by work/qa-hk09.js); no playback logic reads them. */
    window.__hk09 = { cut: ${CUT}, pointer: ${JSON.stringify(clickView)} };
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK9_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk9-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [{ id: 'clip-h4d-agent', type: 'string', label: 'Clip hk-h4d-agent (210 frames)', default: CLIP }];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4d-agent","type":"string","label":"Clip hk-h4d-agent (210 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4d-agent default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-09): H4 agent definition and gates, H-077-H-083, film 01:42-01:49, host 102/7, local 0-7.
  GENERATED by work/build-hk09.mjs from assets/kit/snippets/ (stage); edit the builder and re-run it rather than this
  file. Clip: ${CLIP} (210 frames, CAP-05 re-capture, copied unchanged, mounted once from frame 0). Full frame
  throughout: no camera move, no transition, nothing drawn over the capture; the only pointer is the recorded one.
  No cyan, no audio, no captions. Decisions: work/HK-09-notes.md, work/HK-09-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK9_STYLE}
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
if (!/data-start="0" data-duration="7" data-media-start="0"/.test(v) || !/data-var-src="clip-h4d-agent"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK9_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: nothing executes in HK-09 (decision 3, KIT-04 D24)');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-09 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK9_STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer|privacy-mask|kit-mask|kit-card|kq-|agent-intent/.test(body)) throw new Error('no synthetic pointer, stage pill, card, mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB)`);
console.log(JSON.stringify(clickView));
const RUNS = ['intent', 'section-purpose', 'section-stopping-points', 'unverified-branch', 'scope', 'risk-tier', 'ladder-stage-3', 'gate-examples', 'gate-owner', 'rule-drawer', 'approve-release', 'deploy'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
