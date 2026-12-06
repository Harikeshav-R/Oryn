import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(kit, 'snippets/stage.html'), 'utf8');
const block = (name) => {
  const match = source.match(new RegExp(`<!-- kit:begin ${name} -->\\n([\\s\\S]*?)\\n<!-- kit:end ${name} -->`));
  if (!match) throw new Error(`missing block ${name}`);
  return match[1].replaceAll('SCENE-', 'qa-');
};
const stageStyle = block('style');
const railStyle = block('film2-rail-style');
const rail = block('film2-rail');
const script = block('film2-rail-script');
const gsap = readFileSync(resolve(kit, '../hackathon/assets/vendor/gsap.min.js'), 'utf8');
const fonts = readFileSync(resolve(kit, 'snippets/fonts.css'), 'utf8').replaceAll('assets/kit/fonts/', '../assets/fonts/');
const page = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts} body { margin: 0; }</style>${stageStyle}${railStyle}</head><body>
<div class="kit-stage" style="--kit-scale:1"><div class="kit-world" id="qa-world"><div class="kit-grid"></div></div>${rail}</div>
<script>${gsap}</script>${script}<script>
window.tl = gsap.timeline({paused:true});
kitFilm2RailSetup(tl, '#qa-rail', [{at:0, active:'Watch'}, {at:68, active:'Learn'}, {at:96, active:'Run'}, {at:144, active:'Check'}, {at:162, active:'Guide'}, {at:176, active:'Fix'}]);
kitFilm2RailIn(tl, '#qa-rail', {at:32}); kitFilm2RailOut(tl, '#qa-rail', {at:49.5});
kitFilm2RailIn(tl, '#qa-rail', {at:68}); kitFilm2RailOut(tl, '#qa-rail', {at:197.5});
tl.fromTo('#qa-world', {x:0}, {x:120, duration:1}, 90);
</script></body></html>`;
const out = resolve(kit, 'harness/film2-kit02.html');
writeFileSync(out, page);
console.log(out);
