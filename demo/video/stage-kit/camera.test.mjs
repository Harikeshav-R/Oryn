// KIT-02 camera.js tests. Run: node --test demo/video/stage-kit/camera.test.mjs
// Optional real-GSAP seek test: KIT_GSAP=<local gsap.min.js> node --test demo/video/stage-kit/camera.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const KIT = dirname(fileURLToPath(import.meta.url));
const CLIPS = join(KIT, '..', 'clips');
const source = readFileSync(join(KIT, 'snippets', 'camera.js'), 'utf8');

function load(extra = {}) {
  const ctx = vm.createContext({ ...extra });
  vm.runInContext(source, ctx);
  return ctx;
}

// Records calls the way a GSAP timeline would receive them.
function fakeTimeline() {
  const calls = [];
  return {
    calls,
    set: (target, vars, at) => { calls.push({ kind: 'set', target, vars, at }); },
    fromTo: (target, from, to, at) => { calls.push({ kind: 'fromTo', target, from, to, at }); },
  };
}

const enroll = JSON.parse(readFileSync(join(CLIPS, 'hackathon', 'hk-h4a-enroll.json'), 'utf8'));
const close = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

test('pose puts the rectangle centre at the viewport centre', () => {
  const c = load();
  const rect = { x: 760, y: 552, width: 176, height: 40 };
  for (const scale of [1, 1.3, 1.8]) {
    const p = c.kitCameraPose(rect, { scale });
    assert.ok(close(scale * 848 + p.x, 640) && close(scale * 572 + p.y, 360), JSON.stringify(p));
  }
  const odd = c.kitCameraPose(rect, { scale: 1.5, viewportWidth: 1000, viewportHeight: 600 });
  assert.ok(close(1.5 * 848 + odd.x, 500) && close(1.5 * 572 + odd.y, 300));
});

test('full-frame rect at scale 1 is the identity (wide framing)', () => {
  const c = load();
  const p = c.kitCameraPose(c.KIT_CAMERA_FULL, { scale: 1 });
  assert.deepEqual({ ...p }, { x: 0, y: 0, scale: 1 });
});

test('anchor rect comes from the named per-frame sidecar sample and maps through placement', () => {
  const c = load();
  assert.deepEqual({ ...c.kitCameraAnchorRect(enroll, 'continue', 81) }, { x: 760, y: 552, width: 176, height: 40 });
  const placed = c.kitCameraAnchorRect(enroll, 'continue', 81, { x: 160, y: 40, width: 960, height: 540 });
  assert.deepEqual({ ...placed }, { x: 160 + 760 * 0.75, y: 40 + 552 * 0.75, width: 132, height: 30 });
  assert.equal(c.kitCameraFrameAt(enroll, 2.7, 0), 81);
  assert.equal(c.kitCameraFrameAt(enroll, 84.7, 82), 81);
});

test('missing, null and out-of-range anchors fail explicitly', () => {
  const c = load();
  assert.throws(() => c.kitCameraAnchorRect(enroll, 'no-such-anchor', 10), /anchor "no-such-anchor" is not in sidecar hk-h4a-enroll/);
  assert.throws(() => c.kitCameraAnchorRect(enroll, 'capture-consent', 0), /anchor "capture-consent" is null at frame 0 of hk-h4a-enroll/);
  assert.throws(() => c.kitCameraAnchorRect(enroll, 'notice', 180), /frame 180 is outside hk-h4a-enroll \(0-179\)/);
  assert.throws(() => c.kitCameraAnchorRect(enroll, 'notice', 1.5), /frame 1.5 is outside/);
  assert.throws(() => c.kitCameraAnchorRect({ ...enroll, coordinateSpace: 'device-px' }, 'notice', 0), /coordinateSpace/);
  assert.throws(() => c.kitCameraAnchorRect(enroll, 'notice', 0, { x: 0, y: 0, width: 100, height: 100 }), /16:9/);
  assert.throws(() => c.kitCameraToAnchor(fakeTimeline(), {}, null, { at: 0, duration: 0.8, scale: 1.2 }), /rect is null/);
});

test('scale 1.0-1.8 and duration 0.6-1.1 s are enforced at the bounds', () => {
  const c = load();
  const r = { x: 600, y: 320, width: 80, height: 80 };
  for (const scale of [1.0, 1.8]) for (const duration of [0.6, 1.1]) {
    c.kitCameraToAnchor(fakeTimeline(), {}, r, { at: 0, duration, scale });
  }
  for (const scale of [0.99, 1.81]) assert.throws(() => c.kitCameraToAnchor(fakeTimeline(), {}, r, { at: 0, duration: 0.8, scale }), /scale must be 1-1.8/);
  for (const duration of [0.59, 1.11]) assert.throws(() => c.kitCameraToAnchor(fakeTimeline(), {}, r, { at: 0, duration, scale: 1.2 }), /duration must be 0.6-1.1 s/);
});

test('a pose that would show the world past the grid bleed fails', () => {
  const c = load();
  assert.throws(() => c.kitCameraPose({ x: 2700, y: 300, width: 10, height: 10 }, { scale: 1 }), /beyond the 1296px grid bleed/);
  // Corner of the frame at full zoom stays inside the bleed.
  c.kitCameraPose({ x: 0, y: 0, width: 1, height: 1 }, { scale: 1.8 });
});

