// KIT-05c Bob-evidence QA harness builder (STG-09, GAP-STG-H-handoff; H-048-H-056). Generates one disposable HyperFrames
// project, a 180 s hackathon root (30 fps), whose kit-owned QA scenes sit at their storyboard times (H-048-H-055 as one scene
// at 73 s, H-056 at 81 s on the real SC02 frame) plus QA-only scenes for reduced motion and the API refusals. The three
// BOB-14 recordings are copied unchanged into the harness assets/footage/ (never into the kit, never re-encoded); the SC02
// side is the first frame of the real clip demo/video/clips/hackathon/hk-h4a-enroll.mp4, extracted with ffmpeg next to its
// sidecar. Captions are the storyboard VO lines (approved transcription replaces them, VO-03 / VO-04). Nothing here is a film
// scene; the output is never synced into demo/video/hackathon. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-evidence-harness.mjs --gsap <local gsap.min.js>
// Output: demo/video/stage-kit/work/harness-evidence-hackathon/ (+ a copy of harness/editor.html).
// QA: evaluate harness/qa-evidence.js in http://localhost:<port>/api/projects/harness-evidence-hackathon/preview.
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
  console.error('usage: build-evidence-harness.mjs --gsap <local gsap.min.js>\n(no network: GSAP must be a local file)');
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
const evidence = read('snippets/evidence.html');
const identity = read('snippets/identity.html');
const type = read('snippets/type.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');

const FOOTAGE = ['bob-enter.mov', 'bob-code.mov', 'bob-review.mov'];
const SC02 = join(VIDEO, 'clips', 'hackathon', 'hk-h4a-enroll');

