// HK-14 scene builder: writes compositions/hk-h5-close.html (H-133-H-154, host 159/23, scene-local 0-23 = film 159-182).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage, camera.js, type, identity, diagrams, end-card
// and transitions.js, replaces the SCENE- prefix with hk-h5-close-, and appends every helper call to ONE paused timeline.
//   0 - 3   (H-133-H-135)  end-card.html `impact` compositions 1-3 on the bone dot grid (no number, a person glyph, no check)
//   3 - 5   (H-136-H-137)  flat product crops cut from REAL capture frames (hk-h4f-job f266 and f299), match cut on the
//                          `Outcome Unknown` record; the H-137 push 1 -> 1.12 is the match cut's own settle
//   5 - 6   (H-138)        diagrams.html `stat-exception` (external Ardent statistic, with its source)
//   6 - 9   (H-139-H-141)  real stills: hk-h4h-breadth f390 (SC36), hk-h4f-job f299 (SC24), hk-h4g-heal f350 (SC29, dark)
//   9 - 11  (H-142-H-143)  diagrams.html `ai-boundary` (state route, no branch) + `ai-future`
//   11 - 16 (H-144-H-147)  the owner's real close take (assets/footage/hk-close.mov, own sound once), kinetic type on speech onsets
//   16 - 23 (H-148-H-154)  end card: identity `wordmark`, end-card `url`, `credit`, `end-marks`
//   node work/build-hk14.mjs            (run from demo/video/hackathon/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h5-close';
const P = `${ID}-`;
const readBuf = (rel) => readFileSync(join(ROOT, rel));
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const sha = (rel) => createHash('sha256').update(readBuf(rel)).digest('hex');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1].replace(/^<!--[\s\S]*?-->\n/, '');
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/g, '$1');
const r3 = (n) => Math.round(n * 1000) / 1000;
const F = (n) => +(n / 30).toFixed(4);
const onGrid = (v) => Math.abs(v * 30 - Math.round(v * 30)) <= 0.01;

const stage = read('assets/kit/snippets/stage.html');
const type = read('assets/kit/snippets/type.html');
const identity = read('assets/kit/snippets/identity.html');
const diagrams = read('assets/kit/snippets/diagrams.html');
const endcard = read('assets/kit/snippets/end-card.html');
const fonts = read('assets/kit/snippets/fonts.css');
const camera = read('assets/kit/snippets/camera.js');
const transitions = read('assets/kit/snippets/transitions.js');

// ------------------------------------------------------------------ source pins (a re-capture or a new take fails on purpose)
const PINFILE = 'work/hk14-pins.json';
const pins = JSON.parse(read(PINFILE));
for (const [rel, want] of Object.entries(pins)) {
  if (sha(rel) !== want) throw new Error(`${rel} changed (sha256 ${sha(rel)} != pinned ${want}); re-measure the frames, anchors and speech, then update ${PINFILE}`);
}

// ------------------------------------------------------------------ sidecars (build-time anchor lookups; the scene inlines only the samples it uses)
const SIDE = {
  job: JSON.parse(read('assets/clips/hackathon/hk-h4f-job.json')),
  heal: JSON.parse(read('assets/clips/hackathon/hk-h4g-heal.json')),
  breadth: JSON.parse(read('assets/clips/hackathon/hk-h4h-breadth.json')),
};
for (const [k, s] of Object.entries(SIDE)) if (s.coordinateSpace !== 'authored-css-1280x720') throw new Error(`${k}: coordinate space ${s.coordinateSpace}`);
const sample = (side, name, frame) => {
  const s = SIDE[side].anchors[name]?.find((v) => v.frame === frame);
  if (!s || !s.visible || !s.rect) throw new Error(`anchor ${side}/${name} is not visible on frame ${frame}`);
  return s;
};
const rectOf = (side, name, frame) => { const r = sample(side, name, frame).rect; return [r.x, r.y, r.width, r.height]; };
const within = (outer, inner, what) => {
  if (inner[0] < outer[0] - 0.01 || inner[1] < outer[1] - 0.01 || inner[0] + inner[2] > outer[0] + outer[2] + 0.01 || inner[1] + inner[3] > outer[1] + outer[3] + 0.01) throw new Error(`${what} ${JSON.stringify(inner)} leaves its crop ${JSON.stringify(outer)}`);
};

