// KIT-05b AI-boundary QA harness builder (STG-08, GAP-STG-H-ai-detail, GAP-STG-H-future; H-037-H-047, H-142-H-143,
// L-042, L-045). Generates two disposable HyperFrames projects, a 180 s hackathon root and a 180 s launch root (30 fps),
// whose kit-owned QA scenes sit at their storyboard times plus QA-only scenes for the authored states (local, blocked,
// permitted route, full), reduced motion, the API refusals and the camera crop of the route footnote. Captions are the
// storyboard VO lines (approved transcription replaces them, VO-03 / VO-04). Nothing here is a film scene; the output is
// never synced into demo/video/hackathon or demo/video/launch. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-boundary-harness.mjs --gsap <local gsap.min.js>
// Output: demo/video/stage-kit/work/harness-boundary-{hackathon,launch}/ (+ a copy of harness/editor.html).
// QA: evaluate harness/qa-boundary.js in http://localhost:<port>/api/projects/harness-boundary-<cut>/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-boundary-harness.mjs --gsap <local gsap.min.js>\n(no network: GSAP must be a local file)');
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
const stage = read('snippets/stage.html');
const diagrams = read('snippets/diagrams.html');
const type = read('snippets/type.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');

// ---------------------------------------------------------------- static contract checks on the KIT-05b groups
const GROUPS = ['ai-boundary', 'ai-future', 'ai-custody', 'ai-private-shared'];
export const COPY = {
  'ai-boundary-label': 'LOCAL: private evidence · exclusions · masking',
  'ai-boundary-label-2': 'capture · deterministic validation · encrypted storage',
  'ai-boundary-label-3': 'Purpose authorization',
  'ai-boundary-label-4': 'Oryn-managed LiteLLM gateway',
  'ai-boundary-label-5': 'Approved cloud model',
  'ai-boundary-label-6': 'US processing · zero content retention after processing · no training',
  'ai-boundary-label-7': 'Workflow discovery',
  'ai-boundary-label-8': 'Agent-definition generation',
  'ai-boundary-label-9': 'Scenario generation',
  'ai-boundary-label-10': 'Verification assistance',
  'ai-boundary-label-11': 'Repair proposals',
  'ai-boundary-label-12': 'Suggested',
  'ai-boundary-label-13': 'Human review and authority',
  'ai-boundary-label-14': 'Private evidence · device',
  'ai-boundary-label-15': 'Authorized cloud inference · transient',
  'ai-boundary-label-16': 'Reviewed contribution',
  'ai-boundary-label-17': 'Independent evidence',
  'ai-boundary-label-18': 'Optional on-device inference',
  'ai-boundary-label-19': 'Later: optional on-device inference',
  'ai-boundary-label-20': 'v1.0: cloud inference via LiteLLM',
  'ai-boundary-label-21': 'Private evidence',
};
{
  const code = scriptBody(block(diagrams, 'script')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|XMLHttpRequest|repeat:\s*-1|onUpdate|tl\.set\(|gsap\.set\(|gsap\.timeline|__timelines|borderWidth|border-width|autoAlpha|visibility/g);
  if (banned) throw new Error(`diagrams.html: banned API in script block: ${[...new Set(banned)].join(', ')}`);
  if (/filter\s*:/.test(styleBody(block(diagrams, 'style')))) throw new Error('diagrams.html style must not use CSS filters');
  if (/2FD8FF|47,\s*216,\s*255/i.test(diagrams)) throw new Error('diagrams.html must not contain arc cyan (nothing executes in this step)');
  const markup = GROUPS.map((n) => block(diagrams, n).replace(/<!--[\s\S]*?-->/g, '')).join('\n');
  const text = [...markup.matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  const bad = text.filter((t) => /certif|complian|badge|\bseal\b|\bISO\b|SOC ?2|HIPAA|GDPR|\bVerified\b|\bSubmit\b|\[HARNESS\]|ACTION SAFE|TITLE SAFE/i.test(t));
  if (bad.length) throw new Error(`diagrams.html AI groups must not render certification, Verified, controls, guides or harness labels: ${bad.join(' | ')}`);
  if (/kit-dg-check/.test(markup)) throw new Error('diagrams.html AI groups carry no check mark');
  const bound = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (bound.has(m[1]) && bound.get(m[1]) !== m[2]) throw new Error(`${m[1]} has two different defaults`);
    bound.set(m[1], m[2]);
  }
  for (const [k, v] of Object.entries(COPY)) if (bound.get(k) !== v) throw new Error(`exact copy: ${k} = "${bound.get(k)}", expected "${v}"`);
  for (const k of bound.keys()) if (!(k in COPY)) throw new Error(`unexpected binding ${k}`);
}

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const g = (name, sub = '', edit = (s) => s) => edit(sub ? block(diagrams, name).replaceAll('SCENE-', `SCENE-${sub}-`) : block(diagrams, name));
const marker = (id, x, y, w, text) =>
  `<p id="SCENE-${id}" class="kq-marker" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
const AI = '"#SCENE-ai"';

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
const HK_VO = ['exclusions, and masking', 'stay local.', 'Authorized AI inference', 'travels through a', 'governed cloud gateway.',
  'AI helps discover', 'workflows, draft agents,', 'generate scenarios,', 'assist verification,', 'and propose repairs;', 'people retain authority.'];
const GUARDS = [
  ['check on model output', /no check mark/],
  ['approval wording on model output', /never approves, verifies or publishes/],
  ['footnote without no training', /must state "no training"/],
  ['seal in the footnote', /never a certification/],
  ['route bypassing the gate', /bypasses the purpose authorization gate/],
  ['blocked branch reaching the gateway', /short of the gateway/],
  ['human gate reached from the model', /reached only from the Suggested proposal/],
  ['connector leaving the human gate', /nothing leaves the human gate/],
  ['proposal without Suggested tag', /carries the `Suggested` tag/],
  ['gate opening before the route reached it', /gate opens only for the authorized route/],
  ['human gate before the proposal', /human gate follows the proposed output/],
  ['helper without setup', /call kitAiSetup/],
  ['future card with a connector', /has no connector/],
  ['future card as a solid stage card', /flat dashed outline/],
  ['future card not optional', /later, optional direction/],
  ['future card touching the device', /future card is detached/],
  ['organization reached by private evidence', /receives only the reviewed contribution/],
];

const hackathon = [
  {
    id: 'hk-boundary', prefix: 'hkb-', absStart: 62, duration: 11, entries: 'H-037-H-047',
    world: [g('ai-boundary')],
    captions: HK_VO.map((t, i) => [i, 1, t]),
    calls: `
    kitAiSetup(tl, ${AI}, { state: "empty" });
    kitAiDevice(tl, ${AI}, { at: 0 });                          /* H-037 device expands 500 ms */
    kitAiMask(tl, ${AI}, { at: 1 });                            /* H-038 rows, masking bands sweep 450 ms */
    kitAiRoute(tl, ${AI}, { state: "blocked", at: 2 });         /* H-039 gate closed, branch stops */
    kitAiRoute(tl, ${AI}, { state: "allowed", at: 3 });         /* H-040 gate opens, gateway + model */
    kitAiFootnote(tl, ${AI}, { at: 4 });                        /* H-041 route conditions 350 ms */
    kitAiFan(tl, ${AI}, { at: 5 });                             /* H-042 five cards fan, discovery foremost */
    kitAiForward(tl, ${AI}, 2, { at: 6 }); kitAiSuggested(tl, ${AI}, { at: 6 });   /* H-043 */
    kitAiForward(tl, ${AI}, 3, { at: 7 }); kitAiOracle(tl, ${AI}, { at: 7 });      /* H-044 */
    kitAiForward(tl, ${AI}, 4, { at: 8 }); kitAiEvidence(tl, ${AI}, { at: 8 });    /* H-045 */
    kitAiForward(tl, ${AI}, 5, { at: 9 }); kitAiHumanGate(tl, ${AI}, { at: 9.4 }); /* H-046 */
    kitAiAuthority(tl, ${AI}, { at: 10 });                      /* H-047 ink weight 200 ms */`,
    expect: { boundary: { entries: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], gate: [2, 3], human: 9.4, end: 10.967 } },
  },
  {
    id: 'qa-states', prefix: 'qas-', absStart: 80, duration: 4, entries: 'QA only (authored states local | blocked | route | full)', qaOnly: true,
    world: ['a', 'b', 'c', 'd'].map((s) => g('ai-boundary', s)),
    layers: [marker('kq-states', 72, 40, 560, '[HARNESS] static authored states: local 0-1 s · blocked 1-2 · route 2-3 · full 3-4')],
    calls: ['local', 'blocked', 'route', 'full'].map((st, i) => {
      const s = 'abcd'[i], root = `"#SCENE-${s}-ai"`;
      return `
    kitAiSetup(tl, ${root}, { state: "${st}" });
    kitDgFade(tl, [${root}], { at: 0, from: ${i === 0 ? 1 : 0}, to: ${i === 0 ? 1 : 0}, duration: 0 });${i > 0 ? `
    kitDgFade(tl, [${root}], { at: ${i}, from: 0, to: 1, duration: 0 });` : ''}${i < 3 ? `
    kitDgFade(tl, [${root}], { at: ${i + 1}, from: 1, to: 0, duration: 0 });` : ''}`;
    }).join(''),
    expect: { states: { prefixes: ['a-', 'b-', 'c-', 'd-'], at: [0.5, 1.5, 2.5, 3.5] } },
  },
  {
    id: 'qa-reduced', prefix: 'qar-', absStart: 86, duration: 2, entries: 'QA only (reduced motion)', qaOnly: true,
    world: [g('ai-boundary', 'a'), g('ai-boundary', 'b'), g('ai-future', 'b')],
    layers: [marker('kq-red', 72, 40, 560, '[HARNESS] reduced motion: every beat lands as a cut, no motion')],
    calls: `
    var RA = "#SCENE-a-ai", RB = "#SCENE-b-ai";
    kitAiSetup(tl, RA, { state: "local" });
    kitAiRoute(tl, RA, { state: "blocked", at: 0.1, reduced: true });
    kitAiRoute(tl, RA, { state: "allowed", at: 0.2, reduced: true });
    kitAiFootnote(tl, RA, { at: 0.3, reduced: true });
    kitAiFan(tl, RA, { at: 0.4, reduced: true });
    [2, 3, 4, 5].forEach(function (n) { kitAiForward(tl, RA, n, { at: 0.5, reduced: true }); });
    kitAiSuggested(tl, RA, { at: 0.5, reduced: true }); kitAiOracle(tl, RA, { at: 0.5, reduced: true }); kitAiEvidence(tl, RA, { at: 0.5, reduced: true });
    kitAiHumanGate(tl, RA, { at: 0.6, reduced: true });
    kitAiAuthority(tl, RA, { at: 0.7, reduced: true });
    kitDgFade(tl, [RA], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, [RA], { at: 1, from: 1, to: 0, duration: 0 });
    kitAiSetup(tl, RB, { state: "route", branch: false });
    kitAiFuture(tl, "#SCENE-b-aif", { at: 1.1, labelAt: 1.2, reduced: true });
    kitDgFade(tl, [RB, "#SCENE-b-aif"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, [RB, "#SCENE-b-aif"], { at: 1, from: 0, to: 1, duration: 0 });`,
    expect: { reduced: { fullAt: 0.9, futureAt: 1.5 } },
  },
  {
    id: 'qa-guards', prefix: 'qag-', absStart: 90, duration: 1, entries: 'QA only (truth guards)', qaOnly: true,
    world: [g('ai-boundary'), g('ai-future', '', (s) => s.replace('class="kit-dg kit-aif"', 'class="kit-dg kit-aif" style="opacity:0"')), g('ai-custody', '', (s) => s.replace('class="kit-dg kit-aic"', 'class="kit-dg kit-aic" style="opacity:0"'))],
    layers: [marker('kq-guards', 72, 40, 620, `[HARNESS] API guards: ${GUARDS.length} untruthful frames refused`)],
    calls: `
    var KQ_ERRORS = [];
    var kqAi = function () { var c = document.querySelector("#SCENE-ai").cloneNode(true); c.id = "kq-ai-" + KQ_ERRORS.length; return c; };
    var kqIn = function (root, suffix) { return root.querySelector("[id$='-" + suffix + "']"); };
    var kqText = function (n, t) { n.removeAttribute("data-var-text"); n.textContent = t; return n; };
    var kqF = function () { var c = document.querySelector("#SCENE-aif").cloneNode(true); c.id = "kq-aif-" + KQ_ERRORS.length; c.removeAttribute("style"); var w = document.createElement("div"); w.className = "kit-world"; w.appendChild(c); return c; };
    [
      function () { var c = kqAi(); var s = document.createElementNS("http://www.w3.org/2000/svg", "path"); s.setAttribute("class", "kit-dg-check"); kqIn(c, "ai-out-1").appendChild(s); kitAiBuild(c); },
      function () { var c = kqAi(); kqText(kqIn(c, "ai-out-1-label"), "Approved workflow"); kitAiBuild(c); },
      function () { var c = kqAi(); kqText(kqIn(c, "ai-note"), "US processing · zero content retention after processing"); kitAiBuild(c); },
      function () { var c = kqAi(); kqText(kqIn(c, "ai-note"), "US processing · zero content retention after processing · no training · certified"); kitAiBuild(c); },
      function () { var c = kqAi(); kqIn(c, "ai-link-gate").setAttribute("data-kit-to", "ai-cloud"); kitAiBuild(c); },
      function () { var c = kqAi(); kqIn(c, "ai-link-blocked").setAttribute("d", "M491 440H720"); kitAiBuild(c); },
      function () { var c = kqAi(); kqIn(c, "ai-link-review").setAttribute("data-kit-from", "ai-cloud"); kitAiBuild(c); },
      function () { var c = kqAi(); var l = kqIn(c, "ai-link-review"); l.setAttribute("data-kit-from", "ai-human"); l.setAttribute("data-kit-to", "ai-gateway"); kitAiBuild(c); },
      function () { var c = kqAi(); kqText(kqIn(c, "ai-tag"), "Draft"); kitAiBuild(c); },
      function () { var c = kqAi(); kitAiSetup(tl, c, { state: "local" }); kitAiRoute(tl, c, { state: "allowed", at: 0.5 }); },
      function () { var c = kqAi(); kitAiSetup(tl, c, { state: "route" }); kitAiHumanGate(tl, c, { at: 0.5 }); },
      function () { kitAiFan(tl, kqAi(), { at: 0.5 }); },
      function () { var c = kqF(); var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.innerHTML = "<path data-kit-from=\\"ai-device\\" data-kit-to=\\"aif-card\\"/>"; c.parentNode.appendChild(s); kitAiFutureBuild(c); },
      function () { var c = kqF(); kqIn(c, "aif-card").classList.add("kit-card"); kitAiFutureBuild(c); },
      function () { var c = kqF(); kqText(kqIn(c, "aif-later"), "Later: on-device inference"); kitAiFutureBuild(c); },
      function () { var c = kqF(); kqIn(c, "aif-card").setAttribute("style", "left:300px; top:420px; width:330px; height:52px;"); kitAiFutureBuild(c); },
      function () { var c = document.querySelector("#SCENE-aic").cloneNode(true); kqIn(c, "aic-link-org").setAttribute("data-kit-from", "aic-device"); kitAiCustodyBuild(c); }
    ].forEach(function (f) { try { f(); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); } });
    kitAiSetup(tl, ${AI}, { state: "full" });`,
    expect: { apiErrors: GUARDS.map(([label, re]) => [label, re.source]) },
  },
  {
    id: 'qa-crop', prefix: 'qac-', absStart: 92, duration: 2, entries: 'QA only (camera crop of the route conditions)', qaOnly: true, camera: true,
    world: [g('ai-boundary')],
    calls: `
    kitAiSetup(tl, ${AI}, { state: "route" });
    kitAiFootnote(tl, ${AI}, { at: 0.1, reduced: true });       /* H-041 state: route + conditions, cards not yet fanned */
    kitCameraToAnchor(tl, "#SCENE-world", { x: 710, y: 190, width: 450, height: 148 }, { at: 0.5, duration: 1.0, scale: 1.4 });`,
    expect: { crop: { at: 1.8, scale: 1.4 } },
  },
  {
    id: 'hk-future', prefix: 'hkf-', absStart: 167, duration: 2, entries: 'H-142-H-143',
    world: [g('ai-boundary'), g('ai-future')],
    captions: [[0, 1, 'Later directions include'], [1, 1, 'optional on-device inference.']],
    calls: `
    kitAiSetup(tl, ${AI}, { state: "route", branch: false });    /* current device, gate and cloud route, static */
    kitAiFuture(tl, "#SCENE-aif", { at: 0, labelAt: 1 });       /* H-142 future card 500 ms; H-143 v1.0 label */`,
    expect: { future: { cardAt: 0.6, labelAt: 1.3 } },
  },
];

const launch = [
  {
    id: 'lk-custody', prefix: 'lkc-', absStart: 39, duration: 1, entries: 'L-042',
    world: [g('ai-custody')],
    captions: [[0, 1, 'with controls']],
    calls: `
    kitAiCustody(tl, "#SCENE-aic", { at: 0 });                  /* L-042 lines draw in 700 ms */`,
    expect: { custody: { at: 0.8 } },
  },
  {
    id: 'lk-split', prefix: 'lks-', absStart: 42, duration: 1, entries: 'L-045',
    world: [g('ai-private-shared')],
    calls: `
    kitAiSplit(tl, "#SCENE-aips", { at: 0 });                   /* L-045 slide apart 500 ms, rule static */`,
    expect: { split: { at: 0.8 } },
  },
  {
    id: 'qa-launch', prefix: 'qal-', absStart: 60, duration: 2, entries: 'QA only (reduced motion L-042, L-045)', qaOnly: true,
    world: [g('ai-custody'), g('ai-private-shared')],
    layers: [marker('kq-red', 72, 40, 520, '[HARNESS] reduced motion: L-042 0-1 s · L-045 1-2 s')],
    calls: `
    kitAiCustody(tl, "#SCENE-aic", { at: 0, reduced: true });
    kitAiSplit(tl, "#SCENE-aips", { at: 0, reduced: true });
    kitDgFade(tl, ["#SCENE-aic"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-aic"], { at: 1, from: 1, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-aips"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-aips"], { at: 1, from: 0, to: 1, duration: 0 });`,
    expect: { reduced: { launch: true } },
  },
];

const HARNESS_STYLE = `
    /* Harness-only markers. Never in a snippet or a film scene. */
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }`;

function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (!out.has(m[1])) out.set(m[1], m[2]);
  }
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
  <div id="SCENE-stage" class="kit-stage" data-kit-state="boundary-qa">
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
      ${s.world.join('\n      ')}
    </div>
    ${(s.layers || []).join('\n    ')}
    ${captionHost(s.captions)}
  </div>`;
  const vars = collectVars(body);
  const qa = { id: s.id, prefix: s.prefix, absStart: s.absStart, duration: s.duration, entries: s.entries, qaOnly: !!s.qaOnly, expect: s.expect, captions: (s.captions || []).map((c) => c[2]) };
  const file = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(type, 'style'))}
${styleBody(block(diagrams, 'style'))}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${s.camera ? camera : ''}
${scriptBody(block(diagrams, 'script'))}
    var tl = gsap.timeline({ paused: true });${s.calls}
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitAiHarness = window.__kitAiHarness || {};
    window.__kitAiHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, kit: KIT_AI
    });
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', s.prefix);
  for (const m of file.matchAll(/data-(start|duration)="([^"]+)"/g)) {
    if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`${s.id}: data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
  }
  const banned = file.replace(/\/\*[\s\S]*?\*\//g, '').match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(/g);
  if (banned) throw new Error(`${s.id}: banned API ${banned[0]}`);
  if (/2FD8FF|47,\s*216,\s*255/i.test(file)) throw new Error(`${s.id}: cyan in a scene where nothing executes`);
  return file;
}

function buildCut(cut, scenes) {
  const out = join(KIT, 'work', `harness-boundary-${cut}`);
  mkdirSync(join(out, 'compositions'), { recursive: true });
  mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-boundary-${cut}`, name: `kit-boundary-${cut}` }, null, 2) + '\n');
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  console.log(`harness ready: ${out} (${scenes.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

try {
  buildCut('hackathon', hackathon);
  buildCut('launch', launch);
} catch (err) {
  console.error(`build-boundary-harness: ${err.message}`);
  process.exit(1);
}
