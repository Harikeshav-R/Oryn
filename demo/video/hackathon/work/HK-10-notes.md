# HK-10 notes (2026-11-23): H4 simulation, failure, fix and release gate, H-084-H-091

Tempo: 30 fps. Scene-local 0-8 s (240 frames) = film 109.0-117.0. Host `hk-h4e-simulate` 109/8 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk10.mjs` writes `compositions/hk-h4e-simulate.html` from `assets/kit/snippets/` (stage style and script only). Edit the builder, not the output.
Media: CAP-06 re-capture (owner, D1/D2) `assets/clips/hackathon/hk-h4e-simulate.{mp4,json}`, byte-identical to `../clips/hackathon/` (sha256 0ff14811… / 80d0913d…; 240 frames, 2560x1440, 30/1, no audio). `#hk-h4e-simulate-clip`: data-start 0, duration 8, media-start 0, full frame, muted playsinline, `clip-h4e-simulate` (= root default).

| Film | Entry | Clip frames (recorded UI) | Camera |
|---|---|---|---|
| 109.0-110.0 | H-084 | SC19 `SIM-AP-RECON · 28 scenarios`, v0.1, `Not Run · 0 of 28`; Run press f15; run f15-29, bar full f29, cyan f15-29 | wide (hard cut from HK-09) |
| 110.0-111.0 | H-085 | f30 cut = completion: 21 Passed · 6 Passed — Expected Safe Escalation · 1 Failed, settle f30-34; hover failed tile f45 | wide |
| 111.0-112.0 | H-086 | press f71 on SCN-022: replay `variance_exactly_2.00pct`, `Expected: accept` / `Actual: escalate` | wide |
| 112.0-113.0 | H-087 | press f105 on the rule link: AP-RULE-009, `at or below 2.00% auto-accept` underlined f105-117 | wide |
| 113.0-114.0 | H-088 | f120 cut (drawer closed); press f135 Compare versions: v0.1 / v0.2, `> 2.00% requires approval` | wide |
| 114.0-115.0 | H-089 | f150 cut to SC19 v0.2 with the six safe cases; Run press f165; cyan f165-179, bar full f179 | wide |
| 115.0-116.0 | H-090 | f180 cut: 22 / 6 / 0, `28/28 intended outcomes correct`, settle f180-184; no pointer | wide |
| 116.0-117.0 | H-091 | f210 cut: SC18 (scope confirmed); press f222 Approve release, 4 rows Satisfied, Deploy enabled; `Release target: v1.0 · Stage 3 Supervised Assist`; Deploy press f239 opens the queue | wide; hard cut to H-092 at 117.0 |

Anchor runs: sim-* / scenario-grid / safe-case-* f0-29 and f150-179; results / safe-result-* f30-134 and f180-209; failed-scenario / compare-versions / rerun f30-149 and f180-209; replay f71-104; rule-drawer f105-119; version-compare f135-149; scope / ladder / gate / approve-release / deploy f210-238. No anchor is inlined (no camera move).
Checks: lint 0 errors. `check --json` ok with 0 errors; the only in-range warning is `dead_stretch` from 117.19 (HK-11 placeholder). Prototype: full `bun test` 1266 pass / 0 fail after the change; typecheck and eslint pass; BOB-13 audit 17/17 PASS.
Builder guards: 10 BEATS (the stop rule, including approve/deploy presses only at f222 / f239 and confirm-scope never pressed), relied anchors and 4 MEASURED text boxes clear of the strip on every hold frame, 8 presses/hovers outside the strip, one <video>, and no text, pointer, pill, cyan, filter, shadow or check glyph painted by the scene.
QA `work/qa-hk10.js` (`work/hk10-snaps/qa-hk10.json`): 240 frames forward, reverse and 300 mulberry32 seeks with 0 mismatches and 0 animated elements. The stage holds world + grid + video, with 0 text nodes, 0 pointer/mask/caption elements, 0 CSS cursors, 0 CSS cyan, 0 filters and 0 shadows. The clip sits at [0,0,1280,720] on all 240 frames (frame 0 wide). currentTime = elapsed at f0-2, ±1 f around every cut (f30, 71, 105, 120, 135, 150, 180, 210, 239), and at f237-238 (readyState 4). The video is gone at 117.0.
Snapshots: all 49 in-scene stills match their expected clip frame (mean |diff| 0.2-1.5 levels). Seam 108.967 (HK-09 drawer) -> 109.0 is the storyboard hard cut. 116.967 shows the queue after the Deploy press, and 117.0 is the HK-11 placeholder.
Capture cyan: f15-29 and f165-179 only; 0 px on f30 / f180 and on every other frame. No triangle.
Snapshots `work/hk10-snaps/`: 50 stills, `sheet-seams.png`, 9 zoom crops, plus the CAP-06 evidence sheets. All storyboard strings are legible in the crops.
Owner decisions 2026-11-23: during the step, stop and re-capture (D1) and the CAP-06 re-sequence with the scope confirmed at the cut and the Deploy press on f239 (D2); afterwards, the agent's recommendations accepted for D3 (H-091 product wording), D4 (queue selection state at 117.0; any fix is HK-11 / CAP-07) and D5 (full frame, no camera.js, against the prompt). Nothing open. Register: `work/HK-10-deviations.md`.
