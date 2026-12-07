import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const root = path.resolve(process.argv[2] || '.');
const rate = 48000, block = 480, frames = 232 * rate, blocks = frames / block;
const sources = { voice: 'audio/ai/vo-ai.wav', music: 'audio/music.wav', sfx: 'audio/sfx.wav' };
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'f2-aud02-'));
const target = path.join(root, 'audio/mix-ai.wav');
const db = x => 20 * Math.log10(Math.max(x, 1e-15));
const gain = x => 10 ** (x / 20);
function run(args) {
  const p = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  if (p.error || p.status !== 0) throw new Error(p.error || p.stderr);
  return p;
}
function decode(name, channels, filter = null) {
  const out = path.join(temp, `${name}.raw`);
  const args = ['-i', path.join(root, sources[name])];
  if (filter) args.push('-af', filter);
  run([...args, '-f', 'f32le', '-acodec', 'pcm_f32le', '-ar', String(rate), '-ac', String(channels), out]);
  const bytes = fs.readFileSync(out);
  if (bytes.length !== frames * channels * 4) throw new Error(`Unexpected ${name} length: ${bytes.length}`);
  return new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
}
function regions(flags) {
  const out = [];
  for (let i = 0; i < flags.length;) {
    if (!flags[i]) { i++; continue; }
    const start = i;
    while (i < flags.length && flags[i]) i++;
    out.push({ start: +(start / 100).toFixed(2), end: +(i / 100).toFixed(2) });
  }
  return out;
}
try {
  // Compression creates headroom for the high-crest-factor speech before final limiting.
  const voice = decode('voice', 1, 'acompressor=threshold=0.18:ratio=3:attack=5:release=100:makeup=1');
  const rawVoice = decode('voice', 1);
  const music = decode('music', 2), sfx = decode('sfx', 2);
  const active = new Uint8Array(blocks), sfxDominates = new Uint8Array(blocks);
  const vRms = new Float64Array(blocks), compressedRms = new Float64Array(blocks), sRms = new Float64Array(blocks);
  for (let b = 0; b < blocks; b++) {
    let v = 0, cv = 0, s = 0;
    for (let j = b * block; j < (b + 1) * block; j++) {
      v += rawVoice[j] ** 2;
      cv += voice[j] ** 2;
      s += (sfx[j * 2] ** 2 + sfx[j * 2 + 1] ** 2) / 2;
    }
    vRms[b] = Math.sqrt(v / block); compressedRms[b] = Math.sqrt(cv / block); sRms[b] = Math.sqrt(s / block);
    active[b] = vRms[b] > gain(-42) ? 1 : 0;
  }
  // Close brief speech gaps, but do not extend the leading or trailing silence.
  let previous = -1;
  for (let b = 0; b < blocks; b++) if (active[b]) {
    if (previous >= 0 && b - previous <= 35) active.fill(1, previous + 1, b);
    previous = b;
  }
  const voiceGainDb = 3, voiceGain = gain(voiceGainDb), musicGain = gain(0), sfxGain = gain(0), duckGain = gain(-6), sfxDip = gain(-6);
  // Compare post-voice-gain 100 ms RMS to avoid dips from individual phonemes.
  for (let b = 0; b < blocks; b++) {
    let v = 0, s = 0, count = 0;
    for (let k = Math.max(0, b - 4); k <= Math.min(blocks - 1, b + 5); k++) { v += vRms[k] ** 2; s += sRms[k] ** 2; count++; }
    sfxDominates[b] = active[b] && s > v * voiceGain ** 2 ? 1 : 0;
  }
  const sfxLane = new Uint8Array(blocks);
  for (let b = 0; b < blocks; b++) if (sfxDominates[b]) sfxLane.fill(1, Math.max(0, b - 12), Math.min(blocks, b + 26));
  const extraDips = [
    { entry: 'S-101', start: 0, end: 0.89, depthDb: -12 },
    { entry: 'S-204', start: 28.62, end: 30.4, depthDb: -9 },
    { entry: 'S-609', start: 120, end: 121.25, depthDb: -9 },
    { entry: 'S-601', start: 95.92, end: 97.08, depthDb: -12 },
    { entry: 'S-613', start: 135.9, end: 137.08, depthDb: -12 },
  ];
  const laneGain = Float64Array.from(sfxLane, (on, b) => {
    const extra = extraDips.find(d => b / 100 >= d.start && b / 100 < d.end);
    if (extra && (on || extra.entry === 'S-101' || extra.entry === 'S-609')) return gain(extra.depthDb);
    return on ? sfxDip : 1;
  });
  const extraDipRegions = extraDips.map(d => ({ entry: d.entry, depthDb: d.depthDb, regions: regions(Uint8Array.from(laneGain, (g, b) => b / 100 >= d.start && b / 100 < d.end && g === gain(d.depthDb) ? 1 : 0)) }));
  const mix = Buffer.allocUnsafe(frames * 8), view = new DataView(mix.buffer, mix.byteOffset, mix.byteLength);
  const voicePower = new Float64Array(blocks), bedPower = new Float64Array(blocks);
  let env = 1, effectEnv = 1;
  const attack = Math.exp(-1 / (rate * 0.12)), release = Math.exp(-1 / (rate * 0.5));
  const fxAttack = Math.exp(-1 / (rate * 0.015)), fxRelease = Math.exp(-1 / (rate * 0.12));
  for (let i = 0; i < frames; i++) {
    const b = Math.floor(i / block), desired = active[b] ? duckGain : 1, fxDesired = laneGain[b];
    const a = desired < env ? attack : release, fa = fxDesired < effectEnv ? fxAttack : fxRelease;
    env = desired + a * (env - desired); effectEnv = fxDesired + fa * (effectEnv - fxDesired);
    const v = voice[i] * voiceGain;
    const l = music[2*i] * musicGain * env + sfx[2*i] * sfxGain * effectEnv;
    const r = music[2*i+1] * musicGain * env + sfx[2*i+1] * sfxGain * effectEnv;
    voicePower[b] += v * v; bedPower[b] += (l*l+r*r)/2;
    view.setFloat32(i * 8, v + l, true); view.setFloat32(i * 8 + 4, v + r, true);
  }
  const premix = path.join(temp, 'premix.raw'); fs.writeFileSync(premix, mix);
  // Oversampled limiting provides intersample headroom. Latency compensation preserves timing.
  run(['-f','f32le','-ar',String(rate),'-ac','2','-i',premix,'-af','aresample=192000,alimiter=limit=0.825:attack=5:release=50:level=0:asc=0:latency=1,aresample=48000','-t','232','-c:a','pcm_s24le',target]);
  const measure = spawnSync('ffmpeg',['-hide_banner','-nostats','-i',target,'-filter_complex','ebur128=peak=true','-f','null','-'],{encoding:'utf8',maxBuffer:32*1024*1024});
  if (measure.status !== 0) throw new Error(measure.stderr);
  const summary = measure.stderr.slice(measure.stderr.lastIndexOf('Summary:'));
  const extract = re => { const m = summary.match(re); if (!m) throw new Error(`Missing measurement ${re}`); return Number(m[1]); };
  const integratedLufs = extract(/I:\s*(-?[\d.]+) LUFS/), lraLu = extract(/LRA:\s*([\d.]+) LU/), truePeakDbtp = extract(/Peak:\s*(-?[\d.]+) dBFS/);
  const rendered = path.join(temp,'render.raw');
  run(['-i',target,'-f','f32le','-acodec','pcm_f32le',rendered]);
  const outBytes = fs.readFileSync(rendered), out = new Float32Array(outBytes.buffer,outBytes.byteOffset,outBytes.length/4);
  let samplePeak = 0; const reductions = new Uint8Array(blocks), reductionMax = new Float64Array(blocks);
  for (let b=0;b<blocks;b++) {
    let before = 0, after = 0;
    for (let j=b*block*2;j<(b+1)*block*2;j++) { const x=view.getFloat32(j*4,true), y=out[j]; before+=x*x; after+=y*y; samplePeak=Math.max(samplePeak,Math.abs(y)); }
    const reduction=db(Math.sqrt(before / Math.max(after,1e-30))); reductionMax[b]=reduction; reductions[b]=reduction>1?1:0;
  }
  const reductionEvents = regions(reductions).map(r => ({...r, maxBlockRmsReductionDb:+Math.max(...reductionMax.slice(Math.round(r.start*100),Math.round(r.end*100))).toFixed(2)}));
  const compressionDb = Float64Array.from(vRms, (v, b) => db(v / Math.max(compressedRms[b], 1e-15)));
  const compressionEvents = regions(Uint8Array.from(compressionDb, (r, b) => vRms[b] > gain(-42) && r > 1 ? 1 : 0)).map(r => ({...r, maxBlockRmsReductionDb:+Math.max(...compressionDb.slice(Math.round(r.start*100),Math.round(r.end*100))).toFixed(2)}));
  const storyboard=fs.readFileSync(path.resolve(root,'../../../docs/video/film2/script/storyboard.md'),'utf8');
  const entries=[...storyboard.matchAll(/^### (S-\d+)\s*\n- start: ([\d.]+)\s*\n- end: ([\d.]+)/gm)].map(m=>({id:m[1],start:+m[2],end:+m[3]}));
  if(entries.length!==57) throw new Error(`Unexpected storyboard entries: ${entries.length}`);
  const intelligibility=entries.map(e=>{let v=0,bed=0,n=0; for(let b=Math.floor(e.start*100);b<Math.ceil(e.end*100);b++) if(active[b] && vRms[b]>gain(-42)){v+=voicePower[b];bed+=bedPower[b];n++;} return {...e,activeSeconds:n/100,voiceOverBedDb:+db(Math.sqrt(v/Math.max(bed,1e-30))).toFixed(2)};}).sort((a,b)=>a.voiceOverBedDb-b.voiceOverBedDb);
  const hashes=Object.fromEntries(Object.entries(sources).map(([k,p])=>[k,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,p))).digest('hex')]));
  const data={durationSeconds:232,sampleRate:rate,channels:2,encoding:'pcm_s24le',sourceSha256:hashes,parameters:{voiceCompressor:'threshold=0.18:ratio=3:attack=5ms:release=100ms',voiceGainDb,musicGainDb:0,sfxGainDb:0,musicDuckDb:-6,activityThresholdDbfs:-42,activityWindowMs:10,gapHoldMs:350,musicAttackMs:120,musicReleaseMs:500,sfxDipDb:-6,sfxComparisonWindowMs:100,sfxLaneLeadMs:120,sfxLaneTailMs:250,sfxAttackMs:15,sfxReleaseMs:120,limiter:'192 kHz alimiter limit=0.825 attack=5ms release=50ms level=0 asc=0 latency=1'},measurements:{integratedLufs,lraLu,truePeakDbtp,samplePeakDbfs:+db(samplePeak).toFixed(2),bytes:fs.statSync(target).size},musicDuckingRegions:regions(active),sfxDominanceRegions:regions(sfxDominates),sfxDipRegions:regions(sfxLane),extraSfxDipRegions:extraDipRegions,compressorReductionEventsOver1Db:compressionEvents,limiterReductionEventsOver1Db:reductionEvents,intelligibilityMethod:'RMS of gained compressed voice versus post-duck stereo music+SFX, pooled over 10 ms windows with raw voice RMS above -42 dBFS; pre-limiter',worst10Entries:intelligibility.slice(0,10),entriesBelow10Db:intelligibility.filter(e=>e.voiceOverBedDb<10)};
  fs.writeFileSync(path.join(root,'work/AUD-02-ai-mix.json'),JSON.stringify(data,null,2)+'\n');
  fs.writeFileSync(path.join(root,'work/AUD-02-ai-measurements.md'),`# AI delivery mix measurements\n\n- Integrated: ${integratedLufs} LUFS; LRA: ${lraLu} LU; true peak: ${truePeakDbtp} dBTP; sample peak: ${data.measurements.samplePeakDbfs} dBFS.\n- Stereo 48 kHz 24-bit PCM; 232 seconds; ${data.measurements.bytes} bytes.\n- Voice: compressor threshold 0.18, ratio 3:1, attack 5 ms, release 100 ms, then +${voiceGainDb} dB.\n- Music: -6 dB duck, 120 ms attack, 500 ms release; 10 ms speech RMS, -42 dBFS threshold, 350 ms gap hold.\n- SFX: 100 ms comparison against gained uncompressed voice; default -6 dB, 120 ms lead, 250 ms tail, 15 ms attack, 120 ms release.\n- Deeper SFX lanes: ${extraDipRegions.map(d=>`${d.entry} ${d.depthDb} dB at ${d.regions.map(r=>`${r.start}–${r.end} s`).join(', ')}`).join('; ')}. The 0 s impact and 120 s whoosh lanes start at their cue onsets.\n- Limiter: 4x oversampled, 0.825 ceiling, latency compensated.\n- Limiter >1 dB block RMS reduction: ${reductionEvents.length} regions; times and maxima in JSON.\n- SFX exceeds voice: ${data.sfxDominanceRegions.length} regions; times and dip lanes in JSON.\n- Speech-to-bed RMS: ${data.intelligibilityMethod}.\n- Worst ten: ${data.worst10Entries.map(e=>`${e.id} ${e.voiceOverBedDb} dB`).join('; ')}.\n- Entries below 10 dB: ${data.entriesBelow10Db.map(e=>`${e.id} ${e.voiceOverBedDb} dB`).join('; ') || 'none'}.\n- Measurements do not establish listening approval. Guide track excluded.\n`);
  console.log(JSON.stringify(data.measurements));
} finally { fs.rmSync(temp,{recursive:true,force:true}); }
