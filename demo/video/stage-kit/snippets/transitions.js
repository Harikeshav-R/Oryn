/*
KIT-05f · transitions.js  (FX-02 zoom-through / slice / paper wipe / match cut, FX-03 morph, FX-05 glitch; GAP-STG-H-paperwipe)

SOURCE SNIPPET, not a composition. It owns no timeline and registers nothing. Copy this whole file into the scene's
<script> inside its <template>, AFTER the other kit script blocks the scene uses (stage, camera.js, identity, diagrams,
evidence, end-card) and before your tween statements. Snippets are never mounted from index.html.

  kitTransition(tl, kind, targets, { at, duration, ... })   -> schedule { kind, at, end, first, mid, last, overlap, ... }
  kinds: "zoom-through", "slice", "paper-wipe", "morph", "glitch", plus "match-cut" (same-record hard cut)
  kitTrCheck(tl)   call once after every helper of the scene: refuses any tween another helper added later to an
                   element and property this file animates (two primitives on one element+property fight silently)

Every call APPENDS finite tweens at explicit scene-local positions to the caller's existing paused timeline. The caller owns
the outgoing and the incoming content: both are scene-local children of the same scene (never reach across a
sub-composition root), each mounted with its own correct local timing. All `at` values are scene-local seconds on the
30 fps grid; durations and staggers are whole frames (a value written to 3-4 decimals, 0.4667, snaps to its frame).
Missing targets, negative or out-of-range durations and off-grid times throw; nothing is ever silently skipped.

Coordinates are AUTHORED px (1280x720 inside .kit-stage, delivered x1.5), measured once at build from the layout
(offsetLeft chain, transforms ignored; SVG graphics by getBBox in their viewBox). Nothing is measured at playback.

SELECTOR REQUIREMENTS (the helpers throw otherwise)
  - Every animated target is an UNTIMED wrapper or layer this file owns: never a .clip, <video>, <audio>, <img>, never
    .kit-world (camera.js owns its transform), never .kit-stage, never a caption (.kit-sub) or anything holding one.
  - No other helper may animate the same element AND property group on the same timeline (property groups: transform =
    x / y / scale / rotation / origin, opacity, clipPath). kitTransition scans the timeline at call time and refuses an
    element+group already animated by kitIdTween / kitDgTween / kitEvTween / kitEndTween / camera.js; kitTrCheck(tl)
    repeats the scan after the scene's last helper. Wrap the element in a new untimed <div> when it is already animated.
  - No CSS transform on an animated target (SO-O5); GSAP is the only transform writer.
  - Layers ("out" / "in" of zoom-through and match-cut, slice strips) are full-frame untimed wrappers, normally
      <div id="SCENE-tr-out" style="position:absolute; left:0; top:0; width:1280px; height:720px;">...</div>
    inside #SCENE-world, the incoming one after the outgoing one. An incoming layer must be OPAQUE: give it a .kit-grid
    child (stage.html) or a full-frame <img> / <video>, so an aperture never double-exposes the outgoing content.
  - Captions stay siblings of #SCENE-world at z 80 (type.html): every transition layer is world content below them.

KINDS (scene-local seconds; storyboard values in brackets)
  zoom-through  targets { out, in }  opts { at, duration 0.3-0.9, scale 1.0-1.8, origin [x, y], aperture [x, y, w, h],
                radius, inFrom 1.0-1.8, inTo 1.0-1.8, reduced }
                The outgoing layer pushes 1 -> scale about `origin` (2-D only, power2.inOut). The incoming layer becomes
                visible on the first frame INSIDE `aperture` (clip-path inset, round `radius`) and the aperture opens to
                the full frame over the same eased progress, while the incoming layer scales inFrom -> inTo about the same
                origin. The outgoing layer is cut (opacity step) on the frame the aperture is full: no frame ever lacks
                outgoing or incoming content. Text is never scaled non-uniformly.
                  kitTransition(tl, "zoom-through", { out: "#SCENE-tr-out", in: "#SCENE-tr-in" },
                    { at: 1.4, duration: 0.6, scale: 1.8, origin: [640, 340], aperture: [480, 280, 320, 120], radius: 6 });
                  [H-009 0.4 s through the mark; H-013 card into invoice; H-026 -> H-027 0.3 s; H-056 through the Bob frame,
                   inFrom 1.05; L-008 1 -> 1.5 at (850,350) 0.9 s, inTo 1.5; L-034 1 -> 1.8 0.9 s; L-046 1 -> 1.7 0.9 s;
                   L-166 open ring 1 -> 1.8 0.9 s, aperture = the ring's open centre]
  slice         targets { out, strips: [a, b, c] }  opts { at, duration 0.4-0.6, bands [[y, h] x 3] (h 80-180, disjoint,
                above the subtitle band y630), dirs [1, -1, 1], distance 160-1280, reduced }
                Three owned strip layers, each clipped to its band (static inset), slide in from opposing sides over the
                outgoing content (power3.out); the outgoing layer is cut on the frame the strips land, leaving bone dots
                between them.   [L-020 500 ms]
  paper-wipe    targets { out: v1 page, in: v2 page, edge }  opts { at, duration 0.4-0.8, outFrom [dx, dy], inFrom [dx, dy],
                slant 0-48, reduced }
                GAP-STG-H-paperwipe: the pages cross-slide (v1 outFrom -> rest, v2 inFrom -> rest) while a 2-D paper-edge
                mask (clip-path polygon with a `slant` px diagonal) wipes v2 in from its right edge to its left edge; the
                owned `edge` element (a 1.5 px ink slanted line, sibling AFTER v2 in the same parent, laid over v2's box)
                rides the mask boundary from the first frame that shows 1 px of v2 and is cut when the wipe ends. v1 stays
                behind v2 (old / new layout distinction).
                No 3-D curl, no shadow, no colour. Draw the fee rectangle AFTER the wipe (diagrams.html kitDocFee).
                  kitTransition(tl, "paper-wipe", { out: "#SCENE-doc-v1", in: "#SCENE-doc-v2", edge: "#SCENE-doc-edge" },
                    { at: 0, duration: 0.6, outFrom: [175, 0], inFrom: [120, 0], slant: 24 });   [H-023 +0, 600 ms]
                Edge markup (copy right after #SCENE-doc-v2; left / top / height = v2's box, width = slant; the line runs from
                (slant, 0) to (0, height), the mask boundary's own geometry):
                  <svg id="SCENE-doc-edge" style="position:absolute; left:600px; top:130px; width:24px; height:460px;
                    overflow:visible;" viewBox="0 0 24 460" aria-hidden="true"><path d="M24 0L0 460" fill="none"
                    stroke="#0A0A0A" stroke-width="1.5"/></svg>
  morph         targets { from: [els] | null, labels: [els], to, toLabel }  opts { at, duration 0.5-0.8, stagger 2-3 frames
                (0.0667 / 0.1 s), mode "converge" | "collapse" | "resolve" | "grow", scale, overshoot 0-0.02,
                labelFade 0.1-0.3, fadeOut 0.1-0.3, arrive, reveal, fromRect, reduced }
                Old labels fade first (they reach opacity 0 before any outline overlaps; checked at build from the eased
                paths), the decorative source wrappers move with ONE uniform scale toward the destination, and the
                destination, which exists independently, is revealed by its own wrapper; its label is a SEPARATE element
                revealed after the shell settles. Text never stretches (uniform scale only).
                  converge  sources -> destination centre at `scale` (.12), staggered; destination card opacity 0 -> 1 and
                            .6 -> 1 + overshoot -> 1 (`Governed agent`, H-010 2 %); with from: null the sources belong to
                            another helper (kitChipsConverge) and `arrive` gives their arrival time
                  collapse  sources scale to `scale` (L-023 .04, L-165 tiles) on the destination node, which appears as they go
                  resolve   source fits the destination rect (orbit -> the wordmark O, H-007) and fades as it lands;
                            reveal: false when another helper reveals the destination (kitWordmarkIn)
                  grow      the destination shell is revealed by a clip-path inset growing from `fromRect` to its own box
                            (message -> review card, L-053 product-owned; L-079 is end-card.html kitIntentCandidate)
                H-010 destination (no exact-copy owner before this step; copy into the incoming layer, `Governed agent` is the
                only text; the miniature test grid has no numbers and the idle node is ink, never cyan):
                  <div id="SCENE-ga" class="kit-card" style="--kit-x:500px; --kit-y:290px; --kit-w:280px; --kit-h:80px;">
                    <p id="SCENE-ga-label" data-var-text="governed-agent" style="position:absolute; inset:0; margin:0;
                      display:flex; align-items:center; justify-content:center; font-family:'Space Grotesk', sans-serif;
                      font-weight:700; font-size:28px; line-height:36px; color:#0A0A0A; white-space:nowrap;">Governed agent</p></div>
                  <i id="SCENE-ga-grid" aria-hidden="true" style="position:absolute; left:900px; top:300px; width:85px; height:61px;
                    background:#FFFFFF; background-image:linear-gradient(#0A0A0A 1px, transparent 1px),
                    linear-gradient(90deg, #0A0A0A 1px, transparent 1px); background-size:28px 20px;"></i>
                  <i id="SCENE-ga-node" aria-hidden="true" style="position:absolute; left:1006px; top:326px; width:8px; height:8px;
                    border-radius:50%; background:#0A0A0A;"></i>
                  kitChipsConverge(tl, CHIPS, { at: 2, duration: 0.7 });                     (identity.html, KIT-04)
                  kitTransition(tl, "morph", { from: null, to: "#SCENE-ga", toLabel: "#SCENE-ga-label" },
                    { at: 2, arrive: 2.7, mode: "converge", overshoot: 0.02 });             [H-010]
  glitch        targets { el }  opts { at (>= 1 frame), seed, amplitude [2, 4], reduced }
                FX-05: ONE 100 ms event = three frames of seeded (mulberry32) horizontal ink displacement of 2-4 px with
                alternating sign, back to rest on the fourth frame. Localized: the target is one failed card or line
                (height <= 200 px, area <= 25 % of the frame), never a caption, never the world. Opacity and colour are
                untouched, so the label stays legible; reduced motion adds nothing (the static label carries the status).
                  kitTransition(tl, "glitch", { el: "#SCENE-fm-result" }, { at: 2.1, seed: 22 });   [H-022 +100 ms]
  match-cut     targets { out, in }  opts { at, outRect, inRect, scale, settle { duration 0.6-1.1 }, reduced }
                Same-record hard cut: the incoming layer is posed (uniform scale, translate) so the record rectangle inRect
                lands on outRect, the layers swap on one frame, and the optional settle pulls the incoming layer back to
                rest (L-021 1.5 -> 1.0 over 0.9 s).   [H-015 on INV-48210; L-021 on INV-48219]

REDUCED MOTION  { reduced: true }: every kind snaps to its destination at `at` in semantic order (outgoing until `at`,
  incoming from `at`); morph labels still change after their shells; glitch adds nothing.
COLOUR  Nothing here executes: no cyan, no filters, no 3-D (rotationX/Y, perspective, z), no colour-channel split.
SEEK SAFETY  One primitive (kitTrTween, the kitEndTween rules copied): a hold at scene time 0 per element and property,
  fromTo with both ends, instant changes on the 30 fps grid, no overlap or discontinuity per element and property, never two
  instant changes of one property on one frame. No tl.set, onUpdate, timers, randomness, repeats or yoyo.
*/
var KIT_TR = {
  fps: 30, eps: 1 / 60, W: 1280, H: 720,
  band: { y: 630, h: 58 },                              /* FRT-06 subtitle strip [128,630,1024,58] */
  zoom: { duration: [0.3, 0.9], scale: [1, 1.8], inScale: [1, 1.8], ease: "power2.inOut" },
  slice: { duration: [0.4, 0.6], band: [80, 180], count: 3, distance: [160, 1280], ease: "power3.out" },
  paper: { duration: [0.4, 0.8], slant: [0, 48], ease: "power2.inOut" },
  morph: { duration: [0.5, 0.8], stagger: [2, 3], labelFade: [0.1, 0.3], fadeOut: [0.1, 0.3], overshoot: [0, 0.02],
           ease: "power3.inOut", settle: "expo.out" },
  glitch: { frames: 3, amplitude: [2, 4], maxHeight: 200, maxArea: 0.25 },
  match: { settle: [0.6, 1.1], scale: [0.5, 2], ease: "power2.inOut" },
  preserved: ["INV-48219", "PO-1042", "AP Exceptions Tracker", "INV-48210", "PO-1031", "Kestrel Components",
              "Handling fee $38.50", "Result not verified", "Business result: mismatch"],
  groups: { x: "transform", y: "transform", scale: "transform", scaleX: "transform", scaleY: "transform", rotation: "transform",
            rotate: "transform", xPercent: "transform", yPercent: "transform", skewX: "transform", skewY: "transform",
            transformOrigin: "transform", svgOrigin: "transform", opacity: "opacity", "autoAlpha": "opacity", clipPath: "clipPath" }
};
var KIT_TR_TRACK = new WeakMap();  /* timeline -> Map(element -> {prop: {end, value, instant}}); build-time only */
var KIT_TR_MINE = new WeakSet();   /* tweens appended by kitTrTween */
var KIT_TR_OWNED = new WeakMap();  /* timeline -> Map(element -> Set(property group)) */

