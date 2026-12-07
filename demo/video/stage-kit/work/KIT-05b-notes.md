# KIT-05b notes (AI boundary, 2026-11-22)

Kit files: `snippets/diagrams.html` (appended groups `ai-boundary`, `ai-future`, `ai-custody`, `ai-private-shared`, CSS and `kitAi*` helpers), `harness/build-boundary-harness.mjs`, `harness/qa-boundary.js`. Deviations: `work/KIT-05b-deviations.md` (owner decisions D23, accepted 2026-11-22).
Tempo: 30 fps, 180 s roots, storyboard entry times, 1 s entries.

## Harness (disposable; absolute start + duration)
| Cut | Scene | Start+dur | Entries |
|---|---|---|---|
| hackathon | `hk-boundary` | 62+11 | H-037 device 0-0.5, H-038 rows + sweep 1-1.45, H-039 blocked 2-2.6, H-040 allowed 3-3.5, H-041 note 4-4.35, H-042 fan 5-5.74, H-043-H-046 forward 6/7/8/9 (+ suggested, oracle, evidence), human gate 9.4-9.9, H-047 weight 10-10.2 |
| hackathon | `qa-states` | 80+4 | QA: static local / blocked / route / full |
| hackathon | `qa-reduced` | 86+2 | QA: reduced motion, boundary then future |
| hackathon | `qa-guards` | 90+1 | QA: 17 API refusals |
| hackathon | `qa-crop` | 92+2 | QA: H-041 state at camera scale 1.4 |
| hackathon | `hk-future` | 167+2 | H-142 future card 0-0.5, H-143 v1.0 label 1.0-1.2 |
| launch | `lk-custody` | 39+1 | L-042 lines 0-0.7 |
| launch | `lk-split` | 42+1 | L-045 slide apart 0-0.5 |
| launch | `qa-launch` | 60+2 | QA: reduced L-042 / L-045 |

## Rebuild and QA
```
mkdir -p /tmp/kit05b && cd /tmp/kit05b && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz   # local GSAP, never a CDN
node demo/video/stage-kit/harness/build-boundary-harness.mjs --gsap /tmp/kit05b/package/dist/gsap.min.js
cd demo/video/stage-kit/work/harness-boundary-hackathon && npx hyperframes lint && npx hyperframes check --json   # same for -launch
npx hyperframes preview --no-open --port 3420   # launch: 3421
```
- Evaluate `harness/qa-boundary.js` in `http://localhost:<port>/api/projects/harness-boundary-<cut>/preview` at 1920x1080 (2026-11-22: hackathon 66/66, launch 29/29; `reading` = per-line holds, `stills` = what is shown after each node enters vs the last frame).
- KIT-05a regression: `build-diagrams-harness.mjs` + `qa-diagrams.js` 84/84; `sync.test.mjs` 10/10; `camera.test.mjs` 9/9.
- Snapshots read 2026-11-22: 62.0 / 72.967 first and last, ±1 frame at every H-037-H-047 boundary, gate 64.967 / 65.0 / 65.1 / 65.2 / 65.35, mid-transitions 62.25, 63.2, 64.3, 64.6, 66.17, 67.033-67.5, 68.2, 69.17, 70.22, 71.2-71.75, 72.1; 167.0 / 167.25 / 167.967 / 168.033 / 168.1 / 168.967; launch 39 / 39.3 / 39.967 / 42 / 42.25 / 42.967; QA states; `--zoom` of the route footnote at 66.967.
- Fixes from snapshots: fanning cards double-exposed the footnote (opacity now eases in late); the future card sat beside the stop glyph (moved, branch hidden in H-142/H-143).

## PENDING (not passed)
- STG-08 "Depends on STG-11": the FX-04 hatch sweep over H-038's fields is KIT-05d; the kit draws a finite cover reveal.
- SFX for H-037-H-047 / H-142 / L-042 / L-045: HK-03, HK-14, LK scenes.

## Risks
- Calling a `kitAi*` helper before `kitAiSetup`, out of time order, or opening the gate / human gate early throws at build: intended.
- The cloud-inference document is "implementation pending"; scene VO must not present the gateway as running.
- Harness output (`work/harness-boundary-*`) is deleted after QA; never commit it.
