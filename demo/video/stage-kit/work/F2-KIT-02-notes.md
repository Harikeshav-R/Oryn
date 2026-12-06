# F2-KIT-02 notes

- Added independent `film2-rail-style`, `film2-rail`, and `film2-rail-script` blocks to `snippets/stage.html`; existing blocks remain unchanged.
- Copy the style, markup and script plus `fonts.css`; mount the rail inside `.kit-stage` as a sibling after `.kit-world`.
- `kitFilm2RailSetup(tl, target, changes)` builds the fixed pills and schedules hard-cut states. `changes` begins at local time 0; subsequent states use scene-local cut times.
- `kitFilm2RailIn/Out` accept `{at, reduced}` and animate the outer host only. Use entrance and exit solely at N3 and N5–N9 exterior boundaries.
- QA: `node demo/video/stage-kit/harness/build-film2-kit02.mjs`, then open the generated `harness/film2-kit02.html` in Chromium and evaluate `harness/qa-film2-kit02.js`. Delete the generated HTML after use.
- Chromium QA passed six states, 36 pill rectangles, nine boundary states, four internal cuts, 14 reverse seeks and reduced-motion end states. The harness moves the camera world separately.
- Existing `camera.test.mjs` and `sync.test.mjs` passed 19 tests with the existing local GSAP. Camera test printed its existing non-DOM GSAP transform-origin warning.
- Chromium snapshot at 100 s shows the settled Run state without overlap. HyperFrames lint/check were not run: the harness is a standalone browser page, not a HyperFrames project.
- No design deviation or owner question.