function kitTrFail(helper, message) { throw new Error(helper + ": " + message); }
function kitTrR(n) { return Math.round(n * 1000) / 1000; }
function kitTrOpts(defaults, opts) { return Object.assign({}, defaults, opts || {}); }
function kitTrEl(helper, target, what) {
  var el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el || !el.nodeType) kitTrFail(helper, (what || "target") + " " + target + " not found");
  return el;
}
function kitTrOnFrame(t) { return Math.abs(t * KIT_TR.fps - Math.round(t * KIT_TR.fps)) < 1e-6; }
/* Times computed by the kinds are sums of whole frames written to 3 decimals; place them exactly on their frame. */
function kitTrF(t) { var f = t * KIT_TR.fps; return Math.abs(f - Math.round(f)) <= 0.05 ? Math.round(f) / KIT_TR.fps : t; }
/* A time or duration written to 3-4 decimals (0.4667) snaps to its frame; anything further off the grid is refused. */
function kitTrFrames(helper, t, what) {
  if (typeof t !== "number" || !isFinite(t)) kitTrFail(helper, what + " must be a number, got " + t);
  var f = Math.round(t * KIT_TR.fps);
  if (Math.abs(t * KIT_TR.fps - f) > 0.01) kitTrFail(helper, what + " " + t + " s is not on the 30 fps frame grid");
  return f;
}
function kitTrTime(helper, t, what) { return kitTrFrames(helper, t, what) / KIT_TR.fps; }
function kitTrRange(helper, v, range, what, unit) {
  if (typeof v !== "number" || !(v >= range[0] - 1e-9 && v <= range[1] + 1e-9)) kitTrFail(helper, what + " must be " + range[0] + "-" + range[1] + (unit || "") + ", got " + v);
  return v;
}
function kitTrSame(a, b) { return typeof a === "number" && typeof b === "number" ? Math.abs(a - b) < 1e-6 : String(a) === String(b); }
function kitTrVars(obj) {
  var v = {};
  Object.keys(obj).forEach(function (k) {
    if (k.indexOf("attr:") === 0) { v.attr = v.attr || {}; v.attr[k.slice(5)] = obj[k]; } else v[k] = obj[k];
  });
  return v;
}
function kitTrGroup(prop) { return KIT_TR.groups[prop] || prop; }