// ------------------------------------------------------------------ source frames (clip frame index = exact decoded frame of the mp4)
const STILL = {
  sum: { side: 'job', clip: 'hk-h4f-job', frame: 266, key: 'still-h136', file: 'assets/clips/hackathon/hk-h4f-job-f266.png' },
  unk: { side: 'job', clip: 'hk-h4f-job', frame: 299, key: 'still-h137', file: 'assets/clips/hackathon/hk-h4f-job-f299.png' },
  cap: { side: 'breadth', clip: 'hk-h4h-breadth', frame: 390, key: 'still-h139', file: 'assets/clips/hackathon/hk-h4h-breadth-f390.png' },
  rel: { side: 'heal', clip: 'hk-h4g-heal', frame: 350, key: 'still-h141', file: 'assets/clips/hackathon/hk-h4g-heal-f350.png' },
};
for (const s of Object.values(STILL)) {
  const png = readBuf(s.file);
  if (png.readUInt32BE(16) !== 2560 || png.readUInt32BE(20) !== 1440) throw new Error(`${s.file} is not 2560x1440`);
  if (SIDE[s.side].frameCount <= s.frame) throw new Error(`${s.file}: frame ${s.frame} is outside the clip`);
}

// ------------------------------------------------------------------ plates: flat product crops (stage layer around them, nothing drawn over them)
let track = 10;
const nextTrack = () => track++;
const PCW = 1280, PCH = 720;
const img = (id, st, start, dur, rx, ry, s, alt) =>
  `<img id="SCENE-${id}" class="clip hk5-still" data-start="${start}" data-duration="${dur}" data-track-index="${nextTrack()}" data-var-src="${st.key}" src="${st.file}" alt="${alt}" data-layout-allow-overflow style="left:${r3(-rx * s)}px; top:${r3(-ry * s)}px; width:${r3(PCW * s)}px; height:${r3(PCH * s)}px;">`;
// one piece = the crop rectangle [rx,ry,rw,rh] of the product frame, placed at (x,y) inside its plate at scale s
const piece = (id, st, start, dur, crop, offset, s, alt) =>
  `<div id="SCENE-${id}" class="hk5-pc" style="left:${r3(offset[0])}px; top:${r3(offset[1])}px; width:${r3(crop[2] * s)}px; height:${r3(crop[3] * s)}px;">${img(`${id}-img`, st, start, dur, crop[0], crop[1], s, alt)}</div>`;
const plate = (id, cls, x, y, w, h, inner) => `<div id="SCENE-${id}" class="hk5-plate ${cls}" data-layout-allow-overflow style="left:${r3(x)}px; top:${r3(y)}px; width:${r3(w)}px; height:${r3(h)}px;">${inner}</div>`;
const CAPTION_Y = 630;       // FRT-06 subtitle strip [128,630,1024,58]; no plate, shadow or settled pose may reach it

// ---- H-136 (3-4): hk-h4f-job f266, post-approval summary (8 / 2 / 0 / 1), no recorded pointer on screen from f254 to f269
const SUMC = [264, 112, 992, 400], SUMS = 1, SUMP = [144, 110];
const sumRects = {
  head: [264, 112, 992, 48], t1: [264, 160, 232, 160], t2: [512, 160, 232, 160], t3: [760, 160, 232, 160], t4: [1008, 160, 232, 160], rest: [264, 320, 992, 192],
};
for (const [n, a] of [['summary-status', 'head'], ['summary-verified', 't1'], ['summary-escalated', 't2'], ['summary-approval', 't3'], ['summary-unknown', 't4']]) within(sumRects[a], rectOf('job', n, 266), n);
within(SUMC, [264, 112, 992, 400], 'summary crop');
within(SUMC, rectOf('job', 'job-summary', 266), 'job-summary');
within(SUMC, rectOf('job', 'summary-readback', 266), 'summary-readback');
if (sumRects.rest[1] + sumRects.rest[3] !== SUMC[1] + SUMC[3]) throw new Error('summary pieces do not tile the crop');
const SUM = plate('sum-pl', 'hk5-plate--bone', SUMP[0], SUMP[1], SUMC[2] * SUMS, SUMC[3] * SUMS,
  Object.entries(sumRects).map(([k, c]) => piece(`sum-${k}`, STILL.sum, 3, 1, c, [(c[0] - SUMC[0]) * SUMS, (c[1] - SUMC[1]) * SUMS], SUMS, `JOB-0117 summary, ${k}`)).join(''));

