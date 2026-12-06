#!/usr/bin/env node
// AUD-01 (hackathon): deterministic score assembly for the locked 182 s picture.
//
//   node work/AUD-01-assemble.mjs            (from demo/video/hackathon/; needs ffmpeg on PATH)
//
// Writes (all 48 kHz, 16-bit PCM WAV, TPDF dither from a fixed LCG seed, so a re-run is byte-identical):
//   ../audio/hackathon-music.wav   182.000 s stereo  the owner's guitar loop, conformed to the 0.5 s grid + mood automation
//   ../audio/hackathon-sfx.wav     182.000 s stereo  every cue of the ledger (no room tone: the takes carry their own)
//   ../audio/hackathon-guide.wav   185.000 s mono    REHEARSAL ONLY, 3 s pre-roll + 182 s (film time = file time - 3). Never mounted.
//   assets/audio/hackathon-music.wav, hackathon-sfx.wav   project-local copies that index.html mounts
//   ../audio/hackathon-cue-ledger.json   machine-readable ledger: source, script time, picture time, placed time, reason
//   ../audio/hackathon-sources.json      source list, rights record, sha256
//   work/AUD-01-cue-sheet.md             audio-free visual cue sheet keyed to entries
//
// Nothing here synthesises film sound: music is the owner's recording, effects are the Pixabay files in ../audio/sfx
// (cut, filtered, pitched, layered), the hum is a stretched/pitched drone from impact-bass-1.mp3. The only generated tones are
// the guide beeps, which are rehearsal-only.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PROJ = path.resolve(HERE, '..');
const AUDIO = path.resolve(PROJ, '..', 'audio');
const SCRIPT_MD = path.resolve(PROJ, '..', '..', '..', 'docs', 'video', 'hackathon-video-script.md');
const SR = 48000, FPS = 30, FRAME = 1 / FPS, DUR = 182, N = DUR * SR;
const PREROLL = 3;

const GUITAR = { file: 'music/guitar-a-minor-120bpm.mp3', offset: 14.0 }; // file bar 7 (a C bar) = film bar 0; film bar 90 lands on Am
const MUSIC_BASE_DB = -8.0; // source is -14.3 LUFS; neutral (0 dB) state of the stem lands near -22 LUFS; the mount volume sets the working bed

// ------------------------------------------------------------------ helpers
const sha = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const db2g = (d) => Math.pow(10, d / 20);
const g2db = (g) => 20 * Math.log10(Math.max(g, 1e-12));
const r3 = (x) => Math.round(x * 1000) / 1000;
let lcgState = 0x2f6e2b1;
const lcg = () => ((lcgState = (Math.imul(lcgState, 1664525) + 1013904223) >>> 0) / 4294967296);
function ff(file, { ss = 0, t = null, af = null } = {}) {
  const args = ['-v', 'error', '-ss', String(ss)];
  if (t !== null) args.push('-t', String(t));
  args.push('-i', file);
  if (af) args.push('-af', af);
  args.push('-f', 'f32le', '-ac', '2', '-ar', String(SR), '-');
  const r = spawnSync('ffmpeg', args, { maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(`ffmpeg failed for ${file}: ${r.stderr}`);
  const b = r.stdout;
  return new Float32Array(b.buffer, b.byteOffset, b.length >> 2).slice();
}
const frames = (buf) => buf.length >> 1;
function peakOf(buf) { let p = 0; for (let i = 0; i < buf.length; i++) { const a = Math.abs(buf[i]); if (a > p) p = a; } return p; }
function peakIndex(buf) { let p = 0, ix = 0; for (let i = 0; i < buf.length; i += 2) { const a = Math.max(Math.abs(buf[i]), Math.abs(buf[i + 1])); if (a > p) { p = a; ix = i >> 1; } } return ix; }
function scaleTo(buf, peakDb) { const k = db2g(peakDb) / (peakOf(buf) || 1); for (let i = 0; i < buf.length; i++) buf[i] *= k; return buf; }
/* Catmull-Rom resample by ratio r (r > 1 = higher pitch, shorter). */
function resample(buf, r) {
  if (r === 1) return buf;
  const n = frames(buf), m = Math.floor((n - 1) / r), out = new Float32Array(m * 2);
  for (let c = 0; c < 2; c++) for (let i = 0; i < m; i++) {
    const x = i * r, k = Math.floor(x), f = x - k;
    const p0 = buf[Math.max(k - 1, 0) * 2 + c], p1 = buf[k * 2 + c], p2 = buf[Math.min(k + 1, n - 1) * 2 + c], p3 = buf[Math.min(k + 2, n - 1) * 2 + c];
    out[i * 2 + c] = p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)));
  }
  return out;
}
function addAt(dst, src, startFrame, gain) {
  const n = frames(src);
  for (let i = 0; i < n; i++) {
    const j = startFrame + i;
    if (j < 0 || j >= N) continue;
    dst[j * 2] += src[i * 2] * gain; dst[j * 2 + 1] += src[i * 2 + 1] * gain;
  }
}
function wavBytes(chan, nFrames, data) {
  const dataLen = nFrames * chan * 2, b = Buffer.alloc(44 + dataLen);
  b.write('RIFF', 0); b.writeUInt32LE(36 + dataLen, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20);
  b.writeUInt16LE(chan, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * chan * 2, 28); b.writeUInt16LE(chan * 2, 32); b.writeUInt16LE(16, 34);
  b.write('data', 36); b.writeUInt32LE(dataLen, 40);
  let seed = 0x1234567;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < nFrames * chan; i++) {
    const v = data[i] * 32767 + (rnd() - rnd());
    b.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(v))), 44 + i * 2);
  }
  return b;
}

