/*
KIT-02 · camera.js  (FRT-04 world camera framed from product-clip sidecar anchors)

SOURCE SNIPPET, not a composition. It owns no timeline and registers nothing. Copy this whole file into the scene's
<script> inside its <template>, before your tween statements, next to the stage.html "script" block. Snippets are
never mounted from index.html.

Coordinates. Everything is in AUTHORED px (1280x720). `.kit-stage` carries the delivery scale (1.5 -> 1920x1080);
the camera never touches it. Sidecars (demo/video/clips/<cut>/<clip-id>.json, coordinateSpace "authored-css-1280x720")
give per-frame anchor rectangles in the clip's own 1280x720 space; kitCameraAnchorRect maps them into world space
through the box the clip occupies inside `.kit-world` (default: full frame).

What moves. Only the untimed world wrapper (`#SCENE-world`, class kit-world). Never the timed <video>, never
`.kit-stage`, never the grid, never left/top/width/height. Captions live OUTSIDE the world (a sibling inside
.kit-stage), so they stay viewport-fixed while the camera moves. The wrapper's transform origin is set to 0 0 by
the helper; do not give `.kit-world` a CSS transform.

Rules enforced here (each violation throws, naming the helper):
  - scale 1.0-1.8, duration 0.6-1.1 s, one ease (power2.inOut: a camera move eases both ways)
  - a missing anchor name, a frame outside the clip, or a null rect (anchor not visible on that frame) fails
  - moves on one wrapper are appended in time order and never overlap
  - no pose may show the world beyond the dot-grid bleed (1296 px past the frame on every side)
Geometry is computed once, from the frame-specific rectangle, when the tween is built; nothing is measured at
playback time (no onUpdate), so any frame seek reproduces the same transform.

Scene usage (scene-local seconds; the clip's own data-start is clipStart):
  var at = 2.0, duration = 0.7;
  var frame = kitCameraFrameAt(SIDECAR, at + duration, clipStart);           // the frame the camera lands on
  var rect = kitCameraAnchorRect(SIDECAR, "continue", frame, PLACEMENT);    // throws if missing or null
  kitCameraToAnchor(tl, "#SCENE-world", rect, { at: at, duration: duration, scale: 1.8 });
  ...
  kitCameraToAnchor(tl, "#SCENE-world", KIT_CAMERA_FULL, { at: 5.0, duration: 0.6, scale: 1 });  // back to wide
Sidecars are large; inline only the anchors a scene uses, as a sidecar-shaped object (same fields, full per-frame
arrays), because a composition may not fetch.
*/
var KIT_CAMERA_FULL = { x: 0, y: 0, width: 1280, height: 720 };
var KIT_CAMERA_ACTION_SAFE = { x: 64, y: 36, width: 1152, height: 648 };
var KIT_CAMERA_TITLE_SAFE = { x: 128, y: 72, width: 1024, height: 576 };
var KIT_CAMERA_BLEED = 1296; /* must equal --kit-world-bleed / KIT_STAGE_BLEED in stage.html */
var KIT_CAMERA_SPACE = "authored-css-1280x720";
var KIT_CAMERA_EASE = "power2.inOut";
var KIT_CAMERA_LIMITS = { scaleMin: 1.0, scaleMax: 1.8, durationMin: 0.6, durationMax: 1.1 };
var KIT_CAMERA_STATE = new WeakMap(); /* timeline -> Map(wrapper -> last end pose); build-time only */

function kitCameraFail(helper, message) {
  throw new Error(helper + ": " + message);
}

function kitCameraCheckRect(helper, rect, label) {
  if (!rect || typeof rect !== "object") kitCameraFail(helper, label + " is " + (rect === null ? "null" : "missing"));
  ["x", "y", "width", "height"].forEach(function (k) {
    if (typeof rect[k] !== "number" || !isFinite(rect[k])) kitCameraFail(helper, label + "." + k + " is not a finite number");
  });
  if (rect.width <= 0 || rect.height <= 0) kitCameraFail(helper, label + " has no area");
  return rect;
}