// ---- H-137 (4-5): hk-h4f-job f299, SC24 drawer, INV-48220 Outcome Unknown / Held; rest scale 1.12 (storyboard camera 1 -> 1.12)
const UNKC = [800, 196, 480, 444], UNKS = 1.12;
const UNKW = [UNKC[2] * UNKS, UNKC[3] * UNKS];
const UNKP = [r3((1280 - UNKW[0]) / 2), 110];
within(UNKC, rectOf('job', 'unknown-hold', 299), 'unknown-hold');
within(UNKC, rectOf('job', 'resubmit-unavailable', 299), 'resubmit-unavailable');
within(UNKC, rectOf('job', 'unknown-evidence', 299), 'unknown-evidence');
if (UNKP[1] + UNKW[1] > CAPTION_Y - 10) throw new Error('H-137 plate reaches the caption strip');
const UNK = plate('unk-pl', '', UNKP[0], UNKP[1], UNKW[0], UNKW[1], piece('unk-pc', STILL.unk, 4, 1, UNKC, [0, 0], UNKS, 'INV-48220 evidence drawer: Outcome Unknown, ERP submit timed out, Held'));
const PLACE_SUM = { x: r3(SUMP[0] - SUMC[0] * SUMS), y: r3(SUMP[1] - SUMC[1] * SUMS), width: 1280 * SUMS, height: 720 * SUMS };
const PLACE_UNK = { x: r3(UNKP[0] - UNKC[0] * UNKS), y: r3(UNKP[1] - UNKC[1] * UNKS), width: r3(1280 * UNKS), height: r3(720 * UNKS) };
const MATCH_SCALE = 0.8929;   // 1 / 1.12 (4 decimals): the settle to rest IS the 1 -> 1.12 push

// ---- H-139 (6-7): hk-h4h-breadth f390, SC36 `Supported application validation`, explicit `Unavailable` cells
const CAPC = [264, 112, 992, 204], CAPS = 1.15;
within(CAPC, rectOf('breadth', 'cap-headers', 390), 'cap-headers');
within(CAPC, rectOf('breadth', 'cap-row-gmail', 390), 'cap-row-gmail');
const CAPW = [CAPC[2] * CAPS, CAPC[3] * CAPS];
const CAP = plate('cap-pl', '', r3((1280 - CAPW[0]) / 2), 200, CAPW[0], CAPW[1], piece('cap-pc', STILL.cap, 6, 1, CAPC, [0, 0], CAPS, 'SC36 Supported application validation matrix with Available and Unavailable cells'));

// ---- H-140 (7-8): hk-h4f-job f299, evidence card and Business postcondition card joined by the capture's own connector
const BPC = [824, 508, 432, 124], BPS = 1.5;
const EVR = [824, 508, 208, 124], BPR = [1032, 508, 224, 124];      // measured borders: evidence 824-1031.5, connector 1031.5-1048 (y556), postcondition 1048-1255.5, y508-631.5
within(BPC, rectOf('job', 'unknown-evidence', 299), 'unknown-evidence');
const BPW = [BPC[2] * BPS, BPC[3] * BPS];
const BPP = [r3((1280 - BPW[0]) / 2), 230];
const BP = plate('bp-pl', '', BPP[0], BPP[1], BPW[0], BPW[1],
  piece('bp-ev', STILL.unk, 7, 1, EVR, [0, 0], BPS, 'Evidence card: NetSuite ERP timeout record, ERP submit timed out')
  + piece('bp-bp', STILL.unk, 7, 1, BPR, [(BPR[0] - BPC[0]) * BPS, 0], BPS, 'Connector and Business postcondition card: Reconciliation required, independent readback unavailable'));
const BP_WIPE = r3(BPR[2] * BPS);

// ---- H-141 (8-9): hk-h4g-heal f350, SC29 limited release. DARK state: no light capture exists (heal is dark from f30 on)
const RELC = [264, 112, 968, 520], RELS = 1, RELP = [156, 104];
const relRects = { r1: [264, 112, 480, 215], r2: [264, 327, 480, 305], r3: [768, 112, 464, 520] };
within(relRects.r1, rectOf('heal', 'release-scope', 350), 'release-scope');
within(relRects.r3, rectOf('heal', 'verified-three', 350), 'verified-three');
within([264, 112, 480, 520], rectOf('heal', 'limited-release', 350), 'limited-release');
if (RELP[1] + RELC[3] * RELS > CAPTION_Y) throw new Error('H-141 plate reaches the caption strip');
const REL = plate('rel-pl', 'hk5-plate--dark', RELP[0], RELP[1], RELC[2] * RELS, RELC[3] * RELS,
  Object.entries(relRects).map(([k, c]) => piece(`rel-${k}`, STILL.rel, 8, 1, c, [(c[0] - RELC[0]) * RELS, (c[1] - RELC[1]) * RELS], RELS, `SC29 limited release, ${k}`)).join(''));

