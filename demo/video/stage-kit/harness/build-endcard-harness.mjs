// KIT-05e end-card QA harness builder (STG-14, STG-15, GAP-STG-H-impact / -url / -credit, GAP-STG-L-14). Generates two
// disposable HyperFrames projects, 180 s hackathon and launch roots (30 fps), whose kit-owned scenes sit at the storyboard
// times of the beats this step draws (hackathon H-133-H-135 158 s, H-148-H-154 173 s; launch L-075-L-079 72 s, L-171-L-176
// 172 s) plus QA-only scenes (intent state stills, reduced motion, inventory / next-step variants, the closed launch mark
// behind its verification marker, API refusals). No SC17 / PB-AP-RECON capture exists: a dashed [HARNESS] slot stands where
// the playbook thumbnail belongs. Captions are the storyboard VO lines (VO-03 / VO-04 replace them); silent entries draw no
// strip. Nothing here is a film scene. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-endcard-harness.mjs --gsap <local gsap.min.js>
// Output: demo/video/stage-kit/work/harness-endcard-{hackathon,launch}/ (+ a copy of harness/editor.html each).
// QA: evaluate harness/qa-endcard.js in http://localhost:<port>/api/projects/harness-endcard-<cut>/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-endcard-harness.mjs --gsap <local gsap.min.js>\n(no network: GSAP must be a local file)');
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
const endCard = read('snippets/end-card.html');
const identity = read('snippets/identity.html');
const type = read('snippets/type.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');

