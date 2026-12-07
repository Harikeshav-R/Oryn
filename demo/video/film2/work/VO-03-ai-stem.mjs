// Film-aligned AI speech stem: places the 57 mounted scratch-voice clips (index.html track 6 mounts or, once the
// premixed lane replaces them, work/audio-ai-scratch.fragment.html) at their data-start. No gain, no speed change.
// Usage: node work/VO-03-ai-stem.mjs [ROOT=.]   Outputs: audio/ai/vo-ai.wav (mono 48 kHz 24-bit, 232.000 s), audio/ai/vo-ai-ledger.json
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = path.resolve(process.argv[2] || '.');
const SR = 48000, FILM = 232, N = FILM * SR;
const fragment = path.join(root, 'work/audio-ai-scratch.fragment.html');
const html = fs.readFileSync(fragment, 'utf8');
const mounts = [...html.matchAll(/<audio[^>]*id="f2-vo-ai-(S-\d+)"[^>]*data-start="([\d.]+)"[^>]*src="([^"]+)"/g)]
  .map(([, id, start, src]) => ({ id, start: Number(start), src }));
if (mounts.length !== 57) throw new Error(`expected 57 AI mounts in ${fragment}, found ${mounts.length}`);
const sha = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const decode = file => {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-vn', '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(`decode ${file}: ${r.stderr}`);
  return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.byteLength));
};
const vo = new Float32Array(N), ledger = [];
for (const m of mounts) {
  const file = path.join(root, m.src), samples = decode(file), offset = Math.round(m.start * SR);
  if (offset + samples.length > N) throw new Error(`${m.id} runs past ${FILM} s`);
  for (let i = 0; i < samples.length; i++) vo[offset + i] += samples[i];
  ledger.push({ entry: m.id, start: m.start, samples: samples.length, duration: Math.round(samples.length / SR * 1e6) / 1e6, file: m.src, sha256: sha(file) });
}
const out = path.join(root, 'audio/ai');
fs.mkdirSync(out, { recursive: true });
const w = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s24le', path.join(out, 'vo-ai.wav')], { input: Buffer.from(vo.buffer) });
if (w.status !== 0) throw new Error(String(w.stderr));
fs.writeFileSync(path.join(out, 'vo-ai-ledger.json'), JSON.stringify({ film: { duration: FILM, sampleRate: SR }, rule: 'AI scratch voice am_adam 1.15x; clips placed at their mounted data-start; no gain, no stretch.', clips: ledger }, null, 2) + '\n');
console.log(`${ledger.length} clips -> audio/ai/vo-ai.wav (${FILM} s)`);
