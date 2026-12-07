// KIT-05a diagrams QA harness builder (STG-06 statistics and roles, GAP-STG-H-stat / -sources; STG-07 failure diagrams,
// GAP-STG-H-mismatch, static GAP-STG-H-paperwipe states).
// Generates one disposable HyperFrames project, a whole 180 s hackathon film (frames 0-5399 at 30 fps), whose kit-owned
// QA scenes sit at their storyboard times (H-017-H-026, H-138) plus QA-only scenes for the launch and labelled variants,
// reduced motion and the truth guards. There are no Gmail / NetSuite / Slack crops and no APP-02 Kestrel fixture in the
// kit, so those beats show explicit HARNESS-ONLY slots and the kit's abstract sheets; nothing here draws app UI or
// records. Captions are the storyboard VO lines (approved transcription replaces them, VO-03). Nothing here is a film
// scene; the output is never synced into demo/video/hackathon. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-diagrams-harness.mjs --gsap <local gsap.min.js>
// Output: demo/video/stage-kit/work/harness-diagrams-hackathon/ (+ a copy of harness/editor.html for frame-exact preview).
// QA: evaluate harness/qa-diagrams.js in http://localhost:<port>/api/projects/harness-diagrams-hackathon/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-diagrams-harness.mjs --gsap <local gsap.min.js>\n(no network: GSAP must be a local file)');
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