/* Target rules shared by every kind (selector requirements in the header). */
function kitTrTarget(helper, target, what) {
  var el = kitTrEl(helper, target, what);
  var name = el.id ? "#" + el.id : (what || "target");
  if (el.classList && el.classList.contains("clip")) kitTrFail(helper, name + " is a timed .clip; animate an untimed wrapper");
  if (/^(VIDEO|AUDIO|IMG)$/i.test(el.tagName)) kitTrFail(helper, name + " is media; animate its untimed wrapper");
  if (el.classList && (el.classList.contains("kit-world") || el.classList.contains("kit-stage"))) kitTrFail(helper, name + " is the camera world / stage; camera.js owns its transform, use an owned layer inside it");
  if (el.closest && el.closest(".kit-sub")) kitTrFail(helper, name + " is a caption; captions stay above every transition");
  if (el.querySelector && el.querySelector(".kit-sub, .kit-world, .kit-stage")) kitTrFail(helper, name + " holds captions or the world; animate a layer inside the world");
  var cs = getComputedStyle(el);
  if (!el._gsap && cs.transform && cs.transform !== "none") kitTrFail(helper, name + " carries a CSS transform; GSAP must be its only transform writer (SO-O5)");
  return el;
}
/* Refuse an element + property group another primitive already animates on this timeline. */
function kitTrForeign(helper, tl, el, props) {
  var want = {};
  props.forEach(function (p) { want[kitTrGroup(p)] = true; });
  tl.getChildren(true, true, false).forEach(function (c) {
    if (KIT_TR_MINE.has(c) || typeof c.targets !== "function") return;
    if (c.targets().indexOf(el) < 0) return;
    var keys = Object.keys(c.vars || {}).concat(Object.keys((c.vars && c.vars.startAt) || {}));
    keys.forEach(function (k) {
      var g = k === "attr" ? null : kitTrGroup(k);
      if (g && want[g]) kitTrFail(helper, "#" + el.id + " " + g + " is already animated by another helper on this timeline; wrap it in an owned untimed layer");
    });
  });
}
function kitTrHoldVars(tl, el, obj, extra) {
  var a = Object.assign(kitTrVars(obj), extra || {});
  var b = Object.assign(kitTrVars(obj), extra || {}, { duration: 0, immediateRender: true, lazy: false });
  tl.fromTo(el, a, b, 0);
  KIT_TR_MINE.add(tl.recent());
}
/* One change of one element (kitEndTween, copied). The first change of a property also writes its starting value as a hold
   at scene time 0; later changes start where the previous one ended and may not overlap it; an instant change at 0 IS the
   hold, any other instant change sits on a frame, and two instant changes of one property never share a frame. */
function kitTrTween(helper, tl, el, from, to, at, duration, ease, extra) {
  if (!tl || typeof tl.fromTo !== "function" || typeof tl.getChildren !== "function") kitTrFail(helper, "needs the scene's GSAP timeline");
  if (typeof at !== "number" || !(at >= 0)) kitTrFail(helper, "at must be a scene-local time >= 0, got " + at);
  if (typeof duration !== "number" || !(duration >= 0)) kitTrFail(helper, "duration must be >= 0, got " + duration);
  at = kitTrF(at); duration = kitTrF(duration);
  var byEl = KIT_TR_TRACK.get(tl);
  if (!byEl) { byEl = new Map(); KIT_TR_TRACK.set(tl, byEl); }
  var rec = byEl.get(el);
  if (!rec) { rec = {}; byEl.set(el, rec); }
  var keys = Object.keys(to), hold = {}, fresh = [];
  keys.forEach(function (k) {
    var r = rec[k];
    if (!r) { hold[k] = from[k]; fresh.push(k); return; }
    if (at < r.end - 1e-6) kitTrFail(helper, "#" + el.id + " " + k + " changes at " + kitTrR(at) + " s before its previous change ends at " + kitTrR(r.end) + " s");
    if (!kitTrSame(r.value, from[k])) kitTrFail(helper, "#" + el.id + " " + k + " starts from " + from[k] + " but was left at " + r.value);
    if (duration === 0 && r.instant !== null && Math.abs(at - r.instant) < 1e-6) kitTrFail(helper, "#" + el.id + " " + k + " already changes instantly at " + kitTrR(at) + " s; two steps on one frame do not reverse cleanly");
  });
  if (fresh.length) kitTrForeign(helper, tl, el, fresh);
  var owned = KIT_TR_OWNED.get(tl);
  if (!owned) { owned = new Map(); KIT_TR_OWNED.set(tl, owned); }
  if (!owned.has(el)) owned.set(el, new Set());
  keys.forEach(function (k) { owned.get(el).add(kitTrGroup(k)); });
  if (duration === 0 && at < KIT_TR.eps) {
    if (fresh.length !== keys.length) kitTrFail(helper, "#" + el.id + ": only the first change of a property can sit at scene time 0");
    keys.forEach(function (k) { hold[k] = to[k]; });
    kitTrHoldVars(tl, el, hold, extra);
  } else {
    if (duration === 0 && !kitTrOnFrame(at)) kitTrFail(helper, "instant change at " + at + " s is not on the 30 fps frame grid");
    if (fresh.length) kitTrHoldVars(tl, el, hold, extra);
    var a = Object.assign(kitTrVars(from), extra || {});
    var b = Object.assign(kitTrVars(to), extra || {}, { duration: duration, ease: ease || "none", immediateRender: false, lazy: false });
    tl.fromTo(el, a, b, at);
    KIT_TR_MINE.add(tl.recent());
  }
  keys.forEach(function (k) { rec[k] = { end: at + duration, value: to[k], instant: duration === 0 ? at : null }; });
}
function kitTrStep(helper, tl, el, from, to, at) { kitTrTween(helper, tl, el, from, to, at, 0); }

/* Authored box of an element in its world (offset chain plus parent borders; transforms ignored). SVG graphics: getBBox in
   the viewBox of their outer <svg>, mapped through that svg's CSS box. Build time only. */
function kitTrIsRoot(e) { return !!(e && e.classList && (e.classList.contains("kit-world") || e.classList.contains("kit-stage"))); }
function kitTrBox(el) {
  if (el instanceof SVGElement) {
    var svg = el.ownerSVGElement || el, sb = kitTrSvgBox(svg);
    var vb = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : { x: 0, y: 0, width: sb[2], height: sb[3] };
    if (el === svg && !(svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width)) return sb;
    var k = sb[2] / vb.width, bb = el.getBBox();
    return [kitTrR(sb[0] + (bb.x - vb.x) * k), kitTrR(sb[1] + (bb.y - vb.y) * k), kitTrR(bb.width * k), kitTrR(bb.height * k)];
  }
  return kitTrHtmlBox(el);
}
function kitTrSvgBox(svg) {
  var p = kitTrHtmlBox(svg.parentElement), cs = getComputedStyle(svg), abs = cs.position === "absolute";
  return [p[0] + (abs ? parseFloat(cs.left) || 0 : 0), p[1] + (abs ? parseFloat(cs.top) || 0 : 0), parseFloat(cs.width) || p[2], parseFloat(cs.height) || p[3]];
}
function kitTrHtmlBox(el) {
  var x = 0, y = 0, e = el;
  while (e && !kitTrIsRoot(e)) {
    x += e.offsetLeft; y += e.offsetTop;
    var p = e.offsetParent;
    if (!p || kitTrIsRoot(p)) break;
    x += p.clientLeft; y += p.clientTop;
    e = p;
  }
  return [x, y, el.offsetWidth, el.offsetHeight];
}
function kitTrRect(helper, r, what) {
  if (!Array.isArray(r) || r.length !== 4 || r.some(function (v) { return typeof v !== "number" || !isFinite(v); }) || !(r[2] > 0 && r[3] > 0)) kitTrFail(helper, what + " must be [x, y, width, height] with area, got " + JSON.stringify(r));
  return r;
}
function kitTrOverlap(a, b) { return a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]; }
/* An incoming layer must hide what is under it: an opaque background, a .kit-grid child, or a full-frame child that is
   media or carries an opaque background (a presenter slot). */
