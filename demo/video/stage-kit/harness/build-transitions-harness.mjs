// KIT-05f transitions QA harness builder (FX-02, FX-03, FX-05 glitch, GAP-STG-H-paperwipe). Generates two disposable
// HyperFrames projects, 180 s hackathon and launch roots (30 fps), with one scene per transition beat at its storyboard time.
// Every scene holds BOTH the outgoing and the incoming content as its own scene-local children (no reach across a
// sub-composition root) and appends kitTransition calls to its one paused timeline. Product surfaces are the real clips:
// copies of the mp4 files (never re-encoded, never filtered, never seeked by script) and PNG stills of single real frames
// (ffmpeg select, the KIT-05c SC02-still precedent) where an incoming layer must exist before its clip starts. No presenter
// footage exists (SHOOT-04): labelled [HARNESS] presenter slots. Captions are the storyboard VO lines (VO-03 / VO-04 replace
// them); silent entries draw no strip. QA-only scenes: reduced motion per kind, a converge morph whose sources this file
// moves, and the API refusals. Nothing here is a film scene. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-transitions-harness.mjs --gsap <local gsap.min.js>
// Output: demo/video/stage-kit/work/harness-transitions-{hackathon,launch}/ (+ a copy of harness/editor.html each).
// QA: evaluate harness/qa-transitions.js in http://localhost:<port>/api/projects/harness-transitions-<cut>/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VIDEO = resolve(KIT, '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-transitions-harness.mjs --gsap <local gsap.min.js>\n(no network: GSAP must be a local file)');
  process.exit(2);
}
const FILM_SECONDS = 180;

