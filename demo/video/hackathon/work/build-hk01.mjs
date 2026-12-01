// HK-01 scene builder: writes compositions/hk-h1-intro.html (H-001-H-013, host 0/26, scene-local 0-26 = film 0-26).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage, camera.js, type, identity and
// transitions.js, replaces the SCENE- prefix with hk-h1-intro-, and appends every helper call to ONE paused timeline.
//   0 - 10 s   the owner's real take (assets/footage/hk-hook.mov, own sound) under an untimed camera wrapper; hook type,
//              presenter lower-third. Words and the lower-third are timed to speech onsets measured from the audio.
//   10 - 26 s  stage layers (bone dot grid): orbit -> open-ring wordmark, five chips, `Governed agent`, `Test`,
//              `Supervise`, `Improve`, `Clicks complete` vs `Business result?`, then the H-013 -> H-014 zoom-through into
//              the real first frame of hk-h2-problem (crossing transitions live in the outgoing scene, KIT-05f D8).
//   node work/build-hk01.mjs            (run from demo/video/hackathon/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h1-intro';
const P = `${ID}-`;
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1].replace(/^<!--[\s\S]*?-->\n/, '');
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
const r3 = (n) => Math.round(n * 1000) / 1000;

const stage = read('assets/kit/snippets/stage.html');
const type = read('assets/kit/snippets/type.html');
const identity = read('assets/kit/snippets/identity.html');
const fonts = read('assets/kit/snippets/fonts.css');
const camera = read('assets/kit/snippets/camera.js');
const transitions = read('assets/kit/snippets/transitions.js');

// ------------------------------------------------------------------ 30 fps grid
const F = (n) => +(n / 30).toFixed(4);            // frame number -> seconds written to 4 decimals (kit helpers snap to the frame)
const onGrid = (v) => Math.abs(v * 30 - Math.round(v * 30)) <= 0.01;

// ------------------------------------------------------------------ MEASURED SPEECH ONSETS (hk-hook.mov audio, 5 ms RMS envelope)
// work/hk01-src/ holds the reference frames; the envelope was read at 10 ms and 5 ms hops (see work/HK-01-notes.md).
// The ASR word times are uniform and unreliable (SHOOT-04), so every on-screen word is placed from these.
const SPEECH = {
  what: 0.5,        // "What"      energy 0.45 s -45 dB -> 0.50 s -17 dB; the first word
  learn: 1.967,     // "learn"     dip 1.82 s (could) / 1.95 s then the stressed vowel 2.00-2.05 s; ends 2.40 s
  prove: 2.8,       // "prove"     2.77 s -64 dB floor -> 2.85 s -14 dB; ends 3.55 s
  recover: 4.733,   // "recover"   "and" 4.62-4.74 s (syllable pacing 0.12 s, minima 4.84/4.93 s); phrase gap 4.51-4.62 s
  when: 5.133,      // "when"      minimum 5.125 s between "recover" and "reality"
  changes: 5.7,     // "changes?"  minimum 5.65-5.80 s; decays to the floor at 6.0 s
  name: 6.333,      // "I'm"       6.10-6.30 s is a -47..-54 dB lead-in (breath); speech energy -22 dB at 6.35 s
  school: 8.1,      // "from"      8.00-8.05 s -44 dB gap, 8.10 s -25 dB, 8.15 s -19 dB
};
const CUT_TIGHT = 4.5;                               // the pause 4.51-4.62 s: wide -> tight is a hard step at 4.5 s (frame 135)