function kitTrSolid(e) { var bg = getComputedStyle(e).backgroundColor; return /^rgb\(/.test(bg) || /rgba\([^)]*,\s*1\)$/.test(bg); }
function kitTrOpaque(helper, el) {
  var box = kitTrBox(el);
  var grid = !!el.querySelector(":scope > .kit-grid");
  var full = Array.prototype.some.call(el.querySelectorAll(":scope > *, :scope > div > img, :scope > div > video"), function (m) {
    if (!/^(IMG|VIDEO)$/.test(m.tagName) && !kitTrSolid(m)) return false;
    var b = kitTrBox(m); return b[0] <= box[0] + 0.5 && b[1] <= box[1] + 0.5 && b[0] + b[2] >= box[0] + box[2] - 0.5 && b[1] + b[3] >= box[1] + box[3] - 0.5;
  });
  if (!kitTrSolid(el) && !grid && !full) kitTrFail(helper, "#" + el.id + " is not opaque (no background, .kit-grid child or full-frame media): the aperture would double-expose the outgoing layer");
}
function kitTrInset(W, H, r, round) {
  return "inset(" + kitTrR(r[1]) + "px " + kitTrR(W - r[0] - r[2]) + "px " + kitTrR(H - r[1] - r[3]) + "px " + kitTrR(r[0]) + "px round " + kitTrR(round || 0) + "px)";
}
function kitTrSched(kind, at, d, extra) {
  var f = 1 / KIT_TR.fps;
  at = kitTrF(at); d = kitTrF(d);
  return Object.assign({ kind: kind, at: at, end: kitTrF(at + d), duration: d,
    first: at, mid: Math.round((at + d / 2) * KIT_TR.fps) / KIT_TR.fps, last: kitTrF(Math.max(at, at + d - f)) }, extra || {});
}

/* ------------------------------------------------------------------ FX-02 zoom-through */
function kitTrZoom(tl, t, o) {
  var H = "kitTransition(zoom-through)";
  if (!t || !t.out || !t["in"]) kitTrFail(H, "targets must be { out, in }");
  var out = kitTrTarget(H, t.out, "out"), inn = kitTrTarget(H, t["in"], "in");
  if (out === inn || out.contains(inn) || inn.contains(out)) kitTrFail(H, "out and in must be separate scene-local layers");
  if (out.parentElement !== inn.parentElement) kitTrFail(H, "out and in must be siblings in the same scene parent");
  if (!(out.compareDocumentPosition(inn) & Node.DOCUMENT_POSITION_FOLLOWING)) kitTrFail(H, "mount the incoming layer after the outgoing one");
  kitTrOpaque(H, inn);
  var at = kitTrTime(H, o.at, "at");
  var d = kitTrTime(H, kitTrRange(H, o.duration, KIT_TR.zoom.duration, "duration", " s"), "duration");
  var S = kitTrRange(H, o.scale === undefined ? 1.5 : o.scale, KIT_TR.zoom.scale, "scale");
  var inFrom = kitTrRange(H, o.inFrom === undefined ? 1 : o.inFrom, KIT_TR.zoom.inScale, "inFrom");
  var inTo = kitTrRange(H, o.inTo === undefined ? 1 : o.inTo, KIT_TR.zoom.inScale, "inTo");
  var ob = kitTrBox(out), ib = kitTrBox(inn);
  var ap = kitTrRect(H, o.aperture, "aperture");
  if (ap[0] < ib[0] - 0.5 || ap[1] < ib[1] - 0.5 || ap[0] + ap[2] > ib[0] + ib[2] + 0.5 || ap[1] + ap[3] > ib[1] + ib[3] + 0.5) kitTrFail(H, "aperture " + JSON.stringify(ap) + " must lie inside the incoming layer");
  var O = o.origin || [ap[0] + ap[2] / 2, ap[1] + ap[3] / 2];
  if (!Array.isArray(O) || O.length !== 2 || !(O[0] >= 0 && O[0] <= KIT_TR.W && O[1] >= 0 && O[1] <= KIT_TR.H)) kitTrFail(H, "origin must be [x, y] inside the frame, got " + JSON.stringify(O));
  var radius = o.radius === undefined ? 0 : o.radius;
  if (!(radius >= 0 && radius <= Math.min(ap[2], ap[3]) / 2 + 1e-6)) kitTrFail(H, "radius must be 0-" + Math.min(ap[2], ap[3]) / 2 + " px");
  var oo = (O[0] - ob[0]) + "px " + (O[1] - ob[1]) + "px", io = (O[0] - ib[0]) + "px " + (O[1] - ib[1]) + "px";
  /* aperture in the incoming layer's own (pre-transform) coordinates at its starting scale */
  var lx = function (x) { return O[0] + (x - O[0]) / inFrom - ib[0]; }, ly = function (y) { return O[1] + (y - O[1]) / inFrom - ib[1]; };
  var apL = [lx(ap[0]), ly(ap[1]), (ap[2]) / inFrom, (ap[3]) / inFrom];
  var clip0 = kitTrInset(ib[2], ib[3], apL, radius / inFrom), clip1 = kitTrInset(ib[2], ib[3], [0, 0, ib[2], ib[3]], 0);
  var E = KIT_TR.zoom.ease;
  if (o.reduced) {
    kitTrStep(H, tl, inn, { opacity: 0 }, { opacity: 1 }, at);
    kitTrTween(H, tl, inn, { clipPath: clip1 }, { clipPath: clip1 }, 0, 0);
    kitTrStep(H, tl, out, { opacity: 1 }, { opacity: 0 }, at);
    return kitTrSched("zoom-through", at, 0, { reduced: true, cut: kitTrR(at), overlap: [], origin: O, aperture: ap });
  }
  kitTrTween(H, tl, out, { scale: 1 }, { scale: S }, at, d, E, { transformOrigin: oo });
  kitTrStep(H, tl, out, { opacity: 1 }, { opacity: 0 }, kitTrR(at + d));
  kitTrStep(H, tl, inn, { opacity: 0 }, { opacity: 1 }, at);
  kitTrTween(H, tl, inn, { clipPath: clip0 }, { clipPath: clip1 }, at, d, E);
  kitTrTween(H, tl, inn, { scale: inFrom }, { scale: inTo }, at, d, E, { transformOrigin: io });
  return kitTrSched("zoom-through", at, d, { cut: kitTrR(at + d), overlap: [kitTrR(at), kitTrR(at + d)], scale: S, origin: O, aperture: ap, inFrom: inFrom, inTo: inTo });
}

