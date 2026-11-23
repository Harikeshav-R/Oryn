// KIT-01 QA harness builder. Generates a disposable single-scene HyperFrames project from the kit snippets,
// syncs the kit into it with the real sync.mjs, and leaves the project for lint / check / snapshot.
// It is NOT a film scene and is never synced into hackathon/ or launch/. Delete the output after QA.
//
//   node demo/video/stage-kit/harness/build-harness.mjs --gsap <path-to-local-gsap.min.js> [--out <dir under stage-kit/work>]
//
// GSAP is vendored from a local file (no network). The harness mounts copied snippet markup in ONE scene template,
// prefixes every id with `qa-`, builds ONE paused timeline, and starts at local time 0 with an explicit 18 s duration.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const KIT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };

const gsapFile = opt('--gsap');
if (!gsapFile || !existsSync(gsapFile)) {
  console.error('usage: build-harness.mjs --gsap <local gsap.min.js> [--out <dir>]\n(no network: GSAP must be a local file)');
  process.exit(2);
}
const out = resolve(opt('--out') ?? join(KIT, 'work', 'harness-project'));
if (!out.startsWith(join(KIT, 'work') + sep)) {
  console.error(`refusing to write outside ${join(KIT, 'work')}: ${out}`);
  process.exit(2);
}

const DURATION = 18; // explicit scene duration in seconds (540 frames at 30 fps)
const PREFIX = 'qa-';

const read = (rel) => readFileSync(join(KIT, rel), 'utf8');
const block = (text, name) => {
  const m = text.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!m) throw new Error(`missing kit block "${name}"`);
  return m[1];
};
const styleBody = (b) => b.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
const scriptBody = (b) => b.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const GRID = '<div class="kit-grid" aria-hidden="true" data-layout-ignore data-layout-allow-overflow></div>';
const worldInner = (b) => {
  const m = b.match(/<div id="SCENE-world" class="kit-world">([\s\S]*)\n  <\/div>\n<\/div>\s*$/);
  if (!m) throw new Error('cannot find world wrapper in stage block');
  return m[1].replace(GRID, '').trim();
};

const stage = read('snippets/stage.html');
const montage = read('snippets/montage.html');
const fonts = read('snippets/fonts.css');

const vars = montage.match(/data-composition-variables='(\[[\s\S]*?\])'/);
if (!vars) throw new Error('montage.html is missing its variable declaration');
JSON.parse(vars[1]); // must be valid JSON
const varsAttr = vars[1].replace(/\s*\n\s*/g, ' ');

const world = [
  GRID,
  worldInner(block(stage, 'card')),
  worldInner(block(stage, 'collage')),
  // Each montage fragment sits in a harness-only layer so the harness can show/hide it without touching the
  // fragment's own opacity (STG-13 textures carry their dimming as CSS opacity).
  ...[['cal', 'calendar'], ['tb', 'toolbar'], ['dlg', 'dialog'], ['tkt', 'ticket'], ['m1', 'memory-slot-1'], ['m2', 'memory-slot-2'], ['m3', 'memory-slot-3']]
    .map(([id, n]) => `<div id="SCENE-L-${id}" class="qa-layer">${block(montage, n)}</div>`),
].join('\n    ');