// ------------------------------------------------------------------ presenter camera (untimed wrapper; authored 1280x720 px)
// The 4K take is centred: eyes about (632, 264) in 1280x720 source space (measured on frames 3.5 s and 7.0 s).
// WIDE is 1.5x on a crop window at x53 (excludes the outlet at x>1062 and the whiteboard edge) and y88 (keeps ~10 px of
// headroom; the prompt's y137 clips the hair by 63 px and puts the eyes at y190, work/HK-01-deviations.md D1).
const EYES = [632, 264];
const WIDE = { s: 1.5, cx: 53, cy: 88 };
const wideX = -WIDE.cx * WIDE.s, wideY = -WIDE.cy * WIDE.s;
const TIGHT = { s: 1.8, eye: [900, 250] };           // TIGHT 1.8x about the eyes; H-003's 1.00 -> 1.06 push multiplies it on top
const PUSH = 1.06;
const poseAbout = (s) => ({ x: r3(TIGHT.eye[0] - EYES[0] * s), y: r3(TIGHT.eye[1] - EYES[1] * s), scale: s });
const T0 = poseAbout(TIGHT.s), T1 = poseAbout(r3(TIGHT.s * PUSH));
if (T1.scale > 2.0 || T0.scale < 1.8) throw new Error('TIGHT must stay within 1.8-2.0x');
const win = (p) => [-p.x / p.scale, -p.y / p.scale, 1280 / p.scale, 720 / p.scale];     // source window shown, 1280x720 space
const WIDE_POSE = { x: wideX, y: wideY, scale: WIDE.s };
for (const [n, p] of [['WIDE', WIDE_POSE], ['TIGHT0', T0], ['TIGHT1', T1]]) {
  const [x, y, w, h] = win(p);
  if (x < 0 || y < 0 || x + w > 1280 || y + h > 720) throw new Error(`${n} shows source outside the frame: ${[x, y, w, h].map(r3)}`);
  if (x + w > 1062) throw new Error(`${n} includes the wall outlet (source x 1062-1098)`);
}
const PUSH_END = F(190);                              // 6.3333: H-003's push ends as the name begins; then the pose holds

// ------------------------------------------------------------------ wordmark and O geometry (font-independent: start-aligned)
// Row width of `Oryn` at 80 px = 0.76 em O cell + (0.396 + 0.616 + 0.616 - 3 x 0.04) em = 2.268 em = 181.4 px (Space Grotesk Bold
// advances 1000/1000-unit metrics, kit letter-spacing -0.04em; the real width is measured in QA and checked against WM_W).
const WM_W = 181.44;
const WMX = 640 - WM_W / 2;                           // row left = O cell left
const O_CX = WMX + 0.38 * 80, O_CY = 330;             // O svg 0.72 em wide at left 0.02 em: centre 0.38 em from the row start
const O_HOLE = 40;                                    // inner diameter of the open ring (r 24.4 - half of the 8.8 px stroke)