// ---------------------------------------------------------------- static contract checks on the KIT-05c groups
const GROUPS = ['bob-handoff', 'bob-frame'];
export const COPY = { 'bob-review-result': 'Summary: no findings across all five areas.', 'bob-outcome': 'Done · 2m 35s' };
export const MEDIA = {
  'bob-footage': 'assets/footage/bob-review.mov',
  'bob-footage-2': 'assets/footage/bob-enter.mov',
  'bob-footage-3': 'assets/footage/bob-code.mov',
  'enroll-frame': 'assets/clips/hk-h4a-enroll-f0.png',
};
{
  const code = stripComments(scriptBody(block(evidence, 'script')));
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|XMLHttpRequest|repeat:\s*-1|onUpdate|tl\.set\(|gsap\.set\(|gsap\.timeline|__timelines|borderWidth|border-width|autoAlpha|visibility|\.play\(|\.pause\(|currentTime|playbackRate|\.load\(/g);
  if (banned) throw new Error(`evidence.html: banned API in script block: ${[...new Set(banned)].join(', ')}`);
  if (/filter\s*:/.test(styleBody(block(evidence, 'style')))) throw new Error('evidence.html style must not use CSS filters');
  if (/2FD8FF|47,\s*216,\s*255/i.test(evidence)) throw new Error('evidence.html must not contain arc cyan (nothing executes in this step)');
  const markup = GROUPS.map((n) => block(evidence, n).replace(/<!--[\s\S]*?-->/g, '')).join('\n');
  const text = [...markup.matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  const extra = text.filter((t) => !Object.values(COPY).includes(t));
  if (extra.length) throw new Error(`evidence.html draws no text besides the hidden fact sources: ${extra.join(' | ')}`);
  const bad = text.filter((t) => /\b(fix|fixed|verified|pass|passed|success|resolved|approved|live|in production|real data|sped up|time-?lapse|build)\b|✓|✔/i.test(t));
  if (bad.length) throw new Error(`evidence.html must not carry synthetic-finding, success or disclosure words: ${bad.join(' | ')}`);
  if (/<(svg|canvas|i|b|p|h\d)\b/i.test(markup)) throw new Error('evidence.html groups draw no glyph, cursor, highlight or text element');
  const bound = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) bound.set(m[1], m[2]);
  for (const [k, v] of Object.entries(COPY)) if (bound.get(k) !== v) throw new Error(`exact copy: ${k} = "${bound.get(k)}", expected "${v}"`);
  for (const k of bound.keys()) if (!(k in COPY)) throw new Error(`unexpected binding ${k}`);
  const media = new Map();
  for (const m of markup.matchAll(/<(?:video|img)\b[^>]*>/g)) {
    const tag = m[0], key = tag.match(/data-var-src="([^"]+)"/)?.[1], src = tag.match(/\ssrc="([^"]+)"/)?.[1];
    if (!key || !src) throw new Error(`media without data-var-src / fallback src: ${tag}`);
    if (media.has(key) && media.get(key) !== src) throw new Error(`${key} has two fallbacks`);
    media.set(key, src);
    if (/<video/.test(tag) && !/\smuted[\s>]/.test(tag)) throw new Error(`video must be muted: ${tag}`);
    if (/data-has-audio|autoplay|loop|controls|data-playback-rate/.test(tag)) throw new Error(`video carries audio or playback control: ${tag}`);
  }
  for (const [k, v] of Object.entries(MEDIA)) if (media.get(k) !== v) throw new Error(`media key ${k} = "${media.get(k)}", expected "${v}"`);
  for (const k of media.keys()) if (!(k in MEDIA)) throw new Error(`unexpected media key ${k}`);
}

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const g = (name, edit = (s) => s) => edit(block(evidence, name));
const wordmark = () => {
  const from = 'class="kit-wm" style="--kit-wm-cx:640px; --kit-wm-cy:330px;"';
  const b = block(identity, 'wordmark');
  if (!b.includes(from)) throw new Error('identity.html wordmark markup changed; update the harness overlay placement');
  return b.replace(from, 'class="kit-wm" data-align="start" style="--kit-wm-x:96px; --kit-wm-cy:96px;"');
};
const marker = (id, x, y, w, text) =>
  `<p id="SCENE-${id}" class="kq-marker" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
/* One-clip frame for the 1 s guard scene: the held outcome frame of bob-review.mov (frames 465-494). */
const oneClip = (s) => s.replace(/(<div id="SCENE-bob-body"[^>]*>)[\s\S]*?(\n {4}<\/div>)/,
  '$1\n      <video id="SCENE-bob-v5" class="clip kit-bob-video" data-start="0" data-duration="1" data-media-start="15.5" data-track-index="3" data-var-src="bob-footage" src="assets/footage/bob-review.mov" muted playsinline></video>$2');
const handoffAt0 = (s) => s.replace('data-start="7" data-duration="1"', 'data-start="0" data-duration="1"');

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
const VO = [[0, 1, 'I used IBM'], [1, 1, 'Bob to build'], [2, 1, 'and review the prototype.'], [3, 1, 'Here is'], [4, 1, 'the review'], [5, 1, 'session and its outcome.']];
const BOB_CALLS = (r) => {
  const red = r ? ', reduced: true' : '';
  return `
    var KQ_FACTS = kitBobFrameBuild("#SCENE-bob").facts;
    ${r ? '/* H-048 reduced: the recording holds at the wide framing (no push) */' : 'kitBobCamera(tl, "#SCENE-world", "bob-panel",    { at: 0, duration: 0.7, scale: 1.05 });   /* H-048 1 -> 1.05 */'}
    kitBobCamera(tl, "#SCENE-world", "prompt",       { at: 1, duration: 0.6, scale: 1.05${red} });   /* H-049 pan to the prompt */
    kitBobCamera(tl, "#SCENE-world", "request",      { at: 2, duration: 0.7, scale: 1.18${red} });   /* H-050 1.05 -> 1.18 */
    kitBobCamera(tl, "#SCENE-world", "response",     { at: 3, duration: 0.6, scale: 1.18${red} });   /* H-051 settle (0.6 s floor) */
    kitBobCamera(tl, "#SCENE-world", "summary-done", { at: 4, duration: 0.7, scale: 1.22${red} });   /* H-052 1.18 -> 1.22 */
    kitBobCamera(tl, "#SCENE-world", "outcome",      { at: 5, duration: 0.6, scale: 1.22, view: [640, 300]${red} });   /* H-053; H-054 locked */
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 7, duration: 0.7, scale: 1${red} });   /* H-055 wide */
    kitBobHandoff(tl, "#SCENE-bob", { at: 7, duration: 0.7${red} });                                 /* H-055 1 -> .65 */
    kitBobOryn(tl, "#SCENE-wm", { at: ${r ? 7 : 7.2}, duration: 0.4${red} });                         /* H-055 Oryn */`;
};
const GUARDS = [
  ['synthetic cursor over the recording', /nothing may be drawn over the recording/],
  ['highlight box on the card', /nothing may be drawn over the recording/],
  ['text over the recording', /no text over the recording/],
  ['check mark beside the frame', /nothing may be drawn over the Bob frame/],
  ['invented review result', /verbatim from Bob's recorded closing line/],
  ['outcome presented as a fix', /reads as a fix, pass or verification/],
  ['outcome line of another recording', /outcome line recorded on the final frame/],
  ['fact drawn on screen', /never drawn/],
  ['unmuted recording', /must be muted/],
  ['recording with retained audio', /must be muted/],
  ['playback rate on the recording', /at its own speed/],
  ['non-BOB-14 footage', /only the BOB-14 recordings/],
  ['in-point past the end of the file', /runs past the end/],
  ['CSS filter on the recording', /CSS filter/],
  ['stretched recording', /object-fit: contain/],
  ['frame box off the source aspect', /source aspect/],
  ['recording inside a timed wrapper', /must not sit inside a timed element/],
  ['camera on an unmeasured anchor', /was not measured/],
  ['camera on an anchor the recording does not show', /is valid on frames/],
  ['SC02 window as a shadowed stage card', /stays flat/],
  ['handoff overlay that is not exactly Oryn', /exactly `Oryn`/],
  ['Oryn overlay inside the world', /sibling of #SCENE-world/],
];

const hackathon = [
  {
    id: 'hk-bob', prefix: 'hkb-', absStart: 73, duration: 8, entries: 'H-048-H-055', camera: true,
    world: [g('bob-handoff'), g('bob-frame')],
    overlay: [wordmark()],
    captions: VO,
    calls: BOB_CALLS(false),
    expect: {
      bob: {
        entries: [0, 1, 2, 3, 4, 5, 6, 7], clips: { v1: [0, 1, 0.5], v2: [1, 1, 0], v3: [2, 1, 0], v4: [3, 2, 12.066667], v5: [5, 3, 13.566667] },
        moves: [['bob-panel', 0, 0.7, 1.05], ['prompt', 1, 0.6, 1.05], ['request', 2, 0.7, 1.18], ['response', 3, 0.6, 1.18], ['summary-done', 4, 0.7, 1.22], ['outcome', 5, 0.6, 1.22, [640, 300]]],
        handoff: { at: 7, end: 7.7, box: [640.213, 239.5, 591.787, 370.5] }, oryn: { at: 7.2 },
      },
    },
  },
  {
    id: 'hk-enroll', prefix: 'hke-', absStart: 81, duration: 1, entries: 'H-056 (SC02 frame only; zoom-through KIT-05f, cursor FRT-01)',
    world: [`<img id="SCENE-sc02" class="clip kq-sc02" data-start="0" data-duration="1" data-track-index="2" src="assets/clips/hk-h4a-enroll-f0.png" alt="">`],
    layers: [marker('kq-h056', 72, 40, 430, '[HARNESS] H-056 zoom-through (KIT-05f) and cursor (FRT-01) not built')],
    calls: '',
    expect: { enroll: true },
  },
  {
    id: 'qa-reduced', prefix: 'qar-', absStart: 90, duration: 8, entries: 'QA only (reduced motion: every beat lands as a cut)', qaOnly: true, camera: true,
    world: [g('bob-handoff'), g('bob-frame')],
    overlay: [wordmark()],
    calls: BOB_CALLS(true),
    expect: { reduced: { cuts: [1, 2, 3, 4, 5, 7] } },
  },
  {
    id: 'qa-guards', prefix: 'qag-', absStart: 100, duration: 1, entries: 'QA only (truth guards)', qaOnly: true, camera: true,
    world: [g('bob-handoff', handoffAt0), g('bob-frame', oneClip)],
    overlay: [wordmark().replace('class="kit-wm" data-align="start" style="', 'class="kit-wm" data-align="start" style="opacity:0; ')],
    layers: [marker('kq-guards', 72, 40, 620, `[HARNESS] API guards: ${GUARDS.length} untruthful frames refused`)],
    calls: `
    var KQ_ERRORS = [];
    var kqHold = document.createElement("div"); kqHold.className = "kit-ev"; kqHold.style.opacity = "0";
    document.querySelector("#SCENE-world").appendChild(kqHold);
    var kqPair = function () {
      while (kqHold.firstChild) kqHold.removeChild(kqHold.firstChild);
      var w = document.querySelector("#SCENE-bobh").cloneNode(true), b = document.querySelector("#SCENE-bob").cloneNode(true);
      w.id = "kq-bobh-" + KQ_ERRORS.length; b.id = "kq-bob-" + KQ_ERRORS.length;
      kqHold.appendChild(w); kqHold.appendChild(b); return b;
    };
    var kqIn = function (root, suffix) { return root.querySelector("[id$='-" + suffix + "']"); };
    var kqText = function (n, t) { n.removeAttribute("data-var-text"); n.textContent = t; return n; };
    /* A scene variable override (the real path to an untruthful fact): wrap getVariables for one build. */
    var kqVars = function (over, fn) {
      var hf = window.__hyperframes, get = hf.getVariables;
      hf.getVariables = function () { return Object.assign({}, get.call(hf), over); };
      try { fn(); } finally { hf.getVariables = get; }
    };
    var kqVid = function (root) { return root.querySelector("video"); };
    [
      function () { var c = kqPair(); var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "kq-cursor"); kqIn(c, "bob-body").appendChild(s); kitBobFrameBuild(c); },
      function () { var c = kqPair(); var d = document.createElement("div"); d.className = "kq-highlight"; kqIn(c, "bob-card").appendChild(d); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqIn(c, "bob-body").appendChild(document.createTextNode("No findings")); kitBobFrameBuild(c); },
      function () { var c = kqPair(); var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("class", "kit-dg-check"); c.appendChild(s); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVars({ "bob-review-result": "Bob found two issues in the diff." }, function () { kitBobFrameBuild(c); }); },
      function () { var c = kqPair(); kqVars({ "bob-outcome": "Fixed · tests passing" }, function () { kitBobFrameBuild(c); }); },
      function () { var c = kqPair(); kqVars({ "bob-outcome": "Done · 4m 43s" }, function () { kitBobFrameBuild(c); }); },
      function () { var c = kqPair(); kqIn(c, "bob-result").classList.remove("kit-ev-src"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVid(c).removeAttribute("muted"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVid(c).setAttribute("data-has-audio", "true"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVid(c).setAttribute("data-playback-rate", "2"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); var v = kqVid(c); v.removeAttribute("data-var-src"); v.setAttribute("src", "assets/footage/bob-staged.mov"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVid(c).setAttribute("data-media-start", "16"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVid(c).style.filter = "grayscale(1)"; kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqVid(c).style.objectFit = "fill"; kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqIn(c, "bob-card").style.setProperty("--kit-bob-inner-w", "1180px"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kqIn(c, "bob-card").classList.add("clip"); kitBobFrameBuild(c); },
      function () { var c = kqPair(); kitBobCamera(tl, "#SCENE-world", "finding", { at: 0, duration: 0.7, scale: 1.18, group: c }); },
      function () { var c = kqPair(); kitBobCamera(tl, "#SCENE-world", "request", { at: 0, duration: 0.7, scale: 1.18, group: c }); },
      function () { var c = kqPair(); c.previousElementSibling.querySelector(".kit-bob-sc02").classList.add("kit-card"); kitBobHandoff(tl, c, { at: 0.5 }); },
      function () { var w = document.querySelector("#SCENE-wm").cloneNode(true); w.id = "kq-wm"; kqText(w.querySelector(".kit-wm-src"), "Oryn + Bob"); document.querySelector("#SCENE-stage").appendChild(w); try { kitBobOryn(tl, w, { at: 0.5 }); } finally { w.remove(); } },
      function () { var w = document.querySelector("#SCENE-wm").cloneNode(true); w.id = "kq-wm"; kqHold.appendChild(w); kitBobOryn(tl, w, { at: 0.5 }); }
    ].forEach(function (f) { try { f(); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); } });
    kqHold.remove();
    var KQ_FACTS = kitBobFrameBuild("#SCENE-bob").facts;`,
    expect: { apiErrors: GUARDS.map(([label, re]) => [label, re.source]) },
  },
];

const HARNESS_STYLE = `
    /* Harness-only markers and the H-056 full-frame SC02 still. Never in a snippet or a film scene. */
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }
    .kq-sc02 { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; object-fit: contain; display: block; }`;

function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) if (!out.has(m[1])) out.set(m[1], m[2]);
  for (const m of markup.matchAll(/<(?:video|img)\b[^>]*data-var-src="([^"]+)"[^>]*\ssrc="([^"]+)"/g)) if (!out.has(m[1])) out.set(m[1], m[2]);
  return [...out].map(([id, def]) => ({ id, type: 'string', label: id.replace(/-/g, ' '), default: def }));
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
  const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="evidence-qa">
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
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
${idStyle}
${styleBody(block(evidence, 'style'))}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${s.camera ? camera : ''}
${scriptBody(block(identity, 'script'))}
${scriptBody(block(evidence, 'script'))}
    var tl = gsap.timeline({ paused: true });${s.calls}
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitEvHarness = window.__kitEvHarness || {};
    window.__kitEvHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, facts: typeof KQ_FACTS !== "undefined" ? KQ_FACTS : null, kit: KIT_BOB
    });
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', s.prefix);
  for (const m of file.matchAll(/data-(start|duration)="([^"]+)"/g)) {
    if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`${s.id}: data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
  }
  const code = stripComments(file);
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=/g);
  if (banned) throw new Error(`${s.id}: banned API ${banned[0]}`);
  // identity.html's style declares the lifecycle arc colour (--kit-arc) for its executing node; nothing else may carry cyan.
  if (/2FD8FF|47,\s*216,\s*255/i.test(file.replace(idStyle.replaceAll('SCENE-', s.prefix), ''))) throw new Error(`${s.id}: cyan in a scene where nothing executes`);
  const words = [...body.replace(/<!--[\s\S]*?-->/g, '').matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter((t) => t && !t.startsWith('[HARNESS]'));
  const bad = words.filter((t) => /\b(fix|fixed|verified|passed|success|resolved|approved|live|in production|real data|sped up|time-?lapse)\b|✓|✔/i.test(t));
  if (bad.length) throw new Error(`${s.id}: synthetic-finding or forbidden words on screen: ${bad.join(' | ')}`);
  return file;
}

function run(cmd, argv) {
  const r = spawnSync(cmd, argv, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} ${argv.join(' ')} failed: ${r.stderr || r.stdout}`);
  return r.stdout;
}

function buildCut(cut, scenes) {
  const out = join(KIT, 'work', `harness-evidence-${cut}`);
  mkdirSync(join(out, 'compositions'), { recursive: true });
  mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
  mkdirSync(join(out, 'assets', 'footage'), { recursive: true });
  mkdirSync(join(out, 'assets', 'clips'), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
  // The real BOB-14 recordings, byte-identical (never re-encoded).
  for (const f of FOOTAGE) {
    const src = join(VIDEO, 'footage', f);
    if (!existsSync(src)) throw new Error(`missing BOB-14 recording ${src}: BOB-14 produces it; the kit never simulates it`);
    cpSync(src, join(out, 'assets', 'footage', f));
    const probe = run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', src]).trim();
    if (probe !== '1784,1114,30/1') throw new Error(`${f}: expected 1784x1114 at 30 fps, got ${probe}`);
  }
  // SC02: the first frame of the real clip (a still of the product recording, not a redraw) and its sidecar.
  const side = JSON.parse(readFileSync(`${SC02}.json`, 'utf8'));
  if (side.width !== 2560 || side.height !== 1440 || side.fps !== 30 || side.coordinateSpace !== 'authored-css-1280x720') throw new Error('hk-h4a-enroll sidecar does not match the clip contract');
  cpSync(`${SC02}.json`, join(out, 'assets', 'clips', 'hk-h4a-enroll.json'));
  run('ffmpeg', ['-v', 'error', '-y', '-i', `${SC02}.mp4`, '-vf', 'select=eq(n\\,0)', '-frames:v', '1', join(out, 'assets', 'clips', 'hk-h4a-enroll-f0.png')]);
  const spans = scenes.map((s) => [s.absStart, s.absStart + s.duration, s.id]).sort((a, b) => a[0] - b[0]);
  spans.forEach((s, i) => { if (i && s[0] < spans[i - 1][1]) throw new Error(`${s[2]} overlaps ${spans[i - 1][2]}`); });
  for (const s of scenes) {
    if (Math.round(s.absStart * 30) !== s.absStart * 30 || Math.round(s.duration * 30) !== s.duration * 30) throw new Error(`${s.id}: not on the 30 fps grid`);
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-evidence-${cut}`, name: `kit-evidence-${cut}` }, null, 2) + '\n');
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  console.log(`harness ready: ${out} (${scenes.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

try {
  buildCut('hackathon', hackathon);
} catch (err) {
  console.error(`build-evidence-harness: ${err.message}`);
  process.exit(1);
}