const read = (rel) => readFileSync(join(KIT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1].replace(/^<!--[\s\S]*?-->\n/, '');
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
const stage = read('snippets/stage.html');
const identity = read('snippets/identity.html');
const diagrams = read('snippets/diagrams.html');
const evidence = read('snippets/evidence.html');
const type = read('snippets/type.html');
const fonts = read('snippets/fonts.css');
const transitions = read('snippets/transitions.js');

// ---------------------------------------------------------------- static contract checks on transitions.js
export const PRESERVED = ['INV-48219', 'PO-1042', 'AP Exceptions Tracker', 'INV-48210', 'PO-1031', 'Kestrel Components', 'Handling fee $38.50', 'Result not verified', 'Business result: mismatch'];
const SYNTH = /\b(verified|verify|certified|seal|approved|released|deployed|shipped|passed|live|in production|real data|success)\b|✓|✔|☑/i;
{
  const code = stripComments(transitions);
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|XMLHttpRequest|repeat\s*:|yoyo|onUpdate|onComplete|tl\.set\(|gsap\.set\(|gsap\.timeline|gsap\.to\(|gsap\.from|__timelines|autoAlpha\s*:|visibility|display\s*:|\.play\(|\.pause\(|currentTime|playbackRate|rotation[XY]|rotate[XY]|perspective|translateZ|\bz\s*:|filter|getBoundingClientRect|textContent|innerHTML|kitIdTween\(|kitDgTween\(|kitEvTween\(|kitEndTween\(/g);
  if (banned) throw new Error(`transitions.js: banned API: ${[...new Set(banned)].join(', ')}`);
  if (/2FD8FF|47,\s*216,\s*255|#0ff\b/i.test(transitions)) throw new Error('transitions.js must not contain cyan (nothing executes in a transition)');
  if (!/function kitTransition\(tl, kind, targets, opts\)/.test(transitions)) throw new Error('transitions.js: kitTransition(tl, kind, targets, opts) is the entry point');
  for (const k of ['zoom-through', 'slice', 'paper-wipe', 'morph', 'glitch']) if (!transitions.includes(`kind === "${k}"`)) throw new Error(`transitions.js: kind ${k} missing`);
  const header = transitions.match(/^\/\*[\s\S]*?\*\//)[0];
  const markupLines = header.split('\n').filter((l) => /<(div|p|i|svg|path)\b|<\/(div|p|i|svg)>|style="|">/.test(l)).join('\n');
  const quoted = [...markupLines.matchAll(/>([^<>\n]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  if (quoted.some((t) => t !== 'Governed agent' && t !== '...')) throw new Error(`transitions.js header markup draws only \`Governed agent\`: ${quoted.join(' | ')}`);
}

// ---------------------------------------------------------------- real product material (copied, never re-encoded)
const CLIPS = { hackathon: ['hk-h2-problem'], launch: [] };
const STILLS = {
  hackathon: [['hackathon', 'hk-h2-problem', 0], ['hackathon', 'hk-h2-problem', 30], ['hackathon', 'hk-h2-problem', 60], ['hackathon', 'hk-h2-problem', 90], ['hackathon', 'hk-h4a-enroll', 0]],
  launch: [['launch', 'lk-l2-chaos', 0], ['launch', 'lk-l2-chaos', 10], ['launch', 'lk-l2-chaos', 12], ['launch', 'lk-l2-chaos', 20], ['launch', 'lk-l2-chaos', 35],
    ['launch', 'lk-l2-chaos', 40], ['launch', 'lk-l2-chaos', 50], ['launch', 'lk-l2-chaos', 75], ['launch', 'lk-l2-chaos', 80], ['launch', 'lk-l2-chaos', 200],
    ['launch', 'lk-l4-privacy', 0], ['launch', 'lk-l5-observe', 29], ['launch', 'lk-l5-observe', 179], ['launch', 'lk-l5-observe', 180]],
};
const FOOTAGE = { hackathon: ['bob-review.mov'], launch: [] };
const still = (clip, f) => `assets/clips/${clip}-f${f}.png`;
// Record rectangles measured on the real frames (ink bounding boxes, authored px in the clip's 1280x720 space).
const ID = {
  hkAttach: [238, 361.5, 63, 8.5],       // hk-h2-problem f0..59 Gmail attachment chip `INV-48210`
  hkErp: [266, 243.5, 63.5, 8.5],        // hk-h2-problem f60..89 NetSuite vendor bill `INV-48210`
  lkDoc: [1124, 281.5, 63.5, 8.5],       // lk-l2-chaos f15..29 / f180.. document viewer `INV-48219`
  lkErp: [266, 243.5, 63.5, 8.5],        // lk-l2-chaos f30..44 NetSuite vendor bill `INV-48219`
  loDoc: [1124, 281.5, 63, 8.5],         // lk-l5-observe f26..29 document viewer `INV-48203`
};

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const id = (name, edit = (s) => s) => edit(block(identity, name));
const dg = (name, edit = (s) => s) => edit(block(diagrams, name));
const ev = (name, edit = (s) => s) => edit(block(evidence, name));
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const LAYER = 'position:absolute; left:0; top:0; width:1280px; height:720px;';
const layer = (lid, inner, grid = true, extra = '') => `<div id="SCENE-${lid}" class="kq-layer" style="${LAYER}${extra}" data-layout-allow-overlap>${grid ? GRID : ''}${inner}</div>`;
let track = 20;
const img = (src, from, dur, x = 0, y = 0, w = 1280, h = 720) => `<img id="SCENE-m${track}" class="clip kq-still" data-start="${from}" data-duration="${dur}" data-track-index="${track++}" src="${src}" alt="" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;">`;
const video = (src, from, dur, mediaStart, vid) => `<video id="SCENE-${vid}" class="clip kq-still" data-start="${from}" data-duration="${dur}" data-media-start="${mediaStart}" data-track-index="${track++}" src="${src}" muted playsinline style="left:0px; top:0px; width:1280px; height:720px;"></video>`;
const card = (cid, x, y, w, h, inner) => `<div id="SCENE-${cid}" class="kit-card" style="--kit-x:${x}px; --kit-y:${y}px; --kit-w:${w}px; --kit-h:${h}px;"><div class="kit-card-body">${inner}</div></div>`;
const marker = (mid, x, y, w, text) => `<p id="SCENE-${mid}" class="kq-marker" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
const presenter = (pid) => `<div id="SCENE-${pid}" class="kq-presenter"><p>[HARNESS] presenter slot (SHOOT-04 footage not available)</p></div>`;
// H-010 destination, verbatim from the transitions.js header (the only kit markup for `Governed agent`).
const GA = (() => {
  const header = transitions.match(/^\/\*[\s\S]*?\*\//)[0];
  const lines = header.split('\n');
  const a = lines.findIndex((l) => l.includes('<div id="SCENE-ga"')), b = lines.findIndex((l) => l.includes('<i id="SCENE-ga-node"'));
  return lines.slice(a, b + 2).map((l) => l.trim()).join(' ').replace(/\s+/g, ' ').replace(/> </g, '><');
})();
const EDGE = (() => {
  const header = transitions.match(/^\/\*[\s\S]*?\*\//)[0];
  const lines = header.split('\n');
  const a = lines.findIndex((l) => l.includes('<svg id="SCENE-doc-edge"'));
  return lines.slice(a, a + 3).map((l) => l.trim()).join(' ').replace(/\s+/g, ' ').replace(/> </g, '><');
})();
const chipsB = () => id('chips', (s) => s.replaceAll('SCENE-chip-', 'SCENE-chipb-'));
const CHIPS = (p = 'chip') => JSON.stringify([1, 2, 3, 4, 5].map((n) => `#SCENE-${p}-${n}`));
const LABELS = (p = 'chip') => JSON.stringify([1, 2, 3, 4, 5].map((n) => `#SCENE-${p}-${n} .kit-chip-label`));
const docWithEdge = (s) => s.replace(/(\n {2}<\/div>\n<\/div>)$/, `\n  </div>\n  ${EDGE}\n</div>`);
const bobOneClip = (s) => s.replace(/(<div id="SCENE-bob-body"[^>]*>)[\s\S]*?(\n {4}<\/div>)/,
  '$1\n      <video id="SCENE-bob-v5" class="clip kit-bob-video" data-start="0" data-duration="2" data-media-start="14.5" data-track-index="3" data-var-src="bob-footage" src="assets/footage/bob-review.mov" muted playsinline></video>$2');
const handoffAt0 = (s) => s.replace('data-start="7" data-duration="1"', 'data-start="0" data-duration="2"');
const wmStart = (x, cy) => id('wordmark', (s) => s.replace('class="kit-wm" style="--kit-wm-cx:640px; --kit-wm-cy:330px;"', `class="kit-wm" data-align="start" style="--kit-wm-x:${x}px; --kit-wm-cy:${cy}px;"`));
const BUSINESS = (cid) => card(cid, 460, 270, 360, 140, `<p class="kq-statement">Business result?</p>`);
const T = (call) => `\n    KQ_SCHED.push(${call});`;

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
const hackathon = [
  {
    id: 'hk-orbit-o', prefix: 'hko-', absStart: 12, duration: 2, entries: 'H-007 (FX-03 orbit -> open-ring O)', kits: ['identity'],
    world: [id('orbit'), id('wordmark'), id('credit')],
    captions: [[0, 2, 'the IBM AI Builders Challenge,']],
    calls: `
    kitWordmarkIn(tl, "#SCENE-wm", { at: 0.2, distance: 12, duration: 0.65 });        /* H-007 letters 12 px inward (KIT-04) */
    kitIdFade(tl, ["#SCENE-credit-1"], { at: 0.2, duration: 0.4 });
    kitIdFade(tl, ["#SCENE-credit-2"], { at: 0, from: 0, to: 0, duration: 0 });${T(`kitTransition(tl, "morph", { from: ["#SCENE-orbit"], to: "#SCENE-wm-ring" }, { at: 0, duration: 0.6, mode: "resolve", reveal: false, fadeOut: 0.2 })`)}`,
    expect: { tr: [{ kind: 'morph', mode: 'resolve', at: 0, end: 0.6, from: ['orbit'], to: 'wm-ring', reveal: false }] },
  },
  {
    id: 'hk-chips', prefix: 'hkc-', absStart: 16, duration: 4, entries: 'H-009 -> H-010 (FX-02 400 ms zoom through the mark; FX-03 chips -> Governed agent)', kits: ['identity'],
    world: [layer('tr-a', id('orbit') + id('chips')), layer('tr-b', chipsB() + GA)],
    captions: [[0, 2, 'Oryn turns how people work'], [2, 2, 'into governed agents that can be']],
    calls: `
    kitChipsIn(tl, ${CHIPS()}, { at: 0, distance: 40, duration: 0.6, stagger: 0.07 });       /* H-009 (KIT-04) */
    kitChipsConverge(tl, ${CHIPS('chipb')}, { at: 2, duration: 0.7 });                        /* H-010 700 ms (KIT-04) */
    kitIdFade(tl, ["#SCENE-ga-grid", "#SCENE-ga-node"], { at: 2.5, duration: 0.2 });           /* test grid + idle node with the card */${T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 1.6, duration: 0.4, scale: 1.8, origin: [640, 330], aperture: [616, 306, 48, 48], radius: 24 })`)}${T(`kitTransition(tl, "morph", { from: null, to: "#SCENE-ga", toLabel: "#SCENE-ga-label" }, { at: 2, arrive: 2.7, mode: "converge", overshoot: 0.02 })`)}`,
    expect: {
      tr: [{ kind: 'zoom-through', at: 1.6, end: 2.0, out: 'tr-a', in: 'tr-b', scale: 1.8, origin: [640, 330], aperture: [616, 306, 48, 48], inFrom: 1, inTo: 1 },
        { kind: 'morph', mode: 'converge', at: 2, arrive: 2.7, to: 'ga', toLabel: 'ga-label', overshoot: 0.02, sourcesBy: 'kitChipsConverge', sources: [1, 2, 3, 4, 5].map((n) => `chipb-${n}`) }],
      copy: { 'ga-label': 'Governed agent' },
    },
  },
  {
    id: 'hk-card-invoice', prefix: 'hki-', absStart: 24, duration: 6, entries: 'H-013 -> H-014 zoom through card into invoice; H-014 -> H-015 match cut on INV-48210', kits: [],
    world: [
      layer('tr-a', BUSINESS('br')),
      layer('tr-b', img(still('hk-h2-problem', 0), 0, 2) + video('assets/clips/hk-h2-problem.mp4', 2, 2, 0, 'v-h014')),
      layer('tr-c', video('assets/clips/hk-h2-problem.mp4', 4, 2, 2, 'v-h015')),
    ],
    captions: [[0, 2, 'It is whether the business result is right.'], [2, 2, 'Accounts payable teams move invoices'], [4, 2, 'between inboxes, purchase orders,']],
    calls: `${T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 1.4, duration: 0.6, scale: 1.8, origin: [640, 340], aperture: [462, 272, 356, 136], radius: 6 })`)}${T(`kitTransition(tl, "match-cut", { out: "#SCENE-tr-b", in: "#SCENE-tr-c" }, { at: 4, outRect: ${JSON.stringify(ID.hkAttach)}, inRect: ${JSON.stringify(ID.hkErp)}, scale: 1 })`)}`,
    expect: {
      tr: [{ kind: 'zoom-through', at: 1.4, end: 2.0, out: 'tr-a', in: 'tr-b', scale: 1.8, origin: [640, 340], aperture: [462, 272, 356, 136], inFrom: 1, inTo: 1 },
        { kind: 'match-cut', at: 4, out: 'tr-b', in: 'tr-c', outRect: ID.hkAttach, inRect: ID.hkErp, scale: 1 }],
      raster: [{ text: 'INV-48210', layer: 'tr-b', rect: ID.hkAttach, from: 2, to: 4 }, { text: 'INV-48210', layer: 'tr-c', rect: ID.hkErp, from: 4, to: 6 }],
    },
  },
  {
    id: 'hk-problem', prefix: 'hkp-', absStart: 40, duration: 8, entries: 'H-021-H-024 (FX-05 glitch-short H-022 +100 ms, H-024 +500 ms; GAP-STG-H-paperwipe H-023 +0)', kits: ['diagrams'],
    world: [dg('failure-click'), dg('failure-mismatch'), dg('failure-doc', docWithEdge), dg('failure-path')],
    captions: [[0, 2, 'Automation can complete every click'], [2, 2, 'and post the wrong result.'], [4, 2, 'When a supplier changes its invoice format,'], [6, 2, 'a brittle workflow may fail']],
    calls: `
    kitDgFade(tl, ["#SCENE-fc"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-fc"], { at: 2, from: 1, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-fm"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-fm"], { at: 2, from: 0, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-fm"], { at: 4, from: 1, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-doc"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-doc"], { at: 4, from: 0, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-fp"], { at: 6, duration: 0.15 });
    kitFailChecks(tl, "#SCENE-fc", { at: 0.1, gap: 0.1, duration: 0.2 });          /* H-021 (KIT-05a) */
    kitFailConnector(tl, "#SCENE-fm", { at: 2, duration: 0.5 });                     /* H-022 */
    kitDocFee(tl, "#SCENE-doc", { at: 4.6, duration: 0.3 });                         /* H-023 fee after the wipe */
    kitDgRecede(tl, "#SCENE-doc", { at: 6, duration: 0.6 });                         /* H-024 */
    kitFailPath(tl, "#SCENE-fp", { at: 6, duration: 0.6 });
    kitDgFade(tl, ["#SCENE-fp-result"], { at: 6.6, duration: 0.2 });${T(`kitTransition(tl, "glitch", { el: "#SCENE-fm-result" }, { at: 2.1, seed: 22 })`)}${T(`kitTransition(tl, "paper-wipe", { out: "#SCENE-doc-v1", in: "#SCENE-doc-v2", edge: "#SCENE-doc-edge" }, { at: 4, duration: 0.6, outFrom: [175, 0], inFrom: [120, 0], slant: 24 })`)}${T(`kitTransition(tl, "glitch", { el: "#SCENE-fp .kit-fp-svg" }, { at: 6.5, seed: 24 })`)}`,
    expect: {
      tr: [{ kind: 'glitch', at: 2.1, el: 'fm-result', label: 'Result not verified' },
        { kind: 'paper-wipe', at: 4, end: 4.6, out: 'doc-v1', in: 'doc-v2', edge: 'doc-edge', outFrom: [175, 0], inFrom: [120, 0], hold: [4.6, 6], fee: 'doc-fee-label', feeRect: 'doc-fee-rect' },
        { kind: 'glitch', at: 6.5, el: 'fp .kit-fp-svg', label: null }],
      groups: { swaps: [[2, 'fc', 'fm'], [4, 'fm', 'doc']] },
    },
  },
  {
    id: 'hk-exception', prefix: 'hke-', absStart: 50, duration: 3, entries: 'H-026 -> H-027 (FX-02 300 ms zoom through the exception into the lifecycle)', kits: ['identity', 'diagrams'],
    world: [layer('tr-a', dg('investigation')), layer('tr-b', id('lifecycle') + id('orbit'))],
    captions: [[0, 2, 'are left to investigate.'], [2, 1, 'I built']],
    calls: `
    kitLifecycleSetup(tl, "#SCENE-lc", { labels: "pairs", drawn: false, revealed: [], link: false });
    kitLifecycleDraw(tl, "#SCENE-lc", { at: 2, duration: 0.7 });                     /* H-027 (KIT-04) */${T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 1.7, duration: 0.3, scale: 1.5, origin: [810, 320], aperture: [662, 242, 296, 156], radius: 6 })`)}`,
    expect: { tr: [{ kind: 'zoom-through', at: 1.7, end: 2.0, out: 'tr-a', in: 'tr-b', scale: 1.5, origin: [810, 320], aperture: [662, 242, 296, 156], inFrom: 1, inTo: 1 }] },
  },
  {
    id: 'hk-bob-sc02', prefix: 'hkb-', absStart: 80, duration: 2, entries: 'H-055 card shrink (KIT-05c) -> H-056 zoom through the stage frame onto SC02', kits: ['identity', 'evidence'],
    world: [layer('tr-a', ev('bob-handoff', handoffAt0) + ev('bob-frame', bobOneClip)), layer('tr-b', img('assets/clips/hk-h4a-enroll-f0.png', 0, 2))],
    overlay: [wmStart(96, 96)],
    calls: `
    kitBobFrameBuild("#SCENE-bob");
    kitBobHandoff(tl, "#SCENE-bob", { at: 0, duration: 0.7 });                      /* H-055 1 -> .65 (KIT-05c) */
    kitBobOryn(tl, "#SCENE-wm", { at: 0.2, duration: 0.4 });
    kitIdFade(tl, ["#SCENE-wm"], { at: 1, from: 1, to: 0, duration: 0 });           /* H-055 TEXT only */${T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 1, duration: 0.6, scale: 1.6, origin: [936, 425], aperture: [642, 241, 589, 368], radius: 4, inFrom: 1.05, inTo: 1 })`)}`,
    expect: { tr: [{ kind: 'zoom-through', at: 1, end: 1.6, out: 'tr-a', in: 'tr-b', scale: 1.6, origin: [936, 425], aperture: [642, 241, 589, 368], inFrom: 1.05, inTo: 1 }] },
  },
  // ---- QA only: reduced motion (every kind snaps to its destination), a converge morph with owned sources, refusals.
  {
    id: 'qa-red-zoom', prefix: 'qrz-', absStart: 60, duration: 1, entries: 'QA only (reduced zoom-through)', qaOnly: true, kits: [],
    world: [layer('tr-a', BUSINESS('br')), layer('tr-b', img(still('hk-h2-problem', 0), 0, 1))],
    calls: T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 0.5, duration: 0.6, scale: 1.8, origin: [640, 340], aperture: [462, 272, 356, 136], reduced: true })`),
    expect: { reduced: true, tr: [{ kind: 'zoom-through', at: 0.5, end: 0.5, out: 'tr-a', in: 'tr-b', reduced: true }] },
  },
  {
    id: 'qa-red-slice', prefix: 'qrs-', absStart: 61, duration: 1, entries: 'QA only (reduced slice)', qaOnly: true, kits: [],
    world: [layer('tr-a', img(still('hk-h2-problem', 0), 0, 1)), `<div id="SCENE-tr-strips" class="kq-layer" style="${LAYER}">${layer('s1', img(still('hk-h2-problem', 60), 0, 1), false)}${layer('s2', img(still('hk-h2-problem', 30), 0, 1), false)}${layer('s3', img(still('hk-h2-problem', 90), 0, 1), false)}</div>`],
    calls: T(`kitTransition(tl, "slice", { out: "#SCENE-tr-a", strips: ["#SCENE-s1", "#SCENE-s2", "#SCENE-s3"] }, { at: 0.5, duration: 0.5, bands: [[80, 100], [250, 110], [400, 160]], reduced: true })`),
    expect: { reduced: true, tr: [{ kind: 'slice', at: 0.5, end: 0.5, out: 'tr-a', strips: ['s1', 's2', 's3'], bands: [[80, 100], [250, 110], [400, 160]], reduced: true }] },
  },
  {
    id: 'qa-red-paper', prefix: 'qrp-', absStart: 62, duration: 1, entries: 'QA only (reduced paper wipe)', qaOnly: true, kits: ['diagrams'],
    world: [dg('failure-doc', docWithEdge)],
    calls: `\n    kitDocFee(tl, "#SCENE-doc", { at: 0.5, reduced: true });${T(`kitTransition(tl, "paper-wipe", { out: "#SCENE-doc-v1", in: "#SCENE-doc-v2", edge: "#SCENE-doc-edge" }, { at: 0.5, duration: 0.6, inFrom: [120, 0], reduced: true })`)}`,
    expect: { reduced: true, tr: [{ kind: 'paper-wipe', at: 0.5, end: 0.5, out: 'doc-v1', in: 'doc-v2', edge: 'doc-edge', outFrom: [0, 0], inFrom: [120, 0], reduced: true, fee: 'doc-fee-label' }] },
  },
  {
    id: 'qa-red-morph', prefix: 'qrm-', absStart: 63, duration: 1, entries: 'QA only (reduced morph: chips -> Governed agent)', qaOnly: true, kits: ['identity'],
    world: [id('chips'), GA],
    calls: `\n    kitIdFade(tl, ["#SCENE-ga-grid", "#SCENE-ga-node"], { at: 0.5, reduced: true });${T(`kitTransition(tl, "morph", { from: ${CHIPS()}, labels: ${LABELS()}, to: "#SCENE-ga", toLabel: "#SCENE-ga-label" }, { at: 0.5, duration: 0.7, mode: "converge", overshoot: 0.02, reduced: true })`)}`,
    expect: { reduced: true, tr: [{ kind: 'morph', mode: 'converge', at: 0.5, end: 0.5, to: 'ga', toLabel: 'ga-label', reduced: true, sources: [1, 2, 3, 4, 5].map((n) => `chip-${n}`) }] },
  },
  {
    id: 'qa-morph', prefix: 'qmc-', absStart: 64, duration: 2, entries: 'QA only (morph converge with owned sources: labels out before overlap, 2 % overshoot, separate label)', qaOnly: true, kits: ['identity'],
    world: [id('chips'), GA],
    calls: `\n    kitIdFade(tl, ["#SCENE-ga-grid", "#SCENE-ga-node"], { at: 0.9667, duration: 0.2 });${T(`kitTransition(tl, "morph", { from: ${CHIPS()}, labels: ${LABELS()}, to: "#SCENE-ga", toLabel: "#SCENE-ga-label" }, { at: 0.2, duration: 0.7, stagger: 0.0667, mode: "converge", overshoot: 0.02 })`)}`,
    expect: { tr: [{ kind: 'morph', mode: 'converge', at: 0.2, arrive: 1.1667, to: 'ga', toLabel: 'ga-label', overshoot: 0.02, sources: [1, 2, 3, 4, 5].map((n) => `chip-${n}`), owned: true }], copy: { 'ga-label': 'Governed agent' } },
  },
  {
    id: 'qa-red-glitch', prefix: 'qrg-', absStart: 66, duration: 1, entries: 'QA only (reduced glitch: the static label carries the status)', qaOnly: true, kits: ['diagrams'],
    world: [dg('failure-mismatch')],
    calls: T(`kitTransition(tl, "glitch", { el: "#SCENE-fm-result" }, { at: 0.5, seed: 22, reduced: true })`),
    expect: { reduced: true, tr: [{ kind: 'glitch', at: 0.5, el: 'fm-result', label: 'Result not verified', reduced: true }] },
  },
  {
    id: 'qa-red-match', prefix: 'qrc-', absStart: 67, duration: 1, entries: 'QA only (reduced match cut)', qaOnly: true, kits: [],
    world: [layer('tr-b', img(still('hk-h2-problem', 0), 0, 1)), layer('tr-c', img(still('hk-h2-problem', 60), 0, 1))],
    calls: T(`kitTransition(tl, "match-cut", { out: "#SCENE-tr-b", in: "#SCENE-tr-c" }, { at: 0.5, outRect: ${JSON.stringify(ID.hkAttach)}, inRect: ${JSON.stringify(ID.hkErp)}, scale: 1, reduced: true })`),
    expect: { reduced: true, tr: [{ kind: 'match-cut', at: 0.5, out: 'tr-b', in: 'tr-c', outRect: ID.hkAttach, inRect: ID.hkErp, scale: 1, reduced: true }] },
  },
];

// ---- API refusals: each guard runs on a fresh throwaway timeline (never registered) against hidden holder elements.
const GUARDS = [
  ['unknown kind', /unknown kind/, 'kitTransition(g, "dissolve", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5 });'],
  ['missing target', /not found/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-nope", in: "#SCENE-g-in" }, { at: 0.5, duration: 0.6, aperture: [600, 300, 80, 80] });'],
  ['negative duration', /duration must be >= 0/, 'kitTransition(g, "slice", { out: "#SCENE-g-out", strips: STRIPS }, { at: 0.5, duration: -0.5, bands: BANDS });'],
  ['off-grid at', /not on the 30 fps frame grid/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.51, duration: 0.6, aperture: [600, 300, 80, 80] });'],
  ['zoom duration above 900 ms', /duration must be 0.3-0.9/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, duration: 1.2, aperture: [600, 300, 80, 80] });'],
  ['zoom scale above 1.8', /scale must be 1-1.8/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, duration: 0.6, scale: 2.2, aperture: [600, 300, 80, 80] });'],
  ['aperture outside the frame', /must lie inside the incoming layer/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, duration: 0.6, aperture: [1250, 300, 80, 80] });'],
  ['transparent incoming layer', /is not opaque/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-clear" }, { at: 0.5, duration: 0.6, aperture: [600, 300, 80, 80] });'],
  ['layers not siblings', /siblings/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in2" }, { at: 0.5, duration: 0.6, aperture: [600, 300, 80, 80] });'],
  ['camera world as a layer', /camera world/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-world", in: "#SCENE-g-in" }, { at: 0.5, duration: 0.6, aperture: [600, 300, 80, 80] });'],
  ['timed clip as a target', /timed \.clip/, 'kitTransition(g, "glitch", { el: "#SCENE-g-clip" }, { at: 0.5, seed: 1 });'],
  ['media as a target', /is media/, 'kitTransition(g, "glitch", { el: "#SCENE-g-img" }, { at: 0.5, seed: 1 });'],
  ['element already animated by another helper', /already animated by another helper/, 'kitStageEnter(g, ["#SCENE-g-out"], { at: 0 }); kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, duration: 0.6, aperture: [600, 300, 80, 80] });'],
  ['another helper animates it afterwards', /animated by this file and by another helper/, 'kitTransition(g, "zoom-through", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, duration: 0.6, aperture: [600, 300, 80, 80] }); kitStageEnter(g, ["#SCENE-g-in"], { at: 0.2 }); kitTrCheck(g);'],
  ['strip taller than 180 px', /height must be 80-180/, 'kitTransition(g, "slice", { out: "#SCENE-g-out", strips: STRIPS }, { at: 0.5, bands: [[40, 200], [300, 100], [450, 120]] });'],
  ['two strips', /exactly 3 strips/, 'kitTransition(g, "slice", { out: "#SCENE-g-out", strips: STRIPS.slice(0, 2) }, { at: 0.5, bands: BANDS.slice(0, 2) });'],
  ['strips sliding the same way', /opposing directions/, 'kitTransition(g, "slice", { out: "#SCENE-g-out", strips: STRIPS }, { at: 0.5, bands: BANDS, dirs: [1, 1, -1] });'],
  ['strip over the subtitle strip', /above the subtitle strip/, 'kitTransition(g, "slice", { out: "#SCENE-g-out", strips: STRIPS }, { at: 0.5, bands: [[80, 100], [250, 110], [560, 120]] });'],
  ['overlapping strips', /must not overlap/, 'kitTransition(g, "slice", { out: "#SCENE-g-out", strips: STRIPS }, { at: 0.5, bands: [[80, 120], [150, 110], [400, 160]] });'],
  ['paper wipe without its edge', /targets must be/, 'kitTransition(g, "paper-wipe", { out: "#SCENE-g-v1", in: "#SCENE-g-v2" }, { at: 0.5 });'],
  ['edge not laid over the new page', /edge must be laid over/, 'kitTransition(g, "paper-wipe", { out: "#SCENE-g-v1", in: "#SCENE-g-v2", edge: "#SCENE-g-edge-off" }, { at: 0.5 });'],
  ['new page entering from the left', /enters from the right/, 'kitTransition(g, "paper-wipe", { out: "#SCENE-g-v1", in: "#SCENE-g-v2", edge: "#SCENE-g-edge" }, { at: 0.5, inFrom: [-120, 0] });'],
  ['labels still visible when outlines overlap', /after the outlines first overlap/, 'kitTransition(g, "morph", { from: ["#SCENE-g-c1", "#SCENE-g-c2"], labels: ["#SCENE-g-l1", "#SCENE-g-l2"], to: "#SCENE-g-dest", toLabel: "#SCENE-g-dlabel" }, { at: 0.2, duration: 0.5, labelFade: 0.3 });'],
  ['destination label is a source label', /separately rendered element/, 'kitTransition(g, "morph", { from: ["#SCENE-g-c1"], labels: ["#SCENE-g-l1"], to: "#SCENE-g-dest", toLabel: "#SCENE-g-l1" }, { at: 0.2, duration: 0.6 });'],
  ['morph stagger outside 60-120 ms', /stagger/, 'kitTransition(g, "morph", { from: ["#SCENE-g-c1", "#SCENE-g-c2"], labels: [], to: "#SCENE-g-dest" }, { at: 0.2, duration: 0.6, stagger: 0.2 });'],
  ['destination inside a source', /exists independently/, 'kitTransition(g, "morph", { from: ["#SCENE-g-c1"], to: "#SCENE-g-l1" }, { at: 0.2, duration: 0.6 });'],
  ['reused sources without arrival', /pass `arrive`/, 'kitTransition(g, "morph", { from: null, to: "#SCENE-g-dest" }, { at: 0.2, duration: 0.6 });'],
  ['unknown morph mode', /mode must be/, 'kitTransition(g, "morph", { from: ["#SCENE-g-c1"], to: "#SCENE-g-dest" }, { at: 0.2, duration: 0.6, mode: "melt" });'],
  ['glitch on a caption', /is a caption/, 'kitTransition(g, "glitch", { el: "#SCENE-g-cue" }, { at: 0.5, seed: 1 });'],
  ['full-frame glitch', /localized/, 'kitTransition(g, "glitch", { el: "#SCENE-g-in" }, { at: 0.5, seed: 1 });'],
  ['glitch amplitude outside 2-4 px', /amplitude must lie within 2-4/, 'kitTransition(g, "glitch", { el: "#SCENE-g-line" }, { at: 0.5, seed: 1, amplitude: [1, 5] });'],
  ['glitch longer than 100 ms', /one 100 ms event/, 'kitTransition(g, "glitch", { el: "#SCENE-g-line" }, { at: 0.5, seed: 1, duration: 0.2 });'],
  ['unseeded glitch', /seed must be an integer/, 'kitTransition(g, "glitch", { el: "#SCENE-g-line" }, { at: 0.5 });'],
  ['a second glitch on the same line before the first ends', /before its previous change ends/, 'kitTransition(g, "glitch", { el: "#SCENE-g-line" }, { at: 0.5, seed: 1 }); kitTransition(g, "glitch", { el: "#SCENE-g-line" }, { at: 0.5333, seed: 2 });'],
  ['match cut that changes the record size', /changes size/, 'kitTransition(g, "match-cut", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, outRect: [600, 300, 60, 40], inRect: [100, 100, 60, 8], scale: 1 });'],
  ['match cut landing off the frame', /inside the frame/, 'kitTransition(g, "match-cut", { out: "#SCENE-g-out", in: "#SCENE-g-in" }, { at: 0.5, outRect: [600, 640, 60, 10], inRect: [100, 100, 60, 10] });'],
];
const GUARD_CALLS = `
    var KQ_ERRORS = [];
    var STRIPS = ["#SCENE-g-s1", "#SCENE-g-s2", "#SCENE-g-s3"], BANDS = [[80, 100], [250, 110], [400, 160]];
    [${GUARDS.map(([, , code]) => `\n      function (g) { ${code} }`).join(',')}
    ].forEach(function (fn) {
      var g = gsap.timeline({ paused: true });
      try { fn(g); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); }
    });`;
const GUARD_HOLD = `<div id="SCENE-qa-hold" style="${LAYER} opacity:0;">
      <div id="SCENE-g-out" style="${LAYER}">${GRID}</div>
      <div id="SCENE-g-in" style="${LAYER}">${GRID}</div>
      <div id="SCENE-g-clear" style="${LAYER}"></div>
      <div id="SCENE-g-wrap" style="${LAYER}"><div id="SCENE-g-in2" style="${LAYER}">${GRID}</div></div>
      <div id="SCENE-g-s1" style="${LAYER}"></div><div id="SCENE-g-s2" style="${LAYER}"></div><div id="SCENE-g-s3" style="${LAYER}"></div>
      <div id="SCENE-g-v1" class="kit-sheet" style="left:300px; top:155px; width:330px; height:440px;"></div>
      <div id="SCENE-g-v2" class="kit-sheet" style="left:600px; top:130px; width:360px; height:460px;"></div>
      <svg id="SCENE-g-edge" style="position:absolute; left:600px; top:130px; width:24px; height:460px; overflow:visible;" viewBox="0 0 24 460" aria-hidden="true"><path d="M24 0L0 460" fill="none" stroke="#0A0A0A"/></svg>
      <svg id="SCENE-g-edge-off" style="position:absolute; left:640px; top:130px; width:24px; height:460px; overflow:visible;" viewBox="0 0 24 460" aria-hidden="true"><path d="M24 0L0 460" fill="none" stroke="#0A0A0A"/></svg>
      <div id="SCENE-g-c1" class="kit-card" style="--kit-x:500px; --kit-y:300px; --kit-w:120px; --kit-h:40px;"><span id="SCENE-g-l1" class="kq-g-label">A</span></div>
      <div id="SCENE-g-c2" class="kit-card" style="--kit-x:624px; --kit-y:300px; --kit-w:120px; --kit-h:40px;"><span id="SCENE-g-l2" class="kq-g-label">B</span></div>
      <div id="SCENE-g-dest" class="kit-card" style="--kit-x:540px; --kit-y:290px; --kit-w:200px; --kit-h:80px;"><p id="SCENE-g-dlabel" class="kq-g-label">C</p></div>
      <p id="SCENE-g-line" class="kq-g-label" style="left:400px; top:500px; width:480px;">D</p>
      <div class="kit-sub" id="SCENE-g-sub"><p id="SCENE-g-cue" class="kit-sub-cue">E</p></div>
      <div id="SCENE-g-world" class="kit-world">${GRID}</div>
      <div id="SCENE-g-clip" class="clip" data-start="0" data-duration="1" data-track-index="30" style="${LAYER}"></div>
      <img id="SCENE-g-img" class="kq-still" src="${still('hk-h2-problem', 0)}" alt="" style="left:0px; top:0px; width:1280px; height:720px;">
    </div>`;
hackathon.push({
  id: 'qa-guards', prefix: 'qag-', absStart: 70, duration: 1, entries: 'QA only (API refusals)', qaOnly: true, kits: [],
  world: [GUARD_HOLD],
  layers: [marker('kq-guards', 72, 40, 620, `[HARNESS] API guards: ${GUARDS.length} refusals`)],
  calls: GUARD_CALLS,
  expect: { apiErrors: GUARDS.map(([label, re]) => [label, re.source]) },
});

const TILE = (n, x, y) => `<i id="SCENE-tile-${n}" class="kq-tile" style="left:${x}px; top:${y}px;"></i>`;
const NODE = '<i id="SCENE-node1" class="kq-node" aria-hidden="true"></i>';
const launch = [
  {
    id: 'lk-into-work', prefix: 'lkw-', absStart: 8.5, duration: 1.5, entries: 'L-008 (FX-02 zoom-through 1 -> 1.5 at (850,350), 900 ms; hard beat cut at 10 s)', kits: [],
    world: [layer('tr-a', presenter('pres') + '<p class="kq-q">?</p>', false), layer('tr-b', img(still('lk-l2-chaos', 20), 0, 1.5, -285.75, 59.25))],
    calls: T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 0, duration: 0.9, scale: 1.5, origin: [850, 350], aperture: [820, 320, 60, 60], radius: 30, inTo: 1.5 })`),
    expect: {
      tr: [{ kind: 'zoom-through', at: 0, end: 0.9, out: 'tr-a', in: 'tr-b', scale: 1.5, origin: [850, 350], aperture: [820, 320, 60, 60], inFrom: 1, inTo: 1.5 }],
      raster: [{ text: 'INV-48219', layer: 'tr-b', rect: [ID.lkDoc[0] - 285.75, ID.lkDoc[1] + 59.25, ID.lkDoc[2], ID.lkDoc[3]], from: 0.9, to: 1.5 }],
    },
  },
  {
    id: 'lk-chaos', prefix: 'lkc-', absStart: 16, duration: 3, entries: 'L-019 triptych -> L-020 graphic slice (500 ms) -> L-021 match cut on INV-48219, pull 1.5 -> 1.0 over 900 ms', kits: [],
    world: [
      layer('tr-a', card('c1', 96, 72, 520, 300, img(still('lk-l2-chaos', 0), 0, 3, -180, -130)) + card('c2', 392, 224, 520, 300, img(still('lk-l2-chaos', 35), 0, 3, -230, -140)) + card('c3', 664, 364, 520, 280, img(still('lk-l2-chaos', 50), 0, 3, 0, -150))),
      `<div id="SCENE-tr-strips" class="kq-layer" style="${LAYER}">${layer('s1', img(still('lk-l2-chaos', 75), 0, 3), false)}${layer('s2', img(still('lk-l2-chaos', 10), 0, 3), false)}${layer('s3', img(still('lk-l2-chaos', 40), 0, 3, 193.375, 98.375, 1920, 1080), false)}</div>`,
      layer('tr-c', card('side-l', -40, 170, 300, 380, img(still('lk-l2-chaos', 12), 0, 3, -180, -130)) + card('side-r', 1020, 170, 300, 380, img(still('lk-l2-chaos', 80), 0, 3, -220, -60)) + card('rec', 420, 120, 440, 420, img(still('lk-l2-chaos', 200), 0, 3, -780, -188))),
    ],
    calls: `
    kitStageEnter(tl, ["#SCENE-c1", "#SCENE-c2", "#SCENE-c3"], { at: 0, stagger: 0.1, duration: 0.5 });   /* L-019 (stage.html) */${T(`kitTransition(tl, "slice", { out: "#SCENE-tr-a", strips: ["#SCENE-s1", "#SCENE-s2", "#SCENE-s3"] }, { at: 1, duration: 0.5, bands: [[80, 100], [250, 110], [400, 160]], dirs: [1, -1, 1] })`)}${T(`kitTransition(tl, "match-cut", { out: "#SCENE-tr-strips", in: "#SCENE-tr-c" }, { at: 2, outRect: [592.375, 463.625, 95.25, 12.75], inRect: [766, 215.5, 63.5, 8.5], scale: 1.5, settle: { duration: 0.9 } })`)}`,
    expect: {
      tr: [{ kind: 'slice', at: 1, end: 1.5, out: 'tr-a', strips: ['s1', 's2', 's3'], bands: [[80, 100], [250, 110], [400, 160]], dirs: [1, -1, 1] },
        { kind: 'match-cut', at: 2, out: 'tr-strips', in: 'tr-c', outRect: [592.375, 463.625, 95.25, 12.75], inRect: [766, 215.5, 63.5, 8.5], scale: 1.5, settle: 0.9 }],
      raster: [{ text: 'INV-48219', layer: 's3', rect: [193.375 + 1.5 * ID.lkErp[0], 98.375 + 1.5 * ID.lkErp[1], 1.5 * ID.lkErp[2], 1.5 * ID.lkErp[3]], from: 1.5, to: 2 },
        { text: 'INV-48219', layer: 'tr-c', rect: [766, 215.5, 63.5, 8.5], from: 2.9, to: 3 }],
    },
  },
  {
    id: 'lk-collapse', prefix: 'lkx-', absStart: 20, duration: 2, entries: 'L-023 (FX-03 collapse 1 -> .04, 700 ms) -> L-024 node + traces', kits: ['identity'],
    world: [id('orbit'), `<div id="SCENE-inv" class="kit-card" style="--kit-x:420px; --kit-y:120px; --kit-w:440px; --kit-h:420px;"><div class="kit-card-body"><div id="SCENE-inv-content" class="kq-content">${img(still('lk-l2-chaos', 200), 0, 2, -780, -188)}</div></div></div>`],
    calls: `
    kitOrbitTrace(tl, "#SCENE-orbit", { at: 0, rings: [3], from: 0, to: 0, reduced: true });
    kitIdFade(tl, ["#SCENE-node"], { at: 0, from: 0, to: 0, duration: 0 });
    kitOrbitTrace(tl, "#SCENE-orbit", { at: 1, rings: [1, 2], to: 0.45 });         /* L-024 (KIT-04) */${T(`kitTransition(tl, "morph", { from: ["#SCENE-inv"], labels: ["#SCENE-inv-content"], to: "#SCENE-core" }, { at: 0, duration: 0.7, mode: "collapse", scale: 0.04, labelFade: 0.2, fadeOut: 0.2 })`)}`,
    expect: {
      tr: [{ kind: 'morph', mode: 'collapse', at: 0, arrive: 0.7, sources: ['inv'], labels: ['inv-content'], to: 'core', scale: 0.04, owned: true }],
      raster: [{ text: 'INV-48219', layer: 'inv-content', rect: [ID.lkDoc[0] - 780, ID.lkDoc[1] - 188, ID.lkDoc[2], ID.lkDoc[3]], from: 0, to: 0.0333 }],
    },
  },
  {
    id: 'lk-chips-mark', prefix: 'lkm-', absStart: 26, duration: 2, entries: 'L-029 -> L-030 (kitChipsConverge into the mark; morph reuse, no new tween)', kits: ['identity'],
    world: [id('orbit'), id('chips')],
    calls: `
    kitChipsConverge(tl, ${CHIPS()}, { at: 0, duration: 0.8 });                        /* L-029 (KIT-04) */
    kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: 1, from: 180, to: 240 });              /* L-030 (KIT-04) */${T(`kitTransition(tl, "morph", { from: null, to: "#SCENE-orbit" }, { at: 0, arrive: 0.8, duration: 0.8, mode: "resolve", reveal: false })`)}`,
    expect: { tr: [{ kind: 'morph', mode: 'resolve', at: 0, arrive: 0.8, to: 'orbit', reveal: false, sourcesBy: 'kitChipsConverge', sources: [1, 2, 3, 4, 5].map((n) => `chip-${n}`) }] },
  },
  {
    id: 'lk-window-seed', prefix: 'lks-', absStart: 31, duration: 1, entries: 'L-034 (FX-02 open O zoom-through 1 -> 1.8, 900 ms, into SC02)', kits: ['identity'],
    world: [layer('tr-a', id('orbit') + wmStart(750, 330)), layer('tr-b', img(still('lk-l4-privacy', 0), 0, 1))],
    calls: T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 0, duration: 0.9, scale: 1.8, origin: [640, 330], aperture: [616, 306, 48, 48], radius: 24 })`),
    expect: { tr: [{ kind: 'zoom-through', at: 0, end: 0.9, out: 'tr-a', in: 'tr-b', scale: 1.8, origin: [640, 330], aperture: [616, 306, 48, 48], inFrom: 1, inTo: 1 }] },
  },
  {
    id: 'lk-back-to-work', prefix: 'lkb-', absStart: 43, duration: 1, entries: 'L-046 (FX-02 zoom through the document 1 -> 1.7, 900 ms, into SC05)', kits: ['diagrams'],
    world: [layer('tr-a', dg('ai-private-shared')), layer('tr-b', img(still('lk-l5-observe', 29), 0, 1))],
    calls: `
    kitAiSplit(tl, "#SCENE-aips", { at: 0, reduced: true });                             /* L-045 settled (KIT-05b) */${T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 0, duration: 0.9, scale: 1.7, origin: [895, 360], aperture: [772, 318, 246, 84], radius: 6 })`)}`,
    expect: { tr: [{ kind: 'zoom-through', at: 0, end: 0.9, out: 'tr-a', in: 'tr-b', scale: 1.7, origin: [895, 360], aperture: [772, 318, 246, 84], inFrom: 1, inTo: 1 }] },
  },
  {
    id: 'lk-card-morph', prefix: 'lkr-', absStart: 50, duration: 1, entries: 'L-053 (FX-03 grow, product-owned beat: meeting tile -> review card on the real SC11 frames)', kits: [],
    world: [layer('tr-a', img(still('lk-l5-observe', 179), 0, 1), false), layer('tr-b', img(still('lk-l5-observe', 180), 0, 1), false)],
    captions: [[0, 1, 'Priya confirms it.']],
    calls: T(`kitTransition(tl, "morph", { from: null, to: "#SCENE-tr-b" }, { at: 0, duration: 0.7, mode: "grow", fromRect: [644, 196, 436, 368], radius: 4 })`),
    expect: { tr: [{ kind: 'morph', mode: 'grow', at: 0, end: 0.7, to: 'tr-b', fromRect: [644, 196, 436, 368] }] },
  },
  {
    id: 'lk-one-system', prefix: 'lko-', absStart: 162, duration: 2, entries: 'L-165 (FX-03 grid -> node -> neutral lifecycle) -> L-166 (FX-02 open-ring zoom-through 1 -> 1.8 to the speaker)', kits: ['identity'],
    world: [
      layer('tr-a', `<div id="SCENE-row1" class="kq-row" style="left:280px; top:220px; width:720px; height:72px;">${TILE(1, 0, 0)}${TILE(2, 200, 0)}${TILE(3, 400, 0)}${TILE(4, 600, 0)}</div><div id="SCENE-row2" class="kq-row" style="left:380px; top:368px; width:520px; height:72px;">${TILE(5, 0, 0)}${TILE(6, 200, 0)}${TILE(7, 400, 0)}</div>${NODE}${id('lifecycle')}`),
      layer('tr-b', presenter('pres'), false),
    ],
    calls: `
    kitLifecycleSetup(tl, "#SCENE-lc", { labels: "single", drawn: true, revealed: "all", link: true });
    kitIdFade(tl, ["#SCENE-lc"], { at: 0.7, duration: 0.3 });                           /* the ring returns, all neutral */${T(`kitTransition(tl, "morph", { from: ["#SCENE-row1", "#SCENE-row2"], to: "#SCENE-node1" }, { at: 0, duration: 0.6333, stagger: 0.0667, mode: "collapse", scale: 0.04, fadeOut: 0.2 })`)}${T(`kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 1, duration: 0.9, scale: 1.8, origin: [640, 330], aperture: [440, 130, 400, 400], radius: 200 })`)}`,
    expect: {
      tr: [{ kind: 'morph', mode: 'collapse', at: 0, arrive: 0.7, sources: ['row1', 'row2'], to: 'node1', scale: 0.04, owned: true },
        { kind: 'zoom-through', at: 1, end: 1.9, out: 'tr-a', in: 'tr-b', scale: 1.8, origin: [640, 330], aperture: [440, 130, 400, 400], inFrom: 1, inTo: 1 }],
    },
  },
];

