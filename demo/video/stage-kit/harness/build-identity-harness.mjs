// KIT-04 identity QA harness builder (STG-02 orbit, wordmark and chips; STG-03 lifecycle; FX-05 verified ring-close).
// Generates one disposable HyperFrames project per cut, each a whole 180 s film (frames 0-5399 at 30 fps) whose kit-owned
// QA scenes sit at their storyboard times. There are no SC29 cohort records or product verification screens in the kit, so
// every verification beat shows an explicit HARNESS-ONLY marker (never product UI, never `Verified` text) and execution
// (cyan) is driven by an explicit `executing` flag in the harness steps only. Nothing here is a film scene; the output is
// never synced into demo/video/hackathon or demo/video/launch. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-identity-harness.mjs --gsap <local gsap.min.js> [--cut hackathon|launch|all]
// Output: demo/video/stage-kit/work/harness-identity-<cut>/ (+ a copy of harness/editor.html for frame-exact preview).
// QA: evaluate harness/qa-identity.js in http://localhost:<port>/api/projects/harness-identity-<cut>/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-identity-harness.mjs --gsap <local gsap.min.js> [--cut hackathon|launch|all]\n(no network: GSAP must be a local file)');
  process.exit(2);
}
const cutArg = opt('--cut') ?? 'all';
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
const identity = read('snippets/identity.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');

