// HK-10 scene builder: writes compositions/hk-h4e-simulate.html (H-084-H-091, host 109/8, scene-local 0-8). Copies the
// kit stage block (style + script) from assets/kit/snippets/ (synced, never edited), replaces the SCENE- prefix with
// hk-h4e-simulate-, and mounts the real CAP-06 clip hk-h4e-simulate.mp4 (240 frames, silent, 30 fps; re-captured
// 2026-11-23 during HK-10, owner: bar full on f29 / f179, 150 ms result settle, 400 ms AP-RULE-009 underline, scope
// confirmed at the f210 cut, approve f222, Deploy press landing f239) once, full frame from scene time 0 with
// data-media-start 0. The storyboard specifies no camera for H-084-H-091 (its MOTION lines are product motion; "Unless
// specified, the camera is 1.0 scale"; HK-08 D3, HK-09 D5), and H-084 / H-092 are hard cuts, so the scene appends no
// camera move and no transition: its one paused timeline stays empty and camera.js / transitions.js are not copied (no
// dead helpers). The scene draws nothing over the capture; both runs, their cyan running bars, results, replay, rule,
// comparison, gate, approval and Deploy press are the product's recorded frames, with its recorded pointer.
//   node work/build-hk10.mjs            (run from demo/video/hackathon/)
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h4e-simulate';
const P = `${ID}-`;
const FPS = 30, SCENE_DUR = 8, FRAMES = 240, FILM0 = 109;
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

