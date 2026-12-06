#!/usr/bin/env node
// Writes ../audio/hackathon-teleprompter.html: a self-contained rehearsal teleprompter for VO-01.
//   node work/AUD-01-teleprompter.mjs      (from demo/video/hackathon/)
// It reads the entries and VO text from docs/video/hackathon-video-script.md (no retyped copy), plays the rehearsal guide next to it
// (../audio/hackathon-guide.wav, 3 s pre-roll + 182 s) and highlights the entry that is live at film time = audio time - 3 s.
// Rehearsal only: not part of the project, never mounted. Open the file in a browser (double-click, no server needed).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const AUDIO = path.resolve(HERE, '..', '..', 'audio');
const SCRIPT_MD = path.resolve(HERE, '..', '..', '..', '..', 'docs', 'video', 'hackathon-video-script.md');
const PREROLL = 3;
const SECTIONS = [['H1', 'Introduction', 0], ['H2', 'Problem', 26], ['H3', 'Solution, AI and IBM Bob', 52], ['H4', 'Demonstration', 82], ['H5', 'Impact and close', 159]];

const entries = [];
let cur = null;
for (const l of fs.readFileSync(SCRIPT_MD, 'utf8').split('\n')) {
  const m = l.match(/^(\d\d):(\d\d\.\d\d)–(\d\d):(\d\d\.\d\d) \| (H-\d+[A-D]?) \| (.*)$/);
  if (m) { cur = { id: m[5], title: m[6], s: +m[1] * 60 + +m[2], e: +m[3] * 60 + +m[4], vo: '' }; entries.push(cur); continue; }
  if (cur && l.startsWith('- VO:')) cur.vo = l.slice(5).trim();
}
if (entries.length !== 154) throw new Error(`expected 154 entries, got ${entries.length}`);
const data = entries.map((e, i) => {
  const text = e.vo.replace(/[“”]/g, '').trim();
  const silent = text === '' || text === '—';
  const oncam = e.s < 10 || (e.s >= 170 && e.s < 175);
  const prev = entries[i - 1];
  const prevText = prev ? prev.vo.replace(/[“”]/g, '').trim() : '';
  const sentence = !silent && (!prev || prevText === '—' || /[.?]$/.test(prevText));
  return { id: e.id, s: +e.s.toFixed(3), e: +e.e.toFixed(3), text: silent ? '' : text, kind: oncam ? 'cam' : silent ? 'pause' : sentence ? 'sentence' : 'phrase' };
});

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Oryn hackathon teleprompter (VO-01 rehearsal)</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  :root { --bg:#0b0b0c; --fg:#f4f4f0; --dim:#8a8a84; --hot:#ffd84a; --cam:#5ab0ff; --line:#26262a; }
  * { box-sizing: border-box; }
  html, body { height: 100%; margin: 0; background: var(--bg); color: var(--fg); font-family: "Helvetica Neue", Arial, sans-serif; }
  body { display: grid; grid-template-columns: 340px 1fr; grid-template-rows: auto 1fr; }
  header { grid-column: 1 / 3; display: flex; gap: 16px; align-items: center; padding: 10px 16px; border-bottom: 1px solid var(--line); flex-wrap: wrap; }
  header .clock { font: 600 28px/1 "SF Mono", Menlo, monospace; min-width: 130px; }
  header .sec { color: var(--dim); font-size: 15px; min-width: 210px; }
  button, label { font: inherit; font-size: 14px; color: var(--fg); background: #1b1b1f; border: 1px solid #34343a; border-radius: 6px; padding: 7px 12px; cursor: pointer; }
  button:hover { background: #26262c; }
  label { display: inline-flex; gap: 6px; align-items: center; }
  #list { overflow-y: auto; border-right: 1px solid var(--line); padding: 6px 0; }
  .row { display: grid; grid-template-columns: 62px 1fr; gap: 8px; padding: 6px 12px; font-size: 13px; line-height: 1.35; cursor: pointer; color: var(--dim); border-left: 3px solid transparent; }
  .row .t { font-family: "SF Mono", Menlo, monospace; }
  .row.cam { color: #4f7aa3; }
  .row.sec { background: #17171b; color: var(--fg); font-weight: 700; cursor: default; display: block; }
  .row.now { color: var(--fg); border-left-color: var(--hot); background: #17171b; }
  main { display: flex; flex-direction: column; justify-content: center; padding: 3vh 5vw; gap: 3vh; overflow: hidden; }
  .meta { color: var(--dim); font: 600 16px/1 "SF Mono", Menlo, monospace; display: flex; gap: 20px; }
  #now { font-size: clamp(38px, 6.2vw, 92px); line-height: 1.18; font-weight: 700; color: var(--hot); min-height: 2.4em; }
  #now.cam { color: var(--cam); font-size: clamp(30px, 4vw, 60px); }
  #now.pause { color: var(--dim); font-size: clamp(30px, 4vw, 60px); }
  .bar { height: 8px; background: #1b1b1f; border-radius: 4px; overflow: hidden; }
  .bar i { display: block; height: 100%; width: 0; background: var(--hot); }
  #next { font-size: clamp(24px, 3.2vw, 46px); line-height: 1.25; color: #c9c9c2; }
  #next2 { font-size: clamp(20px, 2.4vw, 34px); line-height: 1.25; color: var(--dim); }
  #count { font: 700 clamp(40px, 6vw, 90px)/1 "SF Mono", Menlo, monospace; color: var(--fg); }
  .hint { color: var(--dim); font-size: 13px; }
</style></head><body>
<header>
  <span class="clock" id="clock">-3.0</span><span class="sec" id="sec"></span>
  <button id="play">Play (space)</button><button id="back">&laquo; entry</button><button id="fwd">entry &raquo;</button>
  <span id="jumps"></span>
  <label><input type="checkbox" id="mute"> visual only (mute guide)</label>
  <label>text <input type="range" id="size" min="70" max="140" value="100"></label>
</header>
<aside id="list"></aside>
<main>
  <div class="meta"><span id="eid"></span><span id="etime"></span><span id="ekind"></span></div>
  <div id="now"></div>
  <div class="bar"><i id="bar"></i></div>
  <div id="next"></div><div id="next2"></div>
  <div class="hint">Space play/pause &middot; &larr;/&rarr; entry &middot; 1-5 jump to a section (2 s before its beeps end) &middot; click a row to seek. Film time = guide time &minus; ${PREROLL} s. Yellow = you speak, blue = on camera (stay silent), grey = pause.</div>
</main>
<audio id="a" src="hackathon-guide.wav" preload="auto"></audio>
<script>
const E = ${JSON.stringify(data)};
const SECTIONS = ${JSON.stringify(SECTIONS)};
const PRE = ${PREROLL};
const a = document.getElementById('a'), $ = (id) => document.getElementById(id);
const fmt = (t) => { const s = Math.abs(t), m = Math.floor(s / 60); return (t < 0 ? '-' : '') + m + ':' + (s % 60).toFixed(1).padStart(4, '0'); };
const kindLabel = { sentence: 'SPEAK  (new sentence)', phrase: 'SPEAK  (continues)', cam: 'ON CAMERA  stay silent', pause: 'PAUSE  silent' };
// side list
const list = $('list'), rows = [];
E.forEach((e, i) => {
  const sec = SECTIONS.find((s) => s[2] === e.s && E[i - 1]?.e === e.s || s[2] === e.s);
  if (sec) { const h = document.createElement('div'); h.className = 'row sec'; h.textContent = sec[0] + '  ' + sec[1] + '  ' + fmt(sec[2]); list.appendChild(h); }
  const r = document.createElement('div'); r.className = 'row ' + e.kind;
  r.innerHTML = '<span class="t">' + fmt(e.s) + '</span><span>' + (e.text || (e.kind === 'cam' ? '[on camera]' : '[pause]')) + '</span>';
  r.onclick = () => seek(e.s); list.appendChild(r); rows.push(r);
});
SECTIONS.forEach(([n, , t], k) => { const b = document.createElement('button'); b.textContent = (k + 1) + ' ' + n; b.onclick = () => seek(t - 2); $('jumps').appendChild(b); });
function seek(film) { a.currentTime = Math.max(0, film + PRE); tick(); }
// clock: the audio element is the master; while paused the display holds
let idx = -1;
function tick() {
  const t = a.currentTime - PRE;
  $('clock').textContent = fmt(t);
  let i = E.findIndex((e) => t >= e.s && t < e.e);
  if (t < 0) i = -2; else if (i < 0) i = E.length - 1;
  const sec = t < 0 ? null : [...SECTIONS].reverse().find((s) => t >= s[2]);
  $('sec').textContent = sec ? sec[0] + ' ' + sec[1] : 'pre-roll: beeps at -1.5, -1.0, -0.5 before H1';
  const nowEl = $('now');
  if (i === -2) {
    nowEl.className = 'pause'; nowEl.innerHTML = '<span id="count">' + Math.ceil(-t) + '</span>'; $('eid').textContent = 'get ready'; $('etime').textContent = ''; $('ekind').textContent = '';
    $('bar').style.width = '0'; $('next').textContent = ''; $('next2').textContent = '';
  } else {
    const e = E[i];
    // a beep countdown line before each section (3 beeps end 0.5 s before it starts)
    const ahead = SECTIONS.find((s) => s[2] > t && s[2] - t <= 2.0);
    if (idx !== i) {
      idx = i; rows.forEach((r, k) => r.classList.toggle('now', k === i));
      rows[i].scrollIntoView({ block: 'center' });
      nowEl.className = e.kind === 'cam' ? 'cam' : e.kind === 'pause' ? 'pause' : '';
      nowEl.textContent = e.kind === 'cam' ? '[ on camera: stay silent ]  ' + e.text : e.kind === 'pause' ? '[ pause ]' : e.text;
      $('eid').textContent = e.id; $('etime').textContent = fmt(e.s) + ' - ' + fmt(e.e); $('ekind').textContent = kindLabel[e.kind];
      const nx = (k) => E[i + k] ? (E[i + k].kind === 'cam' ? '[on camera]' : E[i + k].kind === 'pause' ? '[pause]' : E[i + k].text) : '';
      $('next').textContent = nx(1); $('next2').textContent = nx(2);
    }
    $('bar').style.width = (100 * Math.min(1, (t - e.s) / (e.e - e.s))) + '%';
    if (ahead) $('ekind').textContent = kindLabel[e.kind] + '   |   ' + ahead[0] + ' in ' + (ahead[2] - t).toFixed(1) + ' s';
  }
}
setInterval(tick, 40);
a.addEventListener('timeupdate', tick); a.addEventListener('seeked', () => { idx = -1; tick(); });
function toggle() { if (a.paused) { if (a.currentTime >= a.duration - 0.1) a.currentTime = 0; idx = -1; a.play(); } else a.pause(); $('play').textContent = a.paused ? 'Play (space)' : 'Pause (space)'; }
$('play').onclick = toggle;
a.addEventListener('ended', () => { $('play').textContent = 'Play (space)'; });
$('mute').onchange = (ev) => { a.muted = ev.target.checked; };
$('size').oninput = (ev) => { document.documentElement.style.fontSize = ev.target.value + '%'; $('now').style.zoom = ev.target.value / 100; $('next').style.zoom = $('next2').style.zoom = ev.target.value / 100; };
function step(d) { const t = a.currentTime - PRE; let i = E.findIndex((e) => t >= e.s && t < e.e); if (i < 0) i = 0; seek(E[Math.max(0, Math.min(E.length - 1, i + d))].s); }
$('back').onclick = () => step(-1); $('fwd').onclick = () => step(1);
addEventListener('keydown', (ev) => {
  if (ev.code === 'Space') { ev.preventDefault(); toggle(); }
  else if (ev.key === 'ArrowRight') step(1); else if (ev.key === 'ArrowLeft') step(-1);
  else if (/^[1-5]$/.test(ev.key)) seek(SECTIONS[+ev.key - 1][2] - 2);
});
tick();
</script></body></html>
`;
fs.writeFileSync(path.join(AUDIO, 'hackathon-teleprompter.html'), html);
console.log(`wrote hackathon-teleprompter.html: ${data.length} entries, ${data.filter((d) => d.kind === 'sentence' || d.kind === 'phrase').length} spoken, ${data.filter((d) => d.kind === 'cam').length} on camera, ${data.filter((d) => d.kind === 'pause').length} pauses`);
