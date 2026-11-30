# HK-13 deviation register (2026-11-24)

For HK-14 (H-133 incoming), VO-03 / VO-04, AUD-01, HK-assemble, the LK steps that re-capture `lk-l11-breadth`, and anyone re-running `work/build-hk13.mjs`. This register lists everything that differs from the HK-13 prompt, the storyboard (H-117-H-132) or the inventory (SC16, SC30-SC36, STG-13, GAP-STG-H-memory, decisions 8, 9, 15, 16). Earlier owner decisions are cited, not asked again. Owner decisions taken during the step (2026-11-24, one form: D1, D3, D4, D5, D6) and afterwards (2026-11-24: D7, D9, D10, D11, D13, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. The first CAP-09 capture lacked seven storyboard motions and drew two decision-9 triangles; stopped and re-captured **owner**
The stop rule fired on the decoded capture (old sha256 e211ebef… mp4). Evidence: `work/hk13-snaps/cap09-h120-h121.png`, `cap09-h123-h125.png`, `cap09-h129-h131.png`, `cap09-misc.png`.
- **Instant where the storyboard animates:** H-120 change card (400 ms), H-121 warning glyphs (150 ms) and the boundary-tests card (one frame at f120), H-123 stop glyph (150 ms), H-125 four panels (400 ms), H-129 tile stagger (70 ms; `adapter-tiles` never visible), H-131 matrix shift (80 px, static).
- **Early:** H-119's detail card faded in at f14-17, inside H-117.
- **Decision 9:** amber triangles on the INC-0042 map node and the NetSuite `Vendor tax ID format` banner.
Already present and kept: H-117 edges f14-17, H-122 HUD, H-124 diff, H-126 drawer, H-127 single toast, H-130 row outline.
The owner chose a re-capture with the product drawing every beat (HK-09 to HK-12 precedent), and the product scrolling the matrix for H-131 (not a scene camera).

## D2. CAP-09 re-capture: what changed in the prototype **owner**
Done by one task agent in `demo/oryn-prototype/` (not re-run here):
- State: presentation actions `SET_MAP_DETAIL` and `SCROLL_CAPABILITY_MATRIX`, optional `detail` flag on `SELECT_MAP_NODE` (`src/state/{types,initial,rules}.ts`); `progressSince` in `src/product/contract.ts`.
- Screens: `MapScreen`, `PolicyScreen`, `CommandScreen`, `CapabilitiesScreen`, `NotificationsScreen`, `NotificationToast`, `apps/HubSpotView`, `apps/NetSuiteView`.
- Spec/tests: `clip-specs-breadth.ts` (`HK_H4H`), `breadth-timelines.test.tsx`, `src/state/breadth.test.ts`; regenerated `film/hackathon/hk-h4h-breadth.timeline.json` and `film/launch/lk-l11-breadth.timeline.json`; README clip lines.
- A third triangle the prompt did not list (Notifications `Approval Required`, list and toast) became the product's approval glyph.

| Beat | Frames (first visible change → settled) | What the product draws |
|---|---|---|
| H-117 edges | f14-18 | selection, connected edges darken (neutral ink), detail closed |
| H-119 detail | f66 (opacity 0) / f67-70 | `map-detail` slides 20 px in from the right with fade; anchor fixed on its resting box |
| H-120 card | f90 / f92-101 | change card rises 14 px with fade |
| H-121 glyphs | f120 / f121-124 | triangle + `Needs Revalidation` together; boundary-tests card rises 8 px |
| H-122 glyph | f150-179 | outlined info glyph on the tax banner |
| H-123 glyph | f180 / f181-184 | shield glyph scales .6→1 with fade; panel text from f180 |
| H-125 panels | f240 / f242-251 | four panels rise 10 px with fade, no stagger |
| H-129 rows | f360-377 | rows rise 8 px, 2 f apart (Gmail f360 … Chrome f372); marks strip f374 |
| H-131 scroll | f420 / f421-438 | rows scroll 80 px in a clipped viewport; headers fixed; top fade |
| H-132 | f450-479 | settled, no motion |
| INC-0042 | f0-89 | outlined octagon |

Verification (re-capture agent): `bun test` 1287/1287, typecheck, eslint, author-product-clips clean; two identical captures (mp4 `fc8a66a2…`, json `6f551163…`); ffprobe 2560x1440, 30/1, 480 frames, no audio; full 18-timeline audit 17/17 PASS incl. CYAN-1-4, ANC-1-3, CONT-1. I re-checked every beat on the decoded frames (`work/hk13-snaps/` crops; frame-diff table) and the cyan scan.
- Row anchors are hidden from f420 (boxes would move with the scroll); the scrolled Zoom / HubSpot / Chrome rows are guarded as a MEASURED ink box [280,334,920,162] on f439-449.

## D3. H-128 memory collage: kit stage beat over f330-359, stand-in textures **owner**
- The capture shows the notification centre with the pointer hidden at f330-359. The scene covers it with `#hk-h4h-breadth-h128`, a timed full-frame wrapper (data-start 11, duration 1; hard cut in at 153.0, out at 154.0) holding its own bone grid and evidence.html's `memory-collage` group unchanged: frames [150,100,500,260] and [630,330,500,260] (2 px ink, 6 px shadow) with montage.html's `memory-1` / `memory-2` `.kit-texture` pasted at opacity .2, and two separate `Reviewed evidence` cards [700,130,280,120] and [200,400,280,120]. `kitMemDrift` moves the frames ±20 px over 18 f (f333-351, power1.inOut); `kitMemBuild` validated the truth rules (distinct files, alt "", presentation, opacity 15-25 %, no text or card on a texture).
- **Conflict reported (prompt vs KIT-01 D1):** the prompt calls the textures "user-supplied", "independently authorized, irreversibly redacted" screenshots. They are the owner-accepted blurred online stand-ins (`assets/kit/textures/slots.json`: `userSupplied: false`, `authorization: none recorded`, `accepted-standin-final`). No user screenshot exists in the repo, so no redaction could be verified; the stand-ins carry no recoverable text (blurred at source, dimmed .2). The owner chose to build with them. They are never called screenshots or evidence on screen; the slot labels stay in `data-kit-slot` attributes and are never rendered.
- The textures are not identified as evidence: no label, card or connector touches a frame (builder + `kitMemBuild`).
- Bitmap provenance: `texture-1-work-app.png`, `texture-2-grid.png` (KIT-01, synced kit).

## D4. H-118 camera: 90 px pan, then back to wide before the f90 cut **owner**
- camera.js, scale 1.0: pan f30-48 (143.0-143.6) toward `map-agent` (pan rect = full frame shifted 90 px toward the agent's centre on f48, so the move is exactly 90 px horizontally), hold f48-72, return to `KIT_CAMERA_FULL` f72-90 (144.4-145.0), power2.inOut. 90 authored px of dot grid at the right on the hold.
- The agent's centre moves from view x974 to 884. INC-0042 [1080,400,160,64] is 24 px right of action-safe at the full frame (capture layout); the pan moves it inward (guard: never further outside than wide).
- QA: shift 90.0 at f48, scale 1; wide f0-30 and f90-449.

## D5. H-132 settle outside camera.js **owner**
- camera.js eases only power2.inOut and cannot cut into a pose. Built as two explicit world fromTo tweens at f450: an instant wide → 1.05 pose (duration 0) and a 21-frame 1.05 → 1 settle with GSAP `expo.out`. cubic-bezier(.16,1,.3,1) is CSS easeOutExpo; the two differ by ≤0.012 in progress (≤0.0002 in scale).
- Centre: the union of `cc-verified` and `cc-exceptions` on f450 [280,184,960,208]; pose (-158, 57.6, 1.05): 57.6 authored px of grid at the top and 94 at the right on f450. There are no outcome-tile anchors.
- Seek safety: both ends written, transformOrigin 0 0, nothing at 0 but camera.js's hold; QA 0 mismatches forward / reverse / random. Scales f450-471: 1.05, 1.036, 1.026 … 1.001 (f462), 1 from f463 (to 3 decimals), exact identity f471.
- On f450 the Incidents panel's third line (`Separate incident population`) dips 7.2 authored px into the caption strip. H-132 has no subtitle, so the lower-panel text is guarded on screen only (`strip: false`, logged).

## D6. H-132 layout: two panels, not four tiles **owner**
The capture shows `8 Verified Complete` in `Verified outcomes` (under `JOB-0117 · Partially Complete`) and `2 Escalated · 0 Approval Required · 1 Outcome Unknown` in `Exceptions`, each with its own glyph (check-circle, arrow/person, approval diamond, hatched square; hatch outside text), plus separate `Incidents` (`INC-0042 · Closed`) and `Release state` panels. The storyboard's four tiles are not drawn; owner accepted the capture.

## D7. Product wording (the capture is the evidence; the scene paints nothing over it)
- SC16: `AP-RULE-009 Variance threshold · Evidence`, `INC-0042 · Evidence`, `Close`; relationship labels `References`, `Guides`, `Associated incident`. The storyboard's TEXT line `Workflow · Rule · Agent · Incident` is the four node eyebrows, not one string.
- SC31: `Invoice approval threshold` / `AP-RULE-009 Before 2.00% → After 1.50%` / `effective Dec 1` (split), `1 playbook · PB-AP-RECON`, `1 agent · Supplier Invoice Reconciler`, `34 tests · SIM-AP-RECON-34`, each with `Needs Revalidation`; `Release blocked until Evaluation and Required approvals.`
- SC04: `Known fix from AP East: Vendor tax ID format`, `Published guidance`, `Guide Me`; after the press the HUD shows `Step 1 of 3` / `Check the vendor tax ID format` (decision 15 wording).
- SC32: `Action blocked until authorized`, `Requires Tier 3 approval - Daniel Okafor`, disabled `Submit`, `Request approval` (never pressed; no request sent).
- SC30: version cards `Playbook v1.0 · Approved for Guidance`, `Agent v0.1 · Candidate` … `Agent v1.1 · Repair` with their evaluation lines; `Compare v0.1 / v0.2`, `Compare v1.0 / v1.1`, `Restore previous approved version` (never pressed).
- SC33 panel titles `Verified outcomes`, `Exceptions`, `Incidents`, `Release state` (storyboard `Release`). No ROI or hours figure.
- SC34: `Audit & Export`, `Immutable change history`, `Export audit pack`, drawer `Authorized scope · 14 event records · Raw private media is not included.` with `Continue` / `Cancel` (not pressed).
- SC35: one toast (`INC-0042 Contained`); the list shows five rows incl. `Repair Ready` and `Release Status` (allowed after their triggers, SC35).
- SC36: exact matrix per inventory; `Observe by per-meeting opt-in` wraps over two lines; unsupported cells `— Unavailable`; `Other application marks · no capability asserted`.
Recommendation: keep as captured; any change is a product step.

## D8. Cyan (decision 3, KIT-04 D24)
Scene paints none (builder guard; QA 0 CSS cyan). Capture pixels (r<140, g>150, b>190):
- f150-209: browser-chrome tab icons, y32-98 (product chrome, HK-07 D11).
- f362-449: the Google Sheets / Zoom / Chrome brand marks in the matrix rows, x289-304 (nominative marks, not execution).
- 0 px on every other frame, including the selected graph edges (neutral ink).

## D9. Recorded pointer against the storyboard cursor (HK-05 D10, KIT-05c D10)
No pointer drawn (QA 0 pointer-like elements, 0 CSS cursors).

| Entry | Storyboard cursor | Recorded pointer |
|---|---|---|
| H-117 | selects Reconciler | hidden f0, travel f1-13, press `map-agent` (974,292) f14-16, hover to f59 |
| H-118 | holds on node | hover (974,292) to f59 |
| H-119 | moves along edge, 500 ms | travel f60-74, rest (844,247) on the rule edge f75-89 (no hover target) |
| H-120 | (850,300) → change detail | rest (850,300) f90, travel, hover `policy-diff` (760,227) f103-120 |
| H-121 | hovers impacted items | travel f121-135, hover `impact-agent` (540,429) f136-149 |
| H-122 | Jamal selects Guide Me | rest (1000,420) f150, press `guide-me` (1095,257) f165-167 |
| H-123 | hovers blocked action | rest (700,420) f180, hover (1020,466) f195-209; never pressed |
| H-124 | selects v0.1 vs v0.2 | rest (600,300) f210, press `Compare v0.1 / v0.2` (750,362) f224-226 |
| H-125 | to exception breakdown | rest (700,300) f240, hover `cc-exceptions` (1004,288) f256-269 |
| H-126 | hovers Export audit pack | rest (900,300) f270, press `audit-export` (1226,147) f285-287 (opens the drawer; nothing exported) |
| H-127 | opens notification center | rest (1000,200) f300, press bell (1200,28) f313-315 |
| H-128 | none | hidden f330-390 (under the collage f330-359) |
| H-129 | none | hidden to f390, travel f391-405 |
| H-130 | hovers NetSuite row | hover (340,279) f406-419 |
| H-131 / H-132 | none | hidden f420-479 |

Audit re-capture: cursor alpha fades in over six frames after appearing at f1 and f391, and fades out over six frames before hiding at f330 and f420. Visibility flags and press frames are unchanged; the export hotspot moved from (1148,136) to (1226,147), inset at the button's lower right.

- H-126: the storyboard says "hovers Export audit pack, no download"; the capture presses it to open the export drawer (SC34 drawer, `audit-drawer` f285). No confirm or export follows. Recommendation: accept (the drawer is the H-126 beat).
- H-127: the storyboard says "opens notification center"; the capture cuts to it at f300, then presses the bell at f313 (the toast clears at f330). Recommendation: accept.
- Builder: presses only at the five allowed frames on their anchors; `approval-requested`, `version-restore-dialog`, `audit-confirm`, `audit-complete` never visible.

## D10. Timing and quantization (HK-03 D8)
Scene-local = absolute − 142.
- Camera: 600 ms = 18 f (pan f30-48, return f72-90); 700 ms = 21 f (settle f450-471); drift 600 ms = 18 f (f333-351, 0.1 s into H-128 per the kit timing).
- Screen changes on the 0.5 s grid: every hard cut (f90, f150, f180, f210, f240, f270, f300, f330, f360, f450) and f165 (147.5), f285 (151.5), f420 (156.0).
- Off the grid: f14 (142.467), f66 (144.2), f120 (146.0 on), f224 (149.467), f306 (152.2), f313 (152.433), f406 (155.533). AUD-01 must not snap them.
- AUD-01 candidates on recorded frames: tick-click f14; whoosh-short 143.0 (pan); pop-card f66 (144.2); slide-snap f90; pop-card f120; tick-click f165; low-thud-contain f180 (storyboard 148.2); tick-click f224; pop-card f240; paper-slide f285; pop-card f306; paper-slide 153.1 (collage); pop-card f360; whoosh-short f420; slide-snap f450 (157.1 per storyboard).
- Reading holds are storyboard-limited (1 s entries; `line_unread` class): e.g. `Reviewed evidence` 1.0 s, the HUD copy f155-164 (0.33 s before Guide Me changes it), `Requires Tier 3 approval - Daniel Okafor` 1.0 s.

## D11. Caption strip [128,630,1024,58]
No caption host or cue (HK-00 D2). Guarded clear of the strip on every frame: relied anchors and MEASURED text (detail-card text, scrolled rows). Content in the strip: the `map-detail` card's bottom border (to y652; its text ends y603), the notification filters panel border (to y672), panel borders of SC31 / SC33 / SC36, and on f450 only (1.05 cut) the Incidents third line (D5). H-126-H-132 carry no subtitle.

## D12. Seams
- In (142.0): hard cut (H-117). HK-12 f419 (light SC29) vs clip f0 (Operations Map): decoded mean |diff| 8.11; stills 141.967 vs 142.0 8.1. Clip f0 wide at [0,0,1280,720], pointer hidden, no incoming transition.
- Out (158.0): H-133 TRANSITION is "hard cut"; KIT-05f D7/D8 need no crossing. Last frame 157.967 is f479 at the identity pose (settle ended f471); no outgoing transition. 157.967 vs 158.0 (HK-14 placeholder) 10.9.

## D13. Snapshot sampling
80 stills: 2 outside (141.967 HK-12, 158.0 placeholder); 72 match their posed clip frame (mean |diff| 1.9-3.1, the still-vs-decode noise floor); 157.35 sits between frames (f460.5) mid-settle (6.5) and 157.5 (f465) carries a sub-pixel pose estimate (4.0); 4 are the collage (checked by eye: both frames, both cards, drift 0 / ±20 px). QA runtime seeks 84/84 within ±0.02 s.

## Audit re-capture (2026-11-25)
- CAP-09 pins changed from `fc8a66a2…` / `6f551163…` to `784285f3…` / `7402e916…`. Sidecar comparison found no frame or visibility changes; `restore-previous` moved from [1016,480,224,48] to [280,344,300,36] on f210-239. The restore hint is [280,396,336,72].
- Export button retains anchor [1040,112,216,48]; its icon is inline and the recorded pointer moves to (1226,147). Map edge labels have knockouts; NetSuite and HubSpot host pages remain light. Existing camera poses, beat frames and measured boxes still pass unchanged.
- Decoded frames f18, 155, 195, 225, 284, 285, 325, 394 and 416 were reviewed. Lint: 0 errors, 22 warnings, including the existing HK-13 size warning. Preview QA: 0 forward/reverse/random mismatches; 84/84 media seeks pass. D2, D8, D12 and D13 measurements above describe the earlier capture, not the new bytes.

## D14. Not built here
No VO captions, SFX, music or render. `lk-l11-breadth` was regenerated but not re-captured; its next capture shows the detail card with the selection f45-49, the octagon on INC-0042, the change card f60-72, statuses and boundary tests f90-94, the info glyph on the tax banner, the stop glyph f180-184, panels settling f240-251, the approval glyph on `Approval Required`, rows assembling f390-407 (strip f404); it does not scroll. Re-run its audit after that capture.

## D15. Process
- `history begin --who opus --label "HK-13"` first (only HK-12 docs and snapshots changed outside the app). SO-O1 skills read; `events` sent for all six.
- Registers: HK-08, HK-11, HK-12 read in full; HK-00, HK-02-HK-07, HK-09, HK-10, the KIT registers and the stage-kit README via one read-only digest.
- Registry not searched: the only stage element is the kit's own memory collage (KIT-05d).
- Re-capture delegated to one task agent (one pass). Frames decoded to /tmp for measurement. Preview answered 200; QA ran in it.

## Owner decisions
- **owner (2026-11-24, during HK-13): re-capture CAP-09 (D1, D2)** with the product drawing every missing motion and replacing the decision-9 triangles; H-131's 80 px shift is product scroll.
- **owner (2026-11-24, during HK-13): H-128 kit collage over f330-359 with the accepted stand-in textures (D3).**
- **owner (2026-11-24, during HK-13): H-118 pan 90 px and return wide before f90 (D4); H-132 cut to 1.05 + expo.out settle outside camera.js (D5); keep the captured two-panel summary (D6).**
- **owner (2026-11-24, recommendations accepted):** D7 product wording as captured; D9 the H-126 export press (opens the drawer only, nothing exported) and the H-127 bell press after the f300 cut; D10 storyboard-limited holds; D11 strip contents incl. the f450 dip of the Incidents third line; D13 snapshot sampling.
- **Still open (not a blocker):** none for HK-13. `lk-l11-breadth` will change on its next capture (D14); re-run its audit then.
- **Applied without re-asking:** HK-12 D10 / KIT-05f D7-D8 (hard cut in, no transition out); HK-05 D10 / KIT-05c D10 (recorded pointer only); KIT-01 D1 / D10 and KIT-05d D2 (stand-ins, both slots, collage geometry); KIT-02 D6-D9 (camera.js, landing-frame rects, no clamp, inlined sidecar); HK-07 D11 / KIT-04 D24 / decision 3 (no scene cyan); HK-08 D3 … HK-12 (wide where unspecified); decisions 8, 9, 15, 16; HK-00 D2 / D5, HK-03 D8.

## Notes for future agents
- **Rebuild:** `node work/build-hk13.mjs` from `demo/video/hackathon/`, then lint and check, then evaluate `work/qa-hk13.js` in the preview page. Expect 0 mismatches, inventory world / grid / clip / h128, pan.ok, notWide 0, settle.ok, 84/84 media seeks. Never hand-edit `compositions/hk-h4h-breadth.html`.
- **Pins:** the builder pins the CAP-09 sha256 values; a new capture fails on purpose. Re-run the frame analysis, the `F_` table (cuts, cyan, MEASURED, pointer), the BEATS and the camera guards, then update the pins.
- **Prototype:** the re-sequence lives in `clip-specs-breadth.ts` `HK_H4H` and `breadth-timelines.test.tsx`; `author-product-clips.ts` + `capture.ts --cut hackathon --clip hk-h4h-breadth` reproduces the bytes; audit must stay 17/17 (full harvest for CONT-1).
- **HK-14 (H-133):** starts at 158.0 on its own stage card, hard cut. HK-13 ends on f479 (Command Center, wide, no pointer) with no outgoing transition.
- **VO-03 / VO-04:** H-117-H-125 voiced, H-126-H-132 silent. Never caption the blocked discount as requested or approved, the export as completed, rollback as undoing past work, the stand-in textures as screenshots or evidence, or the matrix as permission.
- **Accepted deviations a future change must keep (owner):** the CAP-09 re-sequence (D2), the stand-in collage over f330-359 (D3), the H-118 pan/return (D4), the H-132 cut + settle (D5), the two-panel summary (D6). Changing any reopens it with the owner.
- When real user screenshots arrive (PRE-04), replace the files in `assets/kit/textures/` in place (same aspect), update `slots.json` and sync; `kitMemBuild` re-validates. Never render the slot labels.

## D16. Owner-approved agent-run recut (2026-11-30)
The five-second agent-run insert adds one second overall: film length 181 seconds. Cut H-126 audit, H-127 notifications, H-128 memory collage and H-131 consent and gaps. HK-13 now occupies film 147–159, with hard cuts from CAP-09 source f269 to f360 and from f419 to f450. The scene no longer uses STG-13 or memory-slot textures. Earlier entries describe the original edit and are historical where they conflict with this decision.
