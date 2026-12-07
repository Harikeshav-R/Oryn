// HK-04 scene builder: writes compositions/hk-h3b-ai.html (H-037-H-047, host 62/11, scene-local 0-11).
// Copies the kit blocks from assets/kit/snippets/ (synced, never edited): stage, camera.js and diagrams.html
// `ai-boundary` (KIT-05b), replaces the SCENE- prefix with hk-h3b-ai-, and appends every helper call to ONE paused
// timeline in time order (kitAiSetup first, KIT-05b D24). H-037 is a hard cut (storyboard), so frame 0 is this scene's
// own first frame; H-048 is a hard cut to the Bob recording (HK-05), so nothing crosses either boundary.
//   node work/build-hk04.mjs            (run from demo/video/hackathon/)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ID = 'hk-h3b-ai';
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
const diagrams = read('assets/kit/snippets/diagrams.html');
const fonts = read('assets/kit/snippets/fonts.css');
const camera = read('assets/kit/snippets/camera.js');

const AI = block(diagrams, 'ai-boundary');

// HK-polish: the hard cut at 62.0 s must land on a frame that already carries the first element. The kit's `empty` state
// writes the device card at opacity 0, so frame 0 was a bare bone stage. This scene's copy of the kit script starts the
// card at opacity .35 instead (kitAiDevice still fades it to 1 over 200 ms, scale .94 -> 1 over 500 ms, unchanged). The
// kit snippet itself is never edited; the guard throws if the line it patches ever moves.
const DEVICE_STATE = 'put(p.device, { opacity: on(1) ? 1 : 0, scale: on(1) ? 1 : KIT_AI.deviceIn }, { transformOrigin: "0% 50%" });';
const DG_RAW = scriptBody(block(diagrams, 'script'));
if (!DG_RAW.includes(DEVICE_STATE)) throw new Error('kit kitAiValues device line moved; update the HK-polish first-frame patch');
const DG_SCRIPT = DG_RAW.replace(DEVICE_STATE, DEVICE_STATE.replace('on(1) ? 1 : 0,', 'on(1) ? 1 : 0.35,'));

// ------------------------------------------------------------------ kit geometry (authored px, diagrams.html header)
// Inventory boxes are exact (KIT-05b D8 owner); the builder refuses to run if the kit markup ever moves them.
const INVENTORY = {
  'ai-device': [120, 180, 370, 300], 'ai-gate': [510, 270, 180, 100], 'ai-gateway': [710, 190, 220, 100],
  'ai-cloud': [960, 190, 200, 100], 'ai-human': [990, 430, 210, 100],
};
const cardBox = (id) => {
  const m = AI.match(new RegExp(`id="SCENE-${id}"[^>]*style="--kit-x:([\\d.]+)px; --kit-y:([\\d.]+)px; --kit-w:([\\d.]+)px; --kit-h:([\\d.]+)px;`));
  if (!m) throw new Error(`no card box for ${id}`);
  return [+m[1], +m[2], +m[3], +m[4]];
};
const flatBox = (id) => {
  const m = AI.match(new RegExp(`id="SCENE-${id}"[^>]*style="left:([\\d.]+)px; top:([\\d.]+)px; width:([\\d.]+)px; height:([\\d.]+)px;`));
  if (!m) throw new Error(`no flat box for ${id}`);
  return [+m[1], +m[2], +m[3], +m[4]];
};
for (const [id, b] of Object.entries(INVENTORY)) {
  if (cardBox(id).join() !== b.join()) throw new Error(`${id} moved in the kit: ${cardBox(id)} vs inventory ${b}`);
}
const S = (b, k = 6) => [b[0], b[1], b[2] + k, b[3] + k];      // stage card + its 6 px hard shadow
// Everything the diagram ever draws (cards with shadow; the human gate also with its H-047 weight outline at -4 px).
const EL = {
  device: S(INVENTORY['ai-device']), gate: S(INVENTORY['ai-gate']), gateway: S(INVENTORY['ai-gateway']), cloud: S(INVENTORY['ai-cloud']),
  note: [795, 302, 280, 36], sug: [750, 399, 72, 16],
  out1: S(cardBox('ai-out-1')), out2: S(cardBox('ai-out-2')), out3: S(cardBox('ai-out-3')), out4: S(cardBox('ai-out-4')), out5: S(cardBox('ai-out-5')),
  oracle: flatBox('ai-oracle'), evidence: flatBox('ai-evidence'),
  human: [986, 426, 220, 110],
  // connectors (bounding boxes of the kit paths)
  lnGate: [491, 316, 18, 8], lnBlocked: [491, 430, 70, 20], lnGateway: [600, 236, 109, 34], lnCloud: [931, 236, 28, 8],
  lnSug: [736, 391, 8, 32], lnEv: [563, 562, 36, 8], lnReview: [941, 502, 48, 8],
};
const HUMAN_LABEL = [1038, 450, 148, 56];   // `Human review and authority`, Space Grotesk 700 20/28, two lines (card x + 2 border + 46)

