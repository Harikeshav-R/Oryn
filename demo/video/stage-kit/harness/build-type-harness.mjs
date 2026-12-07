// KIT-03 type QA harness builder (STG-04, STG-05, STG-16, FRT-06). Generates one disposable HyperFrames project per cut,
// each a whole 180 s film (frames 0-5399 at 30 fps) whose kit-owned QA scenes sit at their storyboard times. Presenter
// footage does not exist yet (SHOOT-02 records it, SHOOT-04 ingests it) and no narration is recorded (VO-01..VO-04), so
// every presenter shot is an EMPTY, labelled slot at the STG-16 framing rectangle (harness only, never in a snippet) and
// the captions are the storyboard VO lines verbatim for the entries shown. Nothing here is a film scene; the output is
// never synced into demo/video/hackathon or demo/video/launch. Delete it after QA.
//
//   node demo/video/stage-kit/harness/build-type-harness.mjs --gsap <local gsap.min.js> [--cut hackathon|launch|all]
// Output: demo/video/stage-kit/work/harness-type-<cut>/ (+ a copy of harness/editor.html for frame-exact preview).
// QA: evaluate harness/qa-type.js in http://localhost:<port>/api/projects/harness-type-<cut>/preview.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-type-harness.mjs --gsap <local gsap.min.js> [--cut hackathon|launch|all]\n(no network: GSAP must be a local file)');
  process.exit(2);
}
const cutArg = opt('--cut') ?? 'all';
const FILM_SECONDS = 180;

const read = (rel) => readFileSync(join(KIT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1];
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const stage = read('snippets/stage.html');
const type = read('snippets/type.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');

// Static contract checks on the kit sources this harness mounts.
for (const [name, src] of [['type.html', type], ['camera.js', camera], ['stage.html', stage]]) {
  const code = name.endsWith('.js') ? src : scriptBody(block(src, 'script'));
  const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|repeat:\s*-1/g);
  if (banned) throw new Error(`${name}: banned API in script block: ${[...new Set(banned)].join(', ')}`);
}
if (/slate|SLATE|ACTION SAFE|TITLE SAFE/.test(type.replace(/<!--[\s\S]*?-->/g, ''))) throw new Error('type.html markup must not carry a slate or guides');
if (/filter\s*:/.test(styleBody(block(type, 'style')))) throw new Error('type.html style must not use CSS filters (footage treatments go through media-treatment)');

// ---------------------------------------------------------------- markup builders (SCENE- prefix replaced per scene)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const host = (id, start, dur, track, tone, x, y, size, lines) =>
  `<div id="SCENE-${id}" class="clip kit-k-host" data-start="${start}" data-duration="${dur}" data-track-index="${track}">
      <div class="kit-k" data-tone="${tone}" style="--kit-x:${x}px; --kit-y:${y}px; --kit-k-size:${size}px;">
        ${lines.join('\n        ')}
      </div>
    </div>`;
let varN = 0;
const v = () => (varN++ === 0 ? 'kinetic-text' : `kinetic-text-${varN}`);
// line(id, text) | line(id, [pre, {id, text, em?}, post]) - inner span segments carry their own variable.
const line = (id, content, cls = '') => {
  if (typeof content === 'string') return `<p id="SCENE-${id}" class="kit-k-line${cls ? ' ' + cls : ''}" data-var-text="${v()}">${esc(content)}</p>`;
  const inner = content.map((c) => (typeof c === 'string' ? esc(c)
    : `<span${c.id ? ` id="SCENE-${c.id}"` : ''}${c.cls ? ` class="${c.cls}"` : ''}${c.bind === false ? '' : ` data-var-text="${v()}"`}>${esc(c.text)}</span>`)).join('');
  return `<p id="SCENE-${id}" class="kit-k-line${cls ? ' ' + cls : ''}">${inner}</p>`;
};
const lowerThird = (cut, start, dur, credit = 'off') => block(type, `lower-third-${cut}`)
  .replace(/data-start="0" data-duration="4"/, `data-start="${start}" data-duration="${dur}"`)
  .replace(/data-credit="off"/, `data-credit="${credit}"`)
  .replace(/^<!--.*-->\n/, '');