// ------------------------------------------------------------------ presenter close take: measured speech onsets (5 ms RMS envelope, syllable nuclei)
// hk-close.mov, 1920x1080, 155 frames, speech 0.35-4.70 s. Take time -> scene time + 11 (film 170).
// Onsets (take s): operational 1.405 (valley 1.385, +12 dB at 1.405) | can 2.66 (k burst) / 2.735 (vowel) | surrendering 3.74 (valley between `out` and `sur`)
const TAKE0 = 11, TAKE_DUR = 5;
const SPEECH = { operational: 1.4, can: 2.7, surrendering: F(112) };           // take seconds, on the 30 fps grid (f42, f81, f112)
const T = { op: TAKE0 + SPEECH.operational, can: TAKE0 + SPEECH.can, human: TAKE0 + SPEECH.surrendering };
for (const [k, v] of Object.entries(T)) if (!onGrid(v)) throw new Error(`speech onset ${k} ${v} is off the 30 fps grid`);
const K_START = T.op;
const KIN = `<div id="SCENE-k" class="clip kit-k-host" data-start="${r3(K_START)}" data-duration="${r3(TAKE0 + TAKE_DUR - K_START)}" data-track-index="4">
    <div class="kit-k" data-tone="footage" style="--kit-x:80px; --kit-y:160px; --kit-k-size:44px; --kit-k-lh:48px;">
      <p id="SCENE-k-l1" class="kit-k-line" data-var-text="kinetic-text">OPERATIONAL</p>
      <p id="SCENE-k-l2" class="kit-k-line" data-var-text="kinetic-text-2">KNOWLEDGE</p>
      <p id="SCENE-k-l3" class="kit-k-line kit-k-em" data-var-text="kinetic-text-3">CAN IMPROVE</p>
      <p id="SCENE-k-l4" class="kit-k-line kit-k-em" data-var-text="kinetic-text-4">HUMAN CONTROL</p>
    </div>
  </div>`;
const PRESENTER = `<div id="SCENE-pw" class="hk5-pw" data-layout-allow-overflow>${block(type, 'presenter')
  .replace('data-start="0" data-duration="10" data-media-start="0" data-track-index="1"', `data-start="${TAKE0}" data-duration="${TAKE_DUR}" data-media-start="0" data-track-index="3"`)
  .replace('src="assets/footage/TAKE.mp4" data-kit-take="TAKE"', 'data-var-src="presenter-close" src="assets/footage/hk-close.mov" data-kit-take="hk-close"')}</div>`;
if (!PRESENTER.includes(`data-start="${TAKE0}" data-duration="${TAKE_DUR}"`) || !PRESENTER.includes('hk-close.mov')) throw new Error('presenter markup not applied');

// ------------------------------------------------------------------ stage layers
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const grp = (gid, inner, extra = '') => `<div id="SCENE-${gid}" class="hk5-g"${extra} data-layout-allow-overflow>${inner}</div>`;
const sdiag = (name, edit = (s) => s) => edit(block(diagrams, name));
const sid = (name, edit = (s) => s) => edit(block(identity, name));

const G_IMP = grp('g-imp', block(endcard, 'impact'));
const G_SUM = grp('g-sum', grp('tr-out', SUM));
const G_UNK = grp('g-unk', grp('tr-in', GRID + UNK));
const G_STATX = grp('g-statx', sdiag('stat-exception', (s) => s.replace('data-var-text="stat-source-2"', 'data-var-text="stat-source"')));
if (!G_STATX.includes('data-var-text="stat-source"')) throw new Error('stat-source binding not applied');
const G_CAP = grp('g-cap', CAP);
const G_BP = grp('g-bp', BP);
const G_REL = grp('g-rel', `<p id="SCENE-rel-label" class="hk5-label" style="top:74px;" data-var-text="release-label">Cohort · Approval · Monitor</p>${REL}`);
const G_AI = grp('g-ai', block(diagrams, 'ai-boundary') + block(diagrams, 'ai-future'));
const WORLD_A = `<div id="SCENE-world" class="kit-world">${GRID}${G_IMP}${G_SUM}${G_UNK}${G_STATX}${G_CAP}${G_BP}${G_REL}${G_AI}</div>`;
const SEG_A = `<div id="SCENE-sa" class="clip hk5-seg" data-start="0" data-duration="11" data-track-index="1" data-layout-allow-overflow>${WORLD_A}</div>`;

// ---- 16-23 s: end card (identity `wordmark` centred at (640,372), end-card `url`, `credit`, `end-marks`)
const WM = sid('wordmark', (s) => s.replace('--kit-wm-cx:640px; --kit-wm-cy:330px;', '--kit-wm-cx:640px; --kit-wm-cy:372px;'));
if (!WM.includes('--kit-wm-cy:372px')) throw new Error('wordmark centre not applied');
const WORLD_B = `<div id="SCENE-world-b" class="kit-world">${GRID}${block(endcard, 'end-marks')}${WM}${block(endcard, 'url')}${block(endcard, 'credit')}</div>`;
const SEG_B = `<div id="SCENE-sb" class="clip hk5-seg" data-start="16" data-duration="7" data-track-index="1" data-layout-allow-overflow>${WORLD_B}</div>`;