// ---------------------------------------------------------------- static contract checks on diagrams.html
const GROUPS = ['roles', 'stat', 'stat-exception', 'why', 'investigation', 'failure-click', 'failure-mismatch', 'failure-path', 'failure-doc', 'failure-status'];
{
  const code = scriptBody(block(diagrams, 'script')).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|repeat:\s*-1|onUpdate|tl\.set\(|gsap\.set\(|gsap\.timeline|__timelines/g);
  if (banned) throw new Error(`diagrams.html: banned API in script block: ${[...new Set(banned)].join(', ')}`);
  if (/filter\s*:/.test(styleBody(block(diagrams, 'style')))) throw new Error('diagrams.html style must not use CSS filters');
  if (/2FD8FF|47,\s*216,\s*255/i.test(diagrams)) throw new Error('diagrams.html must not contain arc cyan (no execution state here)');
  const markup = GROUPS.map((n) => block(diagrams, n).replace(/<!--[\s\S]*?-->/g, '')).join('\n');
  const text = [...markup.matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  if (text.some((t) => /\bVerified\b|\bSubmit\b|\bContinue\b|\[HARNESS\]|ACTION SAFE|TITLE SAFE/.test(t))) throw new Error('diagrams.html markup must not render `Verified`, a Submit/Continue control, guides or harness labels');
  for (const n of ['failure-click', 'failure-mismatch', 'failure-path', 'failure-status']) {
    const t = [...block(diagrams, n).replace(/<!--[\s\S]*?-->/g, '').matchAll(/>([^<]+)</g)].map((m) => m[1]).join(' ');
    if (/[0-9$]/.test(t)) throw new Error(`diagrams.html ${n}: the failure illustration carries no amounts or identifiers (decision 14)`);
  }
  for (const n of ['stat', 'stat-exception', 'why']) if (/\bOryn\b/.test(block(diagrams, n))) throw new Error(`diagrams.html ${n}: external statistics are never attributed to Oryn`);
}

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const g = (name, sub = '', edit = (s) => s) => edit(sub ? block(diagrams, name).replaceAll('SCENE-', `SCENE-${sub}-`) : block(diagrams, name));
const marker = (id, x, y, w, text, extra = '') =>
  `<p id="SCENE-${id}" class="kq-marker${extra}" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
const slot = (id, x, y, w, h, text) =>
  `<p id="SCENE-${id}" class="kq-marker kq-slot" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;">${text}</p>`;
const CROPS = '["#SCENE-crop-1", "#SCENE-crop-2", "#SCENE-crop-3"]';

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
const scenes = [
  {
    id: 'hk-roles', prefix: 'hkr-', absStart: 32, duration: 2, entries: 'H-017',
    world: [g('roles')],
    captions: [[0, 2, 'Leaders inherit exceptions.']],
    calls: `
    kitDgRise(tl, ["#SCENE-role-1", "#SCENE-role-2"], { at: 0, dy: 10, duration: 0.5, stagger: 0.08 });
    kitDgRise(tl, ["#SCENE-slip-1", "#SCENE-slip-2", "#SCENE-slip-3"], { at: 0.16, dy: 10, duration: 0.5, stagger: 0.08 });`,
    expect: { roles: { settledAt: 1.0 } },
  },
  {
    id: 'hk-stat', prefix: 'hks-', absStart: 34, duration: 6, entries: 'H-018-H-020',
    world: [g('stat')],
    captions: [[0, 2, 'Ardent Partners reports an average invoice'], [2, 2, 'costs nine dollars and ninety cents to process'], [4, 2, 'and takes eleven point six days.']],
    calls: `
    /* H-018 cost alone (64 px, number .95 -> 1), H-019 broadens to two columns, H-020 holds */
    kitStatIn(tl, "#SCENE-stat", { at: 0 });
    kitStatBroaden(tl, "#SCENE-stat", { at: 2 });`,
    expect: { stat: { aloneAt: 1.0, bothAt: 3.0 } },
  },
  {
    id: 'hk-failure', prefix: 'hkf-', absStart: 40, duration: 4, entries: 'H-021-H-022', camera: true,
    world: [g('failure-click'), g('failure-mismatch')],
    captions: [[0, 2, 'Automation can complete every click'], [2, 2, 'and post the wrong result.']],
    calls: `
    /* H-021: three click checks 100 ms apart; the result side is static (bars + Result not verified). No cursor, no Submit. */
    kitFailChecks(tl, "#SCENE-fc", { at: 0.1, gap: 0.1, duration: 0.2 });
    kitDgFade(tl, ["#SCENE-fc"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-fc"], { at: 2, from: 1, to: 0, duration: 0 });
    /* H-022 (hard cut): abstract mismatch panels, broken connector draws 500 ms, camera 1 -> 1.1 */
    kitDgFade(tl, ["#SCENE-fm"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-fm"], { at: 2, from: 0, to: 1, duration: 0 });
    kitFailConnector(tl, "#SCENE-fm", { at: 2, duration: 0.5 });
    kitCameraToAnchor(tl, "#SCENE-world", { x: 639, y: 339, width: 2, height: 2 }, { at: 2, duration: 1.1, scale: 1.1 });`,
    expect: { failure: { clickAt: 1.0, mismatchAt: 2.0, settledAt: 3.5, checkWindow: [0.1, 0.5] } },
  },
  {
    id: 'hk-doc', prefix: 'hkd-', absStart: 44, duration: 4, entries: 'H-023-H-024',
    world: [g('failure-doc'), g('failure-path')],
    layers: [marker('kq-wipe', 72, 48, 520, '[HARNESS] FX-02 paper wipe slot (KIT-05f), 0.0-0.6 s: v1 leading edge -> settled v2')],
    captions: [[0, 2, 'When a supplier changes its invoice format,'], [2, 2, 'a brittle workflow may fail']],
    calls: `
    /* H-023: static v1 until the (KIT-05f) wipe slot ends, then settled v2; the fee rectangle draws 300 ms and holds */
    kitDgFade(tl, ["#SCENE-doc-v2"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-doc-v2"], { at: 0.6, from: 0, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-kq-wipe"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-kq-wipe"], { at: 0.6, from: 1, to: 0, duration: 0 });
    kitDocFee(tl, "#SCENE-doc", { at: 0.6, duration: 0.3 });
    /* H-024: document recedes, the idle path draws 600 ms and stops, Result not verified holds */
    kitDgFade(tl, ["#SCENE-fp"], { at: 2, duration: 0.15 });
    kitDgRecede(tl, "#SCENE-doc", { at: 2, duration: 0.6 });
    kitFailPath(tl, "#SCENE-fp", { at: 2, duration: 0.6 });
    kitDgFade(tl, ["#SCENE-fp-result"], { at: 2.6, duration: 0.2 });`,
    expect: { doc: { settledAt: 1.5 }, path: { at: 2, end: 2.6, settledAt: 3.5 } },
  },
  {
    id: 'hk-why', prefix: 'hkw-', absStart: 48, duration: 4, entries: 'H-025-H-026',
    world: [
      slot('crop-1', 72, 72, 300, 170, '[HARNESS] Gmail crop slot (APP-01)'),
      slot('crop-2', 908, 72, 300, 170, '[HARNESS] NetSuite crop slot (APP-03)'),
      slot('crop-3', 940, 404, 276, 130, '[HARNESS] Slack crop slot (APP-07)'),
      g('why'), g('investigation'),
    ],
    captions: [[0, 2, 'without explaining why. People'], [2, 2, 'are left to investigate.']],
    calls: `
    kitWhySources("#SCENE-why-group");
    /* H-025: crops drift outward 30 px over 700 ms; Why? and the McKinsey line hold (Gartner line PENDING, hidden) */
    kitDgDrift(tl, ${CROPS}, { at: 0, distance: 30, duration: 0.7 });
    kitDgFade(tl, ["#SCENE-why-group"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-why-group"], { at: 2, from: 1, to: 0, duration: 0 });
    /* H-026 (hard cut): Priya and the unresolved exception card; crops fade 1 -> .15 over 600 ms */
    kitDgFade(tl, ["#SCENE-inv-group"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-inv-group"], { at: 2, from: 0, to: 1, duration: 0 });
    kitDgFade(tl, ${CROPS}, { at: 2, from: 1, to: 0.15, duration: 0.6 });`,
    expect: { why: { at: 1.0 }, investigation: { at: 3.0 } },
  },
  {
    id: 'qa-variants', prefix: 'qav-', absStart: 60, duration: 6, entries: 'QA only (H-012, L-017, L-018, L-022, labelled mismatch)', qaOnly: true,
    world: [
      g('failure-click', 'a', (s) => s.replace('data-kit-click="rows" data-kit-label="clicks" data-kit-result="bars"', 'data-kit-click="single" data-kit-label="clicks" data-kit-result="empty"')),
      g('failure-click', 'b', (s) => s.replace('data-kit-click="rows" data-kit-label="clicks" data-kit-result="bars"', 'data-kit-click="single" data-kit-label="click" data-kit-result="empty"')),
      g('failure-click', 'c', (s) => s.replace('data-kit-click="rows" data-kit-label="clicks" data-kit-result="bars"', 'data-kit-click="single" data-kit-label="click" data-kit-result="outcome"')),
      g('failure-status', 'd'),
      g('failure-mismatch', 'e', (s) => s.replace('data-kit-labels="result"', 'data-kit-labels="field"')),
    ],
    layers: [marker('kq-variant', 72, 48, 640, '[HARNESS] variants: H-012 0-2 s · L-017 2-3 · L-018 3-4 · L-022 4-5 · labelled mismatch 5-6')],
    calls: `
    /* H-012: single check draws 450 ms, the empty 1 px evidence frame appears 300 ms later */
    kitFailChecks(tl, "#SCENE-a-fc", { at: 0, duration: 0.45 });
    kitDgFade(tl, ["#SCENE-a-fc-right"], { at: 0.75, duration: 0.2 });
    kitDgFade(tl, ["#SCENE-a-fc"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-a-fc"], { at: 2, from: 1, to: 0, duration: 0 });
    /* L-017: Click completed, check beside the action only, empty outcome area */
    kitDgFade(tl, ["#SCENE-b-fc"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-b-fc"], { at: 2, from: 0, to: 1, duration: 0 });
    kitFailChecks(tl, "#SCENE-b-fc", { at: 2.3, duration: 0.3 });
    kitDgFade(tl, ["#SCENE-b-fc"], { at: 3, from: 1, to: 0, duration: 0 });
    /* L-018: the outlined outcome panel slides 80 px in over 500 ms, hatched divider */
    kitDgFade(tl, ["#SCENE-c-fc"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-c-fc"], { at: 3, from: 0, to: 1, duration: 0 });
    kitFailChecks(tl, "#SCENE-c-fc", { at: 3, reduced: true });
    kitDgRise(tl, ["#SCENE-c-fc-right"], { at: 3, dx: 80, dy: 0, duration: 0.5 });
    kitDgFade(tl, ["#SCENE-c-fc"], { at: 4, from: 1, to: 0, duration: 0 });
    /* L-022: Unverified status with the hatch beside the label */
    kitDgFade(tl, ["#SCENE-d-fs"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-d-fs"], { at: 4, from: 0, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-d-fs"], { at: 5, from: 1, to: 0, duration: 0 });
    /* labelled mismatch variant: Amount mismatch (field) and Business result: mismatch (result) */
    kitDgFade(tl, ["#SCENE-e-fm"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-e-fm"], { at: 5, from: 0, to: 1, duration: 0 });
    kitFailConnector(tl, "#SCENE-e-fm", { at: 5, duration: 0.5 });`,
    expect: { variants: { a: 1.0, b: 2.8, c: 3.7, d: 4.5, e: 5.8 } },
  },
  {
    id: 'qa-reduced', prefix: 'qar-', absStart: 70, duration: 3, entries: 'QA only (reduced motion)', qaOnly: true,
    world: [g('stat'), g('failure-click')],
    layers: [marker('kq-red', 72, 48, 520, '[HARNESS] reduced motion: end states at their beats, no motion')],
    calls: `
    kitStatIn(tl, "#SCENE-stat", { at: 0, reduced: true });
    kitStatBroaden(tl, "#SCENE-stat", { at: 1, reduced: true });
    kitDgFade(tl, ["#SCENE-stat-group"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-stat-group"], { at: 2, from: 1, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-fc"], { at: 0, from: 0, to: 0, duration: 0 });
    kitDgFade(tl, ["#SCENE-fc"], { at: 2, from: 0, to: 1, duration: 0 });
    kitFailChecks(tl, "#SCENE-fc", { at: 2, reduced: true });`,
    expect: { reduced: true },
  },
  {
    id: 'qa-guards', prefix: 'qag-', absStart: 75, duration: 1, entries: 'QA only (truth guards)', qaOnly: true,
    world: [g('failure-doc')],
    layers: [marker('kq-guards', 72, 48, 520, '[HARNESS] API guards: amounts, checks, labels, sources, fee order, frame grid')],
    calls: `
    var KQ_ERRORS = [];
    var kqEl = function (cls, html, attrs) { var d = document.createElement("div"); d.id = "kq-" + KQ_ERRORS.length; d.className = cls; d.innerHTML = html; Object.keys(attrs || {}).forEach(function (k) { d.setAttribute(k, attrs[k]); }); return d; };
    [
      function () { kitFailBuild(kqEl("kit-dg kit-fail", "<p>Amount mismatch 1,240</p>")); },
      function () { kitFailBuild(kqEl("kit-dg kit-fail", "<div class=\\"kit-fc-right\\"><svg><path id=\\"kq-check\\" class=\\"kit-dg-check\\"/></svg></div>")); },
      function () { kitFailBuild(kqEl("kit-dg kit-fail", "<p><span data-var-text=\\"failure-label\\">Result verified</span></p>")); },
      function () { kitWhySources(kqEl("kit-dg kit-why", "<p data-var-text=\\"why-source-2\\">Gartner, 2025: forecast</p>", { "data-kit-gartner": "verified", "data-kit-gartner-source": "" })); },
      function () { kitWhySources(kqEl("kit-dg kit-why", "<p data-var-text=\\"why-source-1\\">McKinsey Global Institute: about 19% of workers</p>")); },
      function () { kitStatBuild(kqEl("kit-stat", "<span data-var-text=\\"stat-cost\\">a / b</span><div class=\\"kit-stat-col--1\\"><p class=\\"kit-stat-num\\"></p><p class=\\"kit-stat-unit\\"></p></div><p class=\\"kit-dg-source\\">Ardent Partners · Payables Place · 2026</p>")); },
      function () { kitStatBuild(kqEl("kit-stat", "<span data-var-text=\\"stat-cost\\">a / b</span><div class=\\"kit-stat-col--1\\"><p class=\\"kit-stat-num\\"></p><p class=\\"kit-stat-unit\\"></p></div><p class=\\"kit-dg-source\\">Ardent Partners</p>", { "data-kit-source-url": "https://payablesplace.ardentpartners.com/" })); },
      function () { kitDocBuild(kqEl("kit-dg kit-doc", "<i id=\\"kq-doc-subtotal\\" style=\\"top:300px\\"></i><div class=\\"kit-sheet-fee\\" style=\\"top:260px\\"><p class=\\"kit-sheet-fee-label\\">Handling fee $38.50</p></div><i id=\\"kq-doc-total\\" style=\\"top:372px\\"></i>")); },
      function () { kitDgFade(tl, kqEl("kq-x", ""), { at: 0.51, duration: 0 }); },
      function () { kitStatBroaden(tl, kqEl("kit-stat", "<span data-var-text=\\"stat-cost\\">a / b</span><div class=\\"kit-stat-col--1\\"><p class=\\"kit-stat-num\\"></p><p class=\\"kit-stat-unit\\"></p></div><div class=\\"kit-stat-col--2\\"></div><i class=\\"kit-stat-rule\\"></i><p class=\\"kit-stat-caption\\"></p><p class=\\"kit-dg-source\\">Ardent Partners · Payables Place · 2026</p>", { "data-kit-source-url": "https://payablesplace.ardentpartners.com/" }), { at: 2 }); }
    ].forEach(function (f) { try { f(); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); } });
    kitDocFee(tl, "#SCENE-doc", { at: 0, reduced: true });`,
    expect: { apiErrors: true },
  },
  {
    id: 'hk-exception', prefix: 'hkx-', absStart: 163, duration: 1, entries: 'H-138',
    world: [g('stat-exception')],
    captions: [[0, 1, 'Next I will']],
    calls: `
    kitStatXIn(tl, "#SCENE-statx", { at: 0 });`,
    expect: { statx: { at: 0.6 } },
  },
];

const HARNESS_STYLE = `
    /* Harness-only markers and product slots. Never in a snippet or a film scene. */
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }
    .kq-slot { display: flex; align-items: center; justify-content: center; text-align: center; z-index: auto; }`;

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
  <div id="SCENE-stage" class="kit-stage" data-kit-state="diagrams-qa">
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
      ${s.world.join('\n      ')}
    </div>
    ${(s.layers || []).join('\n    ')}
    ${captionHost(s.captions)}
  </div>`;
  const vars = collectVars(body);
  const qa = { id: s.id, prefix: s.prefix, absStart: s.absStart, duration: s.duration, entries: s.entries, qaOnly: !!s.qaOnly, expect: s.expect };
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
    window.__kitDgHarness = window.__kitDgHarness || {};
    window.__kitDgHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, kit: KIT_DG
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

function build() {
  const out = join(KIT, 'work', 'harness-diagrams-hackathon');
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: 'kit-diagrams-hackathon', name: 'kit-diagrams-hackathon' }, null, 2) + '\n');
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  console.log(`harness ready: ${out} (${scenes.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

try {
  build();
} catch (err) {
  console.error(`build-diagrams-harness: ${err.message}`);
  process.exit(1);
}