const timeline = `
    var tl = gsap.timeline({ paused: true });
    var ALL = ["#qa-card", "#qa-c1", "#qa-c2", "#qa-c3", "#qa-marks", "#qa-L-cal", "#qa-L-tb", "#qa-L-dlg", "#qa-L-tkt",
               "#qa-L-m1", "#qa-L-m2", "#qa-L-m3"];
    tl.set(ALL, { opacity: 0 }, 0);
    function show(sel, t) { tl.set(sel, { opacity: 1 }, t); }
    function hide(sel, t) { tl.set(sel, { opacity: 0 }, t); }

    /* 0.0-1.0 empty field.  1.0 card enters (1.0..1.7), leaves at 4.0. */
    kitStageEnter(tl, ["#qa-card"], { at: 1.0 });
    hide("#qa-card", 4.0);

    /* 4.0 collage enters (4.0, 4.06, 4.12, 4.18; last ends 4.88), leaves at 8.0. */
    kitStageEnter(tl, ["#qa-c1", "#qa-c2", "#qa-c3", "#qa-marks"], { at: 4.0 });
    hide(["#qa-c1", "#qa-c2", "#qa-c3", "#qa-marks"], 8.0);

    /* World pan: out 5.5..6.5, back 7.0..8.0. The grid is a child of the world, so it must pan with it. */
    kitStageAssertPan(-96, -60);
    tl.to("#qa-world", { x: -96, y: -60, duration: 1.0, ease: "power2.inOut" }, 5.5);
    tl.to("#qa-world", { x: 0, y: 0, duration: 1.0, ease: "power2.inOut" }, 7.0);

    /* STG-12 montage beats, 1.0 s slots. */
    show("#qa-L-tb", 8.0);  kitMontageEdgeIn(tl, "#qa-tb", { at: 8.0 });          hide("#qa-L-tb", 9.0);
    show("#qa-L-cal", 9.0); kitMontageCalendarPush(tl, "#qa-cal", { at: 9.0 });   hide("#qa-L-cal", 10.0);
    show("#qa-L-dlg", 10.0); kitMontageToastIn(tl, "#qa-dlg", { at: 10.0 });      hide("#qa-L-dlg", 11.0);
    show("#qa-L-tkt", 11.0); kitMontageSlipIn(tl, "#qa-tkt", { at: 11.0 });       hide("#qa-L-tkt", 12.0);

    /* STG-13 textures: slot 1 + foreground 12..14, slot 2 14..16, optional slot 3 16..18. */
    show("#qa-L-m1", 12.0); kitTextureDrift(tl, "#qa-memory-1-img", { at: 12.0 });
    kitStageEnter(tl, ["#qa-memory-fg"], { at: 12.0 });
    hide("#qa-L-m1", 14.0);
    show("#qa-L-m2", 14.0); kitTextureDrift(tl, "#qa-memory-2-img", { at: 14.0 });
    hide("#qa-L-m2", 16.0);
    show("#qa-L-m3", 16.0); kitTextureDrift(tl, "#qa-memory-3-img", { at: 16.0 });

    window.__timelines["stage-qa"] = tl;`;

const scene = `<template>
  <style>
    #root { position: absolute; inset: 0; overflow: hidden; background: #F6F6F3; }
    .qa-layer { position: absolute; left: 0; top: 0; width: 1280px; height: 720px; }
${fonts}
${styleBody(block(stage, 'style'))}
${styleBody(block(montage, 'style'))}
  </style>
  <div id="root" data-composition-id="stage-qa" data-width="1920" data-height="1080" data-composition-variables='${varsAttr}'>
  <div id="qa-stage" class="kit-stage" data-kit-state="qa">
  <div id="qa-world" class="kit-world">
    ${world}
  </div>
  </div>
  </div>
  <script>
${scriptBody(block(stage, 'script'))}
${scriptBody(block(montage, 'script'))}
${timeline}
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
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DURATION}" data-width="1920" data-height="1080">
      <div id="stage-qa" data-composition-id="stage-qa" data-composition-src="compositions/stage-qa.html"
        data-start="0" data-duration="${DURATION}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'compositions'), { recursive: true });
mkdirSync(join(out, 'assets', 'vendor'), { recursive: true });
cpSync(gsapFile, join(out, 'assets', 'vendor', 'gsap.min.js'));
writeFileSync(join(out, 'index.html'), index);
writeFileSync(join(out, 'compositions', 'stage-qa.html'), scene);
writeFileSync(join(out, 'hyperframes.json'), JSON.stringify({
  $schema: 'https://hyperframes.heygen.com/schema/hyperframes.json',
  paths: { blocks: 'compositions', components: 'compositions/components', assets: 'assets' },
  media: { autoProxy: true },
}, null, 2) + '\n');
writeFileSync(join(out, 'meta.json'), JSON.stringify({ id: 'kit-harness', name: 'kit-harness' }, null, 2) + '\n');

// Exercise the real sync against the harness project (index.html now exists).
const sync = spawnSync(process.execPath, [join(KIT, 'sync.mjs'), '--target', out], { encoding: 'utf8' });
process.stdout.write(sync.stdout);
process.stderr.write(sync.stderr);
if (sync.status !== 0) process.exit(sync.status ?? 1);
console.log(`harness ready: ${out}`);