// ------------------------------------------------------------------ markup helpers
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const MARKS = '<span class="kit-marks kit-marks--free" style="--kit-x:48px; --kit-y:40px; --kit-w:1184px; --kit-h:640px;" aria-hidden="true" data-layout-ignore data-layout-allow-overflow><i class="h tl-h"></i><i class="v tl-v"></i><i class="h tr-h"></i><i class="v tr-v"></i><i class="h bl-h"></i><i class="v bl-v"></i><i class="h br-h"></i><i class="v br-v"></i></span>';
const layer = (lid, inner) => `<div id="SCENE-${lid}" class="hk1-layer" data-layout-allow-overlap data-layout-allow-overflow>${inner}</div>`;
const group = (gid, inner) => `<div id="SCENE-${gid}" class="hk1-group" data-layout-allow-overlap>${inner}</div>`;
const card = (cid, x, y, w, h, cls, inner) => `<div id="SCENE-${cid}" class="kit-card ${cls}" style="--kit-x:${x}px; --kit-y:${y}px; --kit-w:${w}px; --kit-h:${h}px;" data-layout-allow-overlap>${inner}</div>`;
const id = (name, edit = (s) => s) => edit(block(identity, name));
const chipsB = () => id('chips', (s) => s.replaceAll('SCENE-chip-', 'SCENE-chipb-'));
const CHIPS = (p = 'chip') => JSON.stringify([1, 2, 3, 4, 5].map((n) => `#SCENE-${p}-${n}`));
// H-010 destination, verbatim from the transitions.js header (the only kit markup for `Governed agent`).
const GA = (() => {
  const lines = transitions.match(/^\/\*[\s\S]*?\*\//)[0].split('\n');
  const a = lines.findIndex((l) => l.includes('<div id="SCENE-ga"')), b = lines.findIndex((l) => l.includes('<i id="SCENE-ga-node"'));
  if (a < 0 || b < 0) throw new Error('Governed agent markup not found in transitions.js');
  return lines.slice(a, b + 2).map((l) => l.trim()).join(' ').replace(/\s+/g, ' ').replace(/> </g, '><');
})();

// ---- 0-10 s: presenter under the camera wrapper (the <video> is the timed clip; the wrapper is untimed)
const PRESENTER = `<div id="SCENE-cam" class="hk1-cam" data-layout-allow-overflow>${block(type, 'presenter')
  .replace('src="assets/footage/TAKE.mp4" data-kit-take="TAKE"', 'data-var-src="presenter-hook" src="assets/footage/hk-hook.mov" data-kit-take="hk-hook"')}</div>`;

// ---- 10-26 s: stage layers
const WM = id('wordmark', (s) => s.replace('class="kit-wm" style="--kit-wm-cx:640px; --kit-wm-cy:330px;"', `class="kit-wm" data-align="start" style="--kit-wm-x:${r3(WMX)}px; --kit-wm-cy:${O_CY}px;"`));
if (!WM.includes('data-align="start"')) throw new Error('wordmark start alignment not applied');
const LAYER_A = layer('tr-a', GRID + MARKS + id('orbit') + WM + id('credit') + id('chips'));
const SC = (n, x, label) => card(`sc-${n}`, x, 280, 284, 150, 'hk1-sc', `<p data-var-text="agent-step-${n}">${label}</p>`);
const G10 = group('gaw', GA);
const G11 = group('g11', SC(1, 190, 'Test') + SC(2, 498, 'Supervise') + SC(3, 806, 'Improve'));
const CHECK = '<svg id="SCENE-cl-check" class="hk1-check" viewBox="0 0 80 80" aria-hidden="true" focusable="false"><path id="SCENE-cl-path" d="M10 42 L31 63 L70 14" pathLength="100" fill="none" stroke="#0A0A0A" stroke-width="10" stroke-linecap="butt" stroke-linejoin="miter" stroke-dasharray="100" stroke-dashoffset="100"/></svg>';
const G12 = group('g12',
  card('cl', 150, 250, 420, 170, 'hk1-cl', `${CHECK}<p class="hk1-cl-t" data-var-text="kinetic-text-7">Clicks complete</p>`)
  + group('evg', `<p id="SCENE-neq" class="hk1-neq" data-var-text="kinetic-text-8">≠</p><div id="SCENE-ev" class="hk1-ev"><p class="hk1-ev-t" data-var-text="kinetic-text-9">verified outcome</p></div>`));
const G13 = group('g13', card('bz', 460, 270, 360, 140, 'hk1-bz', `<p class="hk1-bz-t"><span data-var-text="kinetic-text-10">Business result</span><span class="hk1-q">?</span></p>`));
const LAYER_B = layer('tr-b', GRID + MARKS + chipsB() + G10 + G11 + G12 + G13);
const LAYER_C = layer('tr-c', GRID + `<img id="SCENE-next" class="clip hk1-still" data-start="25.4" data-duration="0.6" data-track-index="8" src="assets/clips/hackathon/hk-h2-problem-f0.png" alt="" style="left:0px; top:0px; width:1280px; height:720px;">`);
const MAIN = `<div id="SCENE-main" class="clip hk1-main" data-start="10" data-duration="16" data-track-index="2" style="left:0px; top:0px; width:1280px; height:720px;">${LAYER_A}${LAYER_B}${LAYER_C}</div>`;

// ---- type over the presenter (siblings of the world: camera moves never touch them)
const KIN = (kid, start, dur, x, y, size, lh, lines) =>
  `<div id="SCENE-${kid}" class="clip kit-k-host" data-start="${start}" data-duration="${dur}" data-track-index="${kid === 'k1' ? 3 : kid === 'k2' ? 4 : 5}">\n    <div class="kit-k" data-tone="footage" style="--kit-x:${x}px; --kit-y:${y}px; --kit-k-size:${size}px; --kit-k-lh:${lh}px;">\n${lines.join('\n')}\n    </div>\n  </div>`;
const LINE = (lid, key, text, em = false) => `      <p id="SCENE-${lid}" class="kit-k-line${em ? ' kit-k-em' : ''}" data-var-text="${key}">${text}</p>`;
const K1 = KIN('k1', F(15), F(120), 80, 150, 48, 52, [LINE('k1-l1', 'kinetic-text', 'What if')]);                         // 0.5-4.5
const K2 = KIN('k2', F(59), F(76), 80, 214, 56, 60, [LINE('k2-l1', 'kinetic-text-2', 'LEARN', true), LINE('k2-l2', 'kinetic-text-3', 'PROVE', true)]);   // 1.967-4.5
const K3 = KIN('k3', F(142), F(101), 80, 150, 44, 48, [LINE('k3-l1', 'kinetic-text-4', 'RECOVER', true), LINE('k3-l2', 'kinetic-text-5', 'WHEN REALITY'), LINE('k3-l3', 'kinetic-text-6', 'CHANGES?')]); // 4.733-8.1
const LT = block(type, 'lower-third-hackathon').replace('data-start="0" data-duration="4" data-track-index="4"', `data-start="${F(190)}" data-duration="${F(110)}" data-track-index="6"`);
if (!LT.includes(`data-start="${F(190)}"`)) throw new Error('lower-third timing not applied');

const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="hk-h1-intro">
    <div id="SCENE-world" class="kit-world">
      ${PRESENTER}
      ${MAIN}
    </div>
  ${K1}
  ${K2}
  ${K3}
  ${LT}
  </div>`;

// ------------------------------------------------------------------ timeline (scene-local seconds = film seconds)
const S = { learn: F(59), prove: F(84), rec: F(142), when: F(154), chg: F(171), name: F(190), school: F(243) };
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var W = "#SCENE-world";

    /* ---- 0-10 s presenter camera: an untimed wrapper, never the clip. WIDE 1.5x, hard step to TIGHT 1.8x on the pause at
       4.5 s (frame 135), H-003's slow 1.00 -> 1.06 push on top of TIGHT (about the eyes, so x, y and scale stay linear),
       then the pose holds to the 10.0 s cut. */
    tl.fromTo("#SCENE-cam", { x: ${wideX}, y: ${wideY}, scale: ${WIDE.s}, transformOrigin: "0px 0px" },
      { x: ${wideX}, y: ${wideY}, scale: ${WIDE.s}, transformOrigin: "0px 0px", duration: ${CUT_TIGHT}, ease: "none", immediateRender: true }, 0);
    tl.fromTo("#SCENE-cam", { x: ${T0.x}, y: ${T0.y}, scale: ${T0.scale}, transformOrigin: "0px 0px" },
      { x: ${T1.x}, y: ${T1.y}, scale: ${T1.scale}, transformOrigin: "0px 0px", duration: ${r3(PUSH_END - CUT_TIGHT)}, ease: "power1.inOut", immediateRender: false }, ${CUT_TIGHT});

    /* ---- H-001 (0.5 s, the first word): "What if" types over 420 ms (13 frames) on its backing. */
    kitTypeTypewriter(tl, ["#SCENE-k1-l1"], { at: ${SPEECH.what}, duration: ${F(13)}, seed: 1 });
    /* ---- H-002: LEARN on "learn" (1.967 s), PROVE on "prove" (2.8 s), 500 ms reveals. */
    kitTypeLines(tl, ["#SCENE-k2-l1"], { at: ${S.learn}, duration: 0.5, dy: 12 });
    kitTypeLines(tl, ["#SCENE-k2-l2"], { at: ${S.prove}, duration: 0.5, dy: 12 });
    /* ---- H-003: the three-line question on "recover" / "when" / "changes", RECOVER (700) rises 12 px over 500 ms. */
    kitTypeLines(tl, ["#SCENE-k3-l1"], { at: ${S.rec}, duration: 0.5, dy: 12 });
    kitTypeLines(tl, ["#SCENE-k3-l2"], { at: ${S.when}, duration: 0.5, dy: 12 });
    kitTypeLines(tl, ["#SCENE-k3-l3"], { at: ${S.chg}, duration: 0.5, dy: 12 });
    kitTypeOut(tl, ["#SCENE-k3-l1", "#SCENE-k3-l2", "#SCENE-k3-l3"], { at: ${F(237)}, duration: 0.15 });
    /* ---- H-004 / H-005: lower-third name on "I'm" (6.333 s, 500 ms slide), school on "from" (8.1 s, 300 ms fade); hard cut at 10.0 s. */
    kitTypeLowerThirdIn(tl, "#SCENE-lt-card", { at: ${S.name}, schoolAt: ${S.school} });

    /* ---- H-006 (10 s): hard cut to the bone grid; rings .65 -> 1 over 700 ms, 60 ms stagger, node clockwise. The assembly
       starts one frame early (299 / 30) inside the hidden layer so the cut frame at 10.0 already carries the first ring
       (HK-polish: no single empty-bone frame after the cut from the presenter); it settles one frame sooner. */
    kitOrbitAssemble(tl, "#SCENE-orbit", { at: 299 / 30, nodeFrom: 150, nodeTo: 240 });
    /* ---- H-007 (11 s, VO-05: the narration says "the IBM AI Builders Challenge" from 11.07, a full second ahead of the storyboard's
       12.0): orbit resolves into the open-ring O (morph below); letters 12 px inward over 650 ms; the ring stays open; the
       challenge credit fades in as "AI Builders" is spoken (11.6). */
    kitWordmarkIn(tl, "#SCENE-wm", { at: 11.2, distance: 12, duration: 0.65 });
    kitIdFade(tl, ["#SCENE-credit-1"], { at: 11.6, duration: 0.4 });
    /* ---- H-008 (14 s): AI for Business 500 ms; camera 1.00 -> 1.04 (camera.js, the world wrapper). */
    kitIdFade(tl, ["#SCENE-credit-2"], { at: 14, duration: 0.5 });
    var cam8 = kitCameraToAnchor(tl, W, KIT_CAMERA_FULL, { at: 14, duration: 1.1, scale: 1.04 });
    kitIdFade(tl, ["#SCENE-credit-1", "#SCENE-credit-2"], { at: 15.8, from: 1, to: 0, duration: 0.2 });
    /* ---- H-009 (16 s): five chips inward 40 px, 600 ms each, 70 ms stagger; the 400 ms zoom through the mark is below. */
    kitChipsIn(tl, ${CHIPS()}, { at: 16, distance: 40, duration: 0.6, stagger: 0.07 });
    /* ---- H-010 (18 s): chips converge 700 ms into the Governed agent card (morph below); test grid and idle node with the card. */
    kitChipsConverge(tl, ${CHIPS('chipb')}, { at: 18, duration: 0.7 });
    kitIdFade(tl, ["#SCENE-ga-grid", "#SCENE-ga-node"], { at: 18.5, duration: 0.2 });
    var cam10 = kitCameraToAnchor(tl, W, KIT_CAMERA_FULL, { at: 19, duration: 0.6, scale: 1 });
    kitIdFade(tl, ["#SCENE-gaw"], { at: 20, from: 1, to: 0, duration: 0.15 });
    /* ---- H-011 (20 s; VO-05 checked an earlier start: "tested" is spoken at 19.12, but the card label is in place from 19.17 and the
       2-word reading floor leaves only 0.2 s, so H-011 stays): Test / Supervise / Improve expand from their centres, 500 ms, 90 ms stagger. */
    kitIdFade(tl, ["#SCENE-g11"], { at: 0, from: 0, to: 0, duration: 0 });
    kitIdFade(tl, ["#SCENE-g11"], { at: 20, from: 0, to: 1, duration: 0 });
    ["#SCENE-sc-1", "#SCENE-sc-2", "#SCENE-sc-3"].forEach(function (c, i) {
      tl.fromTo(c, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out", immediateRender: true }, 20 + i * 0.09);
    });
    kitIdFade(tl, ["#SCENE-g11"], { at: 22, from: 1, to: 0, duration: 0 });
    /* ---- H-012 (22 s, hard cut): the check draws over 450 ms beside "Clicks complete"; the empty evidence frame (with the
       inequality and its label) appears 300 ms later. The check belongs to the click, never to the business result. */
    kitIdFade(tl, ["#SCENE-g12"], { at: 0, from: 0, to: 0, duration: 0 });
    kitIdFade(tl, ["#SCENE-g12"], { at: 22, from: 0, to: 1, duration: 0 });
    tl.fromTo("#SCENE-cl-path", { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.out", immediateRender: true }, 22);
    kitIdFade(tl, ["#SCENE-evg"], { at: 22.3, duration: 0.2 });
    /* ---- H-013 (24 s): the right frame becomes the Business result? card, .9 -> 1 over 600 ms; no check, no cyan. The
       outgoing panel clears in 3 frames (24.0-24.1) and the card starts on the next frame, so the two never overlap. */
    kitIdFade(tl, ["#SCENE-g12"], { at: 24, from: 1, to: 0, duration: 0.1 });
    kitIdFade(tl, ["#SCENE-g13"], { at: 0, from: 0, to: 0, duration: 0 });
    kitIdFade(tl, ["#SCENE-g13"], { at: 24.1, duration: 0.2 });
    tl.fromTo("#SCENE-bz", { scale: 0.9 }, { scale: 1, duration: 0.6, ease: "expo.out", immediateRender: true }, 24.1);

    /* ---- kit transitions, after every helper that animates the same scene (KIT-05f). */
    var morph12 = kitTransition(tl, "morph", { from: ["#SCENE-orbit"], to: "#SCENE-wm-ring" }, { at: 11, duration: 0.6, mode: "resolve", reveal: false, fadeOut: 0.2 });
    var zoom17 = kitTransition(tl, "zoom-through", { out: "#SCENE-tr-a", in: "#SCENE-tr-b" }, { at: 17.6, duration: 0.4, scale: 1.8, origin: [${r3(O_CX)}, ${O_CY}], aperture: [${r3(O_CX - O_HOLE / 2)}, ${O_CY - O_HOLE / 2}, ${O_HOLE}, ${O_HOLE}], radius: ${O_HOLE / 2} });
    var morph18 = kitTransition(tl, "morph", { from: null, to: "#SCENE-ga", toLabel: "#SCENE-ga-label" }, { at: 18, arrive: 18.7, mode: "converge", overshoot: 0.02 });
    var zoom25 = kitTransition(tl, "zoom-through", { out: "#SCENE-tr-b", in: "#SCENE-tr-c" }, { at: 25.4, duration: 0.6, scale: 1.8, origin: [640, 340], aperture: [462, 272, 356, 136], radius: 6 });
    var trCheck = kitTrCheck(tl);

    /* Build-time schedule for QA (read by work/qa-hk01.js); no playback logic reads it. */
    window.__hk01 = { camera: [cam8, cam10], transitions: { morph12: morph12, zoom17: zoom17, morph18: morph18, zoom25: zoom25 }, trCheck: trCheck };
    window.__timelines["${ID}"] = tl;`;

for (const m of CALLS.matchAll(/\bat:\s*([\d.]+)/g)) if (!onGrid(+m[1]) && !/^(0\.09|1\.1)$/.test(m[1])) throw new Error(`time ${m[0]} is off the 30 fps grid`);

// ------------------------------------------------------------------ scene-local styles
const HK1_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    .hk1-cam, .hk1-main, .hk1-layer, .hk1-group { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; }
    .hk1-still { position: absolute; display: block; margin: 0; }
    .hk1-sc { display: flex; align-items: center; justify-content: center; }
    .hk1-sc p, .hk1-bz-t, .hk1-cl-t { margin: 0; font-family: "Space Grotesk", sans-serif; font-weight: 700; color: #0A0A0A; white-space: nowrap; font-synthesis-weight: none; }
    .hk1-sc p { font-size: 28px; line-height: 36px; }
    .hk1-cl { overflow: visible; }
    .hk1-check { position: absolute; left: 26px; top: 41px; width: 80px; height: 80px; overflow: visible; }
    .hk1-cl-t { position: absolute; left: 124px; top: 0; height: 166px; display: flex; align-items: center; font-size: 28px; line-height: 36px; }
    .hk1-neq { position: absolute; left: 590px; top: 292px; width: 100px; height: 84px; margin: 0; text-align: center; font-family: "IBM Plex Mono", monospace; font-weight: 700; font-size: 64px; line-height: 84px; color: #0A0A0A; font-synthesis-weight: none; }
    .hk1-ev { position: absolute; left: 710px; top: 250px; width: 420px; height: 170px; box-sizing: border-box; border: 1px solid #0A0A0A; border-radius: 8px; background: transparent; }
    .hk1-ev-t { position: absolute; left: 18px; top: 14px; margin: 0; font-family: "IBM Plex Mono", monospace; font-weight: 600; font-size: 20px; line-height: 28px; color: #0A0A0A; white-space: nowrap; font-synthesis-weight: none; }
    .hk1-bz { display: flex; align-items: center; justify-content: center; }
    .hk1-bz-t { font-size: 30px; line-height: 40px; display: flex; align-items: baseline; }
    .hk1-q { font-size: 72px; line-height: 40px; margin-left: 4px; }`;

// Variables: exactly the keys the scene binds plus the presenter source (HK-00 declared `presenter-hook`).
function collectVars(markup) {
  const out = new Map([['presenter-hook', { id: 'presenter-hook', type: 'string', label: 'Presenter hook take A (SHOOT-02 / SHOOT-04)', default: 'assets/footage/hk-hook.mov' }]]);
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (!out.has(m[1])) out.set(m[1], { id: m[1], type: 'string', label: m[1].replace(/-/g, ' '), default: m[2] });
  }
  return [...out.values()];
}
const vars = collectVars(body);
for (const k of ['presenter-name', 'presenter-school', 'presenter-credit', 'kinetic-text', 'wordmark', 'agent-chip-1', 'agent-chip-2', 'agent-chip-3', 'agent-chip-4', 'agent-chip-5']) {
  if (!vars.some((v) => v.id === k)) throw new Error(`binding ${k} missing`);
}

// Exact copy: storyboard H-001-H-013 + STG-02 / STG-04 / STG-05 strings only (SO-O3).
const ALLOWED = new Set(['What if', 'LEARN', 'PROVE', 'RECOVER', 'WHEN REALITY', 'CHANGES?', 'Harikeshav Rameshkumar', 'The Ohio State University',
  'IBM AI Builders Challenge, North America · AI for Business', 'Oryn', 'IBM AI Builders Challenge, North America', 'AI for Business',
  'Supplier Invoice Reconciler', 'Order Status Sync', 'Support Exception Triage', 'Policy Watcher', 'Peer Fix Guide', 'Governed agent',
  'Test', 'Supervise', 'Improve', 'Clicks complete', '≠', 'verified outcome', 'Business result', '?', 'r', 'y', 'n']);
const texts = [...body.replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
for (const t of texts) if (!ALLOWED.has(t)) throw new Error(`text not in the storyboard/inventory copy: "${t}"`);
for (const t of ['What if', 'LEARN', 'PROVE', 'RECOVER', 'WHEN REALITY', 'CHANGES?', 'Harikeshav Rameshkumar', 'The Ohio State University', 'Oryn', 'Governed agent', 'Test', 'Supervise', 'Improve', 'Clicks complete', 'Business result']) {
  if (!texts.includes(t)) throw new Error(`copy "${t}" missing from the scene`);
}
if (/Verified|\bverified\b(?! outcome)|Approved|\blive\b|certified|compliant|in production|real data|✓|✔|lucide/.test(texts.join('\n'))) throw new Error('forbidden wording or glyph');

const header = `<!--
  hk-h1-intro (HK-01): H1 Introduction, H-001-H-013, film 00:00-00:26, host 0/26, scene-local 0-26.
  GENERATED by work/build-hk01.mjs from assets/kit/snippets/ (stage, camera.js, type, identity, transitions.js);
  edit the builder and re-run it rather than this file. Presenter: assets/footage/hk-hook.mov (the owner's real take, 4K
  h264 proxy, 10.000 s, own sound kept once on the timed <video>); incoming still: assets/clips/hackathon/hk-h2-problem-f0.png
  (real frame 0 of the H-014 clip, so the H-013 zoom-through lands on the next scene's first frame).
  Decisions and deviations: work/HK-01-notes.md, work/HK-01-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK1_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(type, 'style'))}
${styleBody(block(identity, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${scriptBody(block(type, 'script'))}
${scriptBody(block(identity, 'script'))}
${transitions}
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) {
  if (!onGrid(+m[2])) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
}
const code = stripComments(file);
const banned = code.match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1|onUpdate/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/tl\.set\(|gsap\.set\(/.test(stripComments(CALLS))) throw new Error('no tl.set in scene calls (camera.js owns its frame-0 pose)');
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK1_STYLE + CALLS)) throw new Error('cyan: nothing executes in the intro');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/<audio\b|kit-sub|<track\b/.test(body)) throw new Error('no separate audio, caption host or captions in HK-01 (the take keeps its own sound)');
if ((body.match(/<video\b/g) || []).length !== 1 || (body.match(/data-has-audio="true"/g) || []).length !== 1) throw new Error('exactly one <video>, with the take sound kept once');
if (/filter\s*:|backdrop-filter/.test(HK1_STYLE) || /filter\s*:/.test(body)) throw new Error('no CSS filters on footage or scene');
if (/assets\/footage\/\.\.|\.\.\//.test(body)) throw new Error('never link outside assets/ from HTML');
writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB), ${vars.length} variables`);
console.log(JSON.stringify({ wide: WIDE_POSE, tight0: T0, tight1: T1, winTight0: win(T0).map(r3), winTight1: win(T1).map(r3), winWide: win(WIDE_POSE).map(r3), wmx: r3(WMX), oc: [r3(O_CX), O_CY] }));