/* ------------------------------------------------------------------ FX-02 graphic slice */
function kitTrSlice(tl, t, o) {
  var H = "kitTransition(slice)";
  if (!t || !t.out || !Array.isArray(t.strips)) kitTrFail(H, "targets must be { out, strips: [a, b, c] }");
  if (t.strips.length !== KIT_TR.slice.count) kitTrFail(H, "a slice has exactly " + KIT_TR.slice.count + " strips, got " + t.strips.length);
  var out = kitTrTarget(H, t.out, "out");
  var strips = t.strips.map(function (s, i) { return kitTrTarget(H, s, "strip " + (i + 1)); });
  strips.forEach(function (s) { if (s === out || s.contains(out) || out.contains(s)) kitTrFail(H, "strips are separate layers, not the outgoing layer"); });
  var at = kitTrTime(H, o.at, "at");
  var d = kitTrTime(H, kitTrRange(H, o.duration === undefined ? 0.5 : o.duration, KIT_TR.slice.duration, "duration", " s"), "duration");
  var bands = o.bands;
  if (!Array.isArray(bands) || bands.length !== strips.length) kitTrFail(H, "bands must give [y, h] for each strip");
  var dirs = o.dirs || [1, -1, 1];
  if (!Array.isArray(dirs) || dirs.length !== strips.length || dirs.some(function (v) { return v !== 1 && v !== -1; })) kitTrFail(H, "dirs must be 1 / -1 per strip");
  for (var i = 1; i < dirs.length; i++) if (dirs[i] === dirs[i - 1]) kitTrFail(H, "neighbouring strips slide in opposing directions");
  var dist = kitTrRange(H, o.distance === undefined ? KIT_TR.W : o.distance, KIT_TR.slice.distance, "distance", " px");
  var sorted = bands.map(function (b, k) {
    if (!Array.isArray(b) || b.length !== 2) kitTrFail(H, "band " + (k + 1) + " must be [y, h]");
    kitTrRange(H, b[1], KIT_TR.slice.band, "band " + (k + 1) + " height", " px");
    if (b[0] < 0 || b[0] + b[1] > KIT_TR.band.y) kitTrFail(H, "band " + (k + 1) + " [" + b + "] must stay above the subtitle strip (y " + KIT_TR.band.y + ")");
    return b;
  }).slice().sort(function (a, b) { return a[0] - b[0]; });
  for (var j = 1; j < sorted.length; j++) if (sorted[j][0] < sorted[j - 1][0] + sorted[j - 1][1]) kitTrFail(H, "bands must not overlap");
  if (new Set(bands.map(function (b) { return b[0]; })).size !== bands.length) kitTrFail(H, "strips cross the frame at different heights");
  var E = KIT_TR.slice.ease;
  strips.forEach(function (s, k) {
    var b = kitTrBox(s), y0 = bands[k][0] - b[1];
    var clip = "inset(" + kitTrR(y0) + "px 0px " + kitTrR(b[3] - y0 - bands[k][1]) + "px 0px)";
    kitTrTween(H, tl, s, { clipPath: clip }, { clipPath: clip }, 0, 0);
    if (o.reduced) { kitTrStep(H, tl, s, { opacity: 0 }, { opacity: 1 }, at); kitTrTween(H, tl, s, { x: 0 }, { x: 0 }, 0, 0); return; }
    kitTrStep(H, tl, s, { opacity: 0 }, { opacity: 1 }, at);
    kitTrTween(H, tl, s, { x: dirs[k] * dist }, { x: 0 }, at, d, E);
  });
  kitTrStep(H, tl, out, { opacity: 1 }, { opacity: 0 }, kitTrR(at + (o.reduced ? 0 : d)));
  if (o.reduced) return kitTrSched("slice", at, 0, { reduced: true, cut: kitTrR(at), overlap: [], bands: bands });
  return kitTrSched("slice", at, d, { cut: kitTrR(at + d), overlap: [kitTrR(at), kitTrR(at + d)], bands: bands, dirs: dirs, distance: dist });
}

/* ------------------------------------------------------------------ FX-02 / GAP-STG-H-paperwipe */
function kitTrPaper(tl, t, o) {
  var H = "kitTransition(paper-wipe)";
  if (!t || !t.out || !t["in"] || !t.edge) kitTrFail(H, "targets must be { out: v1 page, in: v2 page, edge }");
  var v1 = kitTrTarget(H, t.out, "out"), v2 = kitTrTarget(H, t["in"], "in"), edge = kitTrTarget(H, t.edge, "edge");
  if (v1 === v2 || v1.contains(v2) || v2.contains(v1)) kitTrFail(H, "the old and the new page are separate elements");
  if (v1.parentElement !== v2.parentElement || edge.parentElement !== v2.parentElement) kitTrFail(H, "v1, v2 and the edge share one parent");
  if (!(v1.compareDocumentPosition(v2) & Node.DOCUMENT_POSITION_FOLLOWING) || !(v2.compareDocumentPosition(edge) & Node.DOCUMENT_POSITION_FOLLOWING)) kitTrFail(H, "order: v1, then v2 over it, then the edge over v2");
  var at = kitTrTime(H, o.at, "at");
  var d = kitTrTime(H, kitTrRange(H, o.duration === undefined ? 0.6 : o.duration, KIT_TR.paper.duration, "duration", " s"), "duration");
  var s = kitTrRange(H, o.slant === undefined ? 24 : o.slant, KIT_TR.paper.slant, "slant", " px");
  var of = o.outFrom || [0, 0], inf = o.inFrom || [120, 0];
  [of, inf].forEach(function (v) { if (!Array.isArray(v) || v.length !== 2 || v.some(function (n) { return typeof n !== "number"; })) kitTrFail(H, "outFrom / inFrom must be [dx, dy]"); });
  if (!(inf[0] > 0)) kitTrFail(H, "the new page enters from the right (inFrom dx > 0): the wipe runs from its right edge to its left edge");
  var b2 = kitTrBox(v2), be = edge instanceof SVGSVGElement ? kitTrSvgBox(edge) : kitTrBox(edge), W = b2[2], Hh = b2[3];
  if (Math.abs(be[0] - b2[0]) > 0.5 || Math.abs(be[1] - b2[1]) > 0.5 || Math.abs(be[3] - Hh) > 0.5) kitTrFail(H, "the edge must be laid over the new page's box (left " + b2[0] + ", top " + b2[1] + ", height " + Hh + ")");
  if (b2[1] + b2[3] + Math.max(0, inf[1]) > KIT_TR.band.y) kitTrFail(H, "the new page must stay above the subtitle strip");
  var poly = function (e) { return "polygon(" + kitTrR(e + s) + "px 0px, " + kitTrR(W + s + 2) + "px 0px, " + kitTrR(W + s + 2) + "px " + kitTrR(Hh + 2) + "px, " + kitTrR(e) + "px " + kitTrR(Hh + 2) + "px)"; };
  var hidden = poly(W + 1), full = poly(-s - 1);
  var E = KIT_TR.paper.ease;
  if (o.reduced) {
    kitTrTween(H, tl, v2, { clipPath: full }, { clipPath: full }, 0, 0);
    kitTrStep(H, tl, v2, { opacity: 0 }, { opacity: 1 }, at);
    kitTrTween(H, tl, edge, { opacity: 0 }, { opacity: 0 }, 0, 0);
    return kitTrSched("paper-wipe", at, 0, { reduced: true, overlap: [] });
  }
  /* at 0 the old page is the hold and the wipe starts on the entry's first frame (GAP-STG-H-paperwipe "v1 leading edge") */
  kitTrTween(H, tl, v1, { x: of[0], y: of[1] }, { x: 0, y: 0 }, at, d, E);
  kitTrTween(H, tl, v2, { opacity: 1 }, { opacity: 1 }, 0, 0);
  kitTrTween(H, tl, v2, { x: inf[0], y: inf[1], clipPath: hidden }, { x: 0, y: 0, clipPath: full }, at, d, E);
  kitTrTween(H, tl, edge, { x: W + 1 + inf[0], y: inf[1] }, { x: -s - 1, y: 0 }, at, d, E);
  /* The first frame is the "v1 leading edge" state: the new page is still fully masked, so its edge appears on the first
     frame that shows at least 1 px of the new page (computed from the eased mask) instead of floating beside an empty mask. */
  var ease = gsap.parseEase(E), on = 1, frames = Math.round(d * KIT_TR.fps);
  while (on < frames && (W + 1) - (W + s + 2) * ease(on / frames) > W - 1) on++;
  kitTrStep(H, tl, edge, { opacity: 0 }, { opacity: 1 }, kitTrF(at + on / KIT_TR.fps));
  kitTrStep(H, tl, edge, { opacity: 1 }, { opacity: 0 }, kitTrR(at + d));
  return kitTrSched("paper-wipe", at, d, { overlap: [kitTrR(at), kitTrR(at + d)], cut: kitTrR(at + d), edgeOn: kitTrF(at + on / KIT_TR.fps), slant: s, outFrom: of, inFrom: inf });
}

