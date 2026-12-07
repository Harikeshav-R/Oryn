import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = dirname(dirname(fileURLToPath(import.meta.url)));
const manifest = JSON.parse(readFileSync(join(project, 'assets/voice-ai/manifest.json'), 'utf8'));
const fragment = readFileSync(join(project, 'work/audio-ai-scratch.fragment.html'), 'utf8');
const storyboard = readFileSync(join(project, '../../../docs/video/film2/script/storyboard.md'), 'utf8');
const starts = new Map([...storyboard.matchAll(/^### (S-\d+)\s*\n- start: ([\d.]+)/gm)].map((m) => [m[1], Number(m[2])]));
const hosts = [
  ['n01-hook', 0, 16], ['n02-work', 16, 32], ['n03-watch', 32, 50],
  ['n04-how', 50, 68], ['n05-learn', 68, 96], ['n06-run', 96, 144],
  ['n07-check', 144, 162], ['n08-guide', 162, 176], ['n09-fix', 176, 198],
  ['n10-bob', 198, 212], ['n11-close', 212, 224],
];
const errors = [];
const differences = [];
const flags = [];
const fail = (message) => errors.push(message);
const clips = [...fragment.matchAll(/<audio\b[^>]*>/g)].map(([tag]) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])));
if (manifest.length !== 55) fail(`Manifest count ${manifest.length}, expected 55`);
if (clips.length !== 55) fail(`Fragment count ${clips.length}, expected 55`);
console.log('S-ID | host | start | ffprobe duration | end | slack | window end');
for (let i = 0; i < manifest.length; i++) {
  const entry = manifest[i];
  const clip = clips[i];
  const host = hosts.find(([, start, end]) => entry.entryStart >= start && entry.entryStart < end);
  const storyboardStart = starts.get(entry.id);
  if (storyboardStart !== entry.entryStart) differences.push(`${entry.id}: storyboard start ${storyboardStart}, manifest ${entry.entryStart}`);
  if (!host) { fail(`${entry.id}: no host for start ${entry.entryStart}`); continue; }
  if (i && entry.entryStart < manifest[i - 1].entryStart) fail(`${entry.id}: manifest not in film order`);
  const path = join(project, 'assets/voice-ai', `${entry.id}.wav`);
  let duration;
  try {
    duration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], { encoding: 'utf8' }).trim());
    const stream = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate,channels', '-of', 'json', path], { encoding: 'utf8' })).streams[0];
    if (!Number.isFinite(duration) || duration <= 0) fail(`${entry.id}: invalid ffprobe duration`);
    if (!stream || Number(stream.sample_rate) !== 48000 || stream.channels !== 1) fail(`${entry.id}: expected 48 kHz mono`);
  } catch (error) { fail(`${entry.id}: wav missing or ffprobe failed: ${error.message}`); continue; }
  const delta = duration - entry.duration;
  if (Math.abs(delta) > 1e-9) differences.push(`${entry.id}: ffprobe minus manifest ${delta.toFixed(9)} s`);
  if (Math.abs(delta) > 0.001 + 1e-9) fail(`${entry.id}: manifest duration differs by more than 1 ms`);
  const rounded = duration.toFixed(3);
  if (!clip || clip.id !== `f2-vo-ai-${entry.id}` || clip.class !== 'clip' || clip['data-track-index'] !== '6' || clip['data-track-kind'] !== 'audio' || Number(clip['data-start']) !== entry.entryStart || clip['data-duration'] !== rounded || clip.src !== `assets/voice-ai/${entry.id}.wav`) fail(`${entry.id}: fragment attributes differ`);
  const end = entry.entryStart + duration;
  const renderedEnd = entry.entryStart + Number(rounded);
  const next = manifest[i + 1]?.entryStart ?? Infinity;
  const windowEnd = Math.min(next, host[2]);
  const boundary = next < host[2] ? 'next entry' : next === host[2] ? 'next entry + host end' : 'host end';
  const slack = windowEnd - end;
  if (end > next + 1e-9 || renderedEnd > next + 1e-9) fail(`${entry.id}: overlaps next track 6 clip`);
  if (end > host[2] + 1e-9 || renderedEnd > host[2] + 1e-9) fail(`${entry.id}: crosses ${host[0]} boundary`);
  if (slack <= 0.15 + 1e-9) flags.push(`${entry.id}: ${slack.toFixed(3)} s to ${boundary}`);
  console.log(`${entry.id} | ${host[0]} | ${entry.entryStart.toFixed(3)} | ${duration.toFixed(6)} | ${end.toFixed(6)} | ${slack.toFixed(6)} | ${boundary}`);
}
console.log(`\nFlags (slack <= 0.15 s): ${flags.length ? flags.join('; ') : 'none'}`);
console.log(`Manifest differences: ${differences.length ? differences.join('; ') : 'none'}`);
console.log(`Hard failures: ${errors.length ? errors.join('; ') : 'none'}`);
if (errors.length) process.exitCode = 1;
