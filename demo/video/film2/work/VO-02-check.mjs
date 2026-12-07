#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const SR = 48000;
const db = value => value > 0 ? 20 * Math.log10(value) : null;
const fmt = (value, digits = 2) => value === null ? '-inf' : value.toFixed(digits);
const severity = { PASS: 0, WARN: 1, FAIL: 2, MISSING: 2 };

function command(name, args, options = {}) {
  const result = spawnSync(name, args, { maxBuffer: 256 * 1024 * 1024, ...options });
  if (result.error || result.status !== 0) {
    throw new Error(`${name}: ${result.error?.message ?? result.stderr.toString().trim()}`);
  }
  return result;
}

function parseArgs(args) {
  let root = '.', dir, json, selection, trimPlan;
  let hasRoot = false;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--help') {
      console.log('Usage: node work/VO-02-check.mjs [ROOT=.] [--pieces 1,2,3|1-12] [--json out.json] [--dir directory] [--emit-trim-plan out.json]');
      process.exit(0);
    }
    if (['--pieces', '--json', '--dir', '--emit-trim-plan'].includes(arg)) {
      const value = args[++i];
      if (!value || value.startsWith('--')) throw new Error(`${arg} requires a value`);
      if (arg === '--pieces') selection = value;
      else if (arg === '--json') json = value;
      else if (arg === '--dir') dir = value;
      else trimPlan = value;
    } else if (arg.startsWith('-') || hasRoot) throw new Error(`Unexpected argument: ${arg}`);
    else { root = arg; hasRoot = true; }
  }
  return { root, dir: dir ?? path.join(root, 'audio', 'vo-source'), json, selection, trimPlan };
}

function selectedPieces(selection, pieces) {
  if (!selection) return pieces.map(piece => ({ piece, name: String(piece.number) }));
  const byNumber = new Map(pieces.map(piece => [piece.number, piece]));
  const names = [];
  for (const item of selection.split(',')) {
    const range = /^(\d+)-(\d+)$/.exec(item);
    if (range) {
      const start = Number(range[1]), end = Number(range[2]);
      if (start > end || end - start > pieces.length) throw new Error(`Invalid piece range: ${item}`);
      for (let n = start; n <= end; n++) names.push(String(n));
    } else if (/^\d+(?:-(?:b|pickup))?$/.test(item)) names.push(item);
    else throw new Error(`Invalid piece: ${item}`);
  }
  return [...new Set(names)].map(name => {
    const piece = byNumber.get(Number(name.split('-')[0]));
    if (!piece) throw new Error(`Unknown piece: ${name}`);
    return { piece, name };
  });
}

function probe(file) {
  const result = command('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=channels,sample_rate,bits_per_sample,bits_per_raw_sample,codec_name:format=format_name,duration', '-of', 'json', file]);
  const data = JSON.parse(result.stdout.toString());
  const stream = data.streams?.[0];
  const duration = Number(data.format?.duration);
  if (!stream || !Number.isFinite(duration)) throw new Error(`No readable audio duration: ${file}`);
  return { format: data.format.format_name, codec: stream.codec_name, channels: stream.channels, sampleRate: Number(stream.sample_rate), bitDepth: Number(stream.bits_per_raw_sample) || Number(stream.bits_per_sample) || null, duration };
}

