#!/usr/bin/env node
// F2-AUD-01 deterministic score assembler for demo/video/film2.
// Rebuild:  cd demo/video/film2 && node work/AUD-01-assemble.mjs .
// Adapts the stock demo-video-pipeline `audio-assemble.mjs` (same planner, recipes, renderer, dither and guide)
// with three Film 2 additions: (1) per-cue picture overrides from work/AUD-01-cues.json (the storyboard is
// read-only), (2) stems copied to assets/audio/ for mounting, (3) sha256 of every output recorded in the ledger.
// The stock modules are loaded from the skill directory (override with AUD_SKILL_DIR); their hashes are recorded.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const SKILL = process.env.AUD_SKILL_DIR || path.join(os.homedir(), '.agents/skills/demo-video-pipeline/assets/scripts/audio');
const load = f => import(path.join(SKILL, f));
const { root, audio, json, save, entries, ff, sha, duration } = await load('common.mjs');
const { makeGrid, planCues } = await load('cue-score.mjs');
const { gainExpression, duckPoints, selectRecipe, musicLowpass } = await load('cue-recipes.mjs');
const { renderPcm, writePcm } = await load('cue-dither.mjs');
const { renderCues } = await load('cue-render.mjs');

if (process.argv.includes('--help')) { console.log('node work/AUD-01-assemble.mjs ROOT   (ROOT = demo/video/film2)'); process.exit(0); }
fs.mkdirSync(audio, { recursive: true });
const stems = path.join(root, 'assets/audio');
fs.mkdirSync(stems, { recursive: true });

const es = entries(), end = es.at(-1).end;
const grid = json(path.join(audio, 'beat-grid.json'));
const sources = json(path.join(audio, 'sources.json'));
const overrides = json(path.join(root, 'work/AUD-01-cues.json')).cues;
const beat = makeGrid(grid, end);

// (1) Apply picture overrides: every storyboard cue (entry, name, time) must have exactly one override, and vice versa.
const key = (id, c) => `${id}|${c.name}|${c.time}`;
const byKey = new Map();
for (const o of overrides) {
  const k = key(o.entry, o);
  if (byKey.has(k)) throw new Error(`duplicate override ${k}`);
  byKey.set(k, o);
}
for (const e of es) {
  e.sfx = e.sfx.map(c => {
    const o = byKey.get(key(e.id, c));
    if (!o) throw new Error(`no override for ${e.id} ${c.name}@${c.time}`);
    byKey.delete(key(e.id, c));
    const { entry, ...rest } = o;
    return rest;
  });
}
if (byKey.size) throw new Error(`overrides without a storyboard cue: ${[...byKey.keys()].join(', ')}`);

const file = item => path.resolve(audio, item.file);
const checkSource = (item, label) => {
  if (!item?.file || !item.rights || !item.credit) throw new Error(`${label}: file, rights and credit required`);
  if (!fs.existsSync(file(item))) throw new Error(`${label}: source not found: ${item.file}`);
  const hash = sha(file(item));
  if (item.sha256 && item.sha256 !== hash) throw new Error(`${label}: sha256 differs from the recorded value`);
  return { ...item, sha256: hash };
};
const music = checkSource(sources.music, 'music');
const score = planCues(es, sources, grid);
const used = new Map(), rotations = new Map();
for (const c of score.cues) {
  if (c.status !== 'placed') continue;
  const spec = sources.sfx?.[c.name];
  if (!spec) throw new Error(`missing effect ${c.name}`);
  const index = rotations.get(c.name) ?? 0;
  rotations.set(c.name, index + 1);
  c.recipe = selectRecipe(spec, index);
  c.recipe.layers = c.recipe.layers.map((layer, i) => checkSource(layer, `${c.name} layer ${i}`));
  used.set(c.name, spec);
}

const m = sources.music, offset = m.offset ?? 0;
if (offset < 0 || duration(file(m)) + 0.001 < offset + end) throw new Error('music source is shorter than the selected window');
const musicFilters = [`atrim=start=${offset}:duration=${end}`, 'asetpts=PTS-STARTPTS', `volume=${m.gainDb ?? -8}dB`];
if (m.highpassHz) musicFilters.push(`highpass=f=${m.highpassHz}`);
if (m.lowpassHz) musicFilters.push(`lowpass=f=${m.lowpassHz}`);
for (const e of es) {
  const settings = sources.musicStates?.[e.music];
  if (!settings) continue;
  if (settings.gainDb != null) musicFilters.push(`volume=${settings.gainDb}dB:enable='between(t,${e.start},${e.end})'`);
  if (settings.lowpassHz != null) musicFilters.push(`lowpass=f=${settings.lowpassHz}:enable='between(t,${e.start},${e.end})'`);
}
const gainKeys = (m.automation ?? []).filter(p => p.gainDb != null);
if (gainKeys.length) musicFilters.push(`volume='${gainExpression(gainKeys)}':eval=frame`);
for (const d of m.duck ?? []) musicFilters.push(`volume='${gainExpression(duckPoints(d))}':eval=frame`);
if (m.fadeIn) musicFilters.push(`afade=t=in:st=0:d=${m.fadeIn}`);
if (m.fadeOut) musicFilters.push(`afade=t=out:st=${Math.max(0, end - m.fadeOut)}:d=${m.fadeOut}`);
renderPcm(['-i', file(m), '-af', musicFilters.join(','), '-t', String(end)], path.join(audio, 'music.wav'), 2, musicLowpass(m.automation ?? []));

