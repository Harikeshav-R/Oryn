# KIT-05f notes (FX-02, FX-03, FX-05 glitch, GAP-STG-H-paperwipe)

Tempo: 30 fps, 120 BPM grid; transitions on whole frames. Kit owns no sound (whoosh-short, whoosh-long, glitch-short, paper-slide, slide-snap are HK / LK).

| Harness scene | Start / dur | Transitions (scene-local s) |
|---|---|---|
| hk-orbit-o | 12 / 2 | H-007 morph resolve orbit -> O 0-0.6; letters (KIT-04) from 0.2 |
| hk-chips | 16 / 4 | H-009 zoom-through 1.6-2.0 (1.8, mark aperture); H-010 converge (KIT-04) 2.0-2.7, card 2.5-3.0 (2 %), label 3.0-3.2 |
| hk-card-invoice | 24 / 6 | H-013 zoom-through 1.4-2.0 (card aperture) onto hk-h2-problem f0; H-015 match cut 4.0 on INV-48210 |
| hk-problem | 40 / 8 | H-022 glitch 2.1 (3 frames); H-023 paper wipe 4.0-4.6, fee box 4.6-4.9; H-024 glitch 6.5 on the path |
| hk-exception | 50 / 3 | H-026 -> H-027 zoom-through 1.7-2.0 (1.5, exception card aperture) |
| hk-bob-sc02 | 80 / 2 | H-055 shrink (KIT-05c) 0-0.7; H-056 zoom-through 1.0-1.6 (1.6, Bob frame aperture, SC02 1.05 -> 1) |
| lk-into-work | 8.5 / 1.5 | L-008 zoom-through 0-0.9 at (850,350), incoming pushes to 1.5 |
| lk-chaos | 16 / 3 | L-019 cards (stage.html) 0-0.7; L-020 slice 1.0-1.5; L-021 match cut 2.0 + pull 1.5 -> 1 to 2.9 |
| lk-collapse | 20 / 2 | L-023 collapse 0-0.7 onto the core node; L-024 traces (KIT-04) 1.0-1.9 |
| lk-chips-mark | 26 / 2 | L-029 kitChipsConverge 0-0.8 (morph reuse, no tween); L-030 node travel 1.0-1.8 |
| lk-window-seed / lk-back-to-work | 31 / 1, 43 / 1 | L-034 zoom-through 1.8, L-046 1.7, 0-0.9 |
| lk-card-morph | 50 / 1 | L-053 grow (product-owned demo) 0-0.7 |
| lk-one-system | 162 / 2 | L-165 collapse 0-0.7, lifecycle 0.7-1.0; L-166 open-ring zoom-through 1.0-1.9 |
| qa-* | 60-71 | reduced zoom / slice / paper / morph / glitch / match, owned-source converge, 36 guards |

Rebuild and QA:
1. `mkdir -p /tmp/kit05f && cd /tmp/kit05f && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz`
2. `node demo/video/stage-kit/harness/build-transitions-harness.mjs --gsap /tmp/kit05f/package/dist/gsap.min.js`
3. In each `work/harness-transitions-{hackathon,launch}/`: `npx hyperframes history begin --who opus --label KIT-05f`, `lint`, `check --json` (0 errors), `preview --no-open --port 4801|4802 --foreground`.
4. Evaluate `harness/qa-transitions.js` in `http://localhost:<port>/api/projects/harness-transitions-<cut>/preview` at 1920x1080: hackathon 210/210, launch 134/134. A scene that fails to mount: read `window.__kitTrErrors`.
5. No earlier snippet changed: earlier QA not needed. `node --test demo/video/stage-kit/sync.test.mjs` (10), `KIT_GSAP=... node --test demo/video/stage-kit/camera.test.mjs` (9).
6. Snapshots from the QA `stills` list; `--zoom "#hkp-doc-fee-label"` 44.3 / 44.9, `"#hkp-fm-result"` 42.1, `"#hkc-ga"` 19.2, raster IDs by region at 26.033, 28.0, 17.967, 18.0, 9.433.
7. `history end`, delete `work/harness-transitions-*` and snapshots, stop previews, close tabs.

Snapshot verdicts (2026-11-23): every first / mid / last / boundary +-1 frame read; aperture reveals, no blank frame, no 3-D. Fixed after the first pass: H-010 test grid overlapped chip 3 (17.967, now faded in with the card), paper edge floated beside an empty mask (44.0-44.033, now appears with the first sliver), L-023 card clipped `INV-48219` (20.0, card now 440 px like L-021's), L-034 showed SC02 text through the whole outer ring at 31.0 (aperture now the inner ring). Zoom crops: INV-48210 (26.033 / 28.0), INV-48219 (17.967 / 18.0 / 9.433), `Handling fee $38.50` (44.9), `Kestrel Components` (44.633), `Governed agent` (19.2), `Result not verified` during the glitch (42.1) all legible.

PENDING (other steps): presenter footage for L-007 / L-008 and L-166 (SHOOT-04); approved word timings (VO-03 / VO-04); SFX (HK / LK); HK-02 decides the H-015 record framing with its camera; the film scenes copy the incoming entry's first frame where a transition crosses a sub-composition (D8).