// ------------------------------------------------------------------ H-047 camera (KIT-02 D6-D9, KIT-05b D23)
// "The review gate fills the right third" is reached by the camera, never by resizing the box. One camera.js move,
// 0.6 s power2.inOut at the H-047 cut, wide -> 1.4 centred at world (821, 410): the gate (shadow + weight) spans viewport
// x871-1179, i.e. it sits in and fills most of the right third (x853-1280) while its label stays inside title-safe and
// the `Repair proposals` card with its `Suggested` tag stays whole to its left. 1.8 would fill the third completely but
// crops `Purpose authorization` and pushes the route footnote to the frame edge (work/HK-04-deviations.md D5).
const CAM = { cx: 821, cy: 410, s: 1.4, at: 10, duration: 0.6 };
const SAFE = [64, 36, 1216, 630];          // action-safe left/top/right; bottom = the reserved caption strip top
const TITLE = [128, 72, 1152, 648];
const STRIP = [128, 630, 1024, 58];
const overlap = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
const inside = (v, r) => v[0] >= r[0] && v[1] >= r[1] && v[0] + v[2] <= r[2] && v[1] + v[3] <= r[3];
const view = (b, p) => [640 + (b[0] - p.cx) * p.s, 360 + (b[1] - p.cy) * p.s, b[2] * p.s, b[3] * p.s];
const WIDE = { cx: 640, cy: 360, s: 1 };
const ease2 = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);   // power2.inOut (camera.js)
const moveClear = (a, b, list) => {
  for (let i = 0; i <= 30; i++) {
    const u = ease2(i / 30);
    const oa = [640 - a.cx * a.s, 360 - a.cy * a.s], ob = [640 - b.cx * b.s, 360 - b.cy * b.s];
    const s = a.s + (b.s - a.s) * u, ox = oa[0] + (ob[0] - oa[0]) * u, oy = oa[1] + (ob[1] - oa[1]) * u;
    for (const [k, w] of list) if (overlap([w[0] * s + ox, w[1] * s + oy, w[2] * s, w[3] * s], STRIP)) return `${k} at sample ${i}`;
  }
  return null;
};
for (const [k, b] of Object.entries(EL)) if (b[1] + b[3] > 630) throw new Error(`${k} reaches the reserved strip y630 (wide pose)`);
const hit = moveClear(WIDE, CAM, Object.entries(EL));
if (hit) throw new Error(`H-047 camera move crosses the caption strip: ${hit}`);
const hv = view(EL.human, CAM);
if (!inside(hv, SAFE)) throw new Error(`human gate leaves action-safe at the H-047 pose: ${hv.map(r3)}`);
if (hv[0] + hv[2] / 2 < 1280 * 2 / 3) throw new Error('human gate centre is not in the right third');
if (!inside(view(HUMAN_LABEL, CAM), TITLE)) throw new Error('`Human review and authority` leaves title-safe at the H-047 pose');
if (!inside(view(EL.out5, CAM), SAFE)) throw new Error('`Repair proposals` + `Suggested` must stay whole beside the gate');
if (CAM.s < 1 || CAM.s > 1.8 || CAM.duration < 0.6 || CAM.duration > 1.1) throw new Error('camera outside KIT-02 ranges');
const cropped = Object.entries(EL).filter(([, b]) => { const v = view(b, CAM); return !inside(v, [0, 0, 1280, 720]) && overlap(v, [0, 0, 1280, 720]); }).map(([k]) => k);

