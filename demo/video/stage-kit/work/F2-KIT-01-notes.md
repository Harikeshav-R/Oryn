# F2-KIT-01 notes

- Added independent `film2-style`, `film2-subtitle`, and `film2-script` blocks to `snippets/type.html`. Copy them alongside `fonts.css`; mount the subtitle host as a viewport-fixed sibling of the camera world. Add one timed cue per voiced interval and none during silence.
- `kitFilm2SubtitleFit(host)` checks rendered geometry after local fonts and variable bindings load. It rejects a cue requiring more than two lines instead of shrinking it. Split rejected cues at natural transcript timings.
- Chromium measured a two-line approved narration sample at 27 px: x=128, y=600.5, width=1024, height=87.5, bottom=688. A longer three-line sample was rejected. At 360 px playback width, authored 27 px corresponds to 7.59 CSS px; visual phone legibility remains an owner QA gate.
- Existing `sync.test.mjs` and `camera.test.mjs` passed (19 tests, real local GSAP enabled; GSAP emitted an existing transformOrigin plugin warning).
- `harness/film2-kit0105-harness.mjs` builds a local DOM harness at `/tmp/oryn-film2-kit0105-harness.html`. It is not a HyperFrames project; HyperFrames lint, check, synced project, camera-motion screenshot and actual phone visual review remain unverified.