const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="hk-h5-close">
    ${SEG_A}
    ${PRESENTER}
    ${SEG_B}
  ${KIN}
  </div>`;

// ------------------------------------------------------------------ timeline (scene-local seconds = film seconds - 159)
const SCN = (v) => JSON.stringify(v);
const inlineSide = (side, name, frame) => {
  const s = sample(side, name, frame);
  return { frame, rect: s.rect, visible: true, name };
};
const SC_INLINE = {
  job266: { clipId: 'hk-h4f-job', coordinateSpace: 'authored-css-1280x720', fps: 30, frameCount: SIDE.job.frameCount, anchors: { 'summary-unknown': [inlineSide('job', 'summary-unknown', 266)].map(({ name, ...x }) => x) } },
  job299: { clipId: 'hk-h4f-job', coordinateSpace: 'authored-css-1280x720', fps: 30, frameCount: SIDE.job.frameCount, anchors: { 'unknown-hold': [inlineSide('job', 'unknown-hold', 299)].map(({ name, ...x }) => x) } },
};
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var HK5_SC = ${SCN(SC_INLINE)};
    var HK5_PLACE_SUM = ${SCN(PLACE_SUM)};
    var HK5_PLACE_UNK = ${SCN(PLACE_UNK)};

    /* ---- hard cuts between the stage groups (storyboard TRANSITION: hard cut). Each group is hidden until its entry and cut on the frame. */
    kitDgFade(tl, ["#SCENE-g-imp"], { at: 0, from: 1, to: 1, duration: 0 });
    kitDgFade(tl, ["#SCENE-g-imp"], { at: 3, from: 1, to: 0, duration: 0 });
    [["#SCENE-g-sum", 3, 4], ["#SCENE-g-unk", 4, 5], ["#SCENE-g-statx", 5, 6], ["#SCENE-g-cap", 6, 7], ["#SCENE-g-bp", 7, 8], ["#SCENE-g-rel", 8, 9], ["#SCENE-g-ai", 9, 11]].forEach(function (g) {
      kitDgFade(tl, [g[0]], { at: 0, from: 0, to: 0, duration: 0 });
      kitDgFade(tl, [g[0]], { at: g[1], from: 0, to: 1, duration: 0 });
      if (g[2] < 11) kitDgFade(tl, [g[0]], { at: g[2], from: 1, to: 0, duration: 0 });
    });

    /* ---- H-133 (0-1): the card rises 10 px over 500 ms. H-134 (1-2): three evidence cards converge, links draw 500 ms.
       H-135 (2-3): Evidence -> Decision above an outlined person (authority; never a check), labels reveal in 300 ms. */
    kitImpactSetup(tl, "#SCENE-impact", { show: 1 });
    kitImpactRise(tl, "#SCENE-impact", { at: 0 });
    kitImpactShow(tl, "#SCENE-impact", { at: 1, n: 2 });
    kitImpactLinks(tl, "#SCENE-impact", { at: 1 });
    kitImpactShow(tl, "#SCENE-impact", { at: 2, n: 3 });
    kitImpactLabels(tl, "#SCENE-impact", { at: 2 });

    /* ---- H-136 (3-4): the capture's header and lower lines are on screen from the cut (8 px slide); the four tiles settle 100 ms apart. */
    kitDgRise(tl, ["#SCENE-sum-head", "#SCENE-sum-rest"], { at: 3, dy: 8, duration: 0.3, stagger: 0, fade: false });
    kitDgRise(tl, ["#SCENE-sum-t1", "#SCENE-sum-t2", "#SCENE-sum-t3", "#SCENE-sum-t4"], { at: 3, dy: 8, duration: 0.3, stagger: 0.1 });

    /* ---- H-138 (5-6): the Ardent card scales .96 -> 1 over 500 ms (external statistic with its source line). */
    kitStatXIn(tl, "#SCENE-statx", { at: 5 });

    /* ---- H-139 (6-7): the SC36 crop is on screen from the cut and rises 10 px into place. */
    kitDgRise(tl, ["#SCENE-cap-pc"], { at: 6, dy: 10, duration: 0.4, stagger: 0, fade: false });

    /* ---- H-140 (7-8): the evidence card is on screen from the cut (slides 8 px); the capture's own connector and the
       Business postcondition card wipe in over 500 ms. */
    kitDgRise(tl, ["#SCENE-bp-ev"], { at: 7, dy: 8, duration: 0.3, stagger: 0, fade: false });
    kitDgTween("hk5-bp-wipe", tl, document.querySelector("#SCENE-bp-bp"), { clipPath: "inset(0px ${BP_WIPE}px 0px 0px)" }, { clipPath: "inset(0px 0px 0px 0px)" }, 7.2, 0.5, "power2.inOut");

    /* ---- H-141 (8-9): 'Cohort · Approval · Monitor'; the three regions of the release panel reveal 100 ms apart.
       The first region is on screen from the cut (it slides 8 px, no fade), so the cut frame is never an empty panel. */
    /* the label is on screen from the cut (3 words need 0.9 s; the entry is 1.0 s) */
    kitDgRise(tl, ["#SCENE-rel-r1"], { at: 8, dy: 8, duration: 0.3, fade: false });
    kitDgRise(tl, ["#SCENE-rel-r2", "#SCENE-rel-r3"], { at: 8.1, dy: 8, duration: 0.3, stagger: 0.1 });

    /* ---- H-142 (9-10): the architecture returns on the permitted route; the dashed future card enters (500 ms).
       H-143 (10-11): the current-route label fades in (200 ms); no connector reaches the future card. */
    kitAiSetup(tl, "#SCENE-ai", { state: "route", branch: false });
    kitAiFuture(tl, "#SCENE-aif", { at: 9, labelAt: 10 });

    /* ---- H-144-H-147 (11-16): the real close take (scene 11.0 = take 0), no camera move. Type on measured speech onsets:
       operational ${T.op}, can ${T.can}, surrendering ${r3(T.human)}. OPERATIONAL KNOWLEDGE types over 700 ms, CAN IMPROVE enters over
       500 ms (700 weight), HUMAN CONTROL types over 13 frames; the whole stack holds to the cut at 16.0. */
    kitTypeTypewriter(tl, ["#SCENE-k-l1", "#SCENE-k-l2"], { at: ${r3(T.op)}, duration: ${F(21)}, seed: 3 });
    kitTypeLines(tl, ["#SCENE-k-l3"], { at: ${r3(T.can)}, duration: 0.5, dy: 12 });
    kitTypeTypewriter(tl, ["#SCENE-k-l4"], { at: ${r3(T.human)}, duration: ${F(13)}, seed: 5 });

    /* ---- H-148 (16): hard cut to the end card; the open-ring wordmark grows .9 -> 1 over 700 ms. */
    kitEndLockup(tl, { cut: "hackathon", wordmark: "#SCENE-wm", at: 16 });
    /* ---- H-149 (17): the URL pill grows 180 -> 620 px over 500 ms, the caret fades in at 400 ms. */
    kitUrlSetup(tl, "#SCENE-url", { visible: false, width: 180 });
    kitUrlGrow(tl, "#SCENE-url", { at: 17, duration: 0.5 });
    kitUrlCaret(tl, "#SCENE-url", { at: 17.4, duration: 0.1 });
    /* ---- H-150 (18) 19 characters, H-151 (19) 13 characters, H-152 (20) the last 4 (32 chars/s): complete by 20.13 s. */
    kitUrlType(tl, "#SCENE-url", { cps: 32, segments: [{ at: 18, count: 19 }, { at: 19, count: 13 }, { at: 20, count: 4 }] });
    /* ---- H-153 (20.2, HK-polish: was 21.0): the exact challenge credit fades in over 400 ms as soon as the address is complete
       (last character 20.125, caret at rest) so the film's last line holds 2.4 s to the last frame (motion.md: at least 2 s).
       H-154 (22): the caret goes; static to the last frame. */
    kitEndCreditIn(tl, "#SCENE-credit", { at: 20.2, duration: 0.4 });
    kitUrlCaret(tl, "#SCENE-url", { at: 22, to: 0 });

    /* ---- kit transition: H-137 match cut on the Outcome Unknown record (summary tile -> evidence card). The incoming layer is
       posed at 1 / 1.12 so the card lands on the tile, then settles to rest over 600 ms: the storyboard's 1 -> 1.12 push. */
    var rOut = kitCameraAnchorRect(HK5_SC.job266, "summary-unknown", 266, HK5_PLACE_SUM);
    var rIn = kitCameraAnchorRect(HK5_SC.job299, "unknown-hold", 299, HK5_PLACE_UNK);
    var match = kitTransition(tl, "match-cut", { out: "#SCENE-tr-out", in: "#SCENE-tr-in" },
      { at: 4, outRect: [rOut.x, rOut.y, rOut.width, rOut.height], inRect: [rIn.x, rIn.y, rIn.width, rIn.height], scale: ${MATCH_SCALE}, settle: { duration: 0.6 } });
    var trCheck = kitTrCheck(tl);

    /* Build-time schedule for QA (read by work/qa-hk14.js); no playback logic reads it. */
    window.__hk14 = { match: match, trCheck: trCheck, rOut: rOut, rIn: rIn, type: { op: ${r3(T.op)}, can: ${r3(T.can)}, human: ${r3(T.human)} } };
    window.__timelines["${ID}"] = tl;`;