const HARNESS_STYLE = `
    /* Harness-only layers, stills, slots and markers. Never in a snippet or a film scene. */
    .kq-still { position: absolute; display: block; object-fit: fill; }
    .kq-content { position: absolute; inset: 0; }
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }
    .kq-presenter { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; box-sizing: border-box; background: #1F1F1C; border: 1px dashed #8A8A83; }
    .kq-presenter p { position: absolute; left: 88px; top: 72px; margin: 0; font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #C9C9C2; }
    .kq-q { position: absolute; left: 790px; top: 230px; width: 120px; margin: 0; text-align: center; font-family: "Space Grotesk", sans-serif; font-weight: 700; font-size: 200px; line-height: 240px; color: #FFFFFF; }
    .kq-statement { position: absolute; inset: 0; margin: 0; display: flex; align-items: center; justify-content: center;
      font-family: "Space Grotesk", sans-serif; font-weight: 700; font-size: 32px; line-height: 40px; color: #0A0A0A; }
    .kq-row { position: absolute; }
    .kq-tile { position: absolute; display: block; width: 120px; height: 72px; box-sizing: border-box; border: 1px solid #DFDFD8; border-radius: 6px; background: #E9E9E3; }
    .kq-node { position: absolute; left: 637px; top: 327px; width: 6px; height: 6px; border-radius: 50%; background: #0A0A0A; }
    .kq-g-label { position: absolute; margin: 0; font-family: "IBM Plex Mono", monospace; font-size: 13px; line-height: 18px; }`;