// ------------------------------------------------------------------ script entries
const md = fs.readFileSync(SCRIPT_MD, 'utf8').split('\n');
const entries = [];
{
  let cur = null;
  for (const l of md) {
    const m = l.match(/^(\d\d):(\d\d\.\d\d)–(\d\d):(\d\d\.\d\d) \| (H-\d+[A-D]?) \| (.*)$/);
    if (m) { cur = { id: m[5], title: m[6], s: +m[1] * 60 + +m[2], e: +m[3] * 60 + +m[4], vo: '', sfx: '' }; entries.push(cur); continue; }
    if (!cur) continue;
    if (l.startsWith('- VO:')) cur.vo = l.slice(5).trim();
    else if (l.startsWith('- SFX:')) cur.sfx = l.slice(6).trim();
  }
}
if (entries.length !== 154) throw new Error(`expected 154 entries, got ${entries.length}`);
if (entries[0].s !== 0 || Math.abs(entries.at(-1).e - DUR) > 1e-6) throw new Error('script does not span 0-182 s');
const entryAt = (t) => entries.find((e) => t >= e.s - 1e-9 && t < e.e - 1e-9) ?? entries.at(-1);
const ONCAM = (e) => e.s < 10 || (e.s >= 170 && e.s < 175);

// ------------------------------------------------------------------ recorded presses (real causal clicks)
const CLIPS = [ // clip id, film start of the host, [clip-time window -> film start] segments
  ['hk-h4a-enroll', [[0, 6, 82]]], ['hk-h4b-observe', [[0, 7, 88]]], ['hk-h4c-playbook', [[0, 7, 95]]], ['hk-h4d-agent', [[0, 7, 102]]],
  ['hk-h4e-simulate', [[0, 8, 109]]], ['hk-h4f0-agent-run', [[0, 5, 117]]], ['hk-h4f-job', [[0, 11, 122]]], ['hk-h4g-heal', [[0, 14, 133]]],
  ['hk-h4h-breadth', [[0, 9, 147], [12, 14, 156], [15, 16, 158]]],
];
const presses = [];
for (const [id, segs] of CLIPS) {
  const sc = JSON.parse(fs.readFileSync(path.join(PROJ, 'assets/clips/hackathon', `${id}.json`), 'utf8'));
  let prev = null;
  for (const c of sc.cursor) {
    if (c.phase === 'press' && prev !== 'press') {
      const ct = c.frame / FPS;
      for (const [a, b, film] of segs) if (ct >= a && ct < b) presses.push({ clip: id, frame: c.frame, film: r3(film + (ct - a)) });
    }
    prev = c.phase;
  }
}
presses.sort((a, b) => a.film - b.film);

// ------------------------------------------------------------------ cues
const cues = [];
const dropped = [];
const NAMES = ['riser', 'tick-key', 'tick-click', 'whoosh-short', 'slide-snap', 'pop-card', 'hit-hard', 'paper-slide', 'glitch-short', 'low-thud-contain',
  'hatch-sweep', 'stamp-verify', 'ring-close', 'chime-approve', 'alarm-soft'];
for (const e of entries) {
  const seen = {};
  for (const m of e.sfx.matchAll(/([a-z]+(?:-[a-z]+)*) at (\d+)ms(?: and (\d+)ms)?/g)) {
    const name = m[1];
    if (!NAMES.includes(name)) continue; // arc-hum is placed from the picture's executing states; room tone belongs to the takes
    for (const ms of [m[2], m[3]].filter(Boolean)) {
      const k = seen[name] = (seen[name] ?? -1) + 1;
      cues.push({ entry: e.id, name, k, script: r3(e.s + +ms / 1000), t: r3(e.s + +ms / 1000), pic: null, reason: 'script per-entry SFX offset', added: false, gainAdj: 0 });
    }
  }
  if (/only if recorded|only when capture contains|only if recorded typing/.test(e.sfx)) dropped.push({ entry: e.id, cue: e.sfx, reason: 'conditional on sound/typing present in the Bob recording; the recording is silent (no audio stream), so no sound is added' });
}

const F1 = FRAME;
const edit = (entry, name, k, patch) => {
  const c = cues.find((x) => x.entry === entry && x.name === name && x.k === k);
  if (!c) throw new Error(`override target missing: ${entry} ${name} ${k}`);
  Object.assign(c, patch);
};
const drop = (entry, name, k, reason) => {
  const i = cues.findIndex((x) => x.entry === entry && x.name === name && x.k === k);
  if (i < 0) throw new Error(`drop target missing: ${entry} ${name} ${k}`);
  dropped.push({ entry, cue: `${name}@${cues[i].script}`, reason }); cues.splice(i, 1);
};
const add = (entryId, name, t, pic, reason, gainAdj = 0) => cues.push({ entry: entryId, name, k: 100, script: null, t: r3(t), pic, reason, added: true, gainAdj });