const slot = (n, take, note, start, dur) =>
  `<div id="SCENE-slot-${n}" class="clip kq-slot" data-start="${start}" data-duration="${dur}" data-track-index="1" data-layout-ignore>
        <div class="kq-rect kq-area"><span>clear typography area [80,110,520,360]</span></div>
        <div class="kq-rect kq-subject"><b>PRESENTER FOOTAGE PENDING</b><span>take ${take} · ${note}</span><span>SHOOT-02 records · SHOOT-04 ingests</span><span>subject [700,80,400,500]</span></div>
      </div>`;
let cueN = 0;
const cues = (list) => list.map(([start, dur, text, entry]) => {
  cueN++;
  return `<p id="SCENE-cue-${cueN}" class="clip kit-sub-cue" data-start="${start}" data-duration="${dur}" data-track-index="${8 + cueN}" data-kit-entry="${entry}" data-var-text="subtitle-text${cueN === 1 ? '' : '-' + cueN}">${esc(text)}</p>`;
}).join('\n      ');

// ---------------------------------------------------------------- scenes (storyboard times; scene-local seconds)
// Each scene: { id, prefix, absStart, duration, world, layers, captions (entries), calls, expect, camera, hostVars }
function scenes(cut) {
  const S = [];
  const add = (s) => { S.push(s); varN = 0; cueN = 0; };
  if (cut === 'hackathon') {
    varN = 0; cueN = 0;
    add({
      id: 'hk-hook', prefix: 'hh-', absStart: 0, duration: 10, camera: true,
      world: [slot(1, 'H1-A', 'medium wide (H-001-H-002)', 0, 4), slot(2, 'H1-B', 'tighter, same eyeline (H-003-H-005)', 4, 6)],
      layers: [
        host('ka', 0, 4, 3, 'footage', 80, 150, 48, [line('ka-l1', 'What if'), line('ka-l2', 'LEARN', 'kit-k-em'), line('ka-l3', 'PROVE', 'kit-k-em')]),
        host('kb', 4, 2, 4, 'footage', 80, 150, 44, [line('kb-l1', 'RECOVER', 'kit-k-em'), line('kb-l2', 'WHEN REALITY'), line('kb-l3', 'CHANGES?')]),
        lowerThird('hackathon', 6, 4),
      ],
      captions: cues([[0, 2, 'What if your workflows', 'H-001'], [2, 2, 'could learn, prove their work,', 'H-002'],
        [4, 2, 'and recover when reality changes?', 'H-003'], [6, 2, "I'm Harikeshav Rameshkumar,", 'H-004'], [8, 2, 'from The Ohio State University.', 'H-005']]),
      calls: `
    kitTypeTypewriter(tl, ["#SCENE-ka-l1"], { at: 0, duration: 0.42, seed: 1 });   /* H-001 "What if" over 420 ms */
    kitTypeLines(tl, ["#SCENE-ka-l2"], { at: 2.0 });                                /* H-002 LEARN (700), 500 ms reveal */
    kitTypeLines(tl, ["#SCENE-ka-l3"], { at: 2.6 });                                /* PROVE at +600 ms */
    kitTypeLines(tl, ["#SCENE-kb-l1"], { at: 4.0 });                                /* H-003 RECOVER rises 12 px / 500 ms */
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 4.0, duration: 0.9, scale: 1.06 }); /* footage crop 1 -> 1.06 */
    kitTypeLowerThirdIn(tl, "#SCENE-lt-card", { at: 6.0, schoolAt: 8.0 });          /* H-004 name slides 20 px; H-005 school fades */`,
      expect: { hook: ['What if', 'LEARN', 'PROVE', 'RECOVER', 'WHEN REALITY', 'CHANGES?'], settle: { 'ka-l1': 0.42, 'ka-l3': 3.1, 'kb-l1': 4.5 },
        lowerThird: { cut: 'hackathon', name: 'Harikeshav Rameshkumar', school: 'The Ohio State University', settled: 8.3 }, bold: ['ka-l2', 'ka-l3', 'kb-l1'] },
    });
    add({
      id: 'hk-intro', prefix: 'hi-', absStart: 10, duration: 12, world: [], layers: [],
      captions: cues([[0, 2, 'I built Oryn for', 'H-006'], [2, 2, 'the IBM AI Builders Challenge,', 'H-007'], [4, 2, 'North America, AI for Business.', 'H-008'],
        [6, 2, 'Oryn turns how people work', 'H-009'], [8, 2, 'into governed agents that can be', 'H-010'], [10, 2, 'tested, supervised, and improved.', 'H-011']]),
      calls: '', expect: {},
    });
    add({
      id: 'hk-stage', prefix: 'hs-', absStart: 22, duration: 4, world: [],
      layers: [
        host('kc', 0, 2, 3, 'stage', 100, 160, 48, [line('kc-l1', 'Clicks complete ≠'), line('kc-l2', 'verified outcome')]),
        host('kd', 2, 2, 4, 'stage', 100, 160, 48, [line('kd-l1', [{ text: 'Business result' }, { id: 'kd-q', cls: 'kit-k-pulse', text: '?', bind: false }])]),
      ],
      captions: cues([[0, 2, 'The standard is not whether an agent clicked.', 'H-012'], [2, 2, 'It is whether the business result is right.', 'H-013']]),
      calls: `
    kitTypeLines(tl, ["#SCENE-kc-l1", "#SCENE-kc-l2"], { at: 0, stagger: 0.09 });  /* H-012 stacked statement */
    kitTypeTypewriter(tl, ["#SCENE-kd-l1"], { at: 2.0, cps: 30, seed: 13 });        /* H-013 at 30 chars/s */
    kitTypePulse(tl, "#SCENE-kd-q", { at: 2.6 });                                   /* question mark 1 -> 1.08 -> 1 */`,
      expect: { stage: ['Clicks complete ≠', 'verified outcome', 'Business result?'], settle: { 'kc-l2': 0.59, 'kd-l1': 2.54 } },
    });
    add({
      id: 'qa-credit', prefix: 'qc-', absStart: 30, duration: 4, qaOnly: true,
      world: [slot(1, 'H1-B', 'QA-only placement, not a storyboard time', 0, 4)],
      layers: [lowerThird('hackathon', 0, 2, 'on'), lowerThird('hackathon', 2, 2, 'off').replaceAll('SCENE-lt', 'SCENE-ltr')],
      captions: '',
      calls: `
    kitTypeLowerThirdIn(tl, "#SCENE-lt-card", { at: 0, schoolAt: 0.4, creditAt: 0.8 }); /* variant: name, school, exact credit */
    kitTypeLowerThirdIn(tl, "#SCENE-ltr-card", { at: 2.0, schoolAt: 2.0, reduced: true }); /* reduced motion: final card at once */`,
      expect: { lowerThird: { cut: 'hackathon', name: 'Harikeshav Rameshkumar', school: 'The Ohio State University', credit: 'IBM AI Builders Challenge, North America · AI for Business', settled: 1.1 } },
    });
    add({
      id: 'hk-close', prefix: 'hc-', absStart: 169, duration: 11,
      world: [slot(1, 'H5-A', 'close, matches hook light (H-144-H-147)', 0, 4)],
      layers: [host('ke', 1, 3, 3, 'footage', 80, 160, 44, [line('ke-l1', 'OPERATIONAL'), line('ke-l2', 'KNOWLEDGE'), line('ke-l3', 'CAN IMPROVE', 'kit-k-em'), line('ke-l4', 'HUMAN CONTROL')])],
      captions: cues([[0, 1, "I'm building Oryn", 'H-144'], [1, 1, 'so operational knowledge', 'H-145'], [2, 1, 'can improve without', 'H-146'],
        [3, 1, 'surrendering human control.', 'H-147'], [4, 1, 'Explore the project', 'H-148'], [5, 1, 'on GitHub.', 'H-149']]),
      calls: `
    kitTypeTypewriter(tl, ["#SCENE-ke-l1", "#SCENE-ke-l2"], { at: 1.0, duration: 0.7, seed: 145 }); /* H-145 types over 700 ms */
    kitTypeLines(tl, ["#SCENE-ke-l3"], { at: 2.0 });                                  /* H-146 CAN IMPROVE (700) enters 500 ms */
    kitTypeTypewriter(tl, ["#SCENE-ke-l4"], { at: 3.0, duration: 0.45, seed: 147 });  /* H-147 reveals 450 ms; hold */`,
      expect: { hook: ['OPERATIONAL', 'KNOWLEDGE', 'CAN IMPROVE', 'HUMAN CONTROL'], settle: { 'ke-l2': 1.7, 'ke-l3': 2.5, 'ke-l4': 3.45 }, bold: ['ke-l3'] },
    });
  } else {
    varN = 0; cueN = 0;
    add({
      id: 'lk-hook', prefix: 'lh-', absStart: 0, duration: 10.5, camera: true,
      world: [slot(1, 'L1-A', 'medium (L-001-L-002)', 0, 2), slot(2, 'L1-B', 'tighter, same eyeline (L-003-L-007)', 2, 6.5)],
      layers: [
        host('k1', 0, 2, 3, 'footage', 85, 150, 48, [line('k1-l1', 'What if'), line('k1-l2', ['your ', { id: 'k1-w', text: 'workflows' }])]),
        host('k2', 2, 2, 4, 'footage', 85, 150, 48, [line('k2-l1', ['could ', { id: 'k2-w', text: 'learn' }]), line('k2-l2', 'from your people,')]),
        host('k3', 4, 1, 5, 'footage', 85, 150, 48, [line('k3-l1', [{ id: 'k3-w', text: 'prove' }, ' their']), line('k3-l2', 'results,')]),
        host('k4', 5, 3.5, 6, 'footage', 85, 150, 48, [line('k4-l1', 'recover'), line('k4-l2', [{ text: 'from change' }, { id: 'k4-q', cls: 'kit-k-pulse', text: '?', bind: false }])]),
        lowerThird('launch', 3, 4.3),
      ],
      captions: cues([[0, 1, 'What if', 'L-001'], [1, 1, 'your workflows', 'L-002'], [2, 1, 'could learn', 'L-003'], [3, 1, 'from your people,', 'L-004'],
        [4, 1, 'prove their results,', 'L-005'], [5, 2, 'and recover from change?', 'L-006'], [10, 0.5, 'Work', 'L-009']]),
      calls: `
    kitTypeTypewriter(tl, ["#SCENE-k1-l1"], { at: 0, duration: 0.6, seed: 1 });     /* L-001 "What if" over 600 ms */
    kitTypeTypewriter(tl, ["#SCENE-k1-l2"], { at: 1.0, duration: 0.85, seed: 2 });  /* L-002 "your workflows" over 850 ms */
    kitTypeWeight(tl, "#SCENE-k1-w", { at: 1.7 });                                 /* workflows 400 -> 700 */
    kitTypeTypewriter(tl, ["#SCENE-k2-l1"], { at: 2.0, duration: 0.65, seed: 3 });  /* L-003 "could learn" 650 ms */
    kitTypeWeight(tl, "#SCENE-k2-w", { at: 2.65 });                                /* learn 700 */
    kitTypeLines(tl, ["#SCENE-k2-l2"], { at: 3.0, dx: -20, dy: 0 });               /* L-004 "from your people," slides in 500 ms */
    kitTypeLowerThirdIn(tl, "#SCENE-lt-card", { at: 3.0, schoolAt: 3.2 });         /* L-004 lower-third + affiliation 300 ms */
    kitTypeTypewriter(tl, ["#SCENE-k3-l1", "#SCENE-k3-l2"], { at: 4.0, cps: 30, seed: 5 }); /* L-005 at 30 chars/s */
    kitTypeWeight(tl, "#SCENE-k3-w", { at: 4.17 });                                /* prove 400 -> 700 in 150 ms */
    kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 4.0, scale: 1.06, reduced: true }); /* L-005 hard cut, closer crop */
    kitTypeLines(tl, ["#SCENE-k4-l1"], { at: 5.0 });                               /* L-006 recover first */
    kitTypeLines(tl, ["#SCENE-k4-l2"], { at: 5.2 });                               /* then from change? (700 ms in all) */
    kitTypeLowerThirdOut(tl, "#SCENE-lt-card", { at: 7.0 });                       /* L-007 lower-third clears */
    kitTypePulse(tl, "#SCENE-k4-q", { at: 7.0 });                                  /* L-007 ? 1.0 -> 1.08 -> 1.0, 500 ms */`,
      expect: { hook: ['What if', 'your workflows', 'could learn', 'from your people,', 'prove their', 'results,', 'recover', 'from change?'],
        settle: { 'k1-l2': 1.85, 'k2-l2': 3.5, 'k3-l2': 4.67, 'k4-l2': 5.7 },
        lowerThird: { cut: 'launch', name: 'Harikeshav Rameshkumar', school: 'The Ohio State University', settled: 3.5 }, bold: ['k1-w', 'k2-w', 'k3-w'] },
    });
    add({
      id: 'qa-variants', prefix: 'qv-', absStart: 60, duration: 10, qaOnly: true, world: [],
      hostVars: { 'kinetic-text-8': 'UNKNOWN ≠ COMPLETE' },
      layers: [
        host('ks', 0, 5, 3, 'stage', 100, 120, 48, [
          `<div class="kit-k-row">${line('ks-l1', 'UNKNOWN ≠ COMPLETE')}<p class="kit-k-line kit-k-from" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p></div>`,
          ...['*********|BANK ACCT', '******|TAX ID', '****|CARD'].map((p, i) => {
            const [to, from] = p.split('|');
            return `<div class="kit-k-row"><p id="SCENE-ks-m${i + 1}" class="kit-k-line" data-var-text="${v()}" data-kit-from="${from}">${to}</p><p class="kit-k-line kit-k-from" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p></div>`;
          })]),
        host('kr', 5, 5, 4, 'stage', 100, 120, 48, [
          line('kr-l1', 'Clicks complete ≠'),
          line('kr-l2', ['STOPPING CAN BE ', { id: 'kr-w', text: 'CORRECT' }]),
          `<div class="kit-k-row"><p id="SCENE-kr-m1" class="kit-k-line" data-var-text="${v()}" data-kit-from="BANK ACCT">*********</p><p class="kit-k-line kit-k-from" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p><p class="kit-k-line kit-k-noise" aria-hidden="true"></p></div>`,
          line('kr-l4', 'STOPPING CAN BE CORRECT')]),
      ],
      captions: '',
      calls: `
    kitTypeScramble(tl, "#SCENE-ks-l1", { at: 0.5, cps: 30, seed: 121 });          /* STG-05 seeded scramble, 18 chars at 30/s */
    kitTypeScramble(tl, "#SCENE-ks-m1", { at: 2.0, cps: 30, seed: 41 });           /* P1 mask test: BANK ACCT -> ********* (300 ms) */
    kitTypeScramble(tl, "#SCENE-ks-m2", { at: 2.6, cps: 30, seed: 42 });           /* TAX ID -> ****** */
    kitTypeScramble(tl, "#SCENE-ks-m3", { at: 3.2, cps: 30, seed: 43 });           /* CARD -> **** */
    kitTypeTypewriter(tl, ["#SCENE-kr-l1"], { at: 5.5, reduced: true });             /* reduced motion: whole phrase at once */
    kitTypeWeight(tl, "#SCENE-kr-w", { at: 5.5, reduced: true });                  /* reduced: 700 at once */
    kitTypeScramble(tl, "#SCENE-kr-m1", { at: 5.5, reduced: true });               /* reduced: label -> asterisks, no scramble */
    kitTypeTypewriter(tl, ["#SCENE-kr-l4"], { at: 6.0, cps: 30, seed: 9 });        /* variable override: host value replaces markup */`,
      expect: { scramble: ['ks-l1', 'ks-m1', 'ks-m2', 'ks-m3'], reduced: { at: 5.5, lines: ['kr-l1', 'kr-l2', 'kr-m1'], bold: 'kr-w' },
        override: { id: 'kr-l4', text: 'UNKNOWN ≠ COMPLETE' }, stage: ['UNKNOWN ≠ COMPLETE', '*********', '******', '****', 'Clicks complete ≠', 'STOPPING CAN BE CORRECT'] },
    });
    add({
      id: 'lk-stop', prefix: 'ls-', absStart: 96, duration: 1, world: [],
      layers: [host('kf', 0, 1, 3, 'stage', 100, 160, 48, [line('kf-l1', 'STOPPING CAN BE'), line('kf-l2', [{ id: 'kf-w', text: 'CORRECT' }])])],
      captions: cues([[0, 1, 'is a pass.', 'L-099']]),
      calls: `
    kitTypeWeight(tl, "#SCENE-kf-w", { at: 0 });                                   /* L-099 CORRECT 400 -> 700 over 150 ms */`,
      expect: { stage: ['STOPPING CAN BE', 'CORRECT'], bold: ['kf-w'], boldAt: 0.2 },
    });
    add({
      id: 'lk-unknown', prefix: 'lu-', absStart: 118, duration: 1, world: [],
      layers: [host('kg', 0, 1, 3, 'stage', 100, 160, 48, [line('kg-l1', [{ id: 'kg-w', text: 'UNKNOWN' }, ' ≠ COMPLETE'])])],
      captions: cues([[0, 1, 'never blindly resubmitted.', 'L-121']]),
      calls: `
    kitTypeWeight(tl, "#SCENE-kg-w", { at: 0 });                                   /* L-121 UNKNOWN 400 -> 700 in 150 ms */`,
      expect: { stage: ['UNKNOWN ≠ COMPLETE'], bold: ['kg-w'], boldAt: 0.2 },
    });
    add({
      id: 'lk-close', prefix: 'lc-', absStart: 164, duration: 16,
      world: [slot(1, 'L12-A', 'medium-wide close, matches hook light (L-167-L-170)', 0, 8)],
      layers: [
        host('k5', 0, 4.2, 3, 'footage', 85, 202, 48, [line('k5-l1', 'workflows'), line('k5-l2', 'that learn')]),
        host('k6', 2, 2.2, 4, 'footage', 85, 254, 48, [line('k6-l1', ['agents that ', { id: 'k6-w', text: 'prove', cls: 'kit-k-em' }])]),
        host('k7', 4, 2.2, 5, 'footage', 85, 150, 48, [line('k7-l1', 'operations'), line('k7-l2', ['that ', { id: 'k7-w', text: 'recover' }])]),
      ],
      captions: cues([[0, 2, 'Build workflows that learn,', 'L-167'], [2, 2, 'agents that prove,', 'L-168'], [4, 2, 'and operations that recover.', 'L-169'], [6, 2, 'This is Oryn.', 'L-170']]),
      calls: `
    kitTypeTypewriter(tl, ["#SCENE-k5-l1", "#SCENE-k5-l2"], { at: 0, duration: 0.9, seed: 167 }); /* L-167 types over 900 ms */
    kitTypeShift(tl, ["#SCENE-k5-l1", "#SCENE-k5-l2"], { at: 2.0, dy: -52, duration: 0.4 }); /* L-168 first line shifts upward */
    kitTypeLines(tl, ["#SCENE-k6-l1"], { at: 2.3, duration: 0.7 });                 /* then "agents that prove" enters 700 ms (no overlap) */
    kitTypeOut(tl, ["#SCENE-k5-l1", "#SCENE-k5-l2", "#SCENE-k6-l1"], { at: 4.0 });   /* clear first (no crossfade) */
    kitTypeLines(tl, ["#SCENE-k7-l1", "#SCENE-k7-l2"], { at: 4.15, stagger: 0.09 }); /* L-169 */
    kitTypeWeight(tl, "#SCENE-k7-w", { at: 4.15, duration: 0.7 });                 /* 700 ms weight swap on recover */
    kitTypeOut(tl, ["#SCENE-k7-l1", "#SCENE-k7-l2"], { at: 6.0 });                  /* L-170 type fades 150 ms */`,
      expect: { hook: ['workflows', 'that learn', 'agents that prove', 'operations', 'that recover'], settle: { 'k5-l2': 0.9, 'k6-l1': 3.0, 'k7-l2': 4.8 }, bold: ['k6-w', 'k7-w'], boldAt: 4.9 },
    });
  }
  return S;
}

