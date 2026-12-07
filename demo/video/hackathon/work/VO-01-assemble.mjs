#!/usr/bin/env node
// VO-01 (hackathon): turn the owner's narration file into the film-aligned stem and the full speech reference.
//
//   node work/VO-01-assemble.mjs        (from demo/video/hackathon/; needs ffmpeg on PATH)
//
// Reads (never modified):  ../audio/vo-source/vo-original.m4a   the owner's file, film-aligned, 182.741 s
//                          assets/footage/hk-hook.mov, hk-close.mov   the presenter's own takes (sound read, never changed)
// Writes:  ../audio/hackathon-vo.wav                 mono 48 kHz 24-bit, exactly 182.000 s, narration only, digital silence while a take speaks
//          ../audio/hackathon-speech-reference.wav   mono 48 kHz 32-bit float, 182.000 s, narration + the two takes at their film times (for transcription)
//          ../audio/hackathon-vo-ledger.json         every edit: declipped runs, splices, mutes, gain, source hash
// Edits (owner decisions 2026-11-30, see work/VO-01-intake-notes.md):
//   1. Flat-topped runs (hard clipping) are re-drawn with a cubic Hermite; the rest of the overs are encoder overshoot of smooth peaks,
//      cured by gain.
//   2. Sentence 1 starts 0.45 s later (9.39 -> 9.84 s) so "I built" no longer lands on the end of the hook take ("...University", speech ends
//      about 9.78 s). The pause after it and the first pause inside sentence 2 absorb the shift (0.36 -> 0.21 s, 0.48 -> 0.18 s). No word is cut,
//      nothing is stretched, every join sits inside a measured pause and is cross-faded over 20 ms.
//   3. Narration is muted while a take speaks (0-9.70 s, 170.25-175.25 s), with 50 ms ramps.
//   4. One fixed gain, so the true peak lands at -3 dBFS (AUD-03 sets the final balance). The takes are never gain-changed.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PROJ = path.resolve(HERE, '..');
const AUDIO = path.resolve(PROJ, '..', 'audio');
const SRC = path.join(AUDIO, 'vo-source', 'vo-original.m4a');
const HOOK = path.join(PROJ, 'assets/footage/hk-hook.mov');
const CLOSE = path.join(PROJ, 'assets/footage/hk-close.mov');
const SR = 48000, DUR = 182, N = DUR * SR;
const PEAK_TARGET_DB = -3.0;
const XFADE = Math.round(0.010 * SR); // half-width of each join cross-fade (20 ms total)

const sha = (f) => createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const db = (g) => 20 * Math.log10(Math.max(g, 1e-12));
const r3 = (x) => Math.round(x * 1000) / 1000;
function decode(file) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vn', '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(`ffmpeg decode failed for ${file}: ${r.stderr}`);
  return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
}
function writeWav(file, f32, codec = 'pcm_s24le') {
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', '-', '-c:a', codec, file], { input: Buffer.from(f32.buffer, f32.byteOffset, f32.byteLength) });
  if (r.status !== 0) throw new Error(`ffmpeg write failed for ${file}: ${r.stderr}`);
}
const rmsDb = (a, t0, t1) => { let s = 0; const i0 = Math.round(t0 * SR), i1 = Math.round(t1 * SR); for (let i = i0; i < i1; i++) s += a[i] * a[i]; return db(Math.sqrt(s / (i1 - i0))); };

const src = decode(SRC);
const ledger = { source: { file: 'audio/vo-source/vo-original.m4a', sha256: sha(SRC), seconds: r3(src.length / SR), peakDb: r3(db(src.reduce((m, v) => Math.max(m, Math.abs(v)), 0))) } };