// Takes (measured speech onsets, 5 ms RMS; HK-01 / HK-14 notes): the typed words follow the speaker, one frame after the picture.
edit('H-001', 'riser', 0, { t: 4.5, pic: 4.5, reason: 'measured: riser.mp3 builds for about 4 s and crests at 3.98 s, then is silent (the 10 s manifest length is mostly silence). Script start 0.25 s would crest at 4.23, before the hard camera step at 4.5; start moved to 0.52 s so the crest lands on the step' });
edit('H-002', 'tick-key', 0, { t: r3(1.967 + F1), pic: 1.967, reason: 'LEARN types at the measured onset 1.967 (script 2.10)', gainAdj: -3 });
edit('H-002', 'tick-key', 1, { t: r3(2.8 + F1), pic: 2.8, reason: 'PROVE types at the measured onset 2.80 (script 2.70)', gainAdj: -3 });
edit('H-003', 'whoosh-short', 0, { t: r3(4.5 + F1), pic: 4.5, reason: 'the hard camera step wide->tight is at 4.5 (f135), not 4.0; the sound follows the picture action' });
edit('H-004', 'slide-snap', 0, { t: r3(6.333 + F1), pic: 6.333, reason: 'lower-third slide starts at 6.333 with "I\'m" (script 6.12)' });
for (const [t, w] of [[0.5, 'What if'], [4.733, 'RECOVER'], [5.133, 'WHEN REALITY'], [5.7, 'CHANGES?']])
  add(entryAt(t).id, 'tick-key', t + F1, t, `typed "${w}" at its measured speech onset ${t} (not in the cue sheet; added from the typed-line onset list)`, -3);
edit('H-145', 'tick-key', 0, { t: r3(171.4 + F1), pic: 171.4, reason: 'OPERATIONAL types on "operational", measured onset 171.40 (script 171.10)', gainAdj: -3 });
edit('H-146', 'tick-key', 0, { t: r3(172.7 + F1), pic: 172.7, reason: 'CAN IMPROVE enters on "can", measured onset 172.70 (script 172.10)', gainAdj: -3 });
add('H-147', 'tick-key', 173.733 + F1, 173.733, 'HUMAN CONTROL types on "surrendering", measured onset 173.733 (not in the cue sheet; added from the typed-line onset list)', -3);

// End card: 36 characters at 32/s in three segments (build-hk14.mjs kitUrlType): 177.0 (19), 178.0 (13), 179.0 (4); last char 179.125.
drop('H-149', 'tick-key', 0, 'script 176.20 has no typed character: the pill grows 176.0-176.5 and only the caret appears (176.4); typing starts at 177.0');
for (const h of ['H-150', 'H-151', 'H-152']) drop(h, 'tick-key', 0, 'replaced by one soft tick per typed character (32 characters/s) at the true character times');
for (const [at, count] of [[177, 19], [178, 13], [179, 4]])
  for (let i = 0; i < count; i++) add(entryAt(at).id, 'tick-key', at + i / 32 + F1, at + i / 32, `URL character ${i + 1}/${count} of the segment starting ${at}`, -7);

// Bob recording: silent. Whoosh/snap on the section joins stay (they belong to the cuts, not to the recording).

const SCORE_ALL_PRESSES = true; // false: keep only the script's per-entry clicks (each snapped to a real press)
let unusedPresses = [];
// Real recorded presses: snap each tick-click that has a recorded press within 0.45 s (each press used once).
{
  const used = new Set(), noPress = [];
  for (const c of cues.filter((x) => x.name === 'tick-click' && x.t >= 82 && x.t < 159).sort((a, b) => a.t - b.t)) {
    let best = null;
    for (const p of presses) if (!used.has(p) && Math.abs(p.film - c.script) <= 0.45 && (!best || Math.abs(p.film - c.script) < Math.abs(best.film - c.script))) best = p;
    if (best) { used.add(best); c.t = r3(best.film + F1); c.pic = best.film; c.reason = `recorded press in ${best.clip} frame ${best.frame} (${best.film}); script ${c.script}`; }
    else noPress.push(c);
  }
  for (const c of noPress) drop(c.entry, c.name, c.k, `script ${c.script}: no recorded press within 0.45 s in the capture (the picture shows a hover or nothing); a click needs a real click on screen`);
  unusedPresses = presses.filter((p) => !used.has(p));
  if (SCORE_ALL_PRESSES) {
    for (const p of unusedPresses) add(entryAt(p.film).id, 'tick-click', p.film + F1, p.film, `recorded press in ${p.clip} frame ${p.frame}: not in the script's per-entry list, added so every visible click has its sound`, -4);
    unusedPresses = [];
  }
}

