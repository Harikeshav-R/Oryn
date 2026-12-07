// KIT-02 camera QA harness builder (FRT-04 / FRT-05). Generates one disposable HyperFrames project per cut, each a
// whole 180 s film (frames 0-5399 at 30 fps) with ONE kit-owned QA scene mounted at the sample clip's storyboard
// time. The scene frames a real product clip from its real sidecar anchors with kitCameraToAnchor and shows the
// storyboard's own subtitle cues on a viewport-fixed strip. It is NOT a film scene and is never synced into
// demo/video/hackathon or demo/video/launch. Delete the output after QA.
//
//   node demo/video/stage-kit/harness/build-camera-harness.mjs --gsap <local gsap.min.js> [--cut hackathon|launch|all]
// Output: demo/video/stage-kit/work/harness-camera-<cut>/ , each with a copy of harness/editor.html (FRT-05 scrubber).
// Preview each with `npx hyperframes preview`, then open
// http://localhost:<port>/api/projects/harness-camera-<cut>/preview/editor.html?hackathon=<api url>&launch=<api url>.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CLIPS = resolve(KIT, '..', 'clips');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };

const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-camera-harness.mjs --gsap <local gsap.min.js> [--cut hackathon|launch|all]\n(no network: GSAP must be a local file)');
  process.exit(2);
}
const cutArg = opt('--cut') ?? 'all';

const FILM_SECONDS = 180; // whole film: 5400 frames, 0-5399
const SCENE = 'camera-qa';
const PREFIX = 'cq-';

// Per cut: the sample clip, its storyboard mount time, where it sits in the world, the storyboard's own subtitle
// cues for the entries it covers (verbatim, scene-local seconds) and the QA camera moves (anchor null = wide).
const CUTS = {
  hackathon: {
    clip: 'hk-h4a-enroll',
    absStart: 82, // H-057-H-062, 01:22-01:28
    placement: null, // full frame
    cues: [[0, 1, 'Priya enrolls,'], [1, 1, 'sees the notice,'], [2, 1, 'chooses scope,'], [3, 1, 'and can pause.']],
    moves: [
      { anchor: 'notice', at: 0.5, duration: 0.8, scale: 1.4 },
      { anchor: 'continue', at: 2.0, duration: 0.7, scale: 1.8 },
      { anchor: 'exclusions', at: 3.5, duration: 0.9, scale: 1.3 },
      { anchor: null, at: 5.0, duration: 0.6, scale: 1.0 },
    ],
  },
  launch: {
    clip: 'lk-l4-privacy',
    absStart: 32, // L-035-L-046, 00:32-00:44
    placement: { x: 160, y: 40, width: 960, height: 540 }, // inside a stage card
    cues: [[0, 1, 'Start with consent.'], [1, 1, 'Exclude'], [2, 1, 'private surfaces.'], [4, 1, 'Mask'],
      [5, 1, 'sensitive fields'], [6, 1, 'before storage,'], [7, 1, 'with controls'], [8, 1, 'on your device.']],
    moves: [
      { anchor: 'capture-consent', at: 0.5, duration: 0.6, scale: 1.5 },
      { anchor: 'masked-fields', at: 2.0, duration: 0.8, scale: 1.6 },
      { anchor: 'companion-menu', at: 3.5, duration: 0.7, scale: 1.8 },
      { anchor: 'exclusions', at: 6.0, duration: 1.1, scale: 1.3 },
      { anchor: null, at: 10.0, duration: 1.0, scale: 1.0 },
    ],
  },
};

const cuts = cutArg === 'all' ? Object.keys(CUTS) : [cutArg];
for (const c of cuts) if (!CUTS[c]) { console.error(`unknown cut "${c}"`); process.exit(2); }

const read = (rel) => readFileSync(join(KIT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1];
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];

const stage = read('snippets/stage.html');
const fonts = read('snippets/fonts.css');
const camera = read('snippets/camera.js');
const MARKS = '<span class="kit-marks" aria-hidden="true" data-layout-ignore data-layout-allow-overflow><i class="h tl-h"></i><i class="v tl-v"></i><i class="h tr-h"></i><i class="v tr-v"></i><i class="h bl-h"></i><i class="v bl-v"></i><i class="h br-h"></i><i class="v br-v"></i></span>';
const fmt = (n) => +n.toFixed(4);