// ------------------------------------------------------------------ markup
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const body = `
  <div id="SCENE-stage" class="kit-stage" data-kit-state="${ID}">
    <div id="SCENE-world" class="kit-world">
      ${GRID}
      ${AI.split('\n').join('\n      ')}
    </div>
  </div>`;

// ------------------------------------------------------------------ timeline (scene-local seconds; 0 = film 62.0)
// Storyboard ms are whole frames (HK-03 D8): 350 ms -> 10 f, 450 ms -> 14 f, 60 ms -> 2 f; 500 / 400 / 200 ms are exact.
const CALLS = `
    var tl = gsap.timeline({ paused: true });
    var F = 1 / 30; /* quantum: 350 ms -> 10 f, 450 ms -> 14 f, 60 ms -> 2 f (HK-03 D8) */
    var W = "#SCENE-world", AI = "#SCENE-ai", ends = {};

    /* Every starting state as a hold at 0 (KIT-05b D24: first, once; never also kitDgFade these elements). */
    kitAiSetup(tl, AI, { state: "empty" });

    /* H-037 (0-1, film 62): hard cut onto the bone stage; the device card expands .94 -> 1 over 500 ms with its lock
       and the editable heading ai-boundary-label. Local evidence custody, not on-device inference. */
    ends.device = kitAiDevice(tl, AI, { at: 0, duration: 0.5 });

    /* H-038 (1-2): the three local rows (capture · deterministic validation · encrypted storage) show; the masking bands
       sweep left to right over 450 ms (14 f; three covers 2 f apart) over static hatch fields. No value exists under
       any field. KIT-05b kitAiMask, not the KIT-05d FX-04 sweep (KIT-05d D2/D9). */
    ends.mask = kitAiMask(tl, AI, { at: 1, sweep: 14 * F, stagger: 2 * F });

    /* H-039 (2-3): Purpose authorization; the arrow extends 500 ms to the gate; the unlabelled trace-grey branch stops
       at the outlined octagon outside the gate. The gate stays CLOSED through H-039 (KIT-05b D7/D23). */
    ends.blocked = kitAiRoute(tl, AI, { state: "blocked", at: 2, duration: 0.5 });

    /* H-040 (3-4): at the cut the gate opens for the authorized route; gateway and approved cloud model show and the
       connectors draw (500 ms in all). */
    ends.allowed = kitAiRoute(tl, AI, { state: "allowed", at: 3 });

    /* H-041 (4-5): the diagram holds at 1.0; route conditions fade in under the cloud route over 350 ms (10 f). */
    ends.footnote = kitAiFootnote(tl, AI, { at: 4, duration: 10 * F });

    /* H-042 (5-6): five cards fan out of the cloud model, 500 ms, 60 ms (2 f) stagger; Workflow discovery foremost. */
    ends.fan = kitAiFan(tl, AI, { at: 5, duration: 0.5, stagger: 2 * F, lead: 1 });

    /* H-043 (6-7): Agent-definition generation .95 -> 1 over 400 ms; dashed 1 -> 2 connector labelled Suggested. */
    ends.card2 = kitAiForward(tl, AI, 2, { at: 6, duration: 0.4 });
    ends.suggested = kitAiSuggested(tl, AI, { at: 6, duration: 0.4 });

    /* H-044 (7-8): Scenario generation comes forward; the separate, unlabelled test oracle outline draws 350 ms (10 f). */
    ends.card3 = kitAiForward(tl, AI, 3, { at: 7, duration: 0.4 });
    ends.oracle = kitAiOracle(tl, AI, { at: 7, duration: 10 * F });

    /* H-045 (8-9): Verification assistance; dotted connector to the Independent evidence box, 450 ms (14 f). */
    ends.card4 = kitAiForward(tl, AI, 4, { at: 8, duration: 0.4 });
    ends.evidence = kitAiEvidence(tl, AI, { at: 8, duration: 14 * F });

    /* H-046 (9-10): Repair proposals (with its Suggested tag) appears 400 ms, then the separate human review gate and the
       dashed review connector from the proposal only. Nothing leaves the gate. */
    ends.card5 = kitAiForward(tl, AI, 5, { at: 9, duration: 0.4 });
    ends.human = kitAiHumanGate(tl, AI, { at: 9.4 });

    /* H-047 (10-11): the gate outline gains ink weight over 200 ms; the camera reaches "fills the right third"
       (0.6 s, power2.inOut, 1 -> ${CAM.s}); Suggested stays on the proposal to its left. Ends on the held frame; H-048 hard-cuts. */
    ends.authority = kitAiAuthority(tl, AI, { at: 10, duration: 0.2 });
    var cams = [kitCameraToAnchor(tl, W, ${JSON.stringify({ x: CAM.cx - 1, y: CAM.cy - 1, width: 2, height: 2 })}, { at: ${CAM.at}, duration: ${CAM.duration}, scale: ${CAM.s} })];

    /* Build-time schedule for QA (read by work/qa-hk04.js); no playback logic reads it. */
    window.__hk04 = { ends: ends, camera: cams, pose: ${JSON.stringify(CAM)} };
    window.__timelines["${ID}"] = tl;`;

