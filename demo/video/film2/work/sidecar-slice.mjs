import { readFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [clip, ...args] = process.argv.slice(2);
try {
  let names, range, cursor = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--anchors') names = args[++i];
    else if (args[i] === '--frames') range = args[++i];
    else if (args[i] === '--cursor') cursor = true;
    else throw new Error(`Unknown option: ${args[i]}`);
  }
  const match = /^(\d+)-(\d+)$/.exec(range ?? '');
  if (!clip || !names || !match) throw new Error('Usage: node work/sidecar-slice.mjs <clip> --anchors a,b --frames s-e [--cursor]');
  const start = Number(match[1]), end = Number(match[2]);
  const base = resolve(dirname(fileURLToPath(import.meta.url)), '../assets/clips');
  const path = isAbsolute(clip) || clip.includes('/') ? resolve(clip) : join(base, clip.endsWith('.json') ? clip : `${clip}.json`);
  const source = JSON.parse(await readFile(path, 'utf8'));
  if (start > end || end >= source.frameCount) throw new Error(`Frame range must be within 0-${source.frameCount - 1}`);
  const anchors = {};
  for (const name of names.split(',')) {
    if (!name || !Object.hasOwn(source.anchors, name)) throw new Error(`Unknown anchor: ${name}`);
    anchors[name] = source.anchors[name].slice(start, end + 1);
  }
  const result = { clipId: source.clipId, fps: source.fps, coordinateSpace: source.coordinateSpace, frameStart: start, frameEnd: end, anchors };
  if (cursor) result.cursor = source.cursor.slice(start, end + 1);
  console.log(JSON.stringify(result));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