// Static contract checks on the kit sources this harness mounts.
for (const [name, src] of [['identity.html', identity], ['camera.js', camera], ['stage.html', stage]]) {
  const code = (name.endsWith('.js') ? src : scriptBody(block(src, 'script'))).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|repeat:\s*-1|onUpdate|tl\.set\(/g);
  if (banned && name === 'identity.html') throw new Error(`${name}: banned API in script block: ${[...new Set(banned)].join(', ')}`);
  if (banned && banned.some((b) => !/onUpdate|tl\.set\(/.test(b))) throw new Error(`${name}: banned API in script block: ${[...new Set(banned)].join(', ')}`);
}
const idMarkup = identity.replace(/<!--[\s\S]*?-->/g, '');
if (/filter\s*:/.test(styleBody(block(identity, 'style')))) throw new Error('identity.html style must not use CSS filters');
if (/\bVerified\b/.test(idMarkup.replace(/<script[\s\S]*?<\/script>/, ''))) throw new Error('identity.html markup must not render `Verified`');
if (/ACTION SAFE|TITLE SAFE|\[HARNESS\]/.test(idMarkup)) throw new Error('identity.html must not carry guides or harness labels');

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const g = (name, sub = '') => (sub ? block(identity, name).replaceAll('SCENE-', `SCENE-${sub}-`) : block(identity, name));
const ORBIT = (sub, cx, cy) => g('orbit', sub).replace('style="--kit-cx:640px; --kit-cy:330px;"', `style="--kit-cx:${cx}px; --kit-cy:${cy}px;"`);
const marker = (id, x, y, w, text) =>
  `<p id="SCENE-${id}" class="kq-marker" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
const CHIPS = '["#SCENE-chip-1", "#SCENE-chip-2", "#SCENE-chip-3", "#SCENE-chip-4", "#SCENE-chip-5"]';
const RINGS = (sub = '') => `["#SCENE-${sub}ring-1", "#SCENE-${sub}ring-2", "#SCENE-${sub}ring-3"]`;
const LC_NAMES = ['Observe', 'Understand', 'Review', 'Publish', 'Compile', 'Simulate', 'Authorize', 'Execute', 'Verify', 'Diagnose', 'Correct', 'Repair', 'Re-evaluate', 'Release'];
const NODE_XY = Object.fromEntries(LC_NAMES.map((n, i) => {
  const a = (i - 3) * 360 / 14 * Math.PI / 180;
  return [n, [640 + 230 * Math.sin(a), 330 - 230 * Math.cos(a)]];
}));
// Camera target for a lifecycle entry: halfway between the ring centre and the entry's node(s), as a 2 px rect.
const arcRect = (names) => {
  const mx = names.reduce((s, n) => s + NODE_XY[n][0], 0) / names.length, my = names.reduce((s, n) => s + NODE_XY[n][1], 0) / names.length;
  const x = 640 + (mx - 640) / 2, y = 330 + (my - 330) / 2;
  return `{ x: ${(x - 1).toFixed(2)}, y: ${(y - 1).toFixed(2)}, width: 2, height: 2 }`;
};

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
function scenes(cut) {
  if (cut === 'hackathon') {
    const H_ENTRIES = [
      // [entry, local start, names, card ids, card opts]
      ['H-028', 1, ['Observe'], [], null, 1.1],
      ['H-029', 2, ['Understand'], [], null, 2.0],
      ['H-030', 3, ['Review', 'Publish'], ['mc-suggested'], '{ duration: 0.4 }', 3.0],
      ['H-031', 4, ['Compile', 'Simulate'], [], null, 4.0],
      ['H-032', 5, ['Authorize', 'Execute'], ['mc-owner'], '{ duration: 0.35 }', 5.0],
      ['H-033', 6, ['Verify', 'Diagnose'], ['mc-readback'], '{ duration: 0.5 }', 6.0],
      ['H-034', 7, ['Correct', 'Repair'], ['mc-correction', 'mc-bounded'], '{ duration: 0.5, dy: 8 }', 7.0],
      ['H-035', 8, ['Re-evaluate', 'Release'], ['mc-regression'], '{ duration: 0.4 }', 8.0],
    ];
    // Identity node on the middle ring: one illustrative advance per entry (40 deg at H-027/H-028, 30 deg after), never
    // equal to the exact 25.714 deg node spacing and never across the gap (324 -> 614 = 254 deg, before the 280 deg edge).
    const nodeAngles = [324, 364, 404, 434, 464, 494, 524, 554, 584, 614];
    let lcCalls = `
    kitLifecycleSetup(tl, "#SCENE-lc", { labels: "pairs", drawn: false, revealed: [], link: false });
    kitIdFade(tl, ["#SCENE-lc-heading"], { at: 0, duration: 0.3 });
    kitLifecycleDraw(tl, "#SCENE-lc", { at: 0, duration: 0.7 });
    kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: 0, duration: 0.7, from: ${nodeAngles[0]}, to: ${nodeAngles[1]}, ease: "expo.out" });`;
    H_ENTRIES.forEach(([entry, t, names, cards, cardOpts, revealAt], i) => {
      lcCalls += `
    /* ${entry} */
    kitCameraToAnchor(tl, "#SCENE-world", ${arcRect(names)}, { at: ${t}, duration: 0.6, scale: 1.2 });
    kitLifecycleReveal(tl, "#SCENE-lc", ${JSON.stringify(names)}, { at: ${revealAt}, stagger: 0.15 });
    kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: ${t}, duration: 0.5, from: ${nodeAngles[i + 1]}, to: ${nodeAngles[i + 2]} });`;
      if (cards.length) lcCalls += `
    kitLifecycleCardsIn(tl, ${JSON.stringify(cards.map((c) => `#SCENE-${c}`))}, ${cardOpts.replace('}', `, at: ${t} }`)});`;
    });
    lcCalls += `
    /* H-036: all fourteen labels, release -> observe link, camera 1.2 -> 1 */
    kitLifecycleLabels(tl, "#SCENE-lc", { at: 9, to: "single" });
    kitLifecycleLinkIn(tl, "#SCENE-lc", { at: 9.2 });
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 9, duration: 0.7, scale: 1 });`;

    return [
      {
        id: 'hk-orbit', prefix: 'hko-', absStart: 10, duration: 2, entries: 'H-006',
        world: [g('orbit')],
        calls: `
    kitOrbitAssemble(tl, "#SCENE-orbit", { at: 0, nodeFrom: 150, nodeTo: 240 });`,
        expect: { noCyan: true },
      },
      {
        id: 'hk-wordmark', prefix: 'hkw-', absStart: 12, duration: 4, entries: 'H-007-H-008', camera: true,
        world: [g('wordmark'), g('credit')],
        calls: `
    kitWordmarkIn(tl, "#SCENE-wm", { at: 0, distance: 12, duration: 0.65 });
    kitIdFade(tl, ["#SCENE-credit-1"], { at: 0.2, duration: 0.4 });
    kitIdFade(tl, ["#SCENE-credit-2"], { at: 2, duration: 0.5 });
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 2, duration: 1.1, scale: 1.04 });`,
        expect: { noCyan: true, wordmark: 'Oryn', credit: ['IBM AI Builders Challenge, North America', 'AI for Business'] },
      },
      {
        id: 'hk-chips', prefix: 'hkc-', absStart: 16, duration: 4, entries: 'H-009-H-010',
        world: [g('orbit'), g('chips')],
        calls: `
    kitChipsIn(tl, ${CHIPS}, { at: 0, distance: 40, duration: 0.6, stagger: 0.07 });
    kitChipsConverge(tl, ${CHIPS}, { at: 2, duration: 0.7 });`,
        expect: { noCyan: true, chips: true, settledAt: 1.5, convergeAt: 2 },
      },
      {
        id: 'hk-lifecycle', prefix: 'hkl-', absStart: 52, duration: 10, entries: 'H-027-H-036', camera: true,
        world: [g('lifecycle'), g('orbit'), g('microcards')],
        calls: lcCalls,
        expect: { noCyan: true, lifecycle: { mode: 'pairs', finalMode: 'single', finalAt: 9.8 }, microcards: true },
      },
      {
        id: 'hk-verified', prefix: 'hkv-', absStart: 119, duration: 2, entries: 'H-094-H-095',
        world: [ORBIT('', 800, 330)],
        layers: [marker('kq-verified', 180, 290, 440, '[HARNESS] verification event: first independent readback visible (product readback lives in SC22)')],
        calls: `
    window.__kitIdClose = kitVerifiedRingClose(tl, ${RINGS()}, 0, { event: "independent-readback", visibleAt: 0 });`,
        closes: true,
        expect: { noCyan: true },
      },
      {
        id: 'qa-identity', prefix: 'qai-', absStart: 30, duration: 6, entries: 'QA only', qaOnly: true,
        world: [ORBIT('a', 320, 250), ORBIT('b', 640, 250), ORBIT('c', 960, 250),
          g('wordmark').replace('class="kit-wm"', 'class="kit-wm" data-kit-closed="verified-release"').replace('--kit-wm-cy:330px', '--kit-wm-cy:500px')],
        layers: [
          marker('kq-sub', 180, 340, 280, '[HARNESS] submitted action at 0.3 s: not verified, ring stays open'),
          marker('kq-ver', 500, 340, 280, '[HARNESS] verification event at 2.0 s: independent readback visible'),
          marker('kq-red', 820, 340, 280, '[HARNESS] reduced motion, same event at 2.0 s: ring stays open, readback text carries the status'),
          marker('kq-end', 440, 560, 400, '[HARNESS] static end-card variant, allowed only after the verified release'),
        ],
        calls: `
    kitIdFade(tl, ["#SCENE-kq-sub"], { at: 0.3, duration: 0 });
    kitIdFade(tl, ["#SCENE-kq-ver", "#SCENE-kq-red"], { at: 2, duration: 0 });
    var KQ_ERRORS = [];
    [
      function () { kitVerifiedRingClose(tl, ${RINGS('a-')}, 1); },
      function () { kitVerifiedRingClose(tl, ${RINGS('a-')}, 1, { event: "submitted", visibleAt: 0.3 }); },
      function () { kitVerifiedRingClose(tl, ${RINGS('a-')}, 1, { event: "owner-approval", visibleAt: 0.3 }); },
      function () { kitVerifiedRingClose(tl, ${RINGS('a-')}, 1, { event: "cohort-3-of-3", visibleAt: 0.3, readbacks: 3, verified: 2 }); },
      function () { kitVerifiedRingClose(tl, ${RINGS('a-')}, 0.2, { event: "independent-readback", visibleAt: 0.3 }); },
      function () { kitVerifiedRingClose(tl, ${RINGS('a-')}, 1.01, { event: "independent-readback", visibleAt: 0.3 }); },
      function () { kitVerifiedRingReopen(tl, ${RINGS('a-')}, 1, {}); },
      function () { kitOrbitNodeTravel(tl, "#SCENE-a-orbit", { at: 1, from: 240, to: 300 }); },
      function () { kitOrbitNodeTravel(tl, "#SCENE-a-orbit", { at: 1, from: 240, to: 200 }); }
    ].forEach(function (f) { try { f(); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); } });
    window.__kitIdClose = kitVerifiedRingClose(tl, ${RINGS('b-')}, 2, { event: "independent-readback", visibleAt: 2 });
    window.__kitIdReduced = kitVerifiedRingClose(tl, ${RINGS('c-')}, 2, { event: "independent-readback", visibleAt: 2 }, { reduced: true });`,
        closes: true,
        expect: { noCyan: true, apiErrors: true, staticClosed: ['SCENE-wm-ring'] },
      },
    ];
  }
  // ------------------------------------------------------------ launch
  const EXEC = { Simulate: 'simulator run', Execute: 'job', 'Re-evaluate': 'regression run' };
  const overlays = LC_NAMES.map((name, i) => {
    const n = 59 + i, executing = !!EXEC[name];
    const step = executing ? `{ at: 0, current: "${name}", executing: true, until: 0.7 }` : `{ at: 0, current: "${name}", executing: false }`;
    return {
      id: `lk-l0${n}`, prefix: `lk${n}-`, absStart: 56 + i, duration: 1, entries: `L-0${n}`,
      world: [g('lifecycle-overlay')],
      layers: [marker('kq-flag', 930, 380, 260, executing ? `[HARNESS] executing: true (${EXEC[name]}, 0-0.7 s)` : '[HARNESS] executing: false')],
      hostVars: { 'lifecycle-label': name },
      calls: `
    kitLifecycleSetup(tl, "#SCENE-lco", { labels: "none", drawn: true, revealed: "all", link: true });
    window.__kitIdProgress = kitLifecycleProgress(tl, "#SCENE-lco", [${step}], { end: 1 });`,
      expect: { overlay: name, cyan: executing ? [[name, 0, 0.7]] : [] },
    };
  });
  const qaSteps = LC_NAMES.map((name, i) => {
    const at = 0.5 * (i + 1);
    return EXEC[name] ? `{ at: ${at}, current: "${name}", executing: true, until: ${at + 0.4} }` : `{ at: ${at}, current: "${name}" }`;
  }).concat(['{ at: 7.5, current: null }']);
  return [
    {
      id: 'lk-reveal', prefix: 'lkr-', absStart: 21, duration: 10, entries: 'L-024-L-033', camera: true,
      world: [g('orbit'), g('chips'), g('wordmark').replace('class="kit-wm" style="--kit-wm-cx:640px; --kit-wm-cy:330px;"', 'class="kit-wm" data-align="start" style="--kit-wm-x:750px; --kit-wm-cy:330px;"')],
      calls: `
    kitIdFade(tl, ["#SCENE-core"], { at: 0, from: 1, to: 1, duration: 0 });
    kitIdFade(tl, ["#SCENE-node"], { at: 0, from: 0, to: 0, duration: 0 });
    /* L-024: two partial traces; L-025: continue (no restart) and add ring 3; camera 1 -> 1.08 */
    kitOrbitTrace(tl, "#SCENE-orbit", { at: 0, rings: [1, 2], to: 0.45 });
    kitOrbitTrace(tl, "#SCENE-orbit", { at: 1, rings: [1, 2, 3], from: [0.45, 0.45, 0], to: 1 });
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 1, duration: 0.8, scale: 1.08 });
    /* L-026..L-028 chips; camera 1.08 -> 1 */
    kitChipsIn(tl, ["#SCENE-chip-1"], { at: 2, from: [[-220, -90]], duration: 0.7 });
    kitChipsIn(tl, ["#SCENE-chip-2", "#SCENE-chip-3"], { at: 3, from: [[-60, 0], [60, 0]], duration: 0.5, stagger: 0.12 });
    kitChipsIn(tl, ["#SCENE-chip-4", "#SCENE-chip-5"], { at: 4, from: [[0, 0], [0, 0]], scaleFrom: 0.85, duration: 0.5, stagger: 0 });
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 4, duration: 0.8, scale: 1 });
    /* L-029 compression */
    kitChipsConverge(tl, ${CHIPS}, { at: 5, duration: 0.8 });
    /* L-030 the mark: centre node gives way to the ring node, one 60 deg move */
    kitIdFade(tl, ["#SCENE-core"], { at: 6, from: 1, to: 0, duration: 0.2 });
    kitIdFade(tl, ["#SCENE-node"], { at: 6, from: 0, to: 1, duration: 0.2 });
    kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: 6, duration: 0.8, from: 180, to: 240 });
    /* L-031 wordmark; L-032/L-033 open holds */
    kitWordmarkIn(tl, "#SCENE-wm", { at: 7, direction: "right", distance: 20, duration: 0.26, stagger: 0.08 });`,
      expect: { noCyan: true, chips: true, settledAt: 4.9, convergeAt: 5, wordmark: 'Oryn', traceContinuity: 1 },
    },
    ...overlays,
    {
      id: 'lk-verified', prefix: 'lkv-', absStart: 139, duration: 2, entries: 'L-142-L-143',
      world: [ORBIT('', 800, 330)],
      layers: [marker('kq-cohort', 180, 290, 440, '[HARNESS] cohort event at 0.2 s: 3/3 independent readbacks verified (SC29 records live in the product clip)')],
      calls: `
    kitIdFade(tl, ["#SCENE-kq-cohort"], { at: 0.2, duration: 0 });
    window.__kitIdClose = kitVerifiedRingClose(tl, ${RINGS()}, 0.2, { event: "cohort-3-of-3", visibleAt: 0.2, readbacks: 3, verified: 3 });`,
      closes: true,
      expect: { noCyan: true },
    },
    {
      id: 'lk-one-system', prefix: 'lks-', absStart: 162, duration: 1, entries: 'L-165',
      world: [g('lifecycle'), g('orbit')],
      calls: `
    kitLifecycleSetup(tl, "#SCENE-lc", { labels: "single", drawn: false, revealed: [], link: false });
    kitIdFade(tl, ["#SCENE-lc-heading"], { at: 0, from: 0, to: 0, duration: 0 });
    kitLifecycleDraw(tl, "#SCENE-lc", { at: 0, duration: 0.7 });
    kitLifecycleReveal(tl, "#SCENE-lc", ${JSON.stringify(LC_NAMES)}, { at: 0.3, stagger: 0, duration: 0.3 });
    kitLifecycleLinkIn(tl, "#SCENE-lc", { at: 0.6 });`,
      expect: { noCyan: true, lifecycle: { mode: 'single', finalMode: 'single', finalAt: 0.95 } },
    },
    {
      id: 'qa-lifecycle', prefix: 'qal-', absStart: 40, duration: 8, entries: 'QA only', qaOnly: true,
      world: [g('lifecycle'), g('orbit')],
      layers: [marker('kq-flag', 896, 600, 320, '[HARNESS] executing flag: Simulate, Execute, Re-evaluate only')],
      calls: `
    kitLifecycleSetup(tl, "#SCENE-lc", { labels: "single", drawn: true, revealed: "all", link: true });
    window.__kitIdProgress = kitLifecycleProgress(tl, "#SCENE-lc", [${qaSteps.join(', ')}], { end: 8 });`,
      expect: { lifecycle: { mode: 'single', finalMode: 'single', finalAt: 7.9 }, cyanFromProgress: true },
    },
    {
      id: 'qa-reduced', prefix: 'qar-', absStart: 50, duration: 4, entries: 'QA only', qaOnly: true,
      world: [ORBIT('', 480, 330), g('wordmark').replace('class="kit-wm" style="--kit-wm-cx:640px; --kit-wm-cy:330px;"', 'class="kit-wm" data-align="start" style="--kit-wm-x:590px; --kit-wm-cy:330px;"')],
      layers: [marker('kq-red', 180, 470, 920, '[HARNESS] reduced motion: final states at 0.5 s; verification event at 2.0 s leaves the ring open, the readback text carries the status')],
      calls: `
    kitOrbitAssemble(tl, "#SCENE-orbit", { at: 0.5, reduced: true });
    kitWordmarkIn(tl, "#SCENE-wm", { at: 0.5, reduced: true });
    window.__kitIdReduced = kitVerifiedRingClose(tl, ${RINGS()}, 2, { event: "independent-readback", visibleAt: 2 }, { reduced: true });`,
      expect: { noCyan: true, reduced: true },
    },
  ];
}

const HARNESS_STYLE = `
    /* Harness-only markers: labelled verification / execution events. Never in a snippet or a film scene. */
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }`;

function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (!out.has(m[1])) out.set(m[1], m[2].replace(/&middot;/g, '·'));
  }
  return [...out].map(([id, def]) => ({ id, type: 'string', label: id.replace(/-/g, ' '), default: def }));
}

function sceneFile(s) {
  const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="identity-qa">
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
      ${s.world.join('\n      ')}
    </div>
    ${(s.layers || []).join('\n    ')}
  </div>`;
  const vars = collectVars(body);
  const qa = { id: s.id, prefix: s.prefix, absStart: s.absStart, duration: s.duration, entries: s.entries, qaOnly: !!s.qaOnly, expect: s.expect, hostVars: s.hostVars || null };
  const file = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(identity, 'style'))}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${s.camera ? camera : ''}