// Execution states (arc hum): only while something executes, from the clip sidecars' cyan intervals; fades with the state.
const HUMS = [
  { id: 'sim-run-1', entry: 'H-084', script: [109.5, 110.0], t0: 109.5, t1: 110.0, pic: 'press f15 109.5; cyan f15-29 (HK-10)', reason: 'script 109.50-110.00 matches the picture' },
  { id: 'sim-run-2', entry: 'H-089', script: [114.1, 115.0], t0: 114.5, t1: 115.0, pic: 'press f165 114.5; cyan f165-179 (HK-10)', reason: 'start moved 114.1 -> 114.5: nothing runs before the Run press' },
  { id: 'agent-run', entry: 'H-091A', script: [117.0, 120.3], t0: 117.0, t1: 120.3, pic: 'cyan f0-98 = 117.0-120.27 (HK-11a)', reason: 'script matches the picture; fades as the agent stops (f99)' },
  { id: 'job', entry: 'H-092', script: [122.6, 126.0], t0: 122.9, t1: 126.0, pic: 'Start job press f27 122.9, cyan f29-119, off f120 = 126.0 (HK-11)', reason: 'start moved 122.6 -> 122.9: the job starts at the press' },
  { id: 'regression', entry: 'H-112', script: [142.3, 143.0], t0: 142.367, t1: 143.0, pic: 'Run regression press f281 142.367, cyan bar f282-299 (HK-12)', reason: 'start moved 142.30 -> 142.367 (the press)' },
];

// Cross-check the script's SFX cue sheet table (parsed, not retyped) against the per-entry cues: every sheet time must exist as a
// per-entry script time or a hum start; the rest is logged (the cue sheet is older than the HK-polish facts).
const sheetMismatch = [];
{
  const start = md.findIndex((l) => l.startsWith('## SFX cue sheet'));
  const T = '\\d\\d:\\d\\d(?:\\.\\d\\d)?';
  const toS = (s) => +s.slice(0, 2) * 60 + +s.slice(3);
  for (const l of md.slice(start + 3)) {
    if (!l.startsWith('|')) break;
    for (const m of l.matchAll(new RegExp(`(${[...NAMES, 'arc-hum'].join('|')}) (${T}(?:(?:, | and )${T})*)`, 'g'))) {
      for (const ts of m[2].match(new RegExp(T, 'g'))) {
        const t = toS(ts), name = m[1];
        const ok = name === 'arc-hum' ? HUMS.some((h) => Math.abs(h.script[0] - t) < 0.011)
          : cues.some((c) => c.name === name && Math.abs((c.script ?? -1) - t) < 0.011);
        if (!ok) sheetMismatch.push({ cue: name, sheetTime: r3(t) });
      }
    }
  }
}
cues.sort((a, b) => a.t - b.t || a.name.localeCompare(b.name));
cues.forEach((c, i) => { c.id = `AUD01-${String(i + 1).padStart(3, '0')}`; });