/* ------------------------------------------------------------------ FX-03 morph */
function kitTrMorph(tl, t, o) {
  var H = "kitTransition(morph)";
  if (!t || !t.to) kitTrFail(H, "targets must be { from: [..] | null, labels: [..], to, toLabel }");
  var mode = o.mode || "converge";
  if (["converge", "collapse", "resolve", "grow"].indexOf(mode) < 0) kitTrFail(H, "mode must be converge, collapse, resolve or grow, got " + mode);
  var reveal = o.reveal !== false;
  var to = reveal ? kitTrTarget(H, t.to, "to") : kitTrEl(H, t.to, "to");
  var from = t.from === null || t.from === undefined ? null : (Array.isArray(t.from) ? t.from : [t.from]).map(function (s, i) { return kitTrTarget(H, s, "source " + (i + 1)); });
  if (from && !from.length) kitTrFail(H, "from must list the source wrappers or be null");
  if (mode !== "grow" && !from && typeof o.arrive !== "number") kitTrFail(H, "with from: null, pass `arrive` (when the other helper's sources reach the destination)");
  var labels = (t.labels || []).map(function (s, i) { return kitTrTarget(H, s, "label " + (i + 1)); });
  var toLabels = (t.toLabel === undefined || t.toLabel === null ? [] : (Array.isArray(t.toLabel) ? t.toLabel : [t.toLabel])).map(function (s, i) { return kitTrTarget(H, s, "destination label " + (i + 1)); });
  (from || []).forEach(function (s) {
    if (s === to || s.contains(to) || to.contains(s)) kitTrFail(H, "the destination exists independently of the sources (not inside one)");
  });
  toLabels.forEach(function (l) {
    if (labels.indexOf(l) >= 0 || (from || []).some(function (s) { return s.contains(l); })) kitTrFail(H, "the destination label is a separately rendered element, never a source label");
    if (!to.contains(l) && reveal) kitTrFail(H, "the destination label belongs to the destination");
  });
  labels.forEach(function (l) { if (to.contains(l)) kitTrFail(H, "a source label cannot sit inside the destination"); });
  var at = kitTrTime(H, o.at, "at");
  var d = kitTrTime(H, kitTrRange(H, o.duration === undefined ? 0.7 : o.duration, KIT_TR.morph.duration, "duration", " s"), "duration");
  var stF = o.stagger === undefined ? 2 : kitTrFrames(H, o.stagger, "stagger");
  if (from && from.length > 1) kitTrRange(H, stF, KIT_TR.morph.stagger, "stagger (frames; 0.0667 or 0.1 s)");
  var st = stF / KIT_TR.fps;
  var lf = kitTrTime(H, kitTrRange(H, o.labelFade === undefined ? 0.2 : o.labelFade, KIT_TR.morph.labelFade, "labelFade", " s"), "labelFade");
  var fo = kitTrTime(H, kitTrRange(H, o.fadeOut === undefined ? 0.2 : o.fadeOut, KIT_TR.morph.fadeOut, "fadeOut", " s"), "fadeOut");
  var ov = kitTrRange(H, o.overshoot === undefined ? 0 : o.overshoot, KIT_TR.morph.overshoot, "overshoot");
  var tb = o.toRect ? kitTrRect(H, o.toRect, "toRect") : kitTrBox(to), tc = [tb[0] + tb[2] / 2, tb[1] + tb[3] / 2];
  toLabels.forEach(function (l) {
    var lb = kitTrBox(l);
    if (reveal && (lb[0] < tb[0] - 0.5 || lb[1] < tb[1] - 0.5 || lb[0] + lb[2] > tb[0] + tb[2] + 0.5 || lb[1] + lb[3] > tb[1] + tb[3] + 0.5)) kitTrFail(H, "the destination label " + (l.id || "") + " is clipped by its card (names never clip)");
  });
  var E = KIT_TR.morph.ease, R = !!o.reduced;
  var n = from ? from.length : 0, arrive = from ? kitTrR(at + (n - 1) * st + d) : (mode === "grow" ? kitTrR(at + d) : kitTrTime(H, o.arrive, "arrive"));
  if (R) arrive = at;
  /* source labels fade first */
  labels.forEach(function (l) { kitTrTween(H, tl, l, { opacity: 1 }, { opacity: 0 }, at, R ? 0 : lf, "power1.out"); });
  var overlapAt = null, plan = [];
  if (from && mode !== "grow") {
    var scale = mode === "resolve" ? null : kitTrRange(H, o.scale === undefined ? (mode === "collapse" ? 0.04 : 0.12) : o.scale, [0.02, 1], "scale");
    from.forEach(function (s, i) {
      var b = kitTrBox(s), c = [b[0] + b[2] / 2, b[1] + b[3] / 2];
      var k = scale === null ? kitTrR(Math.min(tb[2] / b[2], tb[3] / b[3])) : scale;
      var dx = kitTrR(tc[0] - c[0]), dy = kitTrR(tc[1] - c[1]), t0 = R ? at : kitTrR(at + i * st);
      plan.push({ b: b, dx: dx, dy: dy, k: k, t0: t0 });
      kitTrTween(H, tl, s, { x: 0, y: 0, scale: 1 }, { x: dx, y: dy, scale: k }, t0, R ? 0 : d, E, { transformOrigin: "50% 50%" });
      kitTrTween(H, tl, s, { opacity: 1 }, { opacity: 0 }, R ? at : kitTrR(t0 + d - fo), R ? 0 : fo, "power1.in");
    });
    if (!R && labels.length) {
      /* first frame on which any two source outlines (or a source and the shown destination) overlap */
      var ease = gsap.parseEase(E), rectAt = function (p, tt) {
        var u = Math.min(1, Math.max(0, (tt - p.t0) / d)), e = ease(u), k = 1 + (p.k - 1) * e;
        var cx = p.b[0] + p.b[2] / 2 + p.dx * e, cy = p.b[1] + p.b[3] / 2 + p.dy * e;
        return [cx - p.b[2] * k / 2, cy - p.b[3] * k / 2, p.b[2] * k, p.b[3] * k];
      };
      var destShownAt = reveal ? arrive - fo : Infinity;
      for (var f = Math.round(at * KIT_TR.fps); f <= Math.round(arrive * KIT_TR.fps) && overlapAt === null; f++) {
        var tt = f / KIT_TR.fps, rs = plan.map(function (p) { return rectAt(p, tt); });
        for (var a = 0; a < rs.length && overlapAt === null; a++) {
          for (var bb = a + 1; bb < rs.length; bb++) if (kitTrOverlap(rs[a], rs[bb])) { overlapAt = tt; break; }
          if (overlapAt === null && tt >= destShownAt - 1e-6 && kitTrOverlap(rs[a], tb)) overlapAt = tt;
        }
      }
      if (overlapAt !== null && at + lf > overlapAt + 1e-6) kitTrFail(H, "source labels reach opacity 0 at " + kitTrR(at + lf) + " s, after the outlines first overlap at " + kitTrR(overlapAt) + " s; fade them sooner");
    }
  }
  var settled = arrive;
  if (reveal) {
    if (mode === "grow") {
      var fr = kitTrRect(H, o.fromRect, "fromRect");
      var clipA = kitTrInset(tb[2], tb[3], [fr[0] - tb[0], fr[1] - tb[1], fr[2], fr[3]], o.radius || 0), clipB = kitTrInset(tb[2], tb[3], [0, 0, tb[2], tb[3]], o.radius || 0);
      if (R) {
        kitTrTween(H, tl, to, { clipPath: clipB }, { clipPath: clipB }, 0, 0);
        kitTrStep(H, tl, to, { opacity: 0 }, { opacity: 1 }, at);
      } else {
        kitTrStep(H, tl, to, { opacity: 0 }, { opacity: 1 }, at);
        kitTrTween(H, tl, to, { clipPath: clipA }, { clipPath: clipB }, at, d, KIT_TR.morph.settle);
      }
      settled = R ? at : kitTrR(at + d);
    } else if (mode === "converge") {
      var s0 = 0.6, up = 0.3, back = 0.2;
      if (R) {
        kitTrStep(H, tl, to, { opacity: 0 }, { opacity: 1 }, at);
        kitTrTween(H, tl, to, { scale: 1 }, { scale: 1 }, 0, 0);
      } else {
        var r0 = kitTrR(arrive - fo);
        kitTrTween(H, tl, to, { opacity: 0 }, { opacity: 1 }, r0, fo, "power1.out");
        kitTrTween(H, tl, to, { scale: s0 }, { scale: 1 + ov }, r0, kitTrR(fo + 0.1), KIT_TR.morph.settle, { transformOrigin: "50% 50%" });
        if (ov > 0) kitTrTween(H, tl, to, { scale: 1 + ov }, { scale: 1 }, kitTrR(r0 + fo + 0.1), back, "power1.inOut", { transformOrigin: "50% 50%" });
        settled = kitTrR(r0 + fo + 0.1 + (ov > 0 ? back : 0));
      }
    } else {
      /* collapse / resolve: the destination appears as the sources land on it */
      if (R) kitTrStep(H, tl, to, { opacity: 0 }, { opacity: 1 }, at);
      else kitTrTween(H, tl, to, { opacity: 0 }, { opacity: 1 }, kitTrR(arrive - fo), fo, "power1.out");
    }
  }
  toLabels.forEach(function (l) { kitTrTween(H, tl, l, { opacity: 0 }, { opacity: 1 }, settled, R ? 0 : 0.2, "power1.out"); });
  return kitTrSched("morph", at, R ? 0 : kitTrR(Math.max(arrive, settled) - at), {
    mode: mode, reduced: R, arrive: arrive, settled: settled, labelsOut: kitTrR(at + (R ? 0 : lf)), overlapAt: overlapAt,
    destinationLabelsIn: kitTrR(settled + (R ? 0 : 0.2)), overlap: R ? [] : [kitTrR(arrive - fo), kitTrR(arrive)], overshoot: ov
  });
}