function build(cut) {
  const cfg = CUTS[cut];
  const sidecarPath = join(CLIPS, cut, `${cfg.clip}.json`);
  const clipPath = join(CLIPS, cut, `${cfg.clip}.mp4`);
  for (const p of [sidecarPath, clipPath]) if (!existsSync(p)) throw new Error(`missing input ${p} (produced by BOB-03d / CAP steps)`);
  const sidecar = JSON.parse(readFileSync(sidecarPath, 'utf8'));
  const clipSeconds = sidecar.durationSeconds;
  if (sidecar.frameCount !== Math.round(clipSeconds * 30) || sidecar.fps !== 30) throw new Error(`${cfg.clip}: expected 30 fps sidecar`);

  // Resolve every move with the real helper against the FULL sidecar before writing anything: a missing or
  // null anchor fails here exactly as it would in the scene.
  const ctx = vm.createContext({});
  vm.runInContext(camera, ctx);
  const fakeTl = { set() {}, fromTo() {} };
  const world = { id: 'world' };
  const placement = cfg.placement ?? ctx.KIT_CAMERA_FULL;
  const moves = cfg.moves.map((m) => {
    const frame = ctx.kitCameraFrameAt(sidecar, m.at + m.duration, 0);
    const rect = m.anchor ? ctx.kitCameraAnchorRect(sidecar, m.anchor, frame, placement) : ctx.KIT_CAMERA_FULL;
    const pose = ctx.kitCameraToAnchor(fakeTl, world, rect, { at: m.at, duration: m.duration, scale: m.scale });
    return { ...m, frame, rect: { ...rect }, pose: { x: pose.x, y: pose.y, scale: pose.scale }, end: pose.end };
  });

  // Inline only the anchors the scene uses, sidecar-shaped with full per-frame arrays (a composition may not fetch).
  const used = [...new Set(cfg.moves.map((m) => m.anchor).filter(Boolean))];
  const subset = {
    cut: sidecar.cut, clipId: sidecar.clipId, fps: sidecar.fps, coordinateSpace: sidecar.coordinateSpace,
    frameCount: sidecar.frameCount, durationSeconds: sidecar.durationSeconds,
    anchors: Object.fromEntries(used.map((n) => [n, sidecar.anchors[n]])),
  };

  const video = `<video id="SCENE-clip" class="clip SCENE-video" data-start="0" data-duration="${clipSeconds}" data-track-index="1" muted playsinline src="assets/clips/${cfg.clip}.mp4"></video>`;
  const p = cfg.placement;
  const worldBody = p
    ? `<div id="SCENE-card" class="kit-card" style="--kit-x:${p.x - 2}px; --kit-y:${p.y - 2}px; --kit-w:${p.width + 4}px; --kit-h:${p.height + 4}px;">
      <div class="kit-card-body">${video}</div>
      ${MARKS}
    </div>`
    : video;
  const cues = cfg.cues.map(([start, dur, text], i) =>
    `<p id="SCENE-cue-${i + 1}" class="clip SCENE-cue" data-start="${start}" data-duration="${dur}" data-track-index="${2 + i}">${text}</p>`).join('\n      ');

  const calls = moves.map((m) => {
    const rect = m.anchor
      ? `kitCameraAnchorRect(KIT_SIDECAR, ${JSON.stringify(m.anchor)}, kitCameraFrameAt(KIT_SIDECAR, ${m.at} + ${m.duration}, CLIP_START), PLACEMENT)`
      : 'KIT_CAMERA_FULL';
    return `    kitCameraToAnchor(tl, "#SCENE-world", ${rect}, { at: ${m.at}, duration: ${m.duration}, scale: ${m.scale} });`;
  }).join('\n');

  const qa = {
    cut, clipId: cfg.clip, absStart: cfg.absStart, clipSeconds, clipStart: 0, placement,
    moves: moves.map((m) => ({ anchor: m.anchor, frame: m.frame, at: m.at, duration: m.duration, end: fmt(m.end), scale: m.scale,
      rect: m.rect, pose: { x: fmt(m.pose.x), y: fmt(m.pose.y), scale: m.pose.scale } })),
    captionStrip: { x: 128, y: 630, width: 1024, height: 58 },
  };

  const scene = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
${fonts}
${styleBody(block(stage, 'style'))}
    /* Timed media: sized once in CSS, never tweened. The camera moves its untimed world wrapper. */
    .SCENE-video { position: absolute; left: 0; top: 0; width: ${p ? '100%' : '1280px'}; height: ${p ? '100%' : '720px'}; object-fit: contain; display: block; background: #FFFFFF; }
    /* FRT-06 subtitle strip: viewport-fixed (sibling of the world inside the stage), z 80, ink with bone text. */
    .SCENE-captions { position: absolute; left: 128px; top: 630px; width: 1024px; height: 58px; z-index: 80; pointer-events: none; }
    .SCENE-cue { position: absolute; inset: 0; margin: 0; box-sizing: border-box; padding: 8px 12px; display: flex; align-items: center; justify-content: center;
      background: #0A0A0A; color: #F6F6F3; font-family: "IBM Plex Mono", monospace; font-weight: 600; font-size: 15px; line-height: 1.3333; white-space: nowrap; text-align: center; }
  </style>
  <div id="root" data-composition-id="${SCENE}" data-width="1920" data-height="1080">
  <div id="SCENE-stage" class="kit-stage" data-kit-state="camera-qa">
    <div id="SCENE-world" class="kit-world">
      <div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>
      ${worldBody}
    </div>
    <div id="SCENE-captions" class="SCENE-captions" data-layout-allow-caption-zone>
      ${cues}
    </div>
  </div>
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${camera}
    var KIT_SIDECAR = ${JSON.stringify(subset)};
    var PLACEMENT = ${JSON.stringify(placement)};
    var CLIP_START = 0; /* scene-local data-start of #SCENE-clip */
    var tl = gsap.timeline({ paused: true });
${calls}
    /* Harness-only QA handle: scene scripts run in their own scope, so hand QA the scene's own helpers and data. */
    window.__kitCameraHarness = Object.assign(${JSON.stringify(qa)},
      { sidecar: KIT_SIDECAR, anchorRect: kitCameraAnchorRect, toAnchor: kitCameraToAnchor });
    window.__timelines["${SCENE}"] = tl;
  </script>
</template>
`.replaceAll('SCENE-', PREFIX);

  const index = `<!doctype html>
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
      <div id="${SCENE}" data-composition-id="${SCENE}" data-composition-src="compositions/${SCENE}.html"
        data-start="${cfg.absStart}" data-duration="${clipSeconds}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;

  const out = join(KIT, 'work', `harness-camera-${cut}`);
  // Rebuild in place: generated files are overwritten, .hyperframes/ (history, artifacts) survives a rebuild.
  // Delete the directory by hand for a clean build.
  mkdirSync(join(out, 'compositions'), { recursive: true });
  mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
  mkdirSync(join(out, 'assets', 'clips'), { recursive: true });
  cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
  cpSync(clipPath, join(out, 'assets', 'clips', `${cfg.clip}.mp4`));
  writeFileSync(join(out, 'index.html'), index);
  cpSync(join(KIT, 'harness', 'editor.html'), join(out, 'editor.html')); // preview tool; never mounted from index.html
  writeFileSync(join(out, 'compositions', `${SCENE}.html`), scene);
  writeFileSync(join(out, 'hyperframes.json'), JSON.stringify({
    $schema: 'https://hyperframes.heygen.com/schema/hyperframes.json',
    paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' },
    media: { autoProxy: true },
  }, null, 2) + '\n');
  writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: `kit-camera-${cut}`, name: `kit-camera-${cut}` }, null, 2) + '\n');
  writeFileSync(join(out, 'qa-expected.json'), JSON.stringify(qa, null, 2) + '\n');

  const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
  process.stdout.write(sync.stdout);
  process.stderr.write(sync.stderr);
  if (sync.status !== 0) process.exit(sync.status ?? 1);
  console.log(`harness ready: ${out} (scene ${SCENE} at ${cfg.absStart}s for ${clipSeconds}s, ${moves.length} camera moves)`);
}

try {
  for (const c of cuts) build(c);
} catch (err) {
  console.error(`build-camera-harness: ${err.message}`);
  process.exit(1);
}