// ------------------------------------------------------------------ SFX sources and recipes
const SFXDIR = path.join(AUDIO, 'sfx');
const sfxFile = (n) => path.join(SFXDIR, n);
const REC = {
  'tick-key': { files: ['key-press.mp3'], peakDb: -16, make: () => scaleTo(ff(sfxFile('key-press.mp3'), { af: 'highpass=f=400,lowpass=f=9000' }), -16) },
  'tick-click': { files: ['click.mp3'], peakDb: -14, make: () => scaleTo(ff(sfxFile('click.mp3'), { af: 'highpass=f=300,lowpass=f=8000' }), -14) },
  'pop-card': { files: ['pop.mp3'], peakDb: -10, make: () => scaleTo(ff(sfxFile('pop.mp3'), { t: 0.5, af: 'afade=t=out:st=0.3:d=0.2' }), -10) },
  'whoosh-short': { files: ['whoosh-short.mp3'], peakDb: -12, make: () => scaleTo(ff(sfxFile('whoosh-short.mp3'), { af: 'lowpass=f=9000' }), -12) },
  'paper-slide': { files: ['whoosh-short.mp3'], peakDb: -16, make: () => scaleTo(ff(sfxFile('whoosh-short.mp3'), { af: 'highpass=f=1200,lowpass=f=7000,atempo=0.7' }), -16) },
  'hatch-sweep': { files: ['whoosh-short.mp3'], peakDb: -18, make: () => scaleTo(ff(sfxFile('whoosh-short.mp3'), { af: 'highpass=f=2800,lowpass=f=10000,atempo=0.55' }), -18) },
  'hit-hard': { files: ['impact-bass-1.mp3'], peakDb: -4, make: () => scaleTo(ff(sfxFile('impact-bass-1.mp3'), { ss: 0.02, t: 1.1, af: 'lowpass=f=900,afade=t=in:d=0.004,afade=t=out:st=0.08:d=1.0' }), -4) },
  'low-thud-contain': { files: ['impact-bass-1.mp3'], peakDb: -6, make: () => scaleTo(ff(sfxFile('impact-bass-1.mp3'), { ss: 0.02, t: 0.8, af: 'lowpass=f=170,afade=t=in:d=0.006,afade=t=out:st=0.05:d=0.75' }), -6) },
  'glitch-short': { files: ['glitch-3.mp3'], peakDb: -12, variants: 2, make: (v) => scaleTo(ff(sfxFile('glitch-3.mp3'), { ss: v ? 0.4 : 0.2, t: v ? 0.2 : 0.16, af: `lowpass=f=8000,afade=t=in:d=0.004,afade=t=out:st=${v ? 0.15 : 0.11}:d=0.05` }), -12) },
  'ring-close': { files: ['ping.mp3'], peakDb: -12, make: () => scaleTo(ff(sfxFile('ping.mp3'), { ss: 0.28, t: 0.9, af: 'lowpass=f=7000,afade=t=out:st=0.4:d=0.5' }), -12) },
  'chime-approve': { files: ['chime.mp3'], peakDb: -10, make: () => scaleTo(ff(sfxFile('chime.mp3'), { ss: 0.36, t: 1.4, af: 'lowpass=f=6500,afade=t=out:st=0.7:d=0.7' }), -10) },
  'alarm-soft': { files: ['error.mp3'], peakDb: -14, make: () => scaleTo(ff(sfxFile('error.mp3'), { ss: 0.56, t: 0.45, af: 'lowpass=f=2600,afade=t=in:d=0.03,afade=t=out:st=0.3:d=0.15' }), -14) },
  'riser': { files: ['riser.mp3'], peakDb: -22, make: () => scaleTo(ff(sfxFile('riser.mp3'), { t: 5.4, af: 'highpass=f=250,lowpass=f=4000,afade=t=out:st=4.6:d=0.8' }), -22) },
  'slide-snap': { files: ['whoosh-short.mp3', 'click.mp3'], peakDb: -12, make: () => {
    const w = scaleTo(ff(sfxFile('whoosh-short.mp3'), { t: 0.24, af: 'highpass=f=600,lowpass=f=6000,afade=t=out:st=0.13:d=0.11' }), -8);
    const c = scaleTo(ff(sfxFile('click.mp3'), { af: 'highpass=f=300,lowpass=f=8000' }), -2);
    const wp = peakIndex(w), cp = peakIndex(c), off = wp + Math.round(0.1 * SR) - cp; // click lands 100 ms after the whoosh peak
    const len = Math.max(frames(w), off + frames(c)), out = new Float32Array(len * 2);
    for (let i = 0; i < frames(w); i++) { out[i * 2] += w[i * 2]; out[i * 2 + 1] += w[i * 2 + 1]; }
    for (let i = 0; i < frames(c); i++) { out[(off + i) * 2] += c[i * 2]; out[(off + i) * 2 + 1] += c[i * 2 + 1]; }
    return { buf: scaleTo(out, -12), anchorFrame: off + cp };
  } },
  'stamp-verify': { files: ['click.mp3', 'impact-bass-1.mp3'], peakDb: -12, make: () => {
    const c = scaleTo(ff(sfxFile('click.mp3'), { af: 'highpass=f=300,lowpass=f=8000' }), -3);
    const b = scaleTo(ff(sfxFile('impact-bass-1.mp3'), { ss: 0.02, t: 0.25, af: 'lowpass=f=150,afade=t=in:d=0.004,afade=t=out:st=0.03:d=0.2' }), -6);
    const cp = peakIndex(c), len = Math.max(frames(c), frames(b)), out = new Float32Array(len * 2);
    for (let i = 0; i < frames(c); i++) { out[i * 2] += c[i * 2]; out[i * 2 + 1] += c[i * 2 + 1]; }
    const off = cp; // thump starts on the click's peak
    const o2 = new Float32Array((off + frames(b)) * 2); o2.set(out.subarray(0, Math.min(out.length, o2.length)));
    for (let i = 0; i < frames(b); i++) { o2[(off + i) * 2] += b[i * 2]; o2[(off + i) * 2 + 1] += b[i * 2 + 1]; }
    return { buf: scaleTo(o2, -12), anchorFrame: cp };
  } },
};
const assetCache = new Map();
function asset(name, variant = 0) {
  const key = `${name}:${variant}`;
  if (assetCache.has(key)) return assetCache.get(key);
  const r = REC[name];
  let out = r.make(variant);
  if (out instanceof Float32Array) out = { buf: out, anchorFrame: peakIndex(out) };
  assetCache.set(key, out);
  return out;
}
const RATES = [1, 0.965, 1.035];
const rotation = {};

// ------------------------------------------------------------------ SFX stem
const sfx = new Float32Array(N * 2);
const ledger = [];
for (const c of cues) {
  const r = REC[c.name];
  const n = (rotation[c.name] = (rotation[c.name] ?? -1) + 1);
  const variant = r.variants ? n % r.variants : 0;
  const rate = RATES[n % RATES.length];
  const jitter = (lcg() - 0.5) * 1.6; // +-0.8 dB, fixed seed
  const a = asset(c.name, variant);
  const buf = resample(a.buf, rate), anchor = Math.round(a.anchorFrame / rate);
  const startFrame = Math.round(c.t * SR) - anchor;
  const gDb = c.gainAdj + jitter;
  addAt(sfx, buf, startFrame, db2g(gDb));
  ledger.push({
    id: c.id, entry: c.entry, cue: c.name, kind: 'effect', scriptTime: c.script, pictureTime: c.pic, placedTime: c.t,
    startTime: r3(startFrame / SR), rate, variant, gainDb: r3(r.peakDb + gDb), added: c.added, flag: c.flag ?? null, reason: c.reason, sources: r.files.map((f) => `audio/sfx/${f}`),
  });
}