/* Clip frame shown at a scene-local time, for a clip whose <video> starts at clipStart (scene-local seconds). */
function kitCameraFrameAt(sidecar, sceneTime, clipStart) {
  var fps = sidecar && sidecar.fps;
  if (typeof fps !== "number" || fps <= 0) kitCameraFail("kitCameraFrameAt", "sidecar has no fps");
  return Math.round((sceneTime - (clipStart || 0)) * fps);
}

/* World-space rectangle of a named sidecar anchor on one clip frame.
   placement: the clip's box inside .kit-world, authored px, 16:9 (default KIT_CAMERA_FULL). */
function kitCameraAnchorRect(sidecar, name, frame, placement) {
  var H = "kitCameraAnchorRect";
  if (!sidecar || typeof sidecar !== "object" || !sidecar.anchors) kitCameraFail(H, "no sidecar with anchors");
  var clip = sidecar.clipId || "clip";
  if (sidecar.coordinateSpace !== KIT_CAMERA_SPACE) {
    kitCameraFail(H, clip + " coordinateSpace is " + sidecar.coordinateSpace + ", expected " + KIT_CAMERA_SPACE);
  }
  if (!Object.prototype.hasOwnProperty.call(sidecar.anchors, name)) {
    kitCameraFail(H, 'anchor "' + name + '" is not in sidecar ' + clip);
  }
  var count = sidecar.frameCount;
  if (typeof frame !== "number" || frame % 1 !== 0 || frame < 0 || (typeof count === "number" && frame >= count)) {
    kitCameraFail(H, "frame " + frame + " is outside " + clip + " (0-" + ((count || 0) - 1) + ")");
  }
  var samples = sidecar.anchors[name];
  var sample = samples[frame] && samples[frame].frame === frame ? samples[frame] : null;
  if (!sample) {
    for (var i = 0; i < samples.length; i++) if (samples[i].frame === frame) { sample = samples[i]; break; }
  }
  if (!sample) kitCameraFail(H, 'anchor "' + name + '" has no sample for frame ' + frame + " of " + clip);
  if (sample.rect === null || sample.rect === undefined) {
    kitCameraFail(H, 'anchor "' + name + '" is null at frame ' + frame + " of " + clip + " (not on screen)");
  }
  var r = kitCameraCheckRect(H, sample.rect, 'anchor "' + name + '" rect');
  var p = kitCameraCheckRect(H, placement || KIT_CAMERA_FULL, "placement");
  var k = p.width / KIT_CAMERA_FULL.width;
  if (Math.abs(p.height / KIT_CAMERA_FULL.height - k) > 1e-6) kitCameraFail(H, "placement must be 16:9 like the clip");
  return { x: p.x + r.x * k, y: p.y + r.y * k, width: r.width * k, height: r.height * k };
}

/* Pure pose: GSAP x/y/scale (transform origin 0 0) that puts the rectangle's centre at the viewport centre. */
function kitCameraPose(rect, opts) {
  var H = "kitCameraPose";
  var o = opts || {};
  var scale = o.scale === undefined ? 1 : o.scale;
  var vw = o.viewportWidth === undefined ? KIT_CAMERA_FULL.width : o.viewportWidth;
  var vh = o.viewportHeight === undefined ? KIT_CAMERA_FULL.height : o.viewportHeight;
  kitCameraCheckRect(H, rect, "rect");
  if (typeof scale !== "number" || !(scale >= KIT_CAMERA_LIMITS.scaleMin && scale <= KIT_CAMERA_LIMITS.scaleMax)) {
    kitCameraFail(H, "scale must be " + KIT_CAMERA_LIMITS.scaleMin + "-" + KIT_CAMERA_LIMITS.scaleMax + ", got " + scale);
  }
  if (!(vw > 0 && vh > 0)) kitCameraFail(H, "viewport must have area");
  var cx = rect.x + rect.width / 2;
  var cy = rect.y + rect.height / 2;
  var pose = { x: vw / 2 - scale * cx, y: vh / 2 - scale * cy, scale: scale };
  /* Visible world box at this pose. During a tween x and scale share one eased progress u, so each edge
     (-x / s, (vw - x) / s) is monotonic in u: checking both endpoints of every move covers every frame. */
  var left = -pose.x / scale, top = -pose.y / scale;
  var right = (vw - pose.x) / scale, bottom = (vh - pose.y) / scale;
  var b = KIT_CAMERA_BLEED;
  if (left < -b || top < -b || right > KIT_CAMERA_FULL.width + b || bottom > KIT_CAMERA_FULL.height + b) {
    kitCameraFail(H, "pose shows world [" + [left, top, right, bottom].map(function (n) { return Math.round(n); }).join(",") +
      "] beyond the " + b + "px grid bleed");
  }
  return pose;
}