// Every literal time in the calls sits on the 30 fps grid (F-expressions are whole frames by construction).
for (const m of CALLS.matchAll(/\b(?:at|duration|stagger|sweep)"?:\s*([\d.]+)(?!\s*\*)/g)) {
  if (Math.abs(Math.round(+m[1] * 30) - +m[1] * 30) > 1e-6) throw new Error(`time ${m[0]} is off the 30 fps grid`);
}
// Helper order: kitAiSetup first, then the KIT-05b timing positions in time order.
const order = [...CALLS.matchAll(/kit(Ai\w+|CameraToAnchor)\(tl, \w+,(?: \d,)? \{[^}]*?at: ([\d.]+)/g)].map((m) => +m[2]);
if (!CALLS.trim().split('\n').find((l) => /kitAi\w+\(/.test(l)).includes('kitAiSetup')) throw new Error('kitAiSetup must be the first kitAi call');
for (let i = 1; i < order.length; i++) if (order[i] < order[i - 1]) throw new Error('kitAi helpers out of time order');

// ------------------------------------------------------------------ scene-local styles
const HK4_STYLE = `
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }`;

// Variables: exactly the keys the scene binds (KIT-05b D23): ai-boundary-label .. -13 and -17. No wordmark (no entry draws it).
function collectVars(markup) {
  const out = new Map();
  for (const m of markup.matchAll(/data-var-text="([^"]+)"[^>]*>([^<]*)</g)) {
    const label = m[1] === 'ai-boundary-label' ? 'AI boundary title' : `AI boundary label ${m[1].split('-').pop()}`;
    if (!out.has(m[1])) out.set(m[1], { id: m[1], type: 'string', label, default: m[2] });
  }
  return [...out.values()];
}
const vars = collectVars(body);
const EXPECT_KEYS = ['ai-boundary-label', ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17].map((n) => `ai-boundary-label-${n}`)];
if (vars.map((v) => v.id).sort().join() !== EXPECT_KEYS.slice().sort().join()) throw new Error(`unexpected variable keys: ${vars.map((v) => v.id)}`);
if (vars[0].id !== 'ai-boundary-label' || vars[0].default !== 'LOCAL: private evidence · exclusions · masking') throw new Error('ai-boundary-label must be the device heading');

// Exact copy: storyboard H-037-H-047 + STG-08 / GAP-STG-H-ai-detail strings only.
const ALLOWED = new Set(['LOCAL: private evidence · exclusions · masking', 'capture · deterministic validation · encrypted storage',
  'capture', 'deterministic validation', 'encrypted storage', 'Purpose authorization', 'Oryn-managed LiteLLM gateway',
  'Approved cloud model', 'US processing · zero content retention after processing · no training', 'Workflow discovery',
  'Agent-definition generation', 'Scenario generation', 'Verification assistance', 'Repair proposals', 'Suggested',
  'Human review and authority', 'Independent evidence']);
const texts = [...body.replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/>([^<>]+)</g)].map((m) => m[1].trim()).filter(Boolean);
for (const t of texts) if (!ALLOWED.has(t)) throw new Error(`text not in the storyboard/inventory copy: "${t}"`);
// Forbidden wording / glyphs (SO-O3, KIT-05b D4/D5): `Approved cloud model` is the one exact string allowed to say Approved.
const scrubbed = texts.filter((t) => t !== 'Approved cloud model').join('\n');
if (/Verified|Approved|\blive\b|running|certified|compliant|in production|real data|ShieldCheck|lucide|✓|✔/i.test(scrubbed + body.replace(/Approved cloud model/g, '')))
  throw new Error('forbidden wording, icon set or check glyph');
