(() => {
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const root = document.querySelector('#qa-rail');
  const layers = [...root.querySelectorAll('.kit-f2-rail-state')];
  const names = ['Watch', 'Learn', 'Run', 'Check', 'Guide', 'Fix'];
  const times = [34, 70, 100, 150, 165, 180];
  const xs = [332, 440, 548, 628, 736, 844];
  const widths = [100, 100, 72, 100, 100, 104];
  const snapshot = (time) => {
    tl.seek(time);
    const visible = layers.filter(layer => Number(getComputedStyle(layer).opacity) > 0.5);
    return {opacity: Number(getComputedStyle(root).opacity), y: gsap.getProperty(root, 'y'), active: visible.map(layer => layer.dataset.active)};
  };
  for (let i = 0; i < names.length; i++) {
    const state = snapshot(times[i]);
    assert(state.opacity === 1 && state.y === 0 && state.active.join() === names[i], `state ${names[i]}`);
    const pills = layers[i].querySelectorAll('.kit-f2-rail-pill');
    pills.forEach((pill, j) => {
      const rect = pill.getBoundingClientRect();
      assert(rect.x === xs[j] && rect.y === 16 && rect.width === widths[j] && rect.height === 28, `geometry ${i}/${j}`);
      assert(pill.dataset.state === (j < i ? 'done' : j === i ? 'active' : 'future'), `semantic state ${i}/${j}`);
      assert(Boolean(pill.querySelector('.kit-f2-rail-glyph')) === (j < i), `glyph ${i}/${j}`);
      assert(pill.textContent.replace('✓', '') === names[j], `label ${i}/${j}`);
    });
  }
  for (const [time, opacity, y] of [[0,0,0], [32,0,-8], [32.5,1,0], [49.5,1,0], [50,0,-8], [68,0,-8], [68.5,1,0], [197.5,1,0], [198,0,-8]]) {
    const state = snapshot(time);
    assert(state.opacity === opacity && state.y === y, `boundary ${time}: ${JSON.stringify(state)}`);
  }
  for (const [time, before, after] of [[96,'Learn','Run'],[144,'Run','Check'],[162,'Check','Guide'],[176,'Guide','Fix']]) {
    assert(snapshot(time - 1/30).active.join() === before, `before ${time}`);
    const state = snapshot(time);
    assert(state.active.join() === after && state.opacity === 1 && state.y === 0, `cut ${time}`);
  }
  const frames = [31, 32, 32.25, 32.5, 49.75, 50, 68.25, 90.5, 96, 144, 162, 176, 197.75, 198];
  const expected = frames.map(snapshot);
  for (let i = frames.length - 1; i >= 0; i--) assert(JSON.stringify(snapshot(frames[i])) === JSON.stringify(expected[i]), `reverse seek ${frames[i]}`);
  const r = document.createElement('div'); document.body.appendChild(r);
  const reduced = gsap.timeline({paused:true});
  kitFilm2RailIn(reduced, r, {at:1, reduced:true}); kitFilm2RailOut(reduced, r, {at:2, reduced:true});
  reduced.seek(1); assert(Number(getComputedStyle(r).opacity) === 1 && gsap.getProperty(r, 'y') === 0, 'reduced in');
  reduced.seek(2); assert(Number(getComputedStyle(r).opacity) === 0 && gsap.getProperty(r, 'y') === -8, 'reduced out');
  r.remove();
  return 'PASS: 6 states, 36 pill geometries, 9 boundaries, 4 cuts, 14 reverse seeks, reduced motion';
})()