// ---- 1. declip flat-topped runs
// A run is a stretch of >= 4 samples above 0.93 whose successive differences stay under 0.012 (a plateau, not a smooth peak).
const declipped = [];
{
  const hot = (i) => Math.abs(src[i]) > 0.93;
  for (let i = 3; i < src.length - 3;) {
    if (!hot(i)) { i++; continue; }
    let p = i; while (p > 0 && Math.abs(src[p - 1] - src[p]) < 0.012 && hot(p - 1)) p--;
    let q = i; while (q < src.length - 1 && Math.abs(src[q + 1] - src[q]) < 0.012 && hot(q + 1)) q++;
    let plateau = 0; for (let k = p; k <= q; k++) plateau = Math.max(plateau, Math.abs(src[k]));
    if (q - p + 1 >= 4 && plateau >= 0.98) { // a plateau at full scale: hard clipping (lower plateaus are ordinary waveform)
      const a = p - 1, b = q + 1, n = b - a;
      const m0 = (src[a] - src[a - 2]) / 2, m1 = (src[b + 2] - src[b]) / 2, y0 = src[a], y1 = src[b];
      let peak = 0;
      for (let k = 1; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        const v = (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * n * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * n * m1;
        peak = Math.max(peak, Math.abs(v)); src[a + k] = v;
      }
      declipped.push({ at: r3(p / SR), samples: q - p + 1, plateau: r3(plateau), newPeak: r3(peak) });
    }
    i = q + 1;
  }
}
ledger.declipped = declipped;

// ---- 2. splices (all joins inside measured pauses)
const JOINS = [ // dest time, shift before, shift after (dest = src + shift); a join at dest t reads src (t - shift)
  { t: 9.60, before: 0.00, after: 0.45, why: 'sentence 1 moves 0.45 s later; region before 9.70 is muted' },
  { t: 15.78, before: 0.45, after: 0.30, why: 'pause after sentence 1 (src 15.21-15.57) absorbs 0.15 s of the shift' },
  { t: 19.78, before: 0.30, after: 0.00, why: 'first pause inside sentence 2 (src 19.40-19.88) absorbs the other 0.30 s' },
];
for (const j of JOINS) {
  const sb = j.t - j.before, sa = j.t - j.after;
  j.srcBefore = r3(sb); j.srcAfter = r3(sa);
  if (j.t > 9.7) { // both read positions must be inside a pause (< -48 dBFS rms over 30 ms)
    j.rmsBeforeDb = r3(rmsDb(src, sb - 0.015, sb + 0.015)); j.rmsAfterDb = r3(rmsDb(src, sa - 0.015, sa + 0.015));
    if (j.rmsBeforeDb > -48 || j.rmsAfterDb > -48) throw new Error(`join at ${j.t} is not inside silence: ${j.rmsBeforeDb} / ${j.rmsAfterDb} dB`);
  }
}
const vo = new Float32Array(N);
{
  const shiftAt = (t) => { let s = 0; for (const j of JOINS) if (t >= j.t) s = j.after; return s; };
  for (let i = 0; i < N; i++) {
    const t = i / SR; let v = null;
    // inside a join window: linear cross-fade between the two read positions
    const j = JOINS.find((jj) => Math.abs(i - Math.round(jj.t * SR)) < XFADE);
    if (j) {
      const w = (i - Math.round(j.t * SR) + XFADE) / (2 * XFADE);
      const a = src[i - Math.round(j.before * SR)] ?? 0, b = src[i - Math.round(j.after * SR)] ?? 0;
      v = a * (1 - w) + b * w;
    } else v = src[i - Math.round(shiftAt(t) * SR)] ?? 0;
    vo[i] = v;
  }
}
ledger.joins = JOINS;

// ---- 3. mute windows (a take speaks)
const MUTES = [{ from: 0, to: 9.70, why: 'hook take 0-10 s (H-001-H-005)' }, { from: 170.25, to: 175.25, why: 'close take 170-175 s (H-144-H-147)' }];
for (const m of MUTES) {
  // 50 ms ramps just outside the window: fade out before `from`, fade in after `to` (both ramps sit in pauses; narration resumes at 9.84 / 175.34)
  const i0 = Math.round(m.from * SR), i1 = Math.round(m.to * SR), ramp = Math.round(0.05 * SR);
  for (let i = Math.max(0, i0 - ramp); i < i0; i++) vo[i] *= (i0 - i) / ramp;
  vo.fill(0, i0, i1);
  for (let i = i1; i < Math.min(N, i1 + ramp); i++) vo[i] *= (i - i1) / ramp;
}
ledger.mutes = MUTES;

// ---- 4. gain
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(vo[i]));
const gain = Math.pow(10, PEAK_TARGET_DB / 20) / peak;
for (let i = 0; i < N; i++) vo[i] *= gain;
ledger.gain = { peakBeforeDb: r3(db(peak)), gainDb: r3(db(gain)), peakAfterDb: PEAK_TARGET_DB, note: 'one fixed gain; the true peak is measured separately (ffmpeg ebur128) and recorded in work/VO-01-intake-notes.md' };

// ---- 5. outputs
writeWav(path.join(AUDIO, 'hackathon-vo.wav'), vo);
const ref = new Float32Array(vo);
{
  const hook = decode(HOOK), close = decode(CLOSE); // takes at unity, no gain change; downmixed to mono by the decoder
  for (let i = 0; i < Math.min(hook.length, 10 * SR); i++) ref[i] += hook[i];
  for (let i = 0; i < Math.min(close.length, 5 * SR); i++) ref[170 * SR + i] += close[i];
  ledger.takes = [
    { file: 'assets/footage/hk-hook.mov', sha256: sha(HOOK), placedAt: 0, seconds: r3(Math.min(hook.length, 10 * SR) / SR), gainDb: 0 },
    { file: 'assets/footage/hk-close.mov', sha256: sha(CLOSE), placedAt: 170, seconds: r3(Math.min(close.length, 5 * SR) / SR), gainDb: 0 },
  ];
}
{
  // The takes decode above full scale (AAC overshoot of near-0 dBFS peaks). One common gain on the whole reference keeps their level
  // relative to the narration and lands the peak at -3 dBFS; this file is for transcription only and is not the delivery mix.
  let rp = 0; for (let i = 0; i < N; i++) rp = Math.max(rp, Math.abs(ref[i]));
  const rg = Math.pow(10, PEAK_TARGET_DB / 20) / rp;
  for (let i = 0; i < N; i++) ref[i] *= rg;
  ledger.referenceGainDb = r3(db(rg));
}
writeWav(path.join(AUDIO, 'hackathon-speech-reference.wav'), ref);
fs.writeFileSync(path.join(AUDIO, 'hackathon-vo-ledger.json'), JSON.stringify({
  film: { duration: DUR, sampleRate: SR },
  ...ledger,
  rule: 'hackathon-vo.wav is narration only (silent while a take speaks); hackathon-speech-reference.wav adds the two takes unchanged for transcription (VO-03). Neither is mounted: AUD-03 places and balances them.',
}, null, 1) + '\n');
console.log(JSON.stringify({ declippedRuns: declipped.length, gainDb: ledger.gain.gainDb, joins: JOINS.map((j) => ({ t: j.t, rmsBeforeDb: j.rmsBeforeDb, rmsAfterDb: j.rmsAfterDb })) }, null, 1));