if (/kit-dg-check|polygon/.test(AI)) throw new Error('no check mark and no triangle in the AI boundary');

const header = `<!--
  ${ID} (HK-04): H3 local and cloud AI boundary, H-037-H-047, film 01:02-01:13, host 62/11, scene-local 0-11.
  GENERATED by work/build-hk04.mjs from assets/kit/snippets/ (stage, camera.js, diagrams: ai-boundary, KIT-05b);
  edit the builder and re-run it rather than this file. H-037 and H-048 are hard cuts: no transition layer here.
  The diagram is the specified v1.0 design (docs/architecture/cloud-inference.md, implementation pending), never a
  product screenshot and never shown as running. No cyan, no audio, no captions.
  Decisions and deviations: work/HK-04-notes.md, work/HK-04-deviations.md.
-->`;

let file = `${header}
<template>
  <style>
${HK4_STYLE}
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(diagrams, 'style'))}
  </style>
  <div id="root" data-composition-id="${ID}" data-width="1920" data-height="1080" data-composition-variables='${JSON.stringify(vars).replace(/'/g, '&#39;')}'>${body}
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
${DG_SCRIPT}
${CALLS}
  </script>
</template>
`;
file = file.replaceAll('SCENE-', P);

// ------------------------------------------------------------------ static guards
for (const m of file.matchAll(/data-(start|duration|media-start)="([^"]+)"/g)) {
  if (Math.abs(Math.round(+m[2] * 30) - +m[2] * 30) > 1e-6) throw new Error(`data-${m[1]}="${m[2]}" is not a multiple of 1/30 s`);
}
const banned = stripComments(file).match(/setTimeout|setInterval|Date\.now|Math\.random|requestAnimationFrame|fetch\(|\.play\(|\.pause\(|currentTime|playbackRate\s*=|repeat:\s*-1|onUpdate/g)
  || stripComments(CALLS).match(/tl\.set\(|gsap\.set\(|reduced:\s*true|kitDgFade|kitVerifiedRingClose|executing/g);
if (banned) throw new Error(`banned API ${banned[0]}`);
if (/2FD8FF|47,\s*216,\s*255/i.test(file)) throw new Error('cyan: nothing executes in the AI boundary');
if (/<script[^>]+src=/.test(file)) throw new Error('no script tags with src (GSAP is the root global)');
if (/<audio\b|<video\b|kit-sub|class="clip/.test(body)) throw new Error('no audio, media, caption host or timed clip in HK-04');
if (/filter\s*:/.test(HK4_STYLE)) throw new Error('no CSS filters');
writeFileSync(join(ROOT, `compositions/${ID}.html`), file);
console.log(`wrote compositions/${ID}.html (${(file.length / 1024).toFixed(1)} KB), ${vars.length} variables`);
console.log(JSON.stringify({ camera: CAM, humanView: hv.map(r3), cropped }));