const placed = score.cues.filter(c => c.status === 'placed');
const sfx = renderCues(placed, sources, file, end);
writePcm(Buffer.from(sfx.buffer, sfx.byteOffset, sfx.byteLength), path.join(audio, 'sfx.wav'), 2);

const peaks = {};
for (const [name, limit] of [['music', -1.5], ['sfx', -3]]) {
  const result = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', path.join(audio, `${name}.wav`), '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' });
  if (result.error || result.status !== 0) throw new Error(`peak analysis failed: ${result.error || result.stderr}`);
  const match = result.stderr.match(/max_volume:\s*(-?[\d.]+)\s*dB/);
  if (!match) throw new Error(`peak analysis missing for ${name}`);
  peaks[name] = Number(match[1]);
  if (peaks[name] > limit) throw new Error(`${name} peaks at ${peaks[name]} dBFS (limit ${limit}); rebalance the stem`);
}

// Guide: generated beeps and ticks only; 3 s pre-roll outside film time; never mounted.
const guideEvents = [], sections = [];
for (const [i, e] of es.entries()) {
  if (!i || e.section !== es[i - 1].section) {
    sections.push({ section: e.section, time: e.start });
    for (const d of [1.5, 1, 0.5]) guideEvents.push({ entry: e.id, filmTime: e.start - d, frequency: 880, duration: 0.09, gainDb: -12, kind: 'section' });
  }
  const spoken = e.vo && e.vo !== '—';
  if (!spoken) continue;
  const prev = es[i - 1], sentence = !prev || !prev.vo || prev.vo === '—' || /[.!?][”"]?$/.test(prev.vo);
  const oncam = e.oncam === 'true';
  guideEvents.push({ entry: e.id, filmTime: e.start, frequency: oncam ? 500 : sentence ? 1800 : 1200, duration: oncam ? 0.03 : sentence ? 0.045 : 0.025, gainDb: oncam ? -20 : sentence ? -14 : -18, kind: oncam ? 'take-reference' : sentence ? 'sentence' : 'phrase' });
}
const gf = guideEvents.map((g, i) => `sine=frequency=${g.frequency}:sample_rate=48000:duration=${g.duration},volume=${g.gainDb}dB,afade=t=in:d=0.005,afade=t=out:st=${Math.max(0, g.duration - 0.008)}:d=0.008,adelay=${Math.round((g.filmTime + 3) * 48000)}S:all=1[g${i}]`);
ff(['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=mono', '-filter_complex', `${gf.join(';')};[0:a]${guideEvents.map((_, i) => `[g${i}]`).join('')}amix=inputs=${guideEvents.length + 1}:duration=first:normalize=0,atrim=duration=${end + 3}[out]`, '-map', '[out]', '-t', String(end + 3), '-c:a', 'pcm_s16le', path.join(audio, 'guide.wav')]);

// (2) Stems for mounting; guide, teleprompter and preview are never copied.
for (const n of ['music', 'sfx']) fs.copyFileSync(path.join(audio, `${n}.wav`), path.join(stems, `${n}.wav`));

// (3) Ledgers.
const outputs = Object.fromEntries(['music.wav', 'sfx.wav', 'guide.wav'].map(f => [`audio/${f}`, { sha256: sha(path.join(audio, f)), seconds: duration(path.join(audio, f)) }]));
for (const n of ['music', 'sfx']) outputs[`assets/audio/${n}.wav`] = { sha256: sha(path.join(stems, `${n}.wav`)), mounted: true };
const tools = Object.fromEntries(['common.mjs', 'cue-score.mjs', 'cue-recipes.mjs', 'cue-render.mjs', 'cue-dither.mjs'].map(f => [f, sha(path.join(SKILL, f))]));
save(path.join(audio, 'beat-analysis.json'), beat);
save(path.join(audio, 'cue-ledger.json'), {
  film: { duration: end, ...grid },
  recipe: 'cd demo/video/film2 && node work/AUD-01-assemble.mjs . && node ~/.agents/skills/demo-video-pipeline/assets/scripts/audio/teleprompter.mjs .',
  tools, music, peaksDbfs: peaks, outputs, effects: Object.fromEntries(used),
  cues: score.cues, unscoredPresses: score.unscoredPresses,
  guide: { preRoll: 3, rehearsalOnly: true, sections, events: guideEvents },
});
const esc = s => String(s ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const rows = ['# Visual cue sheet', '', 'Film time. Audio-free: no listening claim. Guide is rehearsal-only; file time = film time + 3 s.', '', '| Entry | Start–end | Guide | VO | Effects | Music |', '|---|---:|---|---|---|---|'];
for (const e of es) rows.push(`| ${e.id} | ${e.start}–${e.end} | ${guideEvents.filter(g => g.entry === e.id).map(g => g.kind).join(', ')} | ${esc(e.vo)} | ${esc(score.cues.filter(c => c.entry === e.id).map(c => `${c.name}@${c.placed.toFixed(3)} (${c.status}${c.reason ? ': ' + c.reason : ''})`).join(', '))} | ${esc(e.music)} |`);
fs.writeFileSync(path.join(audio, 'cue-sheet.md'), rows.join('\n') + '\n');
console.log(`Score ${end}s; ${placed.length} placed, ${score.cues.length - placed.length} dropped; guide ${end + 3}s, rehearsal only; peaks ${JSON.stringify(peaks)}`);
