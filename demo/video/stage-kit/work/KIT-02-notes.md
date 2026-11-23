# KIT-02 notes (camera and scrubber, 2026-11-22)

Kit files: `snippets/camera.js` (FRT-04), `camera.test.mjs`, `harness/build-camera-harness.mjs`, `harness/editor.html` (FRT-05 + FRT-04 guides), `harness/qa-camera.js`, `harness/qa-editor.js`. Deviations: `work/KIT-02-deviations.md`.

Tempo: 30 fps, whole film 180 s = frames 0-5399. Camera moves 0.6-1.1 s, `power2.inOut`, scale 1.0-1.8, landing on the 0.5 s grid.

## Harness (disposable, not film scenes)
| Project | Root | Scene `camera-qa` (abs start / duration) | Clip, placement | Moves (scene-local at+dur, anchor@frame, scale) |
|---|---|---|---|---|
| `work/harness-camera-hackathon` | 0-180 s | 82 s / 6 s (H-057-H-062) | `hk-h4a-enroll`, full frame | 0.5+0.8 notice@39 1.4; 2.0+0.7 continue@81 1.8; 3.5+0.9 exclusions@132 1.3; 5.0+0.6 wide 1.0 |
| `work/harness-camera-launch` | 0-180 s | 32 s / 12 s (L-035-L-046) | `lk-l4-privacy`, stage card [160,40,960,540] | 0.5+0.6 capture-consent@33 1.5; 2.0+0.8 masked-fields@84 1.6; 3.5+0.7 companion-menu@126 1.8; 6.0+1.1 exclusions@213 1.3; 10.0+1.0 wide 1.0 |

Captions: storyboard VO cues only, one per covered entry, viewport-fixed strip [128,630,1024,58].

## Rebuild and QA
```
npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz            # local GSAP, no CDN
node demo/video/stage-kit/harness/build-camera-harness.mjs --gsap package/dist/gsap.min.js
KIT_GSAP=package/dist/gsap.min.js node --test demo/video/stage-kit/camera.test.mjs     # 9/9
cd demo/video/stage-kit/work/harness-camera-<cut> && npx hyperframes lint && npx hyperframes check --json
npx hyperframes preview --background --no-open --port 3402   # launch: 3403
```
- Composition QA: evaluate `harness/qa-camera.js` in `http://localhost:<port>/api/projects/harness-camera-<cut>/preview` (21/21 both cuts).
- Editor: `http://localhost:3402/api/projects/harness-camera-hackathon/preview/editor.html?hackathon=<api url>&launch=<api url>`; evaluate `harness/qa-editor.js` at frame 0 (13/13).
- Pixel checks (outside the page): viewport screenshots at frame 2541 forward, reverse (from 2700) and fresh load are identical (max diff 0); frame 2460 reverse (from 5399) vs fresh identical. Editor viewport vs clean capture: mean diff < 1 / 255 (resampling only).
- Snapshots: `work/kit02-snaps/{hackathon,launch}/` (film 0, scene -1f/0/last/+1f, each move start/mid/landing, film last).

## Risks
- Editor must be same-origin with its composition (D1). Opening it from another server shows a blank video.
- A pan past the clip shows the dot grid, by design; no clamp (D8, owner). Scenes that want product-only framing choose anchor and scale.
- `work/harness-camera-*` and `work/kit02-snaps/` were deleted after QA (D17); rebuild with the commands above, never commit them.