// Arc hum: stretched (x4 by two atempo 0.5) and pitched (x2) drone from impact-bass-1.mp3, softened, looped with 0.6 s crossfades.
function humBase() {
  const b = ff(sfxFile('impact-bass-1.mp3'), { ss: 0.5, t: 1.4, af: 'atempo=0.5,atempo=0.5,asetrate=96000,aresample=48000,volume=6dB,asoftclip=type=tanh:threshold=0.25,lowpass=f=420,highpass=f=60' });
  return b;
}
{
  const base = humBase(), L = frames(base), xf = Math.round(0.6 * SR);
  for (const h of HUMS) {
    const len = Math.round((h.t1 - h.t0) * SR), out = new Float32Array(len * 2);
    let pos = 0, first = true;
    while (pos < len) {
      for (let i = 0; i < L && pos + i < len; i++) {
        const w = first || i >= xf ? 1 : Math.sin((i / xf) * Math.PI / 2);
        const wOut = i > L - xf ? Math.cos(((i - (L - xf)) / xf) * Math.PI / 2) : 1;
        out[(pos + i) * 2] += base[i * 2] * w * wOut; out[(pos + i) * 2 + 1] += base[i * 2 + 1] * w * wOut;
      }
      pos += L - xf; first = false;
    }
    scaleTo(out, -26);
    const fi = Math.round(0.12 * SR), fo = Math.round(0.18 * SR);
    for (let i = 0; i < len; i++) {
      const g = Math.min(1, i / fi) * Math.min(1, (len - i) / fo);
      out[i * 2] *= g; out[i * 2 + 1] *= g;
    }
    addAt(sfx, out, Math.round(h.t0 * SR), 1);
    ledger.push({ id: `AUD01-HUM-${h.id}`, entry: h.entry, cue: 'arc-hum', kind: 'effect', scriptTime: h.script, pictureTime: h.pic, placedTime: h.t0, endTime: h.t1, gainDb: -26, added: false, flag: null, reason: h.reason, sources: ['audio/sfx/impact-bass-1.mp3'] });
  }
}
ledger.sort((a, b) => a.placedTime - b.placedTime || a.id.localeCompare(b.id));
const sfxPeak = peakOf(sfx);
if (sfxPeak > db2g(-3)) throw new Error(`sfx stem peaks at ${g2db(sfxPeak).toFixed(1)} dBFS (limit -3): overlapping cues need rebalancing`);

// ------------------------------------------------------------------ music stem
// Mood is shaped only by gain and low-pass automation on the owner's recording (no other material exists): problem and containment
// are darker and quieter, lifecycle / demo / release open. Moods arrive on bar lines (2 s). Under the real speaker (0-10, 170-175) and
// the non-camera "Explore the project on GitHub." (175-177) the bed is tucked 4-5 dB.
const KEYS = [ // [t, gain dB, lowpass Hz]
  [0, -5, 7000], [8, -5, 7000], [10, -1, 16000], [24, -1, 16000], [26, -4, 3000], [40, -4, 3000], [42, -5, 2200], [50, -5, 2200], [52, -1, 16000],
  [71, -1, 16000], [73, -3, 9000], [81, -3, 9000], [82, -1, 16000], [107, -1, 16000], [109, -2, 9000], [120, -2, 9000], [122, -1.5, 12000], [131, -1.5, 12000],
  [133, -4, 3000], [143, -4, 3000], [145, -2, 9000], [147, -1, 16000], [157, -1, 16000], [159, -1.5, 14000], [168, -1.5, 14000], [170, -5, 7000], [177, -5, 7000], [179, -1, 16000], [180, -1, 16000],
];
function keyAt(t, ix) {
  let i = 0; while (i < KEYS.length - 2 && t >= KEYS[i + 1][0]) i++;
  const [t0, ...a] = KEYS[i], [t1, ...b] = KEYS[i + 1], f = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
  return ix === 1 ? a[0] + (b[0] - a[0]) * f : Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * f);
}
function biquadLP(fc, q) {
  const w = 2 * Math.PI * fc / SR, cw = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return [(1 - cw) / 2 / a0, (1 - cw) / a0, (1 - cw) / 2 / a0, -2 * cw / a0, (1 - al) / a0];
}
function biquadHP(fc, q) {
  const w = 2 * Math.PI * fc / SR, cw = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return [(1 + cw) / 2 / a0, -(1 + cw) / a0, (1 + cw) / 2 / a0, -2 * cw / a0, (1 - al) / a0];
}
const gtr = ff(path.join(AUDIO, GUITAR.file), { ss: GUITAR.offset, t: DUR });
if (frames(gtr) < N) throw new Error('guitar recording shorter than the film from the chosen offset');
const music = new Float32Array(N * 2);
{
  const st = [0, 1].map(() => ({ lp1: [0, 0, 0, 0], lp2: [0, 0, 0, 0], hp: [0, 0, 0, 0] }));
  // direct form I: state [x1,x2,y1,y2]
  const bq = (s, x, k) => { const y = k[0] * x + k[1] * s[0] + k[2] * s[1] - k[3] * s[2] - k[4] * s[3]; s[1] = s[0]; s[0] = x; s[3] = s[2]; s[2] = y; return y; };
  const hpK = biquadHP(35, 0.7071);
  const BLK = 64;
  let k1, k2;
  for (let b0 = 0; b0 < N; b0 += BLK) {
    const t = b0 / SR, fc = Math.min(keyAt(t, 2), 18000);
    k1 = biquadLP(fc, 0.5412); k2 = biquadLP(fc, 1.3065);
    let g = db2g(MUSIC_BASE_DB + keyAt(t, 1));
    if (t < 0.4) g *= t / 0.4; // 0.4 s fade-in
    if (t >= 180) g *= Math.pow(Math.cos(Math.min(1, (t - 180) / 2) * Math.PI / 2), 2); // 2 s fade to silence by 182.0
    for (let i = b0; i < Math.min(N, b0 + BLK); i++) for (let c = 0; c < 2; c++) {
      let x = gtr[i * 2 + c];
      x = bq(st[c].hp, x, hpK); x = bq(st[c].lp1, x, k1); x = bq(st[c].lp2, x, k2);
      music[i * 2 + c] = x * g;
    }
  }
}
const musicPeak = peakOf(music);
if (musicPeak > db2g(-1.5)) throw new Error(`music peaks at ${g2db(musicPeak).toFixed(1)} dBFS`);

