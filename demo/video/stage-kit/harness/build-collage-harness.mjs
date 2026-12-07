// KIT-05d collage and privacy-sweep QA harness builder (STG-10, STG-11, FX-04, GAP-STG-H-memory). Generates two disposable
// HyperFrames projects, 180 s hackathon and launch roots (30 fps), whose kit-owned scenes sit at the storyboard times of the
// beats this step draws (hackathon H-061 86 s, H-128 153 s; launch L-022 19 s, L-040-L-041 37 s, L-057 54 s, L-147 144 s)
// plus QA-only scenes (light / dark unknown hatch, reduced motion, variants, API refusals) in the hackathon root. The texture
// files are copied by the real sync.mjs (--target), never re-encoded. No SC03 / SC13 / SC14 product clip exists: the kit
// stage graphics stand alone, with dashed [HARNESS] markers where a product surface belongs. Captions are the storyboard VO
// lines (VO-03 / VO-04 replace them); silent entries draw no strip. Nothing here is a film scene. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-collage-harness.mjs --gsap <local gsap.min.js>
// Output: demo/video/stage-kit/work/harness-collage-{hackathon,launch}/ (+ a copy of harness/editor.html each).
// QA: evaluate harness/qa-collage.js in http://localhost:<port>/api/projects/harness-collage-<cut>/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-collage-harness.mjs --gsap <local gsap.min.js>\n(no network: GSAP must be a local file)');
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
const montage = read('snippets/montage.html');
const type = read('snippets/type.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');
const slots = JSON.parse(read('assets/textures/slots.json'));