// ------------------------------------------------------------------ the real capture (CAP-06), copied unchanged
const CLIP = 'assets/clips/hackathon/hk-h4e-simulate.mp4';
const SIDE = 'assets/clips/hackathon/hk-h4e-simulate.json';
const SHA = { [CLIP]: 'f88105641ea43ef47b39585e36454b4892e49d72b4a1384b7a7fc6985b446bdd', [SIDE]: '02050456b8e654b8ce8eda5845d50acd941d9f4eafb2dca660d0c59d4b22ab8a' };
for (const rel of [CLIP, SIDE]) {
  if (!existsSync(join(ROOT, rel))) throw new Error(`missing ${rel}: copy it unchanged from demo/video/clips/hackathon/ (CAP-06)`);
  const orig = join(ROOT, '../clips/hackathon', rel.split('/').pop());
  if (existsSync(orig) && sha(join(ROOT, rel)) !== sha(orig)) throw new Error(`${rel} differs from the CAP export; never re-encode it`);
  if (sha(join(ROOT, rel)) !== SHA[rel]) throw new Error(`${rel} is not the CAP-06 capture this scene was built and measured on; re-run the analysis`);
}
const sidecar = JSON.parse(read(SIDE));
if (sidecar.fps !== FPS || sidecar.frameCount !== FRAMES || sidecar.durationSeconds !== SCENE_DUR || sidecar.coordinateSpace !== 'authored-css-1280x720') {
  throw new Error('sidecar is not the 240-frame 30 fps authored-css-1280x720 capture the slot expects');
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

// ------------------------------------------------------------------ the recorded product beats the scene relies on
// Each must exist in the capture, or the step stops (CAP-06). Frames come from the sidecar; the strings and the cyan
// intervals were read on the decoded frames (zoom crops in work/hk10-snaps/). The first capture had no Deploy press and
// none of the H-084 bar-to-100%, H-085 / H-090 settle and H-087 underline motion; the owner chose a re-capture
// (work/HK-10-deviations.md D1-D2).
const SIM = ['sim-version', 'sim-status', 'sim-progress', 'scenario-grid', 'run-scenarios', 'scenario-detail', 'safe-cases'];
const SAFE = [23, 24, 25, 26, 27, 28].map((n) => `safe-case-scn-0${n}`);
const RES = ['results', 'result-detail', 'safe-results', 'failed-scenario', 'compare-versions', 'rerun'];
const GATE = ['scope', 'risk', 'risk-tier', 'tier-4', 'autonomy-ladder', 'gate', 'gate-examples', 'gate-scenarios', 'gate-edge', 'gate-owner', 'gate-provenance', 'approve-release', 'deploy'];
const CUTS = [30, 71, 105, 120, 135, 150, 180, 210, 239];
const BEATS = {
  'H-084 SIM-AP-RECON suite with v0.1; Run press f15': () => SIM.every((a) => visibleOn(a, 0, 29)) && pressAt(15, 'run-scenarios'),
  'H-085 results 21/6/1 from the f30 cut; pointer reaches the failed tile': () => RES.every((a) => visibleOn(a, 30, 70)) && SIM.every((a) => hiddenOn(a, 30, 149))
    && [45, 59].every((f) => cursorAt(f).phase === 'hover' && within(cursorAt(f), rectAt('failed-scenario', f))),
  'H-086 press f71 on the failed tile opens the replay': () => pressAt(71, 'failed-scenario') && hiddenOn('replay', 0, 70) && visibleOn('replay', 71, 104),
  'H-087 press f105 on the replay rule link opens AP-RULE-009': () => pressAt(105, 'replay-rule-link', 104) && visibleOn('rule-drawer', 105, 119) && hiddenOn('rule-drawer', 120, FRAMES - 1),
  'drawer-occluded results anchors hidden f71-119': () => [...RES.filter((a) => a !== 'failed-scenario'), ...SAFE.map((a) => a.replace('case', 'result'))].every((a) => hiddenOn(a, 71, 119)),
  'H-088 f120 cut back to the results; press f135 on Compare versions': () => visibleOn('results', 120, 134) && pressAt(135, 'compare-versions') && visibleOn('version-compare', 135, 149),
  'H-089 f150 cut to SC19 v0.2; six safe cases listed; Run press f165': () => [...SIM, ...SAFE].every((a) => visibleOn(a, 150, 179)) && pressAt(165, 'run-scenarios'),
  'H-090 results 22/6/0 from the f180 cut; no pointer': () => RES.every((a) => visibleOn(a, 180, 209)) && Array.from({ length: 30 }, (_, k) => 180 + k).every((f) => !cursorAt(f).visible),
  'H-091 gate f210-238; owner approval press f222': () => GATE.every((a) => visibleOn(a, 210, 238)) && pressAt(222, 'approve-release'),
  'H-091 Deploy press lands f239 (rect of f238) and opens the queue': () => pressAt(239, 'deploy', 238) && hiddenOn('deploy', 239, 239),
  'approve-release / deploy pressed only where H-091 allows; confirm-scope never': () => sidecar.cursor.every((c) => c.phase !== 'press'
    || (c.frame >= 222 && c.frame <= 224) || c.frame === 239
    || (!within(c, rectAt('approve-release', c.frame)) && !within(c, rectAt('deploy', c.frame)) && !within(c, rectAt('confirm-scope', c.frame)))),
};
for (const [k, ok] of Object.entries(BEATS)) if (!ok()) throw new Error(`capture lacks the storyboard beat "${k}" (CAP-06): stop and ask`);

// Capture cyan (r<140, g>150, b>190) measured on every decoded frame at the identity pose: exactly the two runs, f15-29
// and f165-179, and 0 px on the completion frames f30 / f180. The scene paints none (static guard below).
const CYAN = [[15, 29], [165, 179]];

// Text measured on the decoded frames (ink boxes, authored px; static over their runs). The strip guard uses these
// where a sidecar anchor runs into the strip at the full frame: the SC19 grid host ends y636 (labels end y614), the two
// drawers are full height (text ends y398 / y383), the Stage 5 row ends y638 (label ends y630).
const MEASURED = {
  'SC19 scenario labels': { rect: { x: 345, y: 242, width: 382, height: 372 }, frames: [[0, 29], [150, 179]] },
  'replay text': { rect: { x: 824, y: 30, width: 428, height: 368 }, frames: [[74, 104]] },
  'AP-RULE-009 text': { rect: { x: 824, y: 30, width: 417, height: 353 }, frames: [[108, 119]] },
  'Stage 5 label': { rect: { x: 279, y: 616, width: 451, height: 14 }, frames: [[210, 238]] },
};

// ------------------------------------------------------------------ camera: none (full frame f0-239)
const STRIP = [128, 630, 1024, 58];
const hits = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const box = (r) => [r.x, r.y, r.width, r.height];
const RELIED = [
  { frames: [0, 29], anchors: ['sim-version', 'sim-status', 'sim-progress', 'run-scenarios', 'scenario-detail', 'safe-cases'] },
  { frames: [30, 70], anchors: [...RES, ...SAFE.map((a) => a.replace('case', 'result'))] },
  { frames: [120, 134], anchors: RES },
  { frames: [135, 149], anchors: ['version-compare', 'equality-row', 'compare-versions'] },
  { frames: [150, 179], anchors: ['sim-version', 'sim-status', 'sim-progress', 'run-scenarios', 'scenario-detail', 'safe-cases', ...SAFE] },
  { frames: [180, 209], anchors: [...RES, ...SAFE.map((a) => a.replace('case', 'result'))] },
  // The ladder container ends y638 like its Stage 5 row; its rows 0-4 and the measured Stage 5 label stand for it.
  { frames: [210, 238], anchors: [...GATE.filter((a) => a !== 'autonomy-ladder'), 'scope-team', 'scope-apps', 'scope-queue', 'scope-agent', 'scope-action', 'scope-authority', 'confirm-scope',
    'ladder-stage-0', 'ladder-stage-1', 'ladder-stage-2', 'ladder-stage-3', 'ladder-stage-4'] },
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
const POINTER = [15, 45, 71, 105, 135, 165, 222, 239];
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
      <video id="SCENE-clip" class="clip hk10-clip" data-start="0" data-duration="8" data-media-start="0" data-track-index="1" data-var-src="clip-h4e-simulate" src="${CLIP}" muted playsinline></video>
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline (empty: no camera, no transition)
const CALLS = `
    var tl = gsap.timeline({ paused: true });

    /* H-084 (0-1, film 109.0, hard cut in): SC19 Flight Simulator, SIM-AP-RECON · 28 scenarios, v0.1, Not Run 0 of 28;
       recorded pointer (1000,346) -> Run scenarios, press f15 (109.5); the suite runs f15-29, the bar fills linearly and
       is full on f29, cyan only on f15-29 (the product's running bar and running glyphs).
       H-085 (1-2): the f30 cut is the completion: Evaluation results, v0.1 Run complete, 21 Passed · 6 Passed — Expected
       Safe Escalation · 1 Failed (check, bent-arrow and failed glyphs), totals settle f30-34; pointer to the failed tile.
       H-086 (2-3): press f71 on SCN-022 opens the replay: variance_exactly_2.00pct, Expected: accept, Actual: escalate.
       H-087 (3-4): press f105 on Open AP-RULE-009; the drawer shows the rule with the replay, and "at or below 2.00%
       auto-accept" is underlined f105-117. H-088 (4-5): f120 cut (drawer closed); press f135 on Compare versions: v0.1
       Failed evaluation against v0.2 Proposed correction, > 2.00% requires approval. H-089 (5-6): f150 cut to SC19 bound
       to v0.2 with the six expected safe escalations; press f165 runs it, cyan only on f165-179, bar full on f179.
       H-090 (6-7): f180 cut, v0.2 22 Passed · 6 Passed — Expected Safe Escalation · 0 Failed, 28/28 intended outcomes
       correct, totals settle f180-184, no pointer. H-091 (7-8): f210 cut to Scope and gates (scope already confirmed);
       press f222 on Approve release checks Owner approval (four rows Satisfied, Stage 3 Gate satisfied, Deploy enabled),
       Release target: v1.0 · Stage 3 Supervised Assist; press on Deploy lands f239 and opens the job queue (the match
       cut into H-092). Camera wide throughout; the scene appends no tween. H-092 enters by hard cut at 117.0. */

    /* Build-time facts for QA (read by work/qa-hk10.js); no playback logic reads them. */
    window.__hk10 = { cuts: ${JSON.stringify(CUTS)}, cyan: ${JSON.stringify(CYAN)}, pointer: ${JSON.stringify(clickView)} };
    window.__timelines["${ID}"] = tl;`;

// ------------------------------------------------------------------ scene-local style
const HK10_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    /* The capture at full frame (2560x1440 -> 1280x720 authored). */
    .hk10-clip { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; margin: 0; }`;

const vars = [{ id: 'clip-h4e-simulate', type: 'string', label: 'Clip hk-h4e-simulate (240 frames)', default: CLIP }];
const index = read('index.html');
if (!index.includes(`{"id":"clip-h4e-simulate","type":"string","label":"Clip hk-h4e-simulate (240 frames)","default":"${CLIP}"}`)) {
  throw new Error('root clip-h4e-simulate default differs; scene and root defaults must match (HK-00 D5)');
}

const header = `<!--
  ${ID} (HK-10): H4 simulation, failure, fix and release gate, H-084-H-091, film 01:49-01:57, host 109/8, local 0-8.
  GENERATED by work/build-hk10.mjs from assets/kit/snippets/ (stage); edit the builder and re-run it rather than this
  file. Clip: ${CLIP} (240 frames, CAP-06 re-capture, copied unchanged, mounted once from frame 0). Full frame
  throughout: no camera move, no transition, nothing drawn over the capture; the only pointer is the recorded one.
  The scene paints no cyan (the capture's running bars do, f15-29 and f165-179). No audio, no captions.
  Decisions: work/HK-10-notes.md, work/HK-10-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK10_STYLE}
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
if (!/data-start="0" data-duration="8" data-media-start="0"/.test(v) || !/data-var-src="clip-h4e-simulate"/.test(v)) throw new Error('the clip plays frame-exact from frame 0 for the whole slot');
if (/kit-world[^"]*" data-start/.test(body) || /kit-stage[^"]*" data-start/.test(body)) throw new Error('timed wrapper around media');
const texts = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
if (texts.length) throw new Error(`the scene draws no text over the capture; found ${JSON.stringify(texts)}`);
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|\.currentTime\s*=|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|tl\.(?:to|from|fromTo)\(/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK10_STYLE + CALLS + styleBody(block(stage, 'style')))) throw new Error('cyan: the scene paints none; only the capture runs execute (decision 3, KIT-04 D24)');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/kit-sub|data-track-kind="captions"|<audio/.test(body)) throw new Error('no caption host or audio in HK-10 (HK-00 D2)');
if (/filter\s*:|box-shadow/.test(HK10_STYLE)) throw new Error('no CSS filters on footage, no stage shadow inside the product');
if (/cursor|pointer|privacy-mask|kit-mask|kit-card|kq-|agent-intent/.test(body)) throw new Error('no synthetic pointer, stage pill, card, mask or harness element over the capture');
if (/Verified|\blive\b|✓|✔|☑|✅/.test(body)) throw new Error('forbidden wording or check glyph');

writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB)`);
console.log(JSON.stringify(clickView));
const RUNS = ['sim-version', 'results', 'failed-scenario', 'replay', 'rule-drawer', 'version-compare', 'safe-case-scn-023', 'gate', 'approve-release', 'deploy'];
console.log(JSON.stringify(Object.fromEntries(RUNS.map((a) => [a, runs(a).map(([s, e]) => `f${s}-${e} (${r3(FILM0 + s / FPS)}-${r3(FILM0 + (e + 1) / FPS)})`)]))));