// ------------------------------------------------------------------ guide (rehearsal only; never mounted)
const guide = new Float32Array((DUR + PREROLL) * SR);
const tone = (tFilm, hz, dur, db) => {
  const s0 = Math.round((tFilm + PREROLL) * SR), n = Math.round(dur * SR), a = db2g(db);
  for (let i = 0; i < n; i++) {
    const env = Math.min(1, i / (0.005 * SR), (n - i) / (0.008 * SR));
    const j = s0 + i; if (j >= 0 && j < guide.length) guide[j] += Math.sin(2 * Math.PI * hz * i / SR) * a * env;
  }
};
const SECTIONS = [['H1', 0], ['H2', 26], ['H3', 52], ['H4', 82], ['H5', 159]];
for (const [, t] of SECTIONS) for (const dt of [1.5, 1.0, 0.5]) tone(t - dt, 880, 0.09, -12); // three short, clearly separated beeps before each section
const guideEvents = [];
entries.forEach((e, i) => {
  const hasVo = e.vo && !/^—/.test(e.vo);
  const prev = entries[i - 1];
  const sentenceStart = hasVo && (!prev || !prev.vo || /^—/.test(prev.vo) || /[.?]”?$/.test(prev.vo));
  if (!hasVo) { guideEvents.push({ entry: e.id, t: e.s, cue: 'none' }); return; }
  if (ONCAM(e)) { tone(e.s, 500, 0.03, -20); guideEvents.push({ entry: e.id, t: e.s, cue: 'take-reference' }); return; }
  if (sentenceStart) { tone(e.s, 1800, 0.045, -14); guideEvents.push({ entry: e.id, t: e.s, cue: 'sentence' }); }
  else { tone(e.s, 1200, 0.025, -18); guideEvents.push({ entry: e.id, t: e.s, cue: 'phrase' }); }
});
const guidePeak = peakOf(guide);

// ------------------------------------------------------------------ write
fs.mkdirSync(path.join(PROJ, 'assets/audio'), { recursive: true });
const musicWav = wavBytes(2, N, music), sfxWav = wavBytes(2, N, sfx), guideWav = wavBytes(1, guide.length, guide);
for (const [name, b] of [['hackathon-music.wav', musicWav], ['hackathon-sfx.wav', sfxWav]]) {
  fs.writeFileSync(path.join(AUDIO, name), b); fs.writeFileSync(path.join(PROJ, 'assets/audio', name), b);
}
fs.writeFileSync(path.join(AUDIO, 'hackathon-guide.wav'), guideWav);