function decode(file) {
  const result = command('ffmpeg', ['-v', 'error', '-i', file, '-vn', '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-']);
  const buffer = result.stdout;
  if (buffer.length % 4 || !buffer.length) throw new Error(`Empty or invalid decoded audio: ${file}`);
  return new Float32Array(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
}

function rms(samples, start, end) {
  let sum = 0;
  for (let i = start; i < end; i++) sum += samples[i] * samples[i];
  return db(Math.sqrt(sum / (end - start)));
}

function measure(samples) {
  let peak = 0, sum = 0, clippedSamples = 0;
  const clipThreshold = 10 ** (-0.1 / 20);
  for (const sample of samples) {
    if (!Number.isFinite(sample)) throw new Error('Decoded audio contains non-finite samples');
    const abs = Math.abs(sample);
    peak = Math.max(peak, abs);
    sum += sample;
    if (abs >= clipThreshold) clippedSamples++;
  }
  const plateaus = [];
  const hot = i => Math.abs(samples[i]) > 0.93;
  for (let i = 3; i < samples.length - 3;) {
    if (!hot(i)) { i++; continue; }
    let p = i, q = i;
    while (p > 2 && hot(p - 1) && Math.abs(samples[p - 1] - samples[p]) < 0.012) p--;
    while (q < samples.length - 4 && hot(q + 1) && Math.abs(samples[q + 1] - samples[q]) < 0.012) q++;
    let runPeak = 0;
    for (let k = p; k <= q; k++) runPeak = Math.max(runPeak, Math.abs(samples[k]));
    if (q - p + 1 >= 4 && runPeak >= 0.98) plateaus.push({ start: p / SR, end: (q + 1) / SR, samples: q - p + 1, peak: runPeak });
    i = q + 1;
  }
  const hop = SR / 100, threshold = 10 ** (-45 / 20);
  let first = null, last = null, activeSamples = 0;
  for (let start = 0; start < samples.length; start += hop) {
    const end = Math.min(start + hop, samples.length);
    let power = 0;
    for (let i = start; i < end; i++) power += samples[i] ** 2;
    if (Math.sqrt(power / (end - start)) >= threshold) {
      if (first === null) first = start;
      last = end;
      activeSamples += end - start;
    }
  }
  const edge = Math.min(samples.length, Math.round(0.3 * SR));
  return {
    peakDbfs: db(peak), clippedSamples, plateaus,
    first300msRmsDbfs: rms(samples, 0, edge), last300msRmsDbfs: rms(samples, samples.length - edge, samples.length),
    leadingSilenceSeconds: (first ?? samples.length) / SR,
    trailingSilenceSeconds: (last === null ? samples.length : samples.length - last) / SR,
    speechActiveSeconds: activeSamples / SR, dcOffset: sum / samples.length,
    rmsDbfs: rms(samples, 0, samples.length),
  };
}

function lufs(file) {
  const result = command('ffmpeg', ['-nostats', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  const matches = [...result.stderr.toString().matchAll(/\bI:\s*(-?(?:\d+(?:\.\d+)?|inf))\s+LUFS/g)];
  if (!matches.length) throw new Error(`Cannot parse integrated loudness: ${file}`);
  const value = Number(matches.at(-1)[1]);
  return Number.isFinite(value) ? value : null;
}

function inspect(file, piece, name) {
  const format = probe(file), samples = decode(file), audio = measure(samples);
  const reasons = [], info = [];
  let verdict = 'PASS';
  const flag = (level, message) => { reasons.push(`${level}: ${message}`); if (severity[level] > severity[verdict]) verdict = level; };
  if (format.sampleRate !== SR) info.push(`Sample rate ${format.sampleRate} Hz; assembler converts to 48000 Hz`);
  if (format.channels > 2) flag('FAIL', `${format.channels} channels exceeds two`);
  const windowSeconds = piece.end - piece.start, slackSeconds = windowSeconds - format.duration;
  if (format.duration > windowSeconds + 0.001) flag('FAIL', 'Duration exceeds piece window by more than 0.001 s');
  else if (slackSeconds < 0.3) flag('WARN', 'Less than 0.3 s window slack');
  if (audio.clippedSamples || audio.plateaus.length) flag('FAIL', 'Clipped samples or declip plateaus detected');
  if (audio.peakDbfs === null) flag('FAIL', 'Silent audio has no speech');
  else if (audio.peakDbfs < -18 || audio.peakDbfs > -3) flag('WARN', 'Peak outside -18 to -3 dBFS; recommended -12 to -6 dBFS');
  const quietest = Math.min(audio.first300msRmsDbfs ?? -Infinity, audio.last300msRmsDbfs ?? -Infinity);
  if (quietest > -40) flag('FAIL', 'Quietest edge RMS exceeds -40 dBFS');
  else if (quietest > -50) flag('WARN', 'Quietest edge RMS exceeds -50 dBFS');
  const trimStartSec = Math.max(0, audio.leadingSilenceSeconds - 0.12);
  const trimEndSec = Math.min(Math.max(0, format.duration - trimStartSec), Math.max(0, audio.trailingSilenceSeconds - 0.10));
  const trimmedDuration = Math.max(0, format.duration - trimStartSec - trimEndSec);
  const trimmedSlackSeconds = windowSeconds - trimmedDuration;
  const trimmedVerdict = trimmedDuration > windowSeconds + 0.001 ? 'FAIL' : trimmedSlackSeconds < 0.1 ? 'WARN' : 'PASS';
  return { name, number: piece.number, entry: piece.entry, file, verdict, reasons, info, format, windowSeconds, slackSeconds, ...audio, integratedLufs: lufs(file), trimmed: { trimStartSec, trimEndSec, trimmedDuration, slackSeconds: trimmedSlackSeconds, verdict: trimmedVerdict } };
}

function inspectRoom(file) {
  const format = probe(file), audio = measure(decode(file));
  const reasons = [];
  if (format.duration < 8) reasons.push('FAIL: Room tone is shorter than 8 s');
  if (audio.rmsDbfs !== null && audio.rmsDbfs > -50) reasons.push('WARN: Room tone RMS exceeds -50 dBFS');
  return { file, verdict: reasons.some(reason => reason.startsWith('FAIL')) ? 'FAIL' : reasons.length ? 'WARN' : 'PASS', reasons, format, rmsDbfs: audio.rmsDbfs };
}

try {
  const options = parseArgs(process.argv.slice(2));
  const pieces = JSON.parse(fs.readFileSync(path.join(options.root, 'audio', 'vo-pieces.json'), 'utf8'));
  const results = selectedPieces(options.selection, pieces).map(({ piece, name }) => {
    const file = path.join(options.dir, `${name}.wav`);
    if (!fs.existsSync(file)) return { name, number: piece.number, entry: piece.entry, file, verdict: 'MISSING', reasons: ['FAIL: File missing'] };
    return inspect(file, piece, name);
  });
  const roomFile = path.join(options.dir, 'room-tone.wav');
  const roomTone = fs.existsSync(roomFile) ? inspectRoom(roomFile) : null;
  for (const result of results) {
    console.log(`${result.verdict} / ${result.trimmed?.verdict ?? 'MISSING'} ${result.name} ${result.entry}: ${result.reasons.join('; ') || 'No threshold issues'}${result.info?.length ? `; INFO: ${result.info.join('; ')}` : ''}${result.trimmed ? `; trimmed duration ${result.trimmed.trimmedDuration.toFixed(3)} s (timing only)` : ''}`);
    if (result.plateaus?.length) console.log(`  Declip plateaus: ${result.plateaus.map(p => `${p.start.toFixed(3)}–${p.end.toFixed(3)} s (${p.samples} samples)`).join(', ')}`);
  }
  if (roomTone) console.log(`${roomTone.verdict} room-tone: ${roomTone.reasons.join('; ') || 'No threshold issues'}; ${fmt(roomTone.format.duration)} s, RMS ${fmt(roomTone.rmsDbfs)} dBFS`);
  console.log('\n| Piece | Raw / trimmed | Format | Duration / window (s) | Peak (dBFS) | Clipped | Plateaus | Edge RMS first / last (dBFS) | Silence lead / trail (s) | Active (s) | DC | LUFS |');
  console.log('|---|---|---|---:|---:|---:|---:|---|---|---:|---:|---:|');
  for (const r of results) {
    if (r.verdict === 'MISSING') { console.log(`| ${r.name} | MISSING | — | — | — | — | — | — | — | — | — | — |`); continue; }
    console.log(`| ${r.name} | ${r.verdict} / ${r.trimmed.verdict} | ${r.format.format}, ${r.format.codec}, ${r.format.channels}ch, ${r.format.sampleRate} Hz, ${r.format.bitDepth ?? '?'} bit | ${fmt(r.format.duration, 3)} / ${fmt(r.windowSeconds, 3)} | ${fmt(r.peakDbfs)} | ${r.clippedSamples} | ${r.plateaus.length} | ${fmt(r.first300msRmsDbfs)} / ${fmt(r.last300msRmsDbfs)} | ${fmt(r.leadingSilenceSeconds)} / ${fmt(r.trailingSilenceSeconds)} | ${fmt(r.speechActiveSeconds)} | ${r.dcOffset.toFixed(6)} | ${fmt(r.integratedLufs)} |`);
  }
  const output = { sampleRateHz: SR, silenceHopMs: 10, silenceThresholdDbfs: -45, peakRecommendationDbfs: [-12, -6], results, roomTone };
  if (options.json) fs.writeFileSync(options.json, `${JSON.stringify(output, null, 2)}\n`);
  if (options.trimPlan) fs.writeFileSync(options.trimPlan, `${JSON.stringify({ pieces: results.map(r => r.trimmed ? { name: r.name, number: r.number, trimStartSec: r.trimmed.trimStartSec, trimEndSec: r.trimmed.trimEndSec } : { name: r.name, number: r.number, missing: true }) }, null, 2)}\n`);
  if (results.some(r => severity[r.verdict] >= severity.FAIL) || roomTone?.verdict === 'FAIL') process.exitCode = 1;
} catch (error) {
  console.error(`ERROR: ${error.message}`);
  process.exitCode = 2;
}