/* Append one camera move on the world wrapper to the scene's timeline. Returns { x, y, scale, start, end }.
   opts: at (scene-local s), duration (0.6-1.1 s), scale (1.0-1.8), viewportWidth/Height (authored, default 1280x720),
   reduced (true: jump to the pose at `at`, no motion). */
function kitCameraToAnchor(tl, wrapper, rect, opts) {
  var H = "kitCameraToAnchor";
  var o = opts || {};
  var at = o.at === undefined ? 0 : o.at;
  var duration = o.duration === undefined ? 0.8 : o.duration;
  if (!tl || typeof tl.fromTo !== "function" || typeof tl.set !== "function") kitCameraFail(H, "needs the scene's GSAP timeline");
  var el = typeof wrapper === "string" && typeof document !== "undefined" ? document.querySelector(wrapper) : wrapper;
  if (!el) kitCameraFail(H, "wrapper " + wrapper + " not found");
  if (el.tagName && /^(VIDEO|AUDIO)$/i.test(el.tagName)) kitCameraFail(H, "never transform media; pass its untimed world wrapper");
  if (el.classList && el.classList.contains("clip")) kitCameraFail(H, "wrapper must be untimed (no class clip)");
  if (typeof at !== "number" || !(at >= 0)) kitCameraFail(H, "at must be a scene-local time >= 0, got " + at);
  if (!o.reduced && !(duration >= KIT_CAMERA_LIMITS.durationMin && duration <= KIT_CAMERA_LIMITS.durationMax)) {
    kitCameraFail(H, "duration must be " + KIT_CAMERA_LIMITS.durationMin + "-" + KIT_CAMERA_LIMITS.durationMax + " s, got " + duration);
  }
  if (rect === null || rect === undefined) kitCameraFail(H, "rect is null (missing or invisible anchor)");
  var pose = kitCameraPose(rect, o);

  var byWrapper = KIT_CAMERA_STATE.get(tl);
  if (!byWrapper) {
    byWrapper = new Map();
    KIT_CAMERA_STATE.set(tl, byWrapper);
  }
  var prev = byWrapper.get(el);
  if (!prev) {
    /* Frame 0 of the scene is the wide framing; every later move starts from the previous end pose. */
    prev = { x: 0, y: 0, scale: 1, end: 0 };
    tl.set(el, { x: 0, y: 0, scale: 1, transformOrigin: "0px 0px" }, 0);
  }
  if (at < prev.end - 1e-9) kitCameraFail(H, "move at " + at + " s starts before the previous move ends (" + prev.end + " s)");

  var end;
  if (o.reduced) {
    tl.set(el, { x: pose.x, y: pose.y, scale: pose.scale, transformOrigin: "0px 0px" }, at);
    end = at;
  } else {
    tl.fromTo(el,
      { x: prev.x, y: prev.y, scale: prev.scale, transformOrigin: "0px 0px" },
      { x: pose.x, y: pose.y, scale: pose.scale, transformOrigin: "0px 0px", duration: duration, ease: KIT_CAMERA_EASE, immediateRender: false },
      at);
    end = at + duration;
  }
  byWrapper.set(el, { x: pose.x, y: pose.y, scale: pose.scale, end: end });
  return { x: pose.x, y: pose.y, scale: pose.scale, start: at, end: end };
}