const sources = {
  generatedBy: 'demo/video/hackathon/work/AUD-01-assemble.mjs', generated: 'deterministic; no timestamps',
  music: [{
    file: `audio/${GUITAR.file}`, sha256: sha(path.join(AUDIO, GUITAR.file)), role: 'music bed (only musical material in the film)',
    origin: 'Recorded by the project owner on guitar; supplied by the owner on 2026-11-30 as "a minor 120 bpm.mp3" (Downloads).',
    rights: 'Owner\'s own performance (owner statement). No third-party loop, sample or backing known. Content ID / distributor registration not checked.',
    measured: 'ffmpeg ebur128 on the file: 561.087 s, -14.3 LUFS integrated, LRA 1.1 LU, true peak +0.2 dBFS (clips as supplied); tempo 120.00 BPM (comb score 173 vs 45 at 120.05), onsets on the 0.5 s grid from file time 0; chord loop G-Am-F-C (A minor / C major pool). Not heard by the agent.',
    usedWindow: `file ${GUITAR.offset}-${GUITAR.offset + DUR} s -> film 0-182 s (offset is a whole number of bars and of the 4-bar loop; film bar 0 = C, film bar 90 = Am)`,
  }],
  musicRejected: [
    { file: 'audio/music/tunetank-dreamy-soft-house-348246.mp3', reason: 'owner replaced it with the guitar recording; measured 117.0 BPM and D#/G# centre, not 120 BPM A minor; not used' },
    { file: 'audio/music-bed-120bpm-180s.wav', reason: '180 s placeholder, not a complete bed; not used' },
  ],
  effects: {
    directory: 'audio/sfx', license: 'Pixabay Content License (per audio/sfx/CREDITS.md; permits commercial use and modification, no attribution required)',
    caveat: 'CREDITS.md records the licence for the directory only; individual Pixabay page URLs and authors per file are not recorded. These are stock files, not original sound design. click.mp3 and click-soft.mp3 are byte-identical, as are whoosh.mp3 and whoosh-short.mp3.',
    files: fs.readdirSync(SFXDIR).filter((f) => f.endsWith('.mp3')).sort().map((f) => ({ file: `audio/sfx/${f}`, sha256: sha(path.join(SFXDIR, f)) })),
    usedBy: Object.fromEntries(Object.entries(REC).map(([k, v]) => [k, v.files])), hum: 'arc-hum <- audio/sfx/impact-bass-1.mp3 (stretched x4, pitched x2, tanh-softened, 60-420 Hz, looped)',
  },
  onCamera: { files: ['footage/hk-hook.mov', 'footage/hk-close.mov'], note: 'The presenter\'s own sound plays once from the timed <video> (data-has-audio) in hk-h1-intro and hk-h5-close; AUD-01 adds no copy and no gain. mic-room-tone cues are satisfied by that sound; no room-tone layer exists.' },
  silent: ['footage/bob-review.mov', 'footage/bob-code.mov', 'footage/bob-enter.mov', 'clips/hackathon/*.mp4'],
  guide: 'Beeps and ticks are generated sine tones in hackathon-guide.wav only (rehearsal reference); the file is never mounted or mixed.',
};
fs.writeFileSync(path.join(AUDIO, 'hackathon-sources.json'), JSON.stringify(sources, null, 2) + '\n');
fs.writeFileSync(path.join(AUDIO, 'hackathon-cue-ledger.json'), JSON.stringify({
  film: { fps: FPS, duration: DUR, bpm: 120, beat: 0.5, bar: 2.0, key: 'A minor' },
  rule: 'placedTime is where the effect\'s peak (crest for the riser, end of the click for the snap/stamp) lands; pictureTime is the measured picture action when it differs from the script; scriptTime is the storyboard/cue-sheet time.',
  musicStateKeys: KEYS.map(([t, g, f]) => ({ t, gainDbRelative: g, lowpassHz: f })), musicBaseDb: MUSIC_BASE_DB, guitar: { ...GUITAR },
  cues: ledger, dropped, sheetMismatch, unscoredPresses: unusedPresses.map((p) => ({ clip: p.clip, frame: p.frame, film: p.film })),
  guide: { preRoll: PREROLL, sectionBeepsAt: SECTIONS.map(([n, t]) => ({ section: n, beeps: [t - 1.5, t - 1.0, t - 0.5] })), entries: guideEvents },
}, null, 1) + '\n');

// visual cue sheet (no audio)
const mus = (t) => `${keyAt(t + 1e-6, 1).toFixed(1)} dB / LP ${Math.round(keyAt(t + 1e-6, 2))}`;
const rows = ['# AUD-01 visual cue sheet (generated by `work/AUD-01-assemble.mjs`; no audio)', '',
  'Film time. Guide: `S` sentence start tick (1.8 kHz), `p` phrase tick (1.2 kHz), `T` on-camera reference tick (500 Hz), `-` none. Section beeps (880 Hz x3 at T-1.5, T-1.0, T-0.5): H1 0:00, H2 0:26, H3 0:52, H4 1:22, H5 2:39. Guide file time = film time + 3 s.',
  'Music column = gain relative to the base / low-pass at the entry start (arc: dark in problem and containment, open in lifecycle, demo and release). `hum` = arc-hum span.', '',
  '| Entry | Start | Dur | Guide | VO (script) | Effects at placed time | Music |', '|---|---:|---:|:-:|---|---|---|'];
const byEntry = {};
for (const c of ledger) (byEntry[c.entry] ??= []).push(c.cue === 'arc-hum' ? `hum ${c.placedTime}-${c.endTime}` : `${c.cue}@${c.placedTime.toFixed(3)}`);
const mm = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
for (const e of entries) {
  const g = guideEvents.find((x) => x.entry === e.id)?.cue;
  const gl = { sentence: 'S', phrase: 'p', 'take-reference': 'T', none: '-' }[g];
  rows.push(`| ${e.id} | ${mm(e.s)} | ${r3(e.e - e.s)} | ${gl} | ${e.vo.replace(/\|/g, '/') || '—'} | ${(byEntry[e.id] ?? []).join(', ') || '—'} | ${mus(e.s)} |`);
}
fs.writeFileSync(path.join(PROJ, 'work/AUD-01-cue-sheet.md'), rows.join('\n') + '\n');

console.log(JSON.stringify({
  musicPeakDb: r3(g2db(musicPeak)), sfxPeakDb: r3(g2db(sfxPeak)), guidePeakDb: r3(g2db(guidePeak)), cues: ledger.length, effects: cues.length, humSpans: HUMS.length,
  dropped: dropped.length, sheetMismatch: sheetMismatch.length, unscoredPresses: unusedPresses.length,
  sha256: { music: sha(path.join(AUDIO, 'hackathon-music.wav')), sfx: sha(path.join(AUDIO, 'hackathon-sfx.wav')), guide: sha(path.join(AUDIO, 'hackathon-guide.wav')) },
}, null, 1));