test('moves chain from the previous pose, start wide at 0, and never overlap', () => {
  const c = load();
  const tl = fakeTimeline();
  const world = { id: 'world' };
  const a = c.kitCameraToAnchor(tl, world, c.kitCameraAnchorRect(enroll, 'notice', 39), { at: 0.5, duration: 0.8, scale: 1.4 });
  const b = c.kitCameraToAnchor(tl, world, c.kitCameraAnchorRect(enroll, 'continue', 81), { at: 2.0, duration: 0.7, scale: 1.8 });
  assert.equal(tl.calls[0].kind, 'set');
  assert.equal(tl.calls[0].at, 0);
  assert.deepEqual({ x: tl.calls[0].vars.x, y: tl.calls[0].vars.y, scale: tl.calls[0].vars.scale }, { x: 0, y: 0, scale: 1 });
  assert.equal(tl.calls[0].vars.transformOrigin, '0px 0px');
  const m2 = tl.calls[2];
  assert.equal(m2.kind, 'fromTo');
  assert.equal(m2.at, 2.0);
  assert.deepEqual([m2.from.x, m2.from.y, m2.from.scale], [a.x, a.y, a.scale]);
  assert.deepEqual([m2.to.x, m2.to.y, m2.to.scale], [b.x, b.y, b.scale]);
  assert.equal(m2.to.ease, 'power2.inOut');
  assert.equal(m2.to.duration, 0.7);
  for (const k of ['left', 'top', 'width', 'height']) assert.ok(!(k in m2.to) && !(k in m2.from));
  assert.throws(() => c.kitCameraToAnchor(tl, world, c.KIT_CAMERA_FULL, { at: 2.5, duration: 0.6, scale: 1 }), /starts before the previous move ends \(2.7 s\)/);
  const r = c.kitCameraToAnchor(tl, world, c.KIT_CAMERA_FULL, { at: 3, duration: 0.6, scale: 1, reduced: true });
  assert.equal(tl.calls.at(-1).kind, 'set');
  assert.equal(r.end, 3);
});

test('media and timed wrappers are refused', () => {
  const c = load();
  assert.throws(() => c.kitCameraToAnchor(fakeTimeline(), { tagName: 'VIDEO' }, c.KIT_CAMERA_FULL, { at: 0, duration: 0.8, scale: 1 }), /never transform media/);
  const timed = { tagName: 'DIV', classList: { contains: (n) => n === 'clip' } };
  assert.throws(() => c.kitCameraToAnchor(fakeTimeline(), timed, c.KIT_CAMERA_FULL, { at: 0, duration: 0.8, scale: 1 }), /untimed/);
});

const gsapFile = process.env.KIT_GSAP;
test('real GSAP: arbitrary and reverse seeks reproduce the linear pass', { skip: !gsapFile || !existsSync(gsapFile) ? 'set KIT_GSAP to a local gsap.min.js' : false }, () => {
  // GSAP's ticker is never needed: the paused timeline is only seeked. Inert timer stubs keep the vm isolated.
  const ctx = vm.createContext({ console, setTimeout: () => 0, clearTimeout: () => {} });
  ctx.window = ctx;
  ctx.self = ctx;
  vm.runInContext(readFileSync(gsapFile, 'utf8'), ctx);
  vm.runInContext(source, ctx);
  const world = { x: 0, y: 0, scale: 1 }; // plain object: GSAP tweens its properties directly
  const tl = ctx.gsap.timeline({ paused: true });
  ctx.kitCameraToAnchor(tl, world, ctx.kitCameraAnchorRect(enroll, 'notice', 39), { at: 0.5, duration: 0.8, scale: 1.4 });
  ctx.kitCameraToAnchor(tl, world, ctx.kitCameraAnchorRect(enroll, 'continue', 81), { at: 2.0, duration: 0.7, scale: 1.8 });
  ctx.kitCameraToAnchor(tl, world, ctx.kitCameraAnchorRect(enroll, 'exclusions', 132), { at: 3.5, duration: 0.9, scale: 1.3 });
  ctx.kitCameraToAnchor(tl, world, ctx.KIT_CAMERA_FULL, { at: 5.0, duration: 0.6, scale: 1 });
  const at = (f) => { tl.seek(f / 30, false); return [world.x, world.y, world.scale]; };
  const linear = [];
  for (let f = 0; f < 180; f++) linear.push(at(f));
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  for (let i = 0; i < 300; i++) { const f = Math.floor(rnd() * 180); assert.deepEqual(at(f), linear[f], `random seek frame ${f}`); }
  for (let f = 179; f >= 0; f--) assert.deepEqual(at(f), linear[f], `reverse seek frame ${f}`);
  assert.deepEqual(linear[0], [0, 0, 1]);
  assert.deepEqual(linear[179], [0, 0, 1]);
  // Landing frame of the "continue" move: anchor centre sits on the viewport centre.
  const [x, y, s] = linear[81];
  assert.ok(close(s * 848 + x, 640, 1e-6) && close(s * 572 + y, 360, 1e-6), JSON.stringify(linear[81]));
});