${scriptBody(block(identity, 'script'))}
    var tl = gsap.timeline({ paused: true });
    window.__kitIdClose = null; window.__kitIdReduced = null; window.__kitIdProgress = null;${s.calls}
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitIdHarness = window.__kitIdHarness || {};
    window.__kitIdHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      close: window.__kitIdClose, reduced: window.__kitIdReduced, progress: window.__kitIdProgress,
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, orbit: KIT_ORBIT, names: KIT_LC_NAMES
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
  return file;
}

function build(cut) {
  const list = scenes(cut);
  const out = join(KIT, 'work', `harness-identity-${cut}`);
  mkdirSync(join(out, 'compositions'), { recursive: true });
  mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
  const spans = list.map((s) => [s.absStart, s.absStart + s.duration, s.id]).sort((a, b) => a[0] - b[0]);
  spans.forEach((s, i) => { if (i && s[0] < spans[i - 1][1]) throw new Error(`${s[2]} overlaps ${spans[i - 1][2]}`); });
  for (const s of list) {
    if (Math.round(s.absStart * 30) !== s.absStart * 30 || Math.round(s.duration * 30) !== s.duration * 30) throw new Error(`${s.id}: not on the 30 fps grid`);
    writeFileSync(join(out, 'compositions', `${s.id}.html`), sceneFile(s));
  }
  const hosts = list.map((s, i) => `      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html"
        data-start="${s.absStart}" data-duration="${s.duration}" data-track-index="${i + 1}" data-track-kind="graphics" data-width="1920" data-height="1080"${s.hostVars ? ` data-variable-values='${JSON.stringify(s.hostVars)}'` : ''}></div>`).join('\n');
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-identity-${cut}`, name: `kit-identity-${cut}` }, null, 2) + '\n');
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  console.log(`harness ready: ${out} (${list.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

const cuts = cutArg === 'all' ? ['hackathon', 'launch'] : [cutArg];
try {
  for (const c of cuts) {
    if (!['hackathon', 'launch'].includes(c)) throw new Error(`unknown cut "${c}"`);
    build(c);
  }
} catch (err) {
  console.error(`build-identity-harness: ${err.message}`);
  process.exit(1);
}
