# HK-02 notes (2026-11-23): H2 Problem, H-014-H-026

Tempo: 30 fps, scene-local 0-26 s (780 frames) = film 26.0-52.0, host `hk-h2-problem` 26/26 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk02.mjs` writes `compositions/hk-h2-problem.html` from `assets/kit/snippets/` (stage, camera.js, identity, diagrams, transitions.js). Edit the builder, not the output.
Media: `assets/clips/hackathon/hk-h2-problem.{mp4,json}` (byte-identical copies, sha256 `f7c84569ce5fa69c925dbcc4b6b2b4e6ef483a1af0d2d3bccc02afec456c70b0` / `f16a81c91b93a1b74e1e5d68db8fad962cf7e04658aa30432f9e392bbc5da28f`) + `hk-h2-problem-f149.png` (real frame 149, ffmpeg select).

| Local | Film | Entry | Content (clip frames) | Motion / transition |
|---|---|---|---|---|
| 0-2 | 26-28 | H-014 | full frame f0-59 (Gmail, INV-48210, viewer opens f18) | camera 1 -> 1.15 on `document-page` f45, 0.6-1.5 |
| 2-4 | 28-30 | H-015 | PDF viewer f30-59 x2, tracker title sliver f90-149, NetSuite bill f60-89 x2 | match cut at 2.0 on INV-48210; windows slide -/+30 px 2.0-2.6 |
| 4-6 | 30-32 | H-016 | tracker card f120-149 + still f149; Slack card f180-239 | hard cut; pan 120 px left 4.0-4.7 (`tracker-row-inv-48210` f141); wide 5.4-6.0 |
| 6-8 | 32-34 | H-017 | roles (Priya / Marcus, slips) | rise 10 px 0.5 s, 80 ms stagger |
| 8-14 | 34-40 | H-018-H-020 | Ardent stat card, source line on screen throughout | kitStatIn 8, kitStatBroaden 10 |
| 14-16 | 40-42 | H-021 | failure-click (`Clicks complete` / `Result not verified`) | checks 14.1-14.5; no cursor |
| 16-18 | 42-44 | H-022 | failure-mismatch | connector 16-16.5; camera 1 -> 1.1 16-17.1; glitch 16.1 seed 22 |
| 18-20 | 44-46 | H-023 | failure-doc stage sheets | paper wipe 18-18.6; fee box 18.6-18.9 |
| 20-22 | 46-48 | H-024 | failure-path over receding doc | path 20-20.6; glitch path 20.5 seed 24; label 20.6 |
| 22-24 | 48-50 | H-025 | crops: Gmail f660-779, NetSuite f480-539 x2, Slack f180-299; `Why?` + McKinsey | drift 30 px 22-22.7; camera 1.1 -> 1 22-22.7 |
| 24-26 | 50-52 | H-026 | Priya + `Investigation required`; incoming lifecycle (drawn: false) + orbit | crops 1 -> .15 24-24.6; zoom-through 25.7-26.0 |

Sidecar anchors used: `document-page` (f45 [780,188,440,420]), `tracker-row-inv-48210` (f141 [0,212,1040,28], placed at [375.652,172,1280,720]).
Measured records (ink boxes): PDF `INV-48210` [1124,281.5,63.5,8.5] f18-59; NetSuite bill [266,243.5,63.5,8.5] f60-89 (KIT-05f D9).
Camera poses: A (-510,-97.7,1.15), C (-390,-97.7,1.15) = exactly 120 px, D/G wide, E (-64,-14,1.1).
Transition schedules (local): match 2.0; glitch 16.1-16.2; wipe 18.0-18.6 (edge 18.067); glitch 20.5-20.6; zoom 25.7-26.0.
Recapture: anchors unchanged. Pointer rest moves from (280,384) to (1120,454) on f60-92 (NetSuite f60-89, tracker f90-92); the pointer glides f93-120 to (780,350) instead of jumping at f120. Tracker hover lands f138. Visibility flags still hide at f180/f480 and show at f420; pixels fade over six frames at transitions. The retained f149 still differs from the new decoded frame by at most 8 levels (mean maximum-channel difference 0.0026; no pixels differ by more than 20). Camera and measured record boxes remain unchanged.

Checks: lint 0 errors; `check --json` ok, 0 errors. QA `work/qa-hk02.js` (preview page): 780 frames forward, reverse and 300 mulberry32 seeks reproduce on all 81 animated elements (0 mismatches); no visible CSS cyan on any 5th frame; Ardent source fully visible on every frame a value shows; Gartner line shown on 0 frames.
Match-cut proof: delivered ink box of INV-48210 = (1174,339,109,15) at 27.967 and at 28.000.
Snapshots: `work/hk02-snaps/` (39 stills + contact sheets).

Warnings weighed and left: `nested_media_start_basis_ambiguous` x11 (scene-local by design), `duplicate_media_discovery_risk` (repeated static intervals; render dedupe keys include media-start), `composition_file_too_large` (inlined kit + sidecar), `text_below_floor` stat source (owner 12 px), `line_unread` on `CLOSED LIFECYCLE` / `AP Specialist` (film-end artefact: HK-03+ placeholders are empty), `first_frame_empty` / `dead_stretch` / `film_silent` / `audio_none` (other scenes empty, no audio yet).
line_unread (storyboard-limited, owner KIT-05a D22): H-025 McKinsey line 2.0 s of 4.8 s; H-014 `Calder & Vance Supply Co.` readable wide only ~26.0-26.8 before the specified zoom crops it.

Risks: Gartner line is an open release item (see deviations D1). HK-03 must start on the lifecycle frame this scene ends on (drawn: false, camera wide).
Deviations and owner decisions applied: `work/HK-02-deviations.md`.