// ---------------------------------------------------------------- static contract checks on end-card.html
const GROUPS = ['intent', 'url', 'credit', 'end-marks', 'impact', 'next-steps'];
export const COPY = {
  'agent-intent': 'Reconcile supplier invoices against purchase orders and stage the result in the ERP.',
  'project-url': 'https://github.com/Harikeshav-R/Oryn',
  'end-credit': 'IBM AI Builders Challenge · AI for Business',
  'end-credit-2': 'IBM AI Builders Challenge, North America · AI for Business',
  'impact-label': 'Knowledge stays attached to evidence',
  'impact-label-2': 'Fewer repeated investigations',
  'impact-label-3': 'Evidence',
  'impact-label-4': 'Decision',
  'impact-label-5': 'Clearer, verifiable decisions',
  'next-step': 'Application-specific validation',
  'next-step-2': 'Evidence-backed verification',
  'next-step-3': 'Controlled releases',
  'next-step-4': 'Optional on-device inference',
  wordmark: 'Oryn',
};
const FIXED = ['Create Agent', 'Purpose', 'Inputs', 'Actions', 'Rules', 'Outputs', 'Stopping points', 'Unverified branch'];
const SYNTH = /\b(verified|verify|certified|seal|approved|released|deployed|shipped|passed|live|in production|real data|success)\b|✓|✔|☑/i;
const TRACTION = /\b(users?|customers?|clients?|roi|revenue|traction|downloads?|stars|growth|savings?|saved|faster|percent|uplift|adoption|signups?|award|winner)\b|[%$€£]/i;
{
  if (Object.values(COPY).some((v) => /\d/.test(v.replace(COPY['project-url'], '')))) throw new Error('exact copy carries a digit');
  for (const [k, n] of [['agent-intent', 84], ['project-url', 36], ['end-credit', 43], ['end-credit-2', 58]]) if ([...COPY[k]].length !== n) throw new Error(`${k} is not ${n} characters`);
  const code = stripComments(scriptBody(block(endCard, 'script')));
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|XMLHttpRequest|repeat:\s*-?\d|yoyo|onUpdate|onComplete|tl\.set\(|gsap\.set\(|gsap\.timeline|gsap\.to\(|gsap\.from|__timelines|borderWidth|border-width|autoAlpha|visibility|\.play\(|\.pause\(|currentTime|playbackRate|getTotalLength|getPointAtLength|getBBox|getBoundingClientRect|offsetWidth|innerHTML|\bwidth:\s*[^,}]*,\s*duration/g);
  if (banned) throw new Error(`end-card.html: banned API in script block: ${[...new Set(banned)].join(', ')}`);
  if (/kitEvTween|kitIdTween\(|kitDgTween/.test(code)) throw new Error('end-card.html uses its own primitive kitEndTween only');
  if (/filter\s*:/.test(styleBody(block(endCard, 'style')))) throw new Error('end-card.html style must not use CSS filters');
  if (/transition\s*:|animation\s*:|@keyframes/.test(styleBody(block(endCard, 'style')))) throw new Error('end-card.html style must not use CSS transitions or animations');
  const markup = GROUPS.map((n) => block(endCard, n).replace(/<!--[\s\S]*?-->/g, '')).join('\n');
  const text = [...markup.matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter(Boolean);
  const extra = text.filter((t) => !Object.values(COPY).includes(t) && !FIXED.includes(t));
  if (extra.length) throw new Error(`end-card groups draw only their exact copy: ${extra.join(' | ')}`);
  const digits = text.filter((t) => /\d/.test(t.replace(COPY['project-url'], '').replace(COPY['agent-intent'], '').replace('v1.0', '')));
  if (digits.length) throw new Error(`digits outside the URL / intent / v1.0: ${digits.join(' | ')}`);
  const synth = text.filter((t) => SYNTH.test(t));
  if (synth.length) throw new Error(`synthetic-verification words: ${synth.join(' | ')}`);
  const traction = text.filter((t) => TRACTION.test(t));
  if (traction.length) throw new Error(`traction words: ${traction.join(' | ')}`);
  if (/<(img|video|canvas|polygon|select|option|input|textarea|button|a)\b|href=|data-var-src|triangle|data-kit-closed/i.test(markup)) throw new Error('end-card groups: no media, polygon / triangle, control, link or pre-closed mark');
  const detector = '/2FD8FF|47,\\s*216,\\s*255/i';
  if (!code.includes(detector)) throw new Error('end-card.html: kitEndCheck lost its cyan detector');
  const paint = styleBody(block(endCard, 'style')) + GROUPS.map((n) => block(endCard, n)).join('\n') + code.replace(detector, '');
  if (/2FD8FF|47,\s*216,\s*255|#0ff\b/i.test(paint)) throw new Error('end-card.html must not contain cyan (nothing executes here)');
  const bound = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (bound.has(m[1]) && bound.get(m[1]) !== m[2]) throw new Error(`${m[1]} has two defaults`);
    bound.set(m[1], m[2]);
  }
  for (const [k, v] of Object.entries(COPY)) if (k !== 'wordmark' && bound.get(k) !== v) throw new Error(`exact copy: ${k} = "${bound.get(k)}", expected "${v}"`);
  for (const k of bound.keys()) if (!(k in COPY)) throw new Error(`unexpected binding ${k}`);
  // the header's variable declaration matches the defaults
  const decl = JSON.parse(endCard.match(/data-composition-variables='(\[[\s\S]*?\])'/)[1]);
  for (const d of decl) if (COPY[d.id] !== d.default) throw new Error(`header variable ${d.id} default differs`);
  if (block(identity, 'wordmark').includes('data-kit-closed')) throw new Error('identity wordmark must be open by default');
}

// ---------------------------------------------------------------- markup helpers (SCENE- prefix replaced per scene)
const g = (name, edit = (s) => s) => edit(block(endCard, name));
const id = (name, edit = (s) => s) => edit(block(identity, name));
const attr = (name, value) => (s) => s.replace(new RegExp(`${name}="[^"]*"`), `${name}="${value}"`);
const cut = (c) => attr('data-kit-cut', c);
const wmHack = () => id('wordmark', (s) => s.replace(/style="[^"]*"/, 'style="--kit-wm-cx:640px; --kit-wm-cy:372px;"'));
const wmLaunch = () => id('wordmark', (s) => s.replace(/class="kit-wm" style="[^"]*"/, 'class="kit-wm" data-align="start" style="--kit-wm-x:590px; --kit-wm-cy:285px;"'));
const orbitLaunch = () => id('orbit', (s) => s.replace(/style="[^"]*"/, 'style="--kit-cx:480px; --kit-cy:285px;"'));
const endHack = () => [wmHack(), g('url', cut('hackathon')), g('credit', cut('hackathon')), g('end-marks', cut('hackathon'))];
const endLaunch = () => [orbitLaunch(), wmLaunch(), g('credit', cut('launch')), g('url', cut('launch')), g('end-marks', cut('launch'))];
const marker = (mid, x, y, w, text) =>
  `<p id="SCENE-${mid}" class="kq-marker" style="left:${x}px; top:${y}px; width:${w}px;">${text}</p>`;
const slot = (sid, x, y, w, h, text) =>
  `<div id="SCENE-${sid}" class="kq-slot" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;"><p>${text}</p></div>`;
const hold = (inner) => `<div id="SCENE-qa-hold" class="kit-end" style="opacity:0;">${inner}</div>`;
const PLAYBOOK = slot('kq-playbook', 160, 96, 960, 520, '[HARNESS] PB-AP-RECON playbook thumbnail slot (SC15 capture not available)');

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
const INTENT_SEQ = {
  intent: { setup: { state: 'empty', width: 320 }, grow: [0, 0.7, 320], focus: 14 / 30, type: { at: 1, cps: 30, first: 'at-start' }, submit: 3.8, cand: { at: 4, rowsAt: 4.2, stagger: 0.08, rowDuration: 0.15 } },
};
const URL_HACK = { cut: 'hackathon', grow: [1, 0.5, 180], caretOn: [1.4, 0.1], caretOff: 6, cps: 32, segments: [[2, 19], [3, 13], [4, 4]], first: 'next-frame', credit: [5, 0.4] };
const URL_LAUNCH = { cut: 'launch', grow: [2, 0.5, 240], caretOn: [2, 0], caretOff: null, cps: 30, segments: [[2, 36]], first: 'next-frame', credit: [1, 0.5] };
const urlCalls = (u, reduced = false) => {
  const r = reduced ? ', reduced: true' : '';
  return `
    kitUrlSetup(tl, "#SCENE-url", { visible: false, width: ${u.grow[2]} });
    kitUrlGrow(tl, "#SCENE-url", { at: ${u.grow[0]}, duration: ${u.grow[1]}${r} });
    kitUrlCaret(tl, "#SCENE-url", { at: ${u.caretOn[0]}, duration: ${reduced ? 0 : u.caretOn[1]} });
    kitUrlType(tl, "#SCENE-url", { cps: ${u.cps}, first: "${u.first}", segments: [${u.segments.map(([a, c]) => `{ at: ${a}, count: ${c} }`).join(', ')}]${r} });
    kitEndCreditIn(tl, "#SCENE-credit", { at: ${u.credit[0]}, duration: ${u.credit[1]}${r} });${u.caretOff !== null ? `
    kitUrlCaret(tl, "#SCENE-url", { at: ${u.caretOff}, to: 0 });` : ''}`;
};
const intentCalls = (reduced = false) => {
  const I = INTENT_SEQ.intent, r = reduced ? ', reduced: true' : '';
  return `
    kitIntentSetup(tl, "#SCENE-intent", { state: "${reduced ? 'focused' : 'empty'}", width: ${reduced ? 820 : 320} });${reduced ? '   /* reduced: full pill, caret, no growth */' : `
    kitIntentGrow(tl, "#SCENE-intent", { at: 0, duration: 0.7 });                  /* L-075 pill 320 -> 820 */
    kitIntentFocus(tl, "#SCENE-intent", { at: 0.4667 });                           /* L-075 click at 450 ms */`}
    kitIntentType(tl, "#SCENE-intent", { at: 1, cps: 30, first: "at-start", until: 3.8${r} });   /* L-076 +0, 30 chars/s */
    kitIntentSubmit(tl, "#SCENE-intent", { at: 3.8${r} });                         /* L-078 +800 ms */
    kitIntentCandidate(tl, "#SCENE-intent", { at: 4, rowsAt: 4.2, stagger: 0.08${r} });   /* L-079 */`;
};

const GUARDS = [
  ['intent shortened', /the agent intent must be exactly/],
  ['URL with a .git suffix', /the project URL must be exactly/],
  ['shortened / redirected URL', /the project URL must be exactly/],
  ['credit altered', /credit must be exactly/],
  ['intent typed at 40 chars/s', /30-32 characters\/s/],
  ['intent window too short', /start earlier \(preroll\) or keep an existing prefix/],
  ['URL typed at 40 chars/s', /28-34 characters\/s/],
  ['URL segments compressed', /the rate never rises to fit/],
  ['typing without a caret', /focus the field first/],
  ['caret outside the growing pill', /outside the visible pill/],
  ['model selector in the pill', /no model selector, control, link or navigation/],
  ['model name in the pill', /no model picker or model name/],
  ['submit before the full intent', /only the complete intent can be submitted/],
  ['send click on the last character frame', /by at least one frame/],
  ['submission labelled deployed', /approval, release or deployment wording/],
  ['candidate without Unverified branch', /candidate rows must be/],
  ['warning triangle on the branch', /no warning triangle/],
  ['Unverified branch without its glyph', /outlined question circle/],
  ['FX-04 hatch on the branch', /not an FX-04 hatch/],
  ['candidate before submission', /the candidate follows a submission/],
  ['rows 200 ms apart', /rows stagger 60-80 ms/],
  ['cyan on the pill', /no cyan/],
  ['traction line on the end card', /no numbers, traction, ROI or claims/],
  ['link wrapping the URL pill', /no model selector, control, link or navigation/],
  ['URL with appended text typed', /nothing is appended/],
  ['closed mark on the hackathon end card', /only the launch end card may close the mark/],
  ['closed mark from a submission', /3\/3 verified cohort readback at L-142/],
  ['mark closed by hand', /closed without kitEndMarkClosed/],
  ['future item as a stage card', /never a stage card/],
  ['future item as current', /never presented as current v1\.0/],
  ['connector to the future item', /no connector reaches the future card/],
  ['check on the human glyph', /no check/],
  ['number in an impact label', /no numbers, traction, ROI or claims/],
  ['impact compositions out of order', /appear in sequence/],
];
const GUARD_CALLS = `
    var KQ_ERRORS = [];
    var kqTl = gsap.timeline({ paused: true }); /* throwaway, never registered: guards must not touch the scene timeline */
    var kqHold = document.createElement("div"); kqHold.className = "kit-end"; kqHold.style.opacity = "0";
    document.querySelector("#SCENE-world").appendChild(kqHold);
    var kqN = 0;
    var kqClone = function (sel) {
      while (kqHold.firstChild) kqHold.removeChild(kqHold.firstChild);
      kqTl = gsap.timeline({ paused: true });
      var c = document.querySelector(sel).cloneNode(true), p = "kq" + (++kqN) + "-";
      [c].concat(Array.prototype.slice.call(c.querySelectorAll("[id]"))).forEach(function (n) { n.id = p + n.id; });
      kqHold.appendChild(c); return c;
    };
    var kqIn = function (root, suffix) { return root.querySelector("[id$='-" + suffix + "']"); };
    var kqVars = function (over, fn) {
      var hf = window.__hyperframes, get = hf.getVariables;
      hf.getVariables = function () { return Object.assign({}, get.call(hf), over); };
      try { fn(); } finally { hf.getVariables = get; }
    };
    var kqP = function (root, text) { var p = document.createElement("p"); p.textContent = text; root.appendChild(p); return p; };
    var CLOSE = { event: "cohort-3-of-3", readbacks: 3, verified: 3, entry: "L-142" };
    var I = "#SCENE-intent", U = "#SCENE-url", CR = "#SCENE-credit", IM = "#SCENE-impact", N = "#SCENE-next", WM = "#SCENE-wm", OR = "#SCENE-orbit";
    [
      function () { var c = kqClone(I); kqVars({ "agent-intent": "Reconcile supplier invoices" }, function () { kitIntentBuild(c); }); },
      function () { var c = kqClone(U); kqVars({ "project-url": "https://github.com/Harikeshav-R/Oryn.git" }, function () { kitUrlBuild(c); }); },
      function () { var c = kqClone(U); kqVars({ "project-url": "https://bit.ly/oryn-demo" }, function () { kitUrlBuild(c); }); },
      function () { var c = kqClone(CR); kqVars({ "end-credit-2": "IBM AI Builders Challenge · AI for Business" }, function () { kitEndCreditBuild(c); }); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "focused" }); kitIntentType(kqTl, c, { at: 1, cps: 40 }); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "focused" }); kitIntentType(kqTl, c, { at: 1, cps: 32, until: 2 }); },
      function () { var c = kqClone(U); kitUrlSetup(kqTl, c, { caret: true }); kitUrlType(kqTl, c, { cps: 40, segments: [{ at: 0.5, count: 36 }] }); },
      function () { var c = kqClone(U); kitUrlSetup(kqTl, c, { caret: true }); kitUrlType(kqTl, c, { cps: 32, segments: [{ at: 0.5, count: 19 }, { at: 0.8, count: 13 }] }); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "empty" }); kitIntentType(kqTl, c, { at: 1, cps: 30 }); },
      function () { var c = kqClone(U); kitUrlSetup(kqTl, c, { visible: false, width: 180 }); kitUrlGrow(kqTl, c, { at: 0.5, duration: 0.5 }); kitUrlCaret(kqTl, c, { at: 0.5 }); },
      function () { var c = kqClone(I); kqIn(c, "intent-face").appendChild(document.createElement("select")); kitIntentBuild(c); },
      function () { var c = kqClone(I); kqP(kqIn(c, "intent-face"), "Model: GPT"); kitIntentBuild(c); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "partial", count: 40 }); kitIntentSubmit(kqTl, c, { at: 1 }); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "focused" }); var r = kitIntentType(kqTl, c, { at: 1, cps: 30 }); kitIntentSubmit(kqTl, c, { at: r.last }); },
      function () { var c = kqClone(I); kqP(c, "Deployed"); kitIntentBuild(c); },
      function () { var c = kqClone(I); kqIn(c, "cand-row-7").remove(); kitIntentBuild(c); },
      function () { var c = kqClone(I); var s = kqIn(c, "cand-row-7").querySelector("svg"); s.innerHTML = '<polygon points="10,2 18,17 2,17"/>'; kitIntentBuild(c); },
      function () { var c = kqClone(I); kqIn(c, "cand-row-7").querySelector("svg").remove(); kitIntentBuild(c); },
      function () { var c = kqClone(I); var h = document.createElement("i"); h.className = "kit-ev-hatch"; kqIn(c, "cand-row-7").appendChild(h); kitIntentBuild(c); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "full" }); kitIntentCandidate(kqTl, c, { at: 1 }); },
      function () { var c = kqClone(I); kitIntentSetup(kqTl, c, { state: "submitted" }); kitIntentCandidate(kqTl, c, { at: 1, stagger: 0.2 }); },
      function () { var c = kqClone(I); kqIn(c, "intent-ink").setAttribute("style", "background:#2FD8FF"); kitIntentBuild(c); },
      function () { var c = kqClone(CR); kqP(c, "Used by 1,000 AP teams"); kitEndCreditBuild(c); },
      function () { var c = kqClone(U); var a = document.createElement("a"); a.setAttribute("href", "https://github.com/Harikeshav-R/Oryn"); c.appendChild(a); kitUrlBuild(c); },
      function () { var c = kqClone(U); kitUrlSetup(kqTl, c, { caret: true }); kitUrlType(kqTl, c, { cps: 30, segments: [{ at: 0.5, count: 40 }] }); },
      function () { var c = kqClone(WM); kitEndMarkClosed(c, CLOSE, { cut: "hackathon" }); },
      function () { var c = kqClone(OR); kitEndMarkClosed(c, { event: "submitted" }, { cut: "launch" }); },
      function () { var c = kqClone(WM); c.setAttribute("data-kit-closed", "verified-release"); kitEndLockup(kqTl, { cut: "hackathon", wordmark: c, at: 0 }); },
      function () { var c = kqClone(N); kqIn(c, "next-4").classList.add("kit-card"); kitEndNextBuild(c); },
      function () { var c = kqClone(N); kqIn(c, "next-4").querySelector("p").removeAttribute("data-var-text"); kqIn(c, "next-4").querySelector("p").setAttribute("data-var-text", "next-step-4"); kqIn(c, "next-4").querySelector("p").textContent = "Optional on-device inference now"; kqVars({ "next-step-4": "Optional on-device inference now" }, function () { kitEndNextBuild(c); }); },
      function () { var c = kqClone(N); var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("class", "kit-end-link"); s.appendChild(p); c.appendChild(s); kitEndNextBuild(c); },
      function () { var c = kqClone(IM); var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", "M6 10l3 3 6-6"); kqIn(c, "imp-human").appendChild(p); kitImpactBuild(c); },
      function () { var c = kqClone(IM); kqIn(c, "imp-2-label").removeAttribute("data-var-text"); kqIn(c, "imp-2-label").textContent = "40% fewer repeated investigations"; kitImpactBuild(c); },
      function () { var c = kqClone(IM); kitImpactSetup(kqTl, c, { show: 1 }); kitImpactShow(kqTl, c, { at: 1, n: 3 }); }
    ].forEach(function (f) { try { f(); KQ_ERRORS.push(null); } catch (e) { KQ_ERRORS.push(e.message); } });
    kqHold.remove();
    /* the untouched groups still build */
    kitIntentBuild(I); kitUrlBuild(U); kitEndCreditBuild(CR); kitImpactBuild(IM); kitEndNextBuild(N);`;

const intentStill = (state, extra = '') => ({
  world: [PLAYBOOK, g('intent')],
  calls: `\n    kitIntentSetup(tl, "#SCENE-intent", { state: "${state}"${extra} });`,
  expect: { still: true, intentState: { state, count: state === 'partial' ? 31 : null } },
});
const IMPACT_CALLS = `
    kitImpactSetup(tl, "#SCENE-impact", { show: 1 });
    kitImpactRise(tl, "#SCENE-impact", { at: 0, distance: 10, duration: 0.5 });   /* H-133 */
    kitImpactShow(tl, "#SCENE-impact", { at: 1, n: 2 });
    kitImpactLinks(tl, "#SCENE-impact", { at: 1, duration: 0.5 });                /* H-134 */
    kitImpactShow(tl, "#SCENE-impact", { at: 2, n: 3 });
    kitImpactLabels(tl, "#SCENE-impact", { at: 2, duration: 0.3 });               /* H-135 */`;
const IMPACT_EXPECT = (form) => ({ impact: { form, rise: [0, 0.5], swaps: [1, 2], links: [1, 0.5], labels: [2, 0.3] } });

const hackathon = [
  { id: 'qa-st-empty', prefix: 'qse-', absStart: 20, duration: 1, entries: 'QA only (STG-14 state: empty)', qaOnly: true, ...intentStill('empty') },
  { id: 'qa-st-focused', prefix: 'qsf-', absStart: 21, duration: 1, entries: 'QA only (STG-14 state: focused)', qaOnly: true, ...intentStill('focused') },
  { id: 'qa-st-partial', prefix: 'qsp-', absStart: 22, duration: 1, entries: 'QA only (STG-14 state: partial, 31 characters)', qaOnly: true, ...intentStill('partial', ', count: 31') },
  { id: 'qa-st-full', prefix: 'qsu-', absStart: 23, duration: 1, entries: 'QA only (STG-14 state: full)', qaOnly: true, ...intentStill('full') },
  { id: 'qa-st-submitted', prefix: 'qss-', absStart: 24, duration: 1, entries: 'QA only (STG-14 state: submitted)', qaOnly: true, ...intentStill('submitted') },
  { id: 'qa-st-candidate', prefix: 'qsc-', absStart: 25, duration: 1, entries: 'QA only (STG-14 state: candidate)', qaOnly: true, ...intentStill('candidate') },
  {
    id: 'qa-reduced-intent', prefix: 'qri-', absStart: 30, duration: 5, entries: 'QA only (reduced motion: L-075-L-079 as cuts, full text at L-076)', qaOnly: true,
    world: [PLAYBOOK, g('intent')], calls: intentCalls(true),
    expect: { reduced: true, intentReduced: { focus: 1, full: 1, submit: 3.8, cand: 4 } },
  },
  {
    id: 'qa-reduced-end', prefix: 'qre-', absStart: 40, duration: 7, entries: 'QA only (reduced motion: hackathon end card as cuts)', qaOnly: true,
    world: endHack(),
    calls: `\n    kitEndLockup(tl, { cut: "hackathon", wordmark: "#SCENE-wm", at: 0, reduced: true });${urlCalls(URL_HACK, true)}`,
    expect: { reduced: true, end: { cut: 'hackathon', reduced: true, full: 2, caretOff: 6, credit: 5 } },
  },
  {
    id: 'qa-impact-inv', prefix: 'qii-', absStart: 50, duration: 3, entries: 'QA only (impact, inventory form: STG-15 heading over Evidence -> Decision)', qaOnly: true,
    world: [g('impact', attr('data-kit-form', 'inventory'))], calls: IMPACT_CALLS, expect: IMPACT_EXPECT('inventory'),
  },
  {
    id: 'qa-next', prefix: 'qnx-', absStart: 56, duration: 2, entries: 'QA only (STG-15 next-step variant, future item dashed and detached)', qaOnly: true,
    world: [g('next-steps')],
    calls: `\n    kitEndNextIn(tl, "#SCENE-next", { at: 0, duration: 0.5, stagger: 0.08 });`,
    expect: { next: { at: 0, duration: 0.5, stagger: 0.08 } },
  },
  {
    id: 'qa-guards', prefix: 'qag-', absStart: 60, duration: 1, entries: 'QA only (truth guards)', qaOnly: true,
    world: [hold([g('intent'), g('url', cut('hackathon')), g('credit', cut('hackathon')), g('impact'), g('next-steps'), wmHack(), orbitLaunch()].join('\n'))],
    layers: [marker('kq-guards', 72, 40, 620, `[HARNESS] API guards: ${GUARDS.length} untruthful frames refused`)],
    calls: GUARD_CALLS,
    expect: { apiErrors: GUARDS.map(([label, re]) => [label, re.source]) },
  },
  {
    id: 'hk-impact', prefix: 'hki-', absStart: 158, duration: 3, entries: 'H-133-H-135 (GAP-STG-H-impact)',
    world: [g('impact')],
    captions: [[0, 1, 'The aim is'], [1, 1, 'fewer repeated investigations'], [2, 1, 'and clearer, verifiable decisions,']],
    calls: IMPACT_CALLS, expect: IMPACT_EXPECT('storyboard'),
  },
  {
    id: 'hk-end', prefix: 'hke-', absStart: 173, duration: 7, entries: 'H-148-H-154 (end card, GAP-STG-H-url, GAP-STG-H-credit)',
    world: endHack(),
    captions: [[0, 1, 'Explore the project'], [1, 1, 'on GitHub.']],
    calls: `\n    kitEndLockup(tl, { cut: "hackathon", wordmark: "#SCENE-wm", at: 0 });   /* H-148 wordmark .9 -> 1, 700 ms */${urlCalls(URL_HACK)}`,
    expect: { end: { ...URL_HACK, lockup: [0, 0.7] } },
  },
];

const launch = [
  {
    id: 'lk-intent', prefix: 'lki-', absStart: 72, duration: 5, entries: 'L-075-L-079 (STG-14; SC17 / PB-AP-RECON capture not available)', camera: true,
    world: [PLAYBOOK, g('intent')],
    captions: [[0, 1, 'From that playbook,'], [1, 1, 'define an agent,'], [2, 1, 'its scope,'], [3, 1, 'its authority,'], [4, 1, 'and the gates']],
    calls: `${intentCalls()}
    kitCameraToAnchor(tl, "#SCENE-world", { x: 230, y: 310, width: 820, height: 72 }, { at: 1, duration: 0.9, scale: 1.05 });   /* L-076 1 -> 1.05 */`,
    expect: { intent: INTENT_SEQ.intent, camera: [1, 0.9, 1.05] },
  },
  {
    id: 'qa-closed', prefix: 'qcl-', absStart: 100, duration: 1, entries: 'QA only (static closed launch mark after the L-142 3/3 verified release)', qaOnly: true,
    world: endLaunch(),
    layers: [marker('kq-cohort', 72, 40, 620, '[HARNESS] L-142 cohort event marker: 3/3 verified readbacks (no product clip)')],
    calls: `
    kitEndMarkClosed(["#SCENE-orbit", "#SCENE-wm"], { event: "cohort-3-of-3", readbacks: 3, verified: 3, entry: "L-142" }, { cut: "launch" });
    kitEndLockup(tl, { cut: "launch", orbit: "#SCENE-orbit", wordmark: "#SCENE-wm", at: 0, reduced: true });
    kitEndCreditIn(tl, "#SCENE-credit", { at: 0, reduced: true });
    kitUrlSetup(tl, "#SCENE-url", { count: 36, caret: true });`,
    expect: { closed: true, still: true, end: { cut: 'launch', static: true, caretOff: null } },
  },
  {
    id: 'qa-reduced-l', prefix: 'qrl-', absStart: 110, duration: 8, entries: 'QA only (reduced motion: launch end card as cuts)', qaOnly: true,
    world: endLaunch(),
    calls: `\n    kitEndLockup(tl, { cut: "launch", orbit: "#SCENE-orbit", wordmark: "#SCENE-wm", at: 0, reduced: true });${urlCalls(URL_LAUNCH, true)}`,
    expect: { reduced: true, end: { cut: 'launch', reduced: true, full: 2, caretOff: null, credit: 1 } },
  },
  {
    id: 'lk-end', prefix: 'lke-', absStart: 172, duration: 8, entries: 'L-171-L-176 (end card, GAP-STG-L-14)',
    world: endLaunch(),
    calls: `\n    kitEndLockup(tl, { cut: "launch", orbit: "#SCENE-orbit", wordmark: "#SCENE-wm", at: 0 });   /* L-171 mark .9 -> 1, letters 60 ms */${urlCalls(URL_LAUNCH)}`,
    expect: { end: { ...URL_LAUNCH, lockup: [0, 0.5] } },
  },
];

const HARNESS_STYLE = `
    /* Harness-only markers and slots. Never in a snippet or a film scene. */
    .kq-marker { position: absolute; margin: 0; box-sizing: border-box; padding: 6px 8px; border: 1px dashed #6E6E68; background: #FFFFFF;
      font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; white-space: normal; z-index: 60; }
    .kq-slot { position: absolute; box-sizing: border-box; border: 1px dashed #A8A8A0; background: rgba(255, 255, 255, .35); }
    .kq-slot p { position: absolute; left: 10px; top: 8px; margin: 0; font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 12px; line-height: 16px; color: #6E6E68; }`;

function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) if (!out.has(m[1])) out.set(m[1], m[2]);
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
  const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="endcard-qa">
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
${styleBody(block(identity, 'style'))}
${styleBody(block(endCard, 'style'))}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${s.camera ? camera : ''}
${scriptBody(block(identity, 'script'))}
${scriptBody(block(endCard, 'script'))}
    var tl = gsap.timeline({ paused: true });
    /* Harness-only: record a composition-script throw for the QA report, then rethrow (the runtime swallows it). */
    try {${s.calls}
    } catch (e) { (window.__kitEndErrors = window.__kitEndErrors || {})["${s.id}"] = e.message; throw e; }
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitEndHarness = window.__kitEndHarness || {};
    window.__kitEndHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, {
      errors: typeof KQ_ERRORS !== "undefined" ? KQ_ERRORS : null, copy: ${JSON.stringify(COPY)}, end: KIT_END
    });
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', s.prefix);
  for (const m of file.matchAll(/data-(start|duration)="([^"]+)"/g)) {
    if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`${s.id}: data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
  }
  // identity.html's style declares the lifecycle's --kit-arc token (unused here); every other cyan is refused.
  const scan = stripComments(file.replace(styleBody(block(identity, 'style')), '')).replace('/2FD8FF|47,\\s*216,\\s*255/i', '');
  const banned = scan.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1|filter:\s*blur/g);
  if (banned) throw new Error(`${s.id}: banned API ${banned[0]}`);
  if (s.id !== 'qa-guards' && /2FD8FF|47,\s*216,\s*255/i.test(scan)) throw new Error(`${s.id}: cyan in a scene where nothing executes`);
  const words = [...body.replace(/<!--[\s\S]*?-->/g, '').matchAll(/>([^<]+)</g)].map((m) => m[1].trim()).filter((t) => t && !t.startsWith('[HARNESS]'));
  const bad = words.filter((t) => SYNTH.test(t) || TRACTION.test(t));
  if (bad.length) throw new Error(`${s.id}: forbidden words on screen: ${bad.join(' | ')}`);
  for (const v of vars) if (v.id in COPY && COPY[v.id] !== v.default) throw new Error(`${s.id}: ${v.id} default "${v.default}" differs from the exact copy`);
  return file;
}

function run(cmd, argv) {
  const r = spawnSync(cmd, argv, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} ${argv.join(' ')} failed: ${r.stderr || r.stdout}`);
  return r.stdout;
}

function buildCut(cutName, scenes) {
  const out = join(KIT, 'work', `harness-endcard-${cutName}`);
  mkdirSync(join(out, 'compositions'), { recursive: true });
  mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
  const spans = scenes.map((s) => [s.absStart, s.absStart + s.duration, s.id]).sort((a, b) => a[0] - b[0]);
  spans.forEach((s, i) => { if (i && s[0] < spans[i - 1][1]) throw new Error(`${s[2]} overlaps ${spans[i - 1][2]}`); });
  if (spans[spans.length - 1][1] !== FILM_SECONDS) throw new Error(`${cutName}: the last scene must end exactly at ${FILM_SECONDS} s`);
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-endcard-${cutName}`, name: `kit-endcard-${cutName}` }, null, 2) + '\n');
  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  if (!existsSync(join(out, 'assets', 'kit', 'snippets', 'end-card.html'))) throw new Error('sync did not copy end-card.html');
  console.log(`harness ready: ${out} (${scenes.map((s) => `${s.id}@${s.absStart}+${s.duration}`).join(', ')})`);
}

try {
  buildCut('hackathon', hackathon);
  buildCut('launch', launch);
} catch (err) {
  console.error(`build-endcard-harness: ${err.message}`);
  process.exit(1);
}