// ---------------------------------------------------------------- static contract checks on the KIT-05d groups
const GROUPS = ['knowledge-ribbons', 'knowledge-collage', 'memory-collage', 'privacy-mask', 'unknown-hatch'];
export const COPY = {
  'knowledge-label': 'Evidence',
  'knowledge-label-2': 'Candidate workflow',
  'knowledge-label-3': 'Confirm Kestrel handling-fee terms in writing',
  'knowledge-label-4': 'AP-RULE-009',
  'knowledge-label-5': 'Kestrel commitment',
  'knowledge-label-6': 'Peer fix',
  'knowledge-label-7': 'INC-0042',
  'knowledge-label-8': 'Known fix from AP East: Vendor tax ID format',
  'knowledge-demo': 'Priya Nair · Mon 09:14 · INV-48203',
  'knowledge-demo-2': 'Priya Nair · Mon 10:02 · INV-48204',
  'knowledge-demo-3': 'Jamal Carter · Tue 13:40 · INV-48207',
  'knowledge-demo-full': 'Priya Nair · Mon 09:14 · INV-48203 · Brightwater Industrial',
  'knowledge-demo-full-2': 'Priya Nair · Mon 10:02 · INV-48204 · Copperline Cables',
  'knowledge-demo-full-3': 'Jamal Carter · Tue 13:40 · INV-48207 · Harlow Tooling',
  'memory-label': 'Reviewed evidence',
  'masked-field': 'BANK ACCT',
  'masked-field-2': 'TAX ID',
  'masked-field-3': 'CARD',
  'masked-note': 'Masked on device',
  'masked-removed': 'REMOVED',
  'unknown-status': 'Unverified',
  'unknown-status-2': 'Outcome Unknown',
  'unknown-status-3': 'Held',
};
export const MEDIA = { 'memory-1': 'assets/kit/textures/texture-1-work-app.png', 'memory-2': 'assets/kit/textures/texture-2-grid.png' };
{
  const code = stripComments(scriptBody(block(evidence, 'script')));
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|XMLHttpRequest|repeat:\s*-1|onUpdate|tl\.set\(|gsap\.set\(|gsap\.timeline|__timelines|borderWidth|border-width|autoAlpha|visibility|\.play\(|\.pause\(|currentTime|playbackRate|\.load\(|getTotalLength|getPointAtLength|getBBox/g);
  if (banned) throw new Error(`evidence.html: banned API in script block: ${[...new Set(banned)].join(', ')}`);
  if (/filter\s*:/.test(styleBody(block(evidence, 'style')))) throw new Error('evidence.html style must not use CSS filters');
  if (/2FD8FF|47,\s*216,\s*255|#0ff\b/i.test(evidence)) throw new Error('evidence.html must not contain cyan (nothing executes in this step)');
  const markup = GROUPS.map((n) => block(evidence, n).replace(/<!--[\s\S]*?-->/g, '')).join('\n');
  const text = [...markup.matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  const extra = text.filter((t) => !Object.values(COPY).includes(t));
  if (extra.length) throw new Error(`KIT-05d groups draw only their exact copy: ${extra.join(' | ')}`);
  const bad = text.filter((t) => /\b(verified|verify|check|checked|seal|certified|compliant|approved|passed|live|in production|real data)\b|✓|✔|☑/i.test(t));
  if (bad.length) throw new Error(`KIT-05d groups must not carry synthetic-verification words: ${bad.join(' | ')}`);
  if (/<(img|video|canvas|polygon)\b|data-var-src|triangle/i.test(markup)) throw new Error('KIT-05d groups declare no media key (memory-1/-2 stay montage.html\'s), no image, no polygon / triangle');
  const bound = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (bound.has(m[1]) && bound.get(m[1]) !== m[2]) throw new Error(`${m[1]} has two defaults`);
    bound.set(m[1], m[2]);
  }
  for (const [k, v] of Object.entries(COPY)) if (bound.get(k) !== v) throw new Error(`exact copy: ${k} = "${bound.get(k)}", expected "${v}"`);
  for (const k of bound.keys()) if (!(k in COPY)) throw new Error(`unexpected binding ${k}`);
  for (const n of ['privacy-mask', 'unknown-hatch']) {
    const g = block(evidence, n).replace(/<!--[\s\S]*?-->/g, '');
    const fields = [...g.matchAll(/<i id="SCENE-[\w-]+" class="kit-ev-field"[^>]*>([\s\S]*?)<\/i><\/i>/g)];
    if (fields.length !== (n === 'privacy-mask' ? 3 : 1)) throw new Error(`${n}: expected ${n === 'privacy-mask' ? 3 : 1} mask fields`);
    for (const f of fields) if (!/^<i id="SCENE-[\w-]+" class="kit-ev-hatch">$/.test(f[1])) throw new Error(`${n}: a mask field holds only its empty hatch layer, got ${f[1]}`);
    const words = [...g.matchAll(/>([^<]+)</g)].map((m) => m[1]).join(' ');
    if (/\d|[*•●]{2,}|X{3,}|\bxxx/i.test(words)) throw new Error(`${n}: digits or value-like strings in a privacy / unknown group: ${words}`);
  }
  const mont = ['memory-slot-1', 'memory-slot-2'].map((n) => block(montage, n));
  for (const [i, b] of mont.entries()) {
    const key = `memory-${i + 1}`;
    if (!b.includes(`data-var-src="${key}"`) || !b.includes(`src="${MEDIA[key]}"`)) throw new Error(`montage.html ${key} slot changed; update the harness`);
  }
}
for (const s of slots.slots.filter((x) => x.id !== 'memory-3')) {
  if (!existsSync(join(KIT, 'assets', 'textures', s.file))) throw new Error(`missing texture ${s.file} (${s.id}); the owner-accepted stand-in must exist (KIT-01 D1)`);
  if (s.status !== 'accepted-standin-final') throw new Error(`${s.id}: slot status ${s.status}; re-check the authorization before mounting`);
}

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const g = (name, edit = (s) => s) => edit(block(evidence, name));
const texture = (n) => {
  const m = block(montage, `memory-slot-${n}`).match(new RegExp(`<div id="SCENE-memory-${n}" class="kit-texture"[\\s\\S]*?</div>`));
  return m[0].replace(/style="[^"]*"/, 'style="--kit-x:0px; --kit-y:0px; --kit-w:496px; --kit-h:256px; --kit-texture-opacity:.2;"');
};
const memory = (edit = (s) => s) => edit(g('memory-collage')
  .replace('<!-- montage memory-slot-1 .kit-texture -->', texture(1))
  .replace('<!-- montage memory-slot-2 .kit-texture -->', texture(2)));
const attr = (name, value) => (s) => s.replace(new RegExp(`${name}="[^"]*"`), `${name}="${value}"`);
const marker = (id, x, y, w, text) =>
  `<p id="SCENE-${id}" class="kq-marker" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
const hold = (inner) => `<div id="SCENE-qa-hold" class="kit-ev" style="opacity:0;">${inner}</div>`;

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
const MASK_ROWS = ['BANK ACCT', 'TAX ID', 'CARD'];
const GUARDS = [
  ['text inside a mask field', /no text, value or placeholder inside a mask/],
  ['value attribute under a mask', /no value exists in the DOM/],
  ['digit value as a field label', /fixed categories/],
  ['hatch behind a label', /never sits behind a label/],
  ['translucent mask base', /must be opaque/],
  ['mask faded in by the scene', /opaque from frame 0 of their scene/],
  ['privacy hatch without Masked on device', /always paired with `Masked on device`/],
  ['privacy mask labelled as unknown', /never swapped/],
  ['unknown hatch labelled Masked on device', /never swapped/],
  ['unknown label inside the hatch region', /never sits behind a label/],
  ['unknown hatch without its label', /always labelled `Unverified`/],
  ['sweep longer than 0.5 s', /the sweep must be 0.3-0.5/],
  ['row stagger 0.2 s', /row stagger must be/],
  ['storage boundary before the hatch', /hatch precedes the storage boundary/],
  ['ribbon into the commitment card', /never connected/],
  ['commitment merged into the candidate', /never merged/],
  ['demonstrations recombined', /keeps person · time · ID together/],
  ['demonstrations re-ordered', /keep their order/],
  ['ribbon endpoint off its source', /endpoint must touch/],
  ['ribbon before its source settled', /before its source/],
  ['texture inside a knowledge group', /no texture/],
  ['verification wording on a collage card', /no check, seal, verification/],
  ['connector in the collage', /draws no connector/],
  ['wrong collage heading', /is headed/],
  ['evidence label on a texture', /never carry an evidence label/],
  ['texture inside a Reviewed evidence card', /never sits inside a `Reviewed evidence` card/],
  ['texture opacity 60%', /15-25% opacity/],
  ['same file in both slots', /distinct files/],
  ['slot label rendered', /never rendered/],
  ['CSS filter on a texture', /CSS filter/],
  ['card on a texture frame', /alongside the textures/],
  ['third slot in a frame', /holds slot memory-1/],
];
const GUARD_CALLS = `
    var KQ_ERRORS = [];
    var kqTl = gsap.timeline({ paused: true }); /* throwaway, never registered: guards must not touch the scene timeline */
    var kqHold = document.createElement("div"); kqHold.className = "kit-ev"; kqHold.style.opacity = "0";
    document.querySelector("#SCENE-world").appendChild(kqHold);
    var kqN = 0;
    var kqClone = function (sel) {
      while (kqHold.firstChild) kqHold.removeChild(kqHold.firstChild);
      var c = document.querySelector(sel).cloneNode(true), p = "kq" + (++kqN) + "-";
      [c].concat(Array.prototype.slice.call(c.querySelectorAll("[id]"))).forEach(function (n) { n.id = p + n.id; });
      Array.prototype.forEach.call(c.querySelectorAll("[data-kit-from], [data-kit-to]"), function (n) {
        ["data-kit-from", "data-kit-to"].forEach(function (a) { if (n.getAttribute(a)) n.setAttribute(a, p + n.getAttribute(a)); });
      });
      kqHold.appendChild(c); return c;
    };
    var kqIn = function (root, suffix) { return root.querySelector("[id$='-" + suffix + "']"); };
    var kqText = function (n, t) { n.removeAttribute("data-var-text"); n.textContent = t; return n; };
    var kqVars = function (over, fn) {
      var hf = window.__hyperframes, get = hf.getVariables;
      hf.getVariables = function () { return Object.assign({}, get.call(hf), over); };
      try { fn(); } finally { hf.getVariables = get; }
    };
    var M = "#SCENE-mask", U = "#SCENE-unk", K = "#SCENE-kc", C = "#SCENE-kcc", R = "#SCENE-mem";
    [
      function () { var c = kqClone(M); kqIn(c, "mask-field-1").appendChild(document.createTextNode("masked value")); kitMaskBuild(c); },
      function () { var c = kqClone(M); kqIn(c, "mask-field-1").setAttribute("data-value", "masked"); kitMaskBuild(c); },
      function () { var c = kqClone(M); kqText(kqIn(c, "mask-label-1"), "4821 0093"); kitMaskBuild(c); },
      function () { var c = kqClone(M); kqIn(c, "mask-label-1").style.left = "530px"; kitMaskBuild(c); },
      function () { var c = kqClone(M); kqIn(c, "mask-field-1").style.background = "rgba(233, 233, 227, 0.5)"; kitMaskBuild(c); },
      function () { var c = kqClone(M); kitEvTween("kq", kqTl, c, { opacity: 1 }, { opacity: 0 }, 0.2, 0.3); kitMaskSweep(kqTl, c, { at: 0.5 }); },
      function () { var c = kqClone(M); kqIn(c, "mask-note").remove(); kitMaskBuild(c); },
      function () { var c = kqClone(M); kqText(kqIn(c, "mask-label-2"), "Unverified"); kitMaskBuild(c); },
      function () { var c = kqClone(U); kqText(kqIn(c, "unk-label"), "Masked on device"); kitHatchBuild(c); },
      function () { var c = kqClone(U); kqIn(c, "unk-label").style.left = "700px"; kitHatchBuild(c); },
      function () { var c = kqClone(U); kqIn(c, "unk-label").remove(); kitHatchBuild(c); },
      function () { var c = kqClone(M); kitMaskSweep(kqTl, c, { at: 0, duration: 0.8 }); },
      function () { var c = kqClone(M); kitMaskSweep(kqTl, c, { at: 0, duration: 0.4, stagger: 0.2 }); },
      function () { var c = kqClone(M); kitMaskSweep(kqTl, c, { at: 0.1, duration: 0.4, stagger: 0.07 }); kitMaskBoundary(kqTl, c, { at: 0.3 }); },
      function () { var c = kqClone(K); kqIn(c, "kc-ribbon-1").setAttribute("data-kit-to", kqIn(c, "kc-commit").id); kitKcBuild(c); },
      function () { var c = kqClone(K); var m = kqIn(c, "kc-commit"); m.style.setProperty("--kit-x", "600px"); m.style.setProperty("--kit-y", "300px"); kitKcBuild(c); },
      function () { var c = kqClone(K); c.setAttribute("data-kit-captions", "short"); kqText(c.querySelectorAll(".kit-kc-demo--short")[1], "Priya Nair · Mon 10:02 · INV-48203"); kitKcBuild(c); },
      function () { var c = kqClone(K); c.setAttribute("data-kit-captions", "short"); kqText(c.querySelectorAll(".kit-kc-demo--short")[0], "Priya Nair · Mon 10:02 · INV-48204"); kitKcBuild(c); },
      function () { var c = kqClone(K); kqIn(c, "kc-ribbon-1").setAttribute("d", "M380 237.5C475 237.5 475 290 560 290"); kitKcBuild(c); },
      function () { var c = kqClone(K); kitKcCardsIn(kqTl, c, { at: 0 }); kitKcRibbons(kqTl, c, { at: 0.2 }); },
      function () { var c = kqClone(K); var i = document.createElement("img"); i.setAttribute("alt", ""); kqIn(c, "kc-cand").appendChild(i); kitKcBuild(c); },
      function () { var c = kqClone(C); kqText(c.querySelector("[data-var-text='knowledge-label-4']"), "AP-RULE-009 verified"); kitKcBuild(c); },
      function () { var c = kqClone(C); var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("class", "kit-kc-ribbon"); s.appendChild(p); c.appendChild(s); kitKcBuild(c); },
      function () { var c = kqClone(C); kqText(c.querySelector("[data-var-text='knowledge-label-5']"), "Kestrel pricing"); kitKcBuild(c); },
      function () { var c = kqClone(R); var p = document.createElement("p"); p.textContent = "Reviewed evidence"; kqIn(c, "mem-body-1").appendChild(p); kitMemBuild(c); },
      function () { var c = kqClone(R); kqIn(c, "mem-card-1").appendChild(kqIn(c, "mem-body-2").querySelector(".kit-texture").cloneNode(true)); kitMemBuild(c); },
      function () { var c = kqClone(R); kqIn(c, "mem-body-1").querySelector(".kit-texture").style.setProperty("--kit-texture-opacity", ".6"); kitMemBuild(c); },
      function () { var c = kqClone(R); kqVars({ "memory-2": "assets/kit/textures/texture-1-work-app.png" }, function () { kitMemBuild(c); }); },
      function () { var c = kqClone(R); kqIn(c, "mem-card-2").appendChild(document.createTextNode("[USER SCREENSHOT 1: approved work-app overview, redacted]")); kitMemBuild(c); },
      function () { var c = kqClone(R); kqIn(c, "mem-body-1").querySelector("img").style.filter = "blur(4px)"; kitMemBuild(c); },
      function () { var c = kqClone(R); var k = kqIn(c, "mem-card-1"); k.style.setProperty("--kit-x", "300px"); k.style.setProperty("--kit-y", "150px"); kitMemBuild(c); },
      function () { var c = kqClone(R); kqIn(c, "mem-body-1").querySelector("img").setAttribute("data-var-src", "memory-3"); kitMemBuild(c); }
    ].forEach(function (f) { try { f(); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); } });
    kqHold.remove();
    /* the untouched groups still build */
    kitMaskBuild(M); kitHatchBuild(U); kitKcBuild(K); kitKcBuild(C); kitMemBuild(R);`;

const hackathon = [
  {
    id: 'qa-hatch-light', prefix: 'qhl-', absStart: 20, duration: 1, entries: 'QA only (FX-04 unknown hatch, light)', qaOnly: true,
    world: [g('unknown-hatch', attr('data-kit-unknown', 'outcome'))],
    calls: `\n    kitHatchSweep(tl, "#SCENE-unk", { at: 0, duration: 0.5 });`,
    expect: { hatch: { tone: 'light', labels: ['Outcome Unknown', 'Held'], sweep: [0, 0.5] } },
  },
  {
    id: 'qa-hatch-dark', prefix: 'qhd-', absStart: 22, duration: 1, entries: 'QA only (FX-04 unknown hatch, dark)', qaOnly: true, tone: 'dark',
    world: [g('unknown-hatch', (s) => attr('data-kit-tone', 'dark')(attr('data-kit-unknown', 'outcome')(s)))],
    calls: `\n    kitHatchSweep(tl, "#SCENE-unk", { at: 0, duration: 0.5 });`,
    expect: { hatch: { tone: 'dark', labels: ['Outcome Unknown', 'Held'], sweep: [0, 0.5] } },
  },
  {
    id: 'qa-reduced-mask', prefix: 'qrm-', absStart: 30, duration: 1, entries: 'QA only (reduced: complete mask and boundary from frame 0)', qaOnly: true,
    world: [g('privacy-mask')],
    calls: `\n    var KQ_END = kitMaskSweep(tl, "#SCENE-mask", { at: 0, reduced: true });\n    kitMaskBoundary(tl, "#SCENE-mask", { at: 0, reduced: true });`,
    expect: { mask: { rows: MASK_ROWS, sweep: [0, 0, 0], boundary: [0, 0], note: 0 }, still: true },
  },
  {
    id: 'qa-reduced-kc', prefix: 'qrk-', absStart: 32, duration: 1, entries: 'QA only (reduced: ribbons drawn, D1-D3 short captions)', qaOnly: true,
    world: [g('knowledge-ribbons', attr('data-kit-captions', 'short'))],
    calls: `\n    kitKcRibbons(tl, "#SCENE-kc", { at: 0, reduced: true });`,
    expect: { ribbons: { form: 'short', drawn: [0, 0] }, still: true },
  },
  {
    id: 'qa-reduced-collage', prefix: 'qrc-', absStart: 34, duration: 1, entries: 'QA only (reduced: static dark collage)', qaOnly: true, tone: 'dark',
    world: [g('knowledge-collage')],
    calls: `\n    kitKcDrift(tl, "#SCENE-kcc", { reduced: true });`,
    expect: { collage: { form: 'short' }, still: true },
  },
  {
    id: 'qa-reduced-memory', prefix: 'qrr-', absStart: 36, duration: 1, entries: 'QA only (reduced: texture frames hold still)', qaOnly: true,
    world: [memory()],
    calls: `\n    kitMemBuild("#SCENE-mem"); kitMemDrift(tl, "#SCENE-mem", { reduced: true });`,
    expect: { memory: { drift: null }, still: true },
  },
  {
    id: 'qa-demos', prefix: 'qdm-', absStart: 40, duration: 2, entries: 'QA only (stage demonstration stack: full captions, cards 100 ms stagger, then ribbons)', qaOnly: true,
    world: [g('knowledge-ribbons', attr('data-kit-captions', 'full'))],
    calls: `\n    var KQ_IN = kitKcCardsIn(tl, "#SCENE-kc", { at: 0, duration: 0.5, stagger: 0.1 });\n    kitKcRibbons(tl, "#SCENE-kc", { at: KQ_IN, duration: 0.7 });`,
    expect: { ribbons: { form: 'full', drawn: [0.7, 1.4] } },
  },
  {
    id: 'qa-mask-removed', prefix: 'qmr-', absStart: 44, duration: 1, entries: 'QA only (STG-11 with the P1 REMOVED tags and the boundary)', qaOnly: true,
    world: [g('privacy-mask', attr('data-kit-removed', 'on'))],
    calls: `\n    kitMaskSweep(tl, "#SCENE-mask", { at: 0.1, duration: 0.4, stagger: 0.07 });\n    kitMaskBoundary(tl, "#SCENE-mask", { at: 0.6667, duration: 0.3 });`,
    expect: { mask: { rows: MASK_ROWS, sweep: [0.1, 0.4, 0.07], boundary: [0.6667, 0.3], note: 0.1, removed: true } },
  },
  {
    id: 'qa-collage-full', prefix: 'qcf-', absStart: 46, duration: 1, entries: 'QA only (STG-10 collage with the inventory headings)', qaOnly: true, tone: 'dark',
    world: [g('knowledge-collage', attr('data-kit-form', 'full'))],
    calls: `\n    kitKcDrift(tl, "#SCENE-kcc", { at: 0, duration: 0.7, stagger: 0.1 });`,
    expect: { collage: { form: 'full' } },
  },
  {
    id: 'qa-guards', prefix: 'qag-', absStart: 50, duration: 1, entries: 'QA only (truth guards)', qaOnly: true,
    world: [hold([g('privacy-mask'), g('unknown-hatch'), g('knowledge-ribbons'), g('knowledge-collage'), memory()].join('\n'))],
    layers: [marker('kq-guards', 72, 40, 620, `[HARNESS] API guards: ${GUARDS.length} untruthful frames refused`)],
    calls: GUARD_CALLS,
    expect: { apiErrors: GUARDS.map(([label, re]) => [label, re.source]) },
  },
  {
    id: 'hk-mask', prefix: 'hkm-', absStart: 86, duration: 1, entries: 'H-061 (stage stand-in; SC03 product crop not captured)',
    world: [g('privacy-mask')],
    layers: [marker('kq-sc03', 72, 40, 520, '[HARNESS] SC03 privacy crop slot (product clip not captured)')],
    calls: `\n    kitMaskSweep(tl, "#SCENE-mask", { at: 0.1, duration: 0.4, stagger: 0.07 });   /* H-061 hatch-sweep at 100 ms */`,
    expect: { mask: { rows: MASK_ROWS, sweep: [0.1, 0.4, 0.07], boundary: null, note: 0.1 } },
  },
  {
    id: 'hk-memory', prefix: 'hkr-', absStart: 153, duration: 1, entries: 'H-128',
    world: [memory()],
    calls: `\n    kitMemDrift(tl, "#SCENE-mem", { at: 0.1, duration: 0.6, distance: 20 });   /* H-128 paper-slide at 100 ms */`,
    expect: { memory: { drift: [0.1, 0.7, 20] } },
  },
];

const launch = [
  {
    id: 'lk-unknown', prefix: 'lku-', absStart: 19, duration: 1, entries: 'L-022',
    world: [g('unknown-hatch')],
    layers: [marker('kq-doc', 72, 40, 520, '[HARNESS] L-022 status line slot (document from diagrams.html)')],
    calls: `\n    kitHatchSweep(tl, "#SCENE-unk", { at: 0, duration: 0.5 });   /* L-022 hatch-sweep +0 ms */`,
    expect: { hatch: { tone: 'light', labels: ['Unverified'], sweep: [0, 0.5] } },
  },
  {
    id: 'lk-mask', prefix: 'lkm-', absStart: 37, duration: 2, entries: 'L-040-L-041 (stage stand-in; SC03 product illustration not captured)', camera: true,
    world: [g('privacy-mask')],
    layers: [marker('kq-sc03', 72, 40, 520, '[HARNESS] SC03 privacy illustration slot (not captured)')],
    captions: [[0, 1, 'sensitive fields'], [1, 1, 'before storage,']],
    calls: `
    kitCameraToAnchor(tl, "#SCENE-world", { x: 260, y: 160, width: 760, height: 340 }, { at: 0, duration: 0.9, scale: 1.15 });   /* L-040 */
    kitMaskSweep(tl, "#SCENE-mask", { at: 1, duration: 0.3, stagger: 0.12 });   /* L-041 300 ms, 120 ms stagger */
    kitMaskBoundary(tl, "#SCENE-mask", { at: 1.5667, duration: 0.3 });          /* boundary downstream of the masks */`,
    expect: { mask: { rows: MASK_ROWS, sweep: [1, 0.3, 0.12], boundary: [1.5667, 0.3], note: 1, camera: [0, 0.9, 1.15] } },
  },
  {
    id: 'lk-ribbons', prefix: 'lkr-', absStart: 54, duration: 1, entries: 'L-057 (abstract sources; no Gmail / NetSuite / Sheets crops)',
    world: [g('knowledge-ribbons')],
    calls: `\n    kitKcRibbons(tl, "#SCENE-kc", { at: 0, duration: 0.7 });   /* L-057 ribbons 700 ms */`,
    expect: { ribbons: { form: 'off', drawn: [0, 0.7] } },
  },
  {
    id: 'lk-collage', prefix: 'lkc-', absStart: 144, duration: 1, entries: 'L-147', tone: 'dark',
    world: [g('knowledge-collage')],
    captions: [[0, 1, 'Explore dependencies,']],
    calls: `\n    kitKcDrift(tl, "#SCENE-kcc", { at: 0, duration: 0.7, stagger: 0.1 });   /* L-147 drift 700 ms */`,
    expect: { collage: { form: 'short' } },
  },
];

const HARNESS_STYLE = `
    /* Harness-only markers. Never in a snippet or a film scene. */
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }`;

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
  <div id="SCENE-stage" class="kit-stage" data-kit-state="collage-qa"${s.tone === 'dark' ? ' data-kit-tone="dark"' : ''}>
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
      ${s.world.join('\n      ')}
    </div>
    ${(s.layers || []).join('\n    ')}
    ${captionHost(s.captions)}
  </div>`;
  const vars = collectVars(body);
  const qa = { id: s.id, prefix: s.prefix, absStart: s.absStart, duration: s.duration, entries: s.entries, qaOnly: !!s.qaOnly, tone: s.tone || 'light', expect: s.expect, captions: (s.captions || []).map((c) => c[2]) };
  const file = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: ${s.tone === 'dark' ? '#0A0A0A' : '#F6F6F3'}; }
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(type, 'style'))}
${styleBody(block(montage, 'style'))}
${styleBody(block(evidence, 'style'))}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${s.camera ? camera : ''}
${scriptBody(block(evidence, 'script'))}
    var tl = gsap.timeline({ paused: true });
    /* Harness-only: record a composition-script throw for the QA report, then rethrow (the runtime swallows it). */
    try {${s.calls}
    } catch (e) { (window.__kitColErrors = window.__kitColErrors || {})["${s.id}"] = e.message; throw e; }
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitColHarness = window.__kitColHarness || {};
    window.__kitColHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, copy: ${JSON.stringify(COPY)}, kc: KIT_KC, mask: KIT_MASK, mem: KIT_MEM
    });
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', s.prefix);
  for (const m of file.matchAll(/data-(start|duration)="([^"]+)"/g)) {
    if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`${s.id}: data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
  }
  const code = stripComments(file);
  // stage.html's kitStageEnter keeps a tl.set reduced path (KIT-01, unused here); the evidence script is checked above.
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1|filter:\s*blur/g);
  if (banned) throw new Error(`${s.id}: banned API ${banned[0]}`);
  if (/2FD8FF|47,\s*216,\s*255/i.test(file)) throw new Error(`${s.id}: cyan in a scene where nothing executes`);
  const words = [...body.replace(/<!--[\s\S]*?-->/g, '').matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter((t) => t && !t.startsWith('[HARNESS]'));
  const bad = words.filter((t) => /\b(verified|verify|seal|certified|approved|passed|live|in production|real data)\b|✓|✔/i.test(t));
  if (bad.length) throw new Error(`${s.id}: synthetic-verification or forbidden words on screen: ${bad.join(' | ')}`);
  return file;
}

function run(cmd, argv) {
  const r = spawnSync(cmd, argv, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} ${argv.join(' ')} failed: ${r.stderr || r.stdout}`);
  return r.stdout;
}

function buildCut(cut, scenes) {
  const out = join(KIT, 'work', `harness-collage-${cut}`);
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-collage-${cut}`, name: `kit-collage-${cut}` }, null, 2) + '\n');
  // The real sync: textures (owner-accepted stand-ins, KIT-01 D1) land byte-identical in assets/kit/textures/.
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  for (const f of Object.values(MEDIA)) {
    const a = readFileSync(join(out, f)), b = readFileSync(join(KIT, 'assets', 'textures', f.split('/').pop()));
    if (!a.equals(b)) throw new Error(`${f} is not byte-identical to the kit texture`);
  }
  console.log(`harness ready: ${out} (${scenes.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

try {
  buildCut('hackathon', hackathon);
  buildCut('launch', launch);
} catch (err) {
  console.error(`build-collage-harness: ${err.message}`);
  process.exit(1);
}
