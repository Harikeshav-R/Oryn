import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import './film2-highlight.js';
const { f2HlRect, f2HlGuard, f2HlBuild, f2Hl } = globalThis.Film2Highlight;
const sample = (frame, x, visible = true) => ({ frame, visible, rect: visible ? { x, y: 100, width: 100, height: 80 } : null });
const slice = { fps: 30, frameStart: 0, frameEnd: 2, anchors: { a: [sample(0, 10), sample(1, 20), sample(2, 30)], b: [sample(0, 100), sample(1, 110), sample(2, 120)] } };
function fixture() {
  const parent = {};
  const product = { parentElement: parent, style: {} };
  const children = Object.fromEntries(['outline', 'top', 'bottom', 'left', 'right', 'label'].map(name => [name, { style: {} }]));
  const wrapper = { parentElement: parent, style: {}, querySelector: selector => children[selector.slice(1, -1)] };
  return { children, context: f2HlBuild({ wrapper, product, slice, clipStart: 0 }) };
}
function timeline() { return { events: [], set(target, props, time) { this.events.push({ target, props, time }); return this; } }; }
test('outline expands by four pixels and clamps at frame edges', () => {
  assert.deepEqual(f2HlRect({ x: 2, y: 10, width: 100, height: 20 }), { x: 0, y: 6, width: 106, height: 28 });
});
test('unsafe and out-of-frame rectangles throw', () => {
  assert.throws(() => f2HlRect({ x: 0, y: 590, width: 5, height: 11 }), /bounds/);
  assert.throws(() => f2HlRect({ x: -1, y: 1, width: 5, height: 5 }), /bounds/);
});
test('product guard rejects movement and clipping', () => {
  for (const style of [{ transform: 'translateX(1px)' }, { scale: '1' }, { translate: '0px' }, { clipPath: 'inset(0)' }, { overflow: 'hidden' }]) assert.throws(() => f2HlGuard(style));
  assert.equal(f2HlGuard({ opacity: '1' }), true);
});
test('handoff follows frame geometry and ends at destination', () => {
  const { context, children } = fixture(); const tl = timeline();
  f2Hl(tl, { anchor: context.anchor('a'), handoffTo: 'b', from: 0, to: 2 / 30, ease: 'none' });
  const positions = tl.events.filter(e => e.target === children.outline && e.props.left !== undefined);
  assert.deepEqual(positions.map(e => e.props.left), [6, 61, 116]);
});
test('hidden sample draws no outline or dim', () => {
  const { context, children } = fixture(); context.slice.anchors.a[1] = sample(1, 0, false); const tl = timeline();
  f2Hl(tl, { anchor: context.anchor('a'), from: 0, to: 2 / 30, dim: 0.55 });
  assert.ok(tl.events.some(e => e.target === children.outline && e.time === 1 / 30 && e.props.opacity === 0));
  assert.ok(tl.events.some(e => e.target === children.top && e.time === 1 / 30 && e.props.opacity === 0));
  context.slice.anchors.a[1] = sample(1, 20);
});
test('reduced motion snaps to destination at start', () => {
  const { context, children } = fixture(); const tl = timeline();
  f2Hl(tl, { anchor: context.anchor('a'), handoffTo: 'b', from: 0, to: 2 / 30, reduced: true });
  assert.ok(tl.events.some(e => e.target === children.outline && e.time === 0 && e.props.left === 96));
});

test('real GSAP reproduces poses after shuffled and reverse seeks', () => {
  const sandbox = { console, setTimeout, clearTimeout };
  vm.runInNewContext(readFileSync(new URL('../assets/vendor/gsap.min.js', import.meta.url), 'utf8'), sandbox);
  const gsap = sandbox.window.gsap;
  const { context, children } = fixture();
  for (const child of Object.values(children)) Object.assign(child, { left: 0, top: 0, width: 0, height: 0, opacity: 0, borderColor: '', textContent: '' });
  const tl = gsap.timeline({ paused: true });
  f2Hl(tl, { anchor: context.anchor('a'), handoffTo: 'b', from: 0, to: 2 / 30, ease: 'none' });
  for (const [time, expected] of [[2 / 30, 116], [0, 6], [1 / 30, 61], [2 / 30, 116], [1 / 30, 61]]) {
    tl.seek(time, false);
    assert.equal(children.outline.left, expected);
    gsap.ticker.sleep();
  }
});

test('back-to-back windows keep the outline on the shared frame after reverse and shuffled seeks', () => {
  const sandbox = { console, setTimeout, clearTimeout };
  vm.runInNewContext(readFileSync(new URL('../assets/vendor/gsap.min.js', import.meta.url), 'utf8'), sandbox);
  const gsap = sandbox.window.gsap;
  const { context, children } = fixture();
  for (const child of Object.values(children)) Object.assign(child, { left: 0, top: 0, width: 0, height: 0, opacity: 0, borderColor: '', textContent: '' });
  const tl = gsap.timeline({ paused: true });
  f2Hl(tl, { anchor: context.anchor('a'), from: 0, to: 1 / 30, ease: 'none' });
  f2Hl(tl, { anchor: context.anchor('b'), from: 2 / 30, to: 2 / 30, ease: 'none' });
  for (const time of [2 / 30, 0, 2 / 30, 1 / 30, 2 / 30, 0.5, 2 / 30]) {
    tl.seek(time, false);
    if (time === 0.5) assert.equal(children.outline.opacity, 0);
    else assert.equal(children.outline.opacity, 1);
    gsap.ticker.sleep();
  }
  tl.seek(0, false); tl.seek(2 / 30, false);
  assert.equal(children.outline.left, 116);
});
