/* Evaluate in the hackathon preview. Check deterministic seeks, camera poses and source media at both cuts. */
(async () => {
  const ID = 'hk-h4h-breadth', P = ID + '-', START = 147, FPS = 30, FRAMES = 360;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  for (let i = 0; i < 100 && !(window.__player && window.__player.renderSeek); i++) await sleep(100);
  await window.__player.renderSeek(START + 1);
  for (let i = 0; i < 100 && !(window.__timelines && window.__timelines[ID]); i++) await sleep(100);
  const tl = window.__timelines[ID];
  if (!tl) return { error: 'timeline not registered' };
  const root = document.getElementById(P + 'stage'), world = document.getElementById(P + 'world');
  const videos = [P + 'clip', P + 'clip-matrix', P + 'clip-summary'].map((id) => document.getElementById(id));
  const all = [root, ...root.querySelectorAll('*')];
  const sig = () => all.map((e) => [e.style.transform, e.style.opacity, e.style.clipPath, e.style.transformOrigin].join('|')).join('\n');
  const at = (f) => { tl.totalTime(f / FPS, false); return sig(); };
  const forward = Array.from({ length: FRAMES }, (_, f) => at(f));
  const mismatches = [];
  for (let f = FRAMES - 1; f >= 0; f--) if (at(f) !== forward[f]) mismatches.push(['reverse', f]);
  let seed = 0x4b0d;
  const random = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 300; i++) { const f = Math.floor(random() * FRAMES); if (at(f) !== forward[f]) mismatches.push(['random', f]); }
  const pointerLike = all.filter((e) => /cursor|pointer|mask|caption|kit-sub|intent|ring|wipe/i.test((e.id || '') + ' ' + (e.getAttribute('class') || ''))).length;
  const cyan = all.filter((e) => { const s = getComputedStyle(e); return [s.color, s.backgroundColor, s.borderTopColor, s.fill, s.stroke].some((c) => /rgba?\(\s*47,\s*216,\s*255/.test(c)); }).length;
  const filters = all.filter((e) => getComputedStyle(e).filter !== 'none').length;
  const cssCursor = all.filter((e) => !['auto', 'default'].includes(getComputedStyle(e).cursor)).length;
  const scaleAt = (f) => { at(f); return Number(gsap.getProperty(world, 'scale')); };
  at(48); const panX = Number(gsap.getProperty(world, 'x'));
  const pan = Math.abs(Math.abs(panX) - 90) < 1 && Math.abs(scaleAt(48) - 1) < 0.001;
  const settle = Math.abs(scaleAt(330) - 1.05) < 0.001 && Math.abs(scaleAt(351) - 1) < 0.001;
  const media = [];
  const frames = new Set([0, 1, 268, 269, 270, 271, 328, 329, 330, 331, 358, 359]);
  for (const c of window.__hk13.cuts) for (const d of [-1, 0, 1]) if (c + d >= 0 && c + d < FRAMES) frames.add(c + d);
  for (const f of [...frames].sort((a, b) => a - b)) {
    await window.__player.renderSeek(START + f / FPS);
    const index = f < 270 ? 0 : f < 330 ? 1 : 2;
    const video = videos[index], expect = (f < 270 ? f : f < 330 ? f + 90 : f + 120) / FPS;
    for (let i = 0; i < 40 && (video.readyState < 2 || Math.abs(video.currentTime - expect) >= 0.02); i++) await sleep(75);
    const visible = videos.map((v) => getComputedStyle(v).visibility !== 'hidden' && getComputedStyle(v).display !== 'none' && +getComputedStyle(v).opacity > 0);
    media.push({ frame: f, expect, currentTime: video.currentTime, ready: video.readyState, visible, ok: video.readyState >= 2 && Math.abs(video.currentTime - expect) < 0.02 && visible.every((v, i) => v === (i === index)) });
  }
  return { frames: FRAMES, mismatches: mismatches.length, firstMismatches: mismatches.slice(0, 5), pointerLike, cyan, filters, cssCursor, pan, settle, mediaOk: media.every((m) => m.ok), media };
})();
