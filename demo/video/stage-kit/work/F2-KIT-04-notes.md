# F2-KIT-04 notes

- `snippets/transitions.js`: additive `kitFilm2DetailToWall(tl, {detail, content, wall, tile}, {at, duration, tileRect, reduced})`, `kitFilm2Counters(tl, rows)`, `kitFilm2TimeBadgeIn(tl, badge, opts)`, and `kitFilm2CompareIn(tl, {wall, card}, opts)`. All use `kitTrTween`, so `kitTrCheck` retains ownership checks.
- `snippets/film2-wall.html`: copy the style and desired counter, badge, and comparison blocks. Counter `data-film2-at` values assume an N6 host starting at film 96.0 s. Values follow the ordered F2-DAT-02 records; the not-verified case remains outside the held and verified categories. N7 reveals that case separately.
- Detail and content must be nested untimed wrappers; detail must have `overflow:hidden`, width 1280px and height 720px. Content is a 1280×720 wrapper containing the held last detail frame. Place wall behind detail; tile 1 belongs inside wall. Keep caption and rail outside both. Tile 1 must hold the same image throughout the handoff.
- Geometry uses a uniformly scaled content layer inside an independently resized clipping viewport. This preserves 16:9 image proportions while landing a 284×142 clipping rectangle; a uniform transform alone produces 284×159.75 and cannot satisfy both constraints. Viewport width/height animate to perform this crop; no media or camera-world transform is animated.
- Representative browser harness: `harness/film2-kit04-harness.html`. Seeks include 119.967, 120, 120.5, 121, 121.033, 136, 141 and 141.5; assertions cover geometry, aspect, clipping, matched stand-in content, layer opacity, counter reverse seeks, caption/rail stability and invalid nesting. All passed in WebKit.
- Existing `camera.test.mjs` and `sync.test.mjs`: 19 passed, 0 failed, using the bundled GSAP. Node printed its existing GSAP transformOrigin/plugin warning.
- Browser screenshot attempts timed out; visual snapshots and HyperFrames lint/check were not completed. Actual CAP-04 frame 719 against CAP-05 tile 1 frame 0 remains a mandatory CAP-05/NV-06 visual and pixel-continuity gate; representative geometry is not proof of capture matching.
- Open questions: none. No owner decision requested.

## Amendment A5 (2026-12-06): no zoom, cross-fade instead

The owner rule against screen zooms (A4) makes the scale-into-tile move above unusable. Film 2 now cross-fades the detail into the wall at 120.0–121.0.

- `snippets/transitions.js`: additive `kitFilm2DetailToWallFade(tl, {detail, wall}, {at, duration, reduced})`. Detail and wall are separate untimed sibling layers (neither inside the other); detail opacity 1→0 and wall opacity 0→1 over the same frames, both `power2.inOut`, so the two always sum to 1. Nothing is scaled, translated or clipped. Duration must be a positive even number of frames; reduced motion jumps to the end state. Returns `{start, end}`.
- `kitFilm2DetailToWall` (scale) is kept so old checks still pass, but Film 2 scenes must not use it.
- `harness/film2-kit04-fade-harness.html`: seeks 0, 119.967, 120, 120.25, 120.5, 120.75, 121, 121.033, 130, 144 plus reverse and out-of-order seeks; asserts the window, opacity sum of 1, an S-shaped midpoint (0.5 at 120.5), no geometry or transform change, rail and caption stability, reduced motion, and rejection of nested layers, odd frame counts and off-grid times. Passed in Chrome (puppeteer, file://) together with the original harness.
- Counter rows (`kitFilm2Counters`, `film2-wall.html`) hold stand-in numbers (11/7/1/2, 106/102/1/2). The captured wall clip draws its own header and counters (final 214 / 196 / 15 / 2), so scenes must not mount these rows over it. `kitFilm2TimeBadgeIn` places the `38 min` badge: use the wall's badge slot x372–512, y72–104 (the stage snippet's default left:1000/top:72 would cover the counters).
- Not done: HyperFrames lint/check and snapshots (owed by F2-NV-00/NV-06 as before).