const HARNESS_STYLE = `
    /* Harness-only presenter slot: no footage exists yet. Flat bright-room tone for contrast, dashed framing, labels. */
    .kq-slot { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; background: #E4E2DC; }
    .kq-rect { position: absolute; box-sizing: border-box; border: 2px dashed #6E6E68; display: flex; flex-direction: column; justify-content: center;
      align-items: center; gap: 6px; font-family: "IBM Plex Mono", monospace; font-weight: 500; font-size: 13px; line-height: 18px; color: #3A3A36; text-align: center; }
    .kq-rect b { font-weight: 700; }
    .kq-subject { left: 700px; top: 80px; width: 400px; height: 500px; }
    .kq-area { left: 80px; top: 110px; width: 520px; height: 360px; border-width: 1px; justify-content: flex-end; align-items: flex-start; padding: 8px; color: #55554F; }`;

function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    const def = m[2].replace(/&lt;/g, '<').replace(/&amp;/g, '&');
    if (!out.has(m[1])) out.set(m[1], def);
  }
  return [...out].map(([id, def]) => ({ id, type: 'string', label: id.replace(/-/g, ' '), default: def }));
}

function sceneFile(s) {
  const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="type-qa">
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
      ${s.world.join('\n      ')}
    </div>
    ${s.layers.join('\n    ')}
    <div id="SCENE-captions" class="kit-sub" data-layout-allow-caption-zone>
      ${s.captions}
    </div>
  </div>`;
  const vars = collectVars(body);
  const qa = { id: s.id, prefix: s.prefix, absStart: s.absStart, duration: s.duration, qaOnly: !!s.qaOnly, expect: s.expect, hostVars: s.hostVars || null };
  const file = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(type, 'style'))}
${HARNESS_STYLE}
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${s.camera ? camera : ''}
${scriptBody(block(type, 'script'))}
    var tl = gsap.timeline({ paused: true });
    var KIT_SUB_SIZES = kitSubtitleFit("#SCENE-captions");${s.calls}
    /* Harness-only QA handle (scene scripts run in their own scope). Film scenes must not copy it. */
    window.__kitTypeHarness = window.__kitTypeHarness || {};
    window.__kitTypeHarness["${s.id}"] = Object.assign(${JSON.stringify(qa)}, { subSizes: KIT_SUB_SIZES, fit: kitSubtitleFit, frame: KIT_TYPE_FRAME });
    window.__timelines["${s.id}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', s.prefix);
  for (const m of file.matchAll(/data-(start|duration)="([^"]+)"/g)) {
    if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`${s.id}: data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
  }
  const banned = file.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(/g);
  if (banned) throw new Error(`${s.id}: banned API ${banned[0]}`);
  return file;
}

function build(cut) {
  const list = scenes(cut);
  const out = join(KIT, 'work', `harness-type-${cut}`);
  mkdirSync(join(out, 'compositions'), { recursive: true });
  mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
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
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-type-${cut}`, name: `kit-type-${cut}` }, null, 2) + '\n');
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
  console.error(`build-type-harness: ${err.message}`);
  process.exit(1);
}