for (const m of CALLS.matchAll(/\bat:\s*([\d.]+)/g)) if (!onGrid(+m[1])) throw new Error(`time ${m[0]} is off the 30 fps grid`);

// ------------------------------------------------------------------ scene-local styles
const HK5_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    .hk5-seg, .hk5-g, .hk5-pw { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; }
    .hk5-still { position: absolute; display: block; margin: 0; max-width: none; }
    .hk5-pc { position: absolute; overflow: hidden; }
    /* Flat product crop: white (or the capture's own ground), 1 px hairline, 8 px radius, NO shadow (product interiors stay flat). */
    .hk5-plate { position: absolute; box-sizing: border-box; overflow: hidden; border-radius: 8px; background: #FFFFFF; }
    .hk5-plate::after { content: ""; position: absolute; left: 0; top: 0; right: 0; bottom: 0; border: 1px solid #DFDFD8; border-radius: 8px; pointer-events: none; }
    .hk5-plate--bone { background: #F6F6F3; }
    .hk5-plate--dark { background: #0A0A0A; }
    .hk5-plate--dark::after { border-color: #0A0A0A; }
    .hk5-label { position: absolute; left: 140px; width: 1000px; margin: 0; text-align: center; font-family: "IBM Plex Mono", monospace; font-weight: 600; font-size: 16px; line-height: 1.5; color: #0A0A0A; white-space: nowrap; font-synthesis-weight: none; }
    /* HK-polish: the legal source line of the Ardent statistic is 19 px authored (28.5 px delivered, the 28 px reading floor); the kit's 12 px
       gave 18 px delivered. It sits 10 px higher (22 / 278; kit 288) so the larger type keeps 24 px under it; 40 characters span 456 of the card's 716 px. */
    .kit-statx .kit-dg-source { font-size: 19px; line-height: 24px; }
    #SCENE-statx-source { top: 278px; }
    /* HK-polish: the credit line is set to 16 px by the end-card script (see the patch below); its line box grows with it (kit: 18 px for 13 px type). */
    .kit-end-credit .kit-end-credit--full { line-height: 22px; }`;

// Variables: the keys the scene binds, the presenter source and the four capture stills.
function collectVars(markup) {
  const out = new Map([['presenter-close', { id: 'presenter-close', type: 'string', label: 'Presenter close take B (SHOOT-02 / SHOOT-04)', default: 'assets/footage/hk-close.mov' }]]);
  for (const s of Object.values(STILL)) out.set(s.key, { id: s.key, type: 'image', label: `Capture still ${s.clip} f${s.frame}`, default: s.file });
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    if (!out.has(m[1])) out.set(m[1], { id: m[1], type: 'string', label: m[1].replace(/-/g, ' '), default: m[2] });
  }
  return [...out.values()];
}
const vars = collectVars(body);
for (const k of ['kinetic-text', 'wordmark', 'stat-source', 'project-url', 'end-credit-2', 'impact-label', 'impact-label-2', 'stat-exception', 'ai-boundary-label-19', 'ai-boundary-label-20', 'presenter-close']) {
  if (!vars.some((v) => v.id === k)) throw new Error(`binding ${k} missing`);
}

// Exact copy: storyboard H-133-H-154 + STG-15 / STG-08 / GAP-STG-H strings only (SO-O3).
const texts = [...body.replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
for (const t of ['Knowledge stays attached to evidence', 'Fewer repeated investigations', 'Evidence', 'Decision', '19.9% of invoices require manual exception handling',
  'Ardent Partners · Payables Place · 2026', 'Later: optional on-device inference', 'v1.0: cloud inference via LiteLLM', 'OPERATIONAL', 'KNOWLEDGE', 'CAN IMPROVE', 'HUMAN CONTROL',
  'Oryn', 'https://github.com/Harikeshav-R/Oryn', 'IBM AI Builders Challenge, North America · AI for Business', 'Cohort · Approval · Monitor']) {
  if (!texts.includes(t)) throw new Error(`copy "${t}" missing from the scene`);
}
if (/\blive\b|in production|real data|certified|compliant|customers?\b|traction|✓|✔|lucide|\d+%\s*(faster|fewer|saved)/i.test(texts.filter((t) => t !== '19.9% of invoices require manual exception handling').join('\n'))) throw new Error('forbidden wording or glyph');
if (/Verified|Approved/.test(texts.filter((t) => t !== 'Approved cloud model').join('\n'))) throw new Error('no status word is written by the scene (the captures carry the product wording; `Approved cloud model` is the kit ai-boundary label)');

const header = `<!--
  hk-h5-close (HK-14): H5 Impact, next steps and close, H-133-H-154, film 02:39-03:02, host 159/23, scene-local 0-23 (film = local + 159).
  GENERATED by work/build-hk14.mjs from assets/kit/snippets/ (stage, camera.js, type, identity, diagrams, end-card, transitions.js);
  edit the builder and re-run it rather than this file. Real sources: the owner's close take assets/footage/hk-close.mov (1920x1080
  h264, 30 fps, own sound kept once on the timed <video>, scene 11.0 = take 0 = film 170) and four 2560x1440 stills decoded from the
  captures hk-h4f-job (f266, f299), hk-h4h-breadth (f390) and hk-h4g-heal (f350, the dark state). Nothing is drawn over a capture.
  Decisions and deviations: work/HK-14-notes.md, work/HK-14-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK5_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(type, 'style'))}
${styleBody(block(identity, 'style'))}
${styleBody(block(diagrams, 'style'))}
${styleBody(block(endcard, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${scriptBody(block(type, 'script'))}
${scriptBody(block(identity, 'script'))}
${scriptBody(block(diagrams, 'script'))}
${(() => {
  const s = scriptBody(block(endcard, 'script'));
  const from = 'hackathon: { x: 300, y: 470, w: 680, h: 52,';
  if (!s.includes(from)) throw new Error('end-card url geometry changed; re-check the H-149 pill width');
  // Storyboard H-149 and the prompt: the field grows 180 -> 620 px (the kit/inventory default is 680). Scene copy only; the kit is untouched.
  let out = s.replace(from, 'hackathon: { x: 330, y: 470, w: 620, h: 52,');
  // HK-polish: the hard cut at 159.0 must land on a frame that already carries the H-133 card. The kit's setup holds the
  // card at opacity 0 and kitImpactRise starts from 0; this scene's copy starts both at .35 (the rise still ends at 1, y 0,
  // 500 ms expo.out). Scene copy only; the guards throw if either kit line moves.
  const HOLD = 'kitEndHold(H, tl, rec.card, { opacity: o.drawn ? 1 : 0, y: o.drawn ? 0 : 10 });';
  const RISE = 'kitEndTween(H, tl, x.rec.card, { opacity: 0, y: o.distance }, { opacity: 1, y: 0 }, o.reduced ? kitEndSnap(H, o.at) : o.at, d, "expo.out");';
  if (!out.includes(HOLD) || !out.includes(RISE)) throw new Error('kit impact card lines moved; update the HK-polish first-frame patch');
  out = out.replace(HOLD, HOLD.replace('o.drawn ? 1 : 0,', 'o.drawn ? 1 : 0.35,')).replace(RISE, RISE.replace('{ opacity: 0, y: o.distance }', '{ opacity: 0.35, y: o.distance }'));
  // HK-polish: the challenge credit is 16 px authored (24 px delivered, was 13 / 19.5): 58 characters span 557 of the 620 px pill and the
  // credit stays subordinate to the 18 px (27 px delivered) address. The kit sets the size inline from this table, so the scene copy changes it here.
  const CREDIT = 'credit: { top: 544, size: 13 } }';
  if (!out.includes(CREDIT)) throw new Error('kit hackathon credit geometry moved; update the HK-polish credit patch');
  out = out.replace(CREDIT, 'credit: { top: 544, size: 16 } }');
  return out;
})()}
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
if (/tl\.set\(|gsap\.set\(/.test(stripComments(CALLS))) throw new Error('no tl.set in scene calls');
if (/2FD8FF|47,\s*216,\s*255/i.test(body + HK5_STYLE + CALLS)) throw new Error('cyan: nothing executes in the close');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/<audio\b|kit-sub|<track\b/.test(body)) throw new Error('no separate audio, caption host or captions in HK-14 (the take keeps its own sound)');
if ((body.match(/<video\b/g) || []).length !== 1 || (body.match(/data-has-audio="true"/g) || []).length !== 1) throw new Error('exactly one <video>, with the take sound kept once');
if (/\bmuted\b|volume|gain/.test(body)) throw new Error('the take sound is never muted or gain-changed here (AUD-03 owns loudness)');
if (/filter\s*:|backdrop-filter/.test(HK5_STYLE) || /filter\s*:/.test(body)) throw new Error('no CSS filters on footage or scene');
if (/assets\/footage\/\.\.|\.\.\//.test(body)) throw new Error('never link outside assets/ from HTML');
if (/box-shadow/.test(HK5_STYLE)) throw new Error('product plates stay flat: no shadow in the scene styles');
for (const m of file.matchAll(/(?:src|data-var-src)="(assets\/[^"]+)"/g)) readBuf(m[1]);
writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB), ${vars.length} variables`);
console.log(JSON.stringify({ placeSum: PLACE_SUM, placeUnk: PLACE_UNK, unkPlate: [...UNKP, ...UNKW].map(r3), capPlate: [CAPW[0], CAPW[1]].map(r3), bpPlate: [...BPP, ...BPW].map(r3), speech: T }));