function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) if (!out.has(m[1])) out.set(m[1], m[2]);
  for (const m of markup.matchAll(/<(?:video|img)\b[^>]*data-var-src="([^"]+)"[^>]*\ssrc="([^"]+)"/g)) if (!out.has(m[1])) out.set(m[1], m[2]);
  return [...out].map(([vid, def]) => ({ id: vid, type: 'string', label: vid.replace(/-/g, ' '), default: def }));
}

function captionHost(caps = []) {
  if (!caps.length) return '';
  const cues = caps.map(([start, dur, text], i) =>
    `<p id="SCENE-cue-${i + 1}" class="clip kit-sub-cue" data-start="${start}" data-duration="${dur}" data-track-index="9" data-var-text="subtitle-text${i ? `-${i + 1}` : ''}">${text}</p>`).join('\n      ');
  return `<div id="SCENE-captions" class="kit-sub" data-layout-allow-caption-zone>
      ${cues}
    </div>`;
}

function sceneFile(s) {
  const kits = s.kits || [];
  const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="transitions-qa">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      ${s.world.join('\n      ')}
    </div>
    ${(s.overlay || []).join('\n    ')}
    ${(s.layers || []).join('\n    ')}
    ${captionHost(s.captions)}
  </div>`;
  const vars = collectVars(body);
  const qa = { id: s.id, prefix: s.prefix, absStart: s.absStart, duration: s.duration, entries: s.entries, qaOnly: !!s.qaOnly, expect: s.expect, captions: (s.captions || []).map((c) => c[2]) };
  const idStyle = styleBody(block(identity, 'style'));
  const file = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(type, 'style'))}
${kits.includes('identity') || kits.includes('evidence') ? idStyle : ''}
${kits.includes('diagrams') || s.id === 'qa-guards' ? styleBody(block(diagrams, 'style')) : ''}
${kits.includes('evidence') ? styleBody(block(evidence, 'style')) : ''}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${kits.includes('identity') || kits.includes('evidence') ? scriptBody(block(identity, 'script')) : ''}
${kits.includes('diagrams') ? scriptBody(block(diagrams, 'script')) : ''}
${kits.includes('evidence') ? scriptBody(block(evidence, 'script')) : ''}
${transitions}
    var tl = gsap.timeline({ paused: true });
    var KQ_SCHED = [];
    /* Harness-only: record a composition-script throw for the QA report, then rethrow (the runtime swallows it). */
    try {${s.calls}
      KQ_SCHED.check = kitTrCheck(tl);
    } catch (e) { (window.__kitTrErrors = window.__kitTrErrors || {})["${s.id}"] = e.message; throw e; }
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitTrHarness = window.__kitTrHarness || {};
    window.__kitTrHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, sched: KQ_SCHED, check: KQ_SCHED.check || null, preserved: ${JSON.stringify(PRESERVED)}, kit: KIT_TR
    });
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', s.prefix);
  for (const m of file.matchAll(/data-(start|duration)="([^"]+)"/g)) {
    if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`${s.id}: data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
  }
  const code = stripComments(file);
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1/g);
  if (banned) throw new Error(`${s.id}: banned API ${banned[0]}`);
  // identity.html's style declares the lifecycle arc colour (--kit-arc) for its executing node; nothing else may carry cyan.
  if (/2FD8FF|47,\s*216,\s*255/i.test(file.replace(idStyle.replaceAll('SCENE-', s.prefix), ''))) throw new Error(`${s.id}: cyan in a scene where nothing executes`);
  const sceneCss = (file.match(/<style>([\s\S]*?)<\/style>/)[1]) + [...body.matchAll(/style="([^"]*)"/g)].map((m) => m[1]).join(';');
  if (/(^|[;\s{])filter\s*:\s*(?!none)/.test(sceneCss.replace(/--[\w-]+\s*:[^;]*;/g, ''))) throw new Error(`${s.id}: CSS filter in the scene`);
  if (/rotate[XY]\(|perspective|translateZ|rotation[XY]\s*:|transform-style\s*:\s*preserve-3d/.test(code)) throw new Error(`${s.id}: 3-D transform in the scene`);
  // Hidden bound sources (identity's .kit-wm-src, KIT-05c's .kit-ev-src production metadata) are never drawn.
  const drawn = body.replace(/<!--[\s\S]*?-->/g, '').replace(/<span[^>]*class="kit-(?:ev|wm)-src"[^>]*>[^<]*<\/span>/g, '');
  const words = [...drawn.matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter((t) => t && !t.startsWith('[HARNESS]'));
  // KIT-04's fixed lifecycle step names (`Verify`, `Verify · Diagnose`) are exact content, not a verification claim.
  const synth = words.filter((t) => !/^Verify( (&middot;|·) Diagnose)?$/.test(t) && SYNTH.test(PRESERVED.reduce((a, p) => a.replaceAll(p, ''), t)));
  if (synth.length) throw new Error(`${s.id}: synthetic-verification words on screen: ${synth.join(' | ')}`);
  const digits = words.filter((t) => /\d/.test(PRESERVED.reduce((a, p) => a.replaceAll(p, ''), t)));
  if (digits.length) throw new Error(`${s.id}: digits outside the preserved record IDs: ${digits.join(' | ')}`);
  return file;
}

function run(cmd, argv) {
  const r = spawnSync(cmd, argv, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} ${argv.join(' ')} failed: ${r.stderr || r.stdout}`);
  return r.stdout;
}

function buildCut(cutName, scenes) {
  const out = join(KIT, 'work', `harness-transitions-${cutName}`);
  for (const d of ['compositions', 'assets/vendor', 'assets/clips', 'assets/footage']) mkdirSync(join(out, d), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
  for (const c of CLIPS[cutName]) {
    const src = join(VIDEO, 'clips', cutName, `${c}.mp4`);
    if (!existsSync(src)) throw new Error(`missing clip ${src} (CAP steps produce it)`);
    cpSync(src, join(out, 'assets', 'clips', `${c}.mp4`));
  }
  for (const [cut, c, f] of STILLS[cutName]) {
    const src = join(VIDEO, 'clips', cut, `${c}.mp4`), side = JSON.parse(readFileSync(join(VIDEO, 'clips', cut, `${c}.json`), 'utf8'));
    if (side.fps !== 30 || side.width !== 2560 || side.height !== 1440 || side.coordinateSpace !== 'authored-css-1280x720' || f >= side.frameCount) throw new Error(`${c}: sidecar contract or frame ${f} out of range`);
    run('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', `select=eq(n\\,${f})`, '-frames:v', '1', '-fps_mode', 'passthrough', join(out, 'assets', 'clips', `${c}-f${f}.png`)]);
  }
  for (const f of FOOTAGE[cutName]) {
    const src = join(VIDEO, 'footage', f);
    if (!existsSync(src)) throw new Error(`missing BOB-14 recording ${src}`);
    cpSync(src, join(out, 'assets', 'footage', f));
  }
  const spans = scenes.map((s) => [s.absStart, s.absStart + s.duration, s.id]).sort((a, b) => a[0] - b[0]);
  spans.forEach((s, i) => { if (i && s[0] < spans[i - 1][1] - 1e-9) throw new Error(`${s[2]} overlaps ${spans[i - 1][2]}`); });
  if (spans[spans.length - 1][1] > FILM_SECONDS + 1e-9) throw new Error(`${cutName}: the last scene must end at or before ${FILM_SECONDS} s`);
  for (const s of scenes) {
    if (Math.abs(Math.round(s.absStart * 30) - s.absStart * 30) > 1e-6 || Math.abs(Math.round(s.duration * 30) - s.duration * 30) > 1e-6) throw new Error(`${s.id}: not on the 30 fps grid`);
    writeFileSync(join(out, 'compositions', `${s.id}.html`), sceneFile(s));
  }
  const hosts = scenes.map((s, i) => `      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html"
        data-start="${s.absStart}" data-duration="${s.duration}" data-track-index="${i + 1}" data-track-kind="graphics" data-width="1920" data-height="1080"></div>`).join('\n');
  writeFileSync(join(out, 'index.html'), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #F6F6F3; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${FILM_SECONDS}" data-width="1920" data-height="1080">
${hosts}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`);
  cpSync(join(KIT, 'harness', 'editor.html'), join(out, 'editor.html'));
  writeFileSync(join(out, 'hyperframes.json'), JSON.stringify({
    $schema: 'https://hyperframes.heygen.com/schema/hyperframes.json',
    paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' },
  }, null, 2) + '\n');
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-transitions-${cutName}`, name: `kit-transitions-${cutName}` }, null, 2) + '\n');
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  if (!existsSync(join(out, 'assets', 'kit', 'snippets', 'transitions.js'))) throw new Error('sync did not copy transitions.js');
  console.log(`harness ready: ${out} (${scenes.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

try {
  buildCut('hackathon', hackathon);
  buildCut('launch', launch);
} catch (err) {
  console.error(`build-transitions-harness: ${err.message}`);
  process.exit(1);
}
