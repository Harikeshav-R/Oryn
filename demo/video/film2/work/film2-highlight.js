/* kit:begin film2-highlight-script
   Copy into the scene script. All geometry is authored CSS pixels. The stage owns delivery sizing.
   SCENE-highlight is an untimed sibling of the product video, below the rail and captions.
*/
function f2HlGuard(product) {
  var style = product.style || product;
  var forbidden = ['transform', 'translate', 'rotate', 'sca' + 'le', 'clip', 'clipPath', 'webkitClipPath'];
  forbidden.forEach(function (key) {
    var value = style[key] || (style.getPropertyValue && style.getPropertyValue(key.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); })));
    if (value && value !== 'none') throw new Error('f2HlGuard: product ' + key + ' is prohibited');
  });
  ['overflow', 'overflowX', 'overflowY'].forEach(function (key) {
    if (style[key] && style[key] !== 'visible') throw new Error('f2HlGuard: product clipping is prohibited');
  });
  return true;
}

function f2HlRect(rect) {
  if (!rect || !['x', 'y', 'width', 'height'].every(function (k) { return Number.isFinite(rect[k]); }) ||
      rect.width <= 0 || rect.height <= 0 || rect.x < 0 || rect.y < 0 || rect.x + rect.width > 1280 || rect.y + rect.height > 600) {
    throw new Error('f2HlRect: anchor outside bounds or y600');
  }
  var x = Math.max(0, rect.x - 4), y = Math.max(0, rect.y - 4);
  var right = Math.min(1280, rect.x + rect.width + 4), bottom = Math.min(600, rect.y + rect.height + 4);
  return { x: x, y: y, width: right - x, height: bottom - y };
}

function f2HlBuild(options) {
  var wrapper = options.wrapper, product = options.product, slice = options.slice;
  if (!wrapper || !product || !wrapper.parentElement || wrapper.parentElement !== product.parentElement) throw new Error('f2HlBuild: wrapper must be a sibling of product');
  f2HlGuard(product);
  if (!slice || slice.coordinateSpace && slice.coordinateSpace !== 'authored-css-1280x720' || slice.fps !== 30) throw new Error('f2HlBuild: expected authored 30 fps slice');
  var parts = {};
  ['outline', 'top', 'bottom', 'left', 'right', 'label'].forEach(function (name) {
    parts[name] = wrapper.querySelector('[' + name + ']');
    if (!parts[name]) throw new Error('f2HlBuild: missing ' + name);
  });
  var context = { wrapper: wrapper, product: product, slice: slice, clipStart: options.clipStart || 0, parts: parts };
  context.anchor = function (name) {
    if (!Object.prototype.hasOwnProperty.call(slice.anchors, name)) throw new Error('f2HlBuild: missing anchor ' + name);
    return { context: context, name: name };
  };
  return context;
}

function f2Hl(tl, options) {
  var o = Object.assign({ ease: 'power2.inOut', executing: false, dim: 1, label: '', reduced: false, handoffTo: null }, options);
  var context = o.anchor.context, slice = context.slice, parts = context.parts;
  if (!Number.isFinite(o.from) || !Number.isFinite(o.to) || o.to < o.from || !Number.isFinite(o.dim) || o.dim < 0 || o.dim > 1) throw new Error('f2Hl: invalid time or dim');
  if (o.handoffTo && !Object.prototype.hasOwnProperty.call(slice.anchors, o.handoffTo)) throw new Error('f2Hl: missing handoff anchor');
  var ease = typeof o.ease === 'function' ? o.ease : typeof gsap !== 'undefined' ? gsap.parseEase(o.ease) : null;
  if (!ease) {
    if (o.ease === 'none' || o.ease === 'linear') ease = function (p) { return p; };
    else if (o.ease === 'power2.inOut') ease = function (p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
    else if (o.ease === 'power2.out') ease = function (p) { return 1 - Math.pow(1 - p, 3); };
    else throw new Error('f2Hl: unknown ease');
  }
  function sample(name, frame) {
    var row = slice.anchors[name][frame - slice.frameStart];
    if (!row || row.frame !== frame) throw new Error('f2Hl: frame outside slice: ' + frame);
    return row.visible && row.rect ? row.rect : null;
  }
  function setBox(target, x, y, width, height, opacity, time, extra) {
    tl.set(target, Object.assign({ left: x, top: y, width: width, height: height, opacity: opacity }, extra || {}), time);
  }
  var first = Math.ceil((o.from - context.clipStart) * 30 - 1e-8);
  var last = Math.floor((o.to - context.clipStart) * 30 + 1e-8);
  if (first > last) throw new Error('f2Hl: window contains no frames');
  for (var frame = first; frame <= last; frame++) {
    var time = context.clipStart + frame / 30;
    var a = sample(o.anchor.name, frame), b = o.handoffTo ? sample(o.handoffTo, frame) : null;
    var rect = o.reduced && o.handoffTo ? b : a;
    if (o.handoffTo && !o.reduced) {
      if (!a || !b) rect = null;
      else {
        var p = ease(o.to === o.from ? 1 : Math.max(0, Math.min(1, (time - o.from) / (o.to - o.from))));
        rect = {};
        ['x', 'y', 'width', 'height'].forEach(function (key) { rect[key] = a[key] + (b[key] - a[key]) * p; });
      }
    }
    if (!rect) {
      [parts.outline, parts.top, parts.bottom, parts.left, parts.right, parts.label].forEach(function (el) { tl.set(el, { opacity: 0 }, time); });
      continue;
    }
    var r = f2HlRect(rect), alpha = 1 - o.dim;
    setBox(parts.outline, r.x, r.y, r.width, r.height, 1, time, { borderColor: o.executing ? '#2FD8FF' : '#0A0A0A' });
    setBox(parts.top, 0, 0, 1280, r.y, alpha, time);
    setBox(parts.bottom, 0, r.y + r.height, 1280, 720 - r.y - r.height, alpha, time);
    setBox(parts.left, 0, r.y, r.x, r.height, alpha, time);
    setBox(parts.right, r.x + r.width, r.y, 1280 - r.x - r.width, r.height, alpha, time);
    setBox(parts.label, r.x, Math.max(0, r.y - 28), 'auto', 'auto', o.label ? 1 : 0, time, { textContent: o.label });
  }
  /* The hide lands a hair before the next frame so a window that starts on that frame never ties with it: equal-time sets resolve by seek direction. */
  var end = context.clipStart + (last + 1) / 30;
  var hideAt = end - 1e-4;
  [parts.outline, parts.top, parts.bottom, parts.left, parts.right, parts.label].forEach(function (el) { tl.set(el, { opacity: 0 }, hideAt); });
  return { first: context.clipStart + first / 30, last: context.clipStart + last / 30, end: end };
}
var f2HlExports = { f2HlBuild: f2HlBuild, f2Hl: f2Hl, f2HlRect: f2HlRect, f2HlGuard: f2HlGuard };
if (typeof module !== 'undefined' && module.exports) module.exports = f2HlExports;
if (typeof globalThis !== 'undefined') globalThis.Film2Highlight = f2HlExports;
/* kit:end film2-highlight-script */