/* ------------------------------------------------------------------ FX-05 glitch (one 100 ms event) */
function kitTrMulberry(seed) {
  var a = seed | 0;
  return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function kitTrGlitchOffsets(seed, amp) {
  var rnd = kitTrMulberry(seed), sign = rnd() < 0.5 ? -1 : 1, out = [];
  for (var i = 0; i < KIT_TR.glitch.frames; i++) { out.push(kitTrR(sign * (amp[0] + (amp[1] - amp[0]) * rnd()))); sign = -sign; }
  return out;
}
function kitTrGlitch(tl, t, o) {
  var H = "kitTransition(glitch)";
  if (!t || !t.el) kitTrFail(H, "targets must be { el }: the failed card or line");
  var el = kitTrTarget(H, t.el, "el");
  var b = kitTrBox(el);
  if (b[3] > KIT_TR.glitch.maxHeight || b[2] * b[3] > KIT_TR.glitch.maxArea * KIT_TR.W * KIT_TR.H) kitTrFail(H, "the glitch is localized to one failed card or line (got " + b.map(kitTrR).join(",") + "), never the full frame");
  if (typeof o.seed !== "number" || o.seed !== Math.floor(o.seed)) kitTrFail(H, "seed must be an integer (deterministic displacement)");
  var amp = o.amplitude || KIT_TR.glitch.amplitude;
  if (!Array.isArray(amp) || amp[0] < KIT_TR.glitch.amplitude[0] - 1e-9 || amp[1] > KIT_TR.glitch.amplitude[1] + 1e-9 || amp[0] > amp[1]) kitTrFail(H, "amplitude must lie within 2-4 px");
  if (o.duration !== undefined && Math.abs(o.duration - 0.1) > 1e-6) kitTrFail(H, "the glitch is one 100 ms event (three frames)");
  var at = kitTrTime(H, o.at, "at");
  if (at < 1 / KIT_TR.fps - 1e-9) kitTrFail(H, "at must be at least one frame into the scene");
  var dx = kitTrGlitchOffsets(o.seed, amp);
  if (o.reduced) return kitTrSched("glitch", at, 0, { reduced: true, offsets: [], overlap: [] });
  var prev = 0;
  dx.forEach(function (v, i) { kitTrStep(H, tl, el, { x: prev }, { x: v }, kitTrR(at + i / KIT_TR.fps)); prev = v; });
  kitTrStep(H, tl, el, { x: prev }, { x: 0 }, kitTrR(at + dx.length / KIT_TR.fps));
  return kitTrSched("glitch", at, dx.length / KIT_TR.fps, { offsets: dx, seed: o.seed, overlap: [kitTrR(at), kitTrR(at + dx.length / KIT_TR.fps)] });
}

/* ------------------------------------------------------------------ FX-02 same-record match cut */
function kitTrMatch(tl, t, o) {
  var H = "kitTransition(match-cut)";
  if (!t || !t.out || !t["in"]) kitTrFail(H, "targets must be { out, in }");
  var out = kitTrTarget(H, t.out, "out"), inn = kitTrTarget(H, t["in"], "in");
  if (out === inn || out.contains(inn) || inn.contains(out)) kitTrFail(H, "out and in must be separate layers");
  kitTrOpaque(H, inn);
  var at = kitTrTime(H, o.at, "at");
  if (at < 1 / KIT_TR.fps - 1e-9) kitTrFail(H, "at must be at least one frame into the scene");
  var oR = kitTrRect(H, o.outRect, "outRect"), iR = kitTrRect(H, o.inRect, "inRect");
  var s = o.scale === undefined ? kitTrR(oR[2] / iR[2]) : o.scale;
  kitTrRange(H, s, KIT_TR.match.scale, "scale");
  var ob = kitTrBox(out), ib = kitTrBox(inn);
  /* record centres in world coordinates; the outgoing layer is at rest at the cut */
  var oc = [ob[0] + oR[0] + oR[2] / 2, ob[1] + oR[1] + oR[3] / 2], ic = [iR[0] + iR[2] / 2, iR[1] + iR[3] / 2];
  var pose = { x: kitTrR(oc[0] - ib[0] - s * ic[0]), y: kitTrR(oc[1] - ib[1] - s * ic[1]), scale: s };
  var landed = [ib[0] + pose.x + s * iR[0], ib[1] + pose.y + s * iR[1], s * iR[2], s * iR[3]];
  if (Math.abs(landed[0] + landed[2] / 2 - oc[0]) > 0.5 || Math.abs(landed[1] + landed[3] / 2 - oc[1]) > 0.5) kitTrFail(H, "record does not land on the outgoing record");
  if (Math.abs(landed[3] - oR[3]) > Math.max(4, oR[3] * 0.5)) kitTrFail(H, "the record changes size across the cut (" + kitTrR(oR[3]) + " -> " + kitTrR(landed[3]) + " px tall): identity must survive the cut");
  if (landed[0] < 0 || landed[1] < 0 || landed[0] + landed[2] > KIT_TR.W || landed[1] + landed[3] > KIT_TR.band.y) kitTrFail(H, "the matched record must land inside the frame, above the subtitle strip");
  var origin = { transformOrigin: "0px 0px" };
  kitTrTween(H, tl, inn, { x: pose.x, y: pose.y, scale: s }, { x: pose.x, y: pose.y, scale: s }, 0, 0, null, origin);
  kitTrStep(H, tl, out, { opacity: 1 }, { opacity: 0 }, at);
  kitTrStep(H, tl, inn, { opacity: 0 }, { opacity: 1 }, at);
  var end = at;
  if (o.settle) {
    var sd = kitTrTime(H, kitTrRange(H, o.settle.duration, KIT_TR.match.settle, "settle.duration", " s"), "settle.duration");
    if (o.reduced) kitTrStep(H, tl, inn, { x: pose.x, y: pose.y, scale: s }, { x: 0, y: 0, scale: 1 }, kitTrR(at + 1 / KIT_TR.fps));
    else kitTrTween(H, tl, inn, { x: pose.x, y: pose.y, scale: s }, { x: 0, y: 0, scale: 1 }, at, sd, KIT_TR.match.ease, origin);
    end = o.reduced ? at : kitTrR(at + sd);
  }
  return kitTrSched("match-cut", at, end - at, { cut: kitTrR(at), pose: pose, landed: landed.map(kitTrR), outRecord: [oc[0] - oR[2] / 2, oc[1] - oR[3] / 2, oR[2], oR[3]].map(kitTrR), overlap: [kitTrR(at)], reduced: !!o.reduced });
}

/* ------------------------------------------------------------------ entry point */
function kitTransition(tl, kind, targets, opts) {
  var H = "kitTransition";
  if (!tl || typeof tl.fromTo !== "function" || typeof tl.getChildren !== "function") kitTrFail(H, "needs the scene's GSAP timeline");
  var o = kitTrOpts({}, opts);
  if (typeof o.at !== "number") kitTrFail(H, "opts.at (scene-local seconds) is required");
  if (o.at < 0) kitTrFail(H, "at must be >= 0, got " + o.at);
  if (o.duration !== undefined && !(o.duration >= 0)) kitTrFail(H, "duration must be >= 0, got " + o.duration);
  if (kind === "zoom-through") return kitTrZoom(tl, targets, o);
  if (kind === "slice") return kitTrSlice(tl, targets, o);
  if (kind === "paper-wipe") return kitTrPaper(tl, targets, o);
  if (kind === "morph") return kitTrMorph(tl, targets, o);
  if (kind === "glitch") return kitTrGlitch(tl, targets, o);
  if (kind === "match-cut") return kitTrMatch(tl, targets, o);
  return kitTrFail(H, "unknown kind " + kind + " (zoom-through, slice, paper-wipe, morph, glitch, match-cut)");
}

/* After the scene's last helper: every element + property group this file animates is animated by this file only. */
function kitTrCheck(tl) {
  var H = "kitTrCheck";
  var owned = KIT_TR_OWNED.get(tl), n = 0;
  if (!owned) return { owned: 0 };
  owned.forEach(function (groups, el) {
    tl.getChildren(true, true, false).forEach(function (c) {
      if (KIT_TR_MINE.has(c) || typeof c.targets !== "function" || c.targets().indexOf(el) < 0) return;
      Object.keys(c.vars || {}).forEach(function (k) {
        if (k !== "attr" && groups.has(kitTrGroup(k))) kitTrFail(H, "#" + el.id + " " + kitTrGroup(k) + " is animated by this file and by another helper; wrap the element in its own untimed layer");
      });
    });
    n++;
  });
  return { owned: n };
}

/* Film 2: detail is an untimed 1280x720 clipping viewport containing an untimed
   1280x720 content wrapper. Wall contains tile 1 and the remaining windows;
   place it behind detail. Rail and captions remain outside both layers.
   Tile 1 must show the held detail frame until the handoff. The actual capture
   seam must be checked separately; this helper cannot establish image equality.
   Options use scene-local seconds: {at, duration:1, reduced:false}. */
function kitFilm2DetailToWall(tl, targets, opts) {
  var H = "kitFilm2DetailToWall", o = kitTrOpts({ at: 0, duration: 1, reduced: false }, opts);
  var at = kitTrTime(H, o.at, "at"), d = kitTrTime(H, o.duration, "duration");
  if (d <= 0 || kitTrFrames(H, d, "duration") % 2) kitTrFail(H, "duration must contain a positive even number of frames");
  var detail = kitTrTarget(H, targets.detail, "detail");
  var content = kitTrTarget(H, targets.content, "content");
  var wall = kitTrTarget(H, targets.wall, "wall");
  var tile = kitTrEl(H, targets.tile, "tile");
  if (!detail.contains(content) || !wall.contains(tile)) kitTrFail(H, "content and tile must belong to their respective wrappers");
  var r = kitTrRect(H, opts && opts.tileRect || [48, 128, 284, 142], "tileRect");
  var scale = r[2] / 1280;
  if (r[3] > 720 * scale) kitTrFail(H, "tile height exceeds uniformly scaled detail");
  var end = at + (o.reduced ? 0 : d), fade = at + (o.reduced ? 0 : d / 2);
  kitTrTween(H, tl, detail, { x: 0, y: 0, width: 1280, height: 720 },
    { x: r[0], y: r[1], width: r[2], height: r[3] }, at, o.reduced ? 0 : d, "power2.inOut");
  kitTrTween(H, tl, content, { scale: 1 }, { scale: scale }, at, o.reduced ? 0 : d, "power2.inOut", { transformOrigin: "0 0" });
  kitTrTween(H, tl, wall, { opacity: 0 }, { opacity: 1 }, fade, o.reduced ? 0 : d / 2, "none");
  kitTrStep(H, tl, detail, { opacity: 1 }, { opacity: 0 }, end);
  return { start: at, end: end, tileRect: r };
}

/* Film 2 detail-to-wall WITHOUT a zoom (owner rule A4; this replaces the scale-into-tile move for the 120.0 handoff).
   detail and wall are separate untimed full-frame sibling layers: detail holds the last detail frame, wall is the wall clip's
   layer behind it. The detail layer dissolves out while the wall dissolves in over the same frames, both on power2.inOut so the
   two opacities always sum to 1 (no dark or washed-out dip). Nothing is scaled, translated or clipped; captions and rail stay
   outside both layers. Wall tile 1 shows the same window as the detail's last frame, so the dissolve lands on the held state.
   Options use scene-local seconds: {at, duration:1, reduced:false}; the duration must be a positive even number of frames. */
function kitFilm2DetailToWallFade(tl, targets, opts) {
  var H = "kitFilm2DetailToWallFade", o = kitTrOpts({ at: 0, duration: 1, reduced: false }, opts);
  var at = kitTrTime(H, o.at, "at"), d = kitTrTime(H, o.duration, "duration");
  if (d <= 0 || kitTrFrames(H, d, "duration") % 2) kitTrFail(H, "duration must contain a positive even number of frames");
  var detail = kitTrTarget(H, targets.detail, "detail");
  var wall = kitTrTarget(H, targets.wall, "wall");
  if (detail === wall || detail.contains(wall) || wall.contains(detail)) kitTrFail(H, "detail and wall must be separate sibling layers, neither inside the other");
  var span = o.reduced ? 0 : d;
  kitTrTween(H, tl, wall, { opacity: 0 }, { opacity: 1 }, at, span, "power2.inOut");
  kitTrTween(H, tl, detail, { opacity: 1 }, { opacity: 0 }, at, span, "power2.inOut");
  return { start: at, end: at + span };
}

/* Counter snapshots are authored markup, one complete row per fixture-derived
   state. Each row has data-film2-at (scene-local seconds); first row starts at
   scene time zero. The rows are mutually exclusive and safe under random seeks. */
function kitFilm2Counters(tl, rows) {
  var H = "kitFilm2Counters", els = Array.from(rows).map(function (row) { return kitTrTarget(H, row, "counter row"); });
  if (!els.length) kitTrFail(H, "requires counter rows");
  var times = els.map(function (el) { return kitTrTime(H, Number(el.getAttribute("data-film2-at")), "counter time"); });
  if (times[0] !== 0 || times.some(function (t, i) { return i && t <= times[i - 1]; })) kitTrFail(H, "counter times must start at zero and increase");
  els.forEach(function (el, i) {
    if (i) kitTrStep(H, tl, el, { opacity: 0 }, { opacity: 1 }, times[i]);
    if (i + 1 < els.length) kitTrStep(H, tl, el, { opacity: 1 }, { opacity: 0 }, times[i + 1]);
  });
}

/* The caller positions these untimed, caption-safe stage layers. */
function kitFilm2TimeBadgeIn(tl, badge, opts) {
  var H = "kitFilm2TimeBadgeIn", o = kitTrOpts({ at: 0, duration: 0.5, reduced: false }, opts);
  var at = kitTrTime(H, o.at, "at"), d = kitTrTime(H, o.duration, "duration");
  kitTrTween(H, tl, kitTrTarget(H, badge, "badge"), { opacity: 0 }, { opacity: 1 }, at, o.reduced ? 0 : d, "power2.out");
}
function kitFilm2CompareIn(tl, targets, opts) {
  var H = "kitFilm2CompareIn", o = kitTrOpts({ at: 0, duration: 0.5, reduced: false }, opts);
  var at = kitTrTime(H, o.at, "at"), d = kitTrTime(H, o.duration, "duration");
  kitTrTween(H, tl, kitTrTarget(H, targets.wall, "wall"), { opacity: 1 }, { opacity: 0.6 }, at, o.reduced ? 0 : d, "power2.out");
  kitTrTween(H, tl, kitTrTarget(H, targets.card, "card"), { opacity: 0 }, { opacity: 1 }, at, o.reduced ? 0 : d, "power2.out");
}
