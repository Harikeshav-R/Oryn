# HK-11 deviation register (2026-11-23)

For HK-12 (H-103 incoming), VO-03 / VO-04, AUD-01, HK-assemble, the LK steps that re-capture `lk-l9-run`, and anyone re-running `work/build-hk11.mjs`. This register lists everything that differs from the HK-11 prompt, the storyboard (H-092-H-102) or the inventory (SC21-SC25, DAT-02, decisions 1, 2, 9, 10 and 11). Earlier owner decisions are cited, not asked again. Owner decisions taken on this register (2026-11-23: D1 and the D6 seam-in during the step; D3-D6 afterwards, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. The first CAP-07 capture lacked H-094's readback and ring and H-100's ordering; stopped and re-captured **owner**
The stop rule fired on the decoded capture (old sha256 92fc987d…; `work/hk11-snaps/cap07-h094-readback.png`, `cap07-h100-swap.png`):
- H-094: INV-48210 turned `Verified Complete` at f50 with only a check. There was no independent readback evidence and no Oryn ring. KIT-04 D24 forbids `kitVerifiedRingClose` with an event the screen does not show.
- H-100: the readback line and the 8/2/0/1 swap began on the same frame (f250). The storyboard asks for readback at 150 ms, verified at 300 ms, then the swap at 450 ms.
- Minor: Start job was pressed at f34 (inside H-093); the escalations were 2 f apart (storyboard 150 ms); the product showed `Awaiting verification` on the press frame (storyboard `Pending verification` at 750 ms); the Kestrel PDF only faded in over 3 f (storyboard paper slide 400 ms).

The owner chose re-capture for everything, with the product drawing the ring itself (no stage mark over the capture).

## D2. CAP-07 re-capture: what changed in the prototype **owner**
`demo/oryn-prototype/` (spec `src/product/clip-specs-job-hackathon.ts` `HK_H4F`):
- **H-092:** Start job travels from f12 (11 f, the kit's minimum travel) and is pressed at f23 (117.767); the cut to SC22 is at f30 (118.0, on the grid) instead of f35.
- **H-094:** a `case-readback` strip [264,580,440,40] reads `Independent NetSuite readback · INV-48210` / `$6,240.00 · PO-1031 · Verified Complete`. Beside it is an ink Oryn open-ring `verified-mark` [274,588,24,24] in the wordmark's geometry. Both appear at f50. The ring is open f50-59, closes f60-72 (400 ms; 119.0 = the H-094 ring-close cue) and stays closed on every later table frame.
- **H-095:** INV-48215 at f96, INV-48218 at f101 (150 ms = 5 f).
- **H-099:** the Approve button scales to .97 on f225-227. The decided state and `Pending verification` appear at f232 (750 ms = 7 f after the press, quantized from 22.5 f / 30). The shared `APPROVAL_PENDING_VERIFICATION` now reads `Pending verification` (launch L-117 reads "Approved · verification pending", so it does not need `Awaiting verification`).
- **H-100:** f240-244 shows only the pending state (7/2/1/1). The readback line appears at f245 (150 ms), its check (`summary-readback-check`) at f249 (300 ms; 9 f quantized to the frame after the 150 ms step). The snapshot swaps by opacity f254-259 (450 ms start, 150 ms = 5 f) to 8/2/0/1, with no count-up.
- **H-102:** the Kestrel sheet translates 16 px and fades in f300-311 (400 ms = 12 f) and is settled at f312. The anchored printed rows fade in at their rest position.
- Supporting changes: `contract.ts` (optional `firstApplied`), `job-layout.ts`, `JobScreen.tsx`, `JobDrawers.tsx`, `job.ts` (`presentedDecision`), `JobSummaryScreen.tsx`, `apps/InvoiceDocument.tsx`, `data/approval.ts`, comments in `NetSuiteView.tsx` / `approval-drawer.tsx`, tests (`job-hackathon-timeline`, `job-summary`, `job-screens`, `job-drawers`, `apps/erp`, `bob13-job-audit`), regenerated `film/hackathon/hk-h4f-job.timeline.json` and `film/launch/lk-l9-run.timeline.json`, README.
- Approve anchor: the capture rejects an anchor whose box drifts more than 1 px. On f225-227 the `approve` anchor is an empty marker on the resting box while the visible button is drawn scaled.

Verification: typecheck pass and 130/130 in the four job test files (re-run in this step). Reported by the re-capture agent, not re-run here: full `bun test` 1271/1271, eslint, author-product-clips with no problems, BOB-13 audit 17/17, two identical captures. New sha256: mp4 `4c9307c8…`, sidecar `799a3c92…`. ffprobe: 2560x1440, 30/1, 330 frames, no audio.

## D3. Frame 0 is not bit-identical to the old capture after encoding **owner**
The rendered f0 RGBA is byte-identical between old and new code (`648c8e97…`). The decoded mp4 f0 differs: PSNR 67.1 dB, 7,662 px, max 46/255 on text edges. The cause is x264 look-ahead: the new content from f12 changes f0's quantization. No scene mounts hk-h4f-job f0 as a still (HK-10 ends on its own f239 by hard cut), and the seam diff 116.967 -> 117.0 is still 2.6 levels (the owner-kept `Proposed` -> `Fixed` rows). Exact identity would need an encoder setting change in `scripts/capture-core.ts` for every clip.
**owner** Recommendation accepted: accept; do not change the encoder.

## D4. Product wording and glyphs (the capture is the evidence; the scene paints nothing) **owner**
- Glyphs are distinct: Verified Complete green check in a circle; Escalated orange arrow/person (decision 9, no triangle anywhere); Approval Required orange diamond; Outcome Unknown hatched square plus a separate hatched panel; Running teal running glyph.
- Strings beyond or differing from the storyboard:
  - the queue header reads `JOB-0117 · Supplier Invoice Reconciler v1.0 · AP East · 11 invoices` across the row; the storyboard writes `JOB-0117 · 11 invoices` as one string, while SC22 shows `JOB-0117 · 11 invoices`;
  - SC22's header chip reads `Queued` from f30 until the first verified case at f50 while INV-48210 is `Running`, then `Running`;
  - SC24 shows `Outcome Unknown` / `ERP submit timed out` / `Held` / `Reconciliation required` / `Not resubmitted` as separate lines and chips, not the storyboard's one-line strings;
  - decision 11's "Resubmission unavailable" reads `Resubmit unavailable`; `Held — check outcome before further action`, `Do not resubmit until reconciled`, `Investigate` (hovered only) are present, and there is no retry control;
  - SC23's header reads `Approved by Daniel Okafor · awaiting independent verification` next to the `Pending verification` card;
  - SC25 lines `No approval decision recorded · INV-48219 remains Approval Required`, `Before approval` / `After approval and verification` with `Current snapshot`.
- The three demo specimens `app/Composites.tsx`, `components/domain/job-progress.tsx` and `rollout-cohort.tsx` still say "Awaiting verification" (not filmed).
**owner** Recommendation accepted: keep as captured; any wording change is a product step, never a stage overlay.

## D5. Camera: full frame throughout; no kit helper copied **owner**
The prompt's KIT INPUTS ask for `camera.js`, `identity.html`, `kitCameraToAnchor` and possibly `kitVerifiedRingClose`. The storyboard names no camera for H-092-H-102 ("Unless specified, the camera is 1.0 scale"), as in HK-08 D3 / HK-09 D5 / HK-10 D5 (owner). The ring closure is the product's own (D2), so calling `kitVerifiedRingClose` would duplicate it (prompt: "never duplicate closure"; KIT-04 D24). No helper is copied (no dead helpers), and the timeline is registered empty. Every recorded press and hover is outside the strip at the full frame. The Approve press / hover and the Investigate hover tip at (1120,688) sit on the strip's bottom edge and are just outside the half-open strip (guarded). The prompt's landing check has nothing to test.
**owner** Recommendation accepted: full frame f0-329, no `camera.js` / `identity.html` copy, no `kitCameraToAnchor` or `kitVerifiedRingClose`; the prompt's KIT INPUTS step 0 is overridden by the storyboard and by the product-owned ring.

## D6. Seams **owner**
- In (117.0): hard cut (H-092 TRANSITION). Clip f0 is wide at [0,0,1280,720]. The `Proposed` -> `Selection fixed` change stays (owner, this step, and HK-10 D4).
- Out (128.0): H-103's TRANSITION is "continuous", not a crossing. HK-11 ends on f329 (Gmail, Kestrel fee outlined) with no outgoing transition. HK-12 starts on its own clip and owns the H-103 1 -> 1.12 push and the H-104 wipe (129.0-129.4). HK-12 must measure 127.967 vs 128.0: both clips show the Kestrel invoice in Gmail, so a large diff there means a capture mismatch.
**owner** Recommendation accepted: hard cut in at 117.0, no outgoing transition at 128.0; HK-12 owns H-103 / H-104.

## D7. Cyan (decision 3, KIT-04 D24)
The scene paints none (builder guard; QA: 0 CSS cyan). Capture pixels (r<140, g>150, b>190):
- **f23-119 (117.767-121.0):** 1-8 px a frame, the product's teal running glyphs (≈ rgb(8,127,148) core, with anti-aliased edge pixels in range). The glyphs rotate, so a few frames have 0 px (f27, f54, f64, f71, f81, f98, f108, f118). This is exactly the sidecar's running interval, from the Start press to the f120 stop.
- **f300-329:** 218 px in the Gmail browser chrome (tab icons, profile dot), y32-71: product chrome, not execution (HK-07 D11).
- Every other frame: 0 px, including the summary (cyan off at f120, H-096) and both drawers.

## D8. Recorded pointer against the storyboard cursor (HK-05 D10, KIT-05c D10)
No pointer is drawn (QA: 0 pointer-like elements, 0 CSS cursors).

| Entry | Storyboard cursor | Recorded pointer |
|---|---|---|
| H-092 | (1010,595) -> Start Job, click | from (1190,606); press Confirm job scope (1110,170) f11; press Start job (788,520) f23 |
| H-093 | follows first row | hover (740,236) on INV-48210 f50-89 |
| H-094 | hovers first verified case | same hover |
| H-095 | (740,390) -> exception rows | hover (740,396) on INV-48215 f105-119 |
| H-096 | hovers summary | hover (876,240) approval card f135-149 |
| H-097 | clicks unknown case | press (1124,240) on the unknown card f161 |
| H-098 | (980,250) -> approval case | press (740,524) on INV-48219 f193 |
| H-099 | to Approve, press | press (1120,688) f225, hover to f239 |
| H-100 | none | hidden f240-269 |
| H-101 | hovers Reconcile, no submit | rest (900,540) f270, hover Investigate (1120,688) f286, back to evidence (900,540) f298 |
| H-102 | (750,380) -> fee line | rest (750,380) f300, hover the handling fee (1000,466) f316-329 |

BOB-09 owner (1) holds: Deploy only opened SC21 (HK-10); the job starts from `Start job` at f23. There is no `Reconcile` control; `Investigate` is the product's investigation action (decision 11).

## D9. Timing and quantization (HK-03 D8)
Scene-local time = absolute − 117.
- Quantized product motion: 400 ms ring = 12 f; 70 ms verified stagger = 2 f; 150 ms escalation gap = 5 f; 90 ms press scale = 3 f; 750 ms pending = 7 f (22.5 f -> f232, the frame after the release); 150 / 300 / 450 ms readback, check and swap = f245 / f249 / f254; 150 ms swap = 5 f; 400 ms paper slide = 12 f.
- The storyboard's 70 ms stagger "seven checks draw" is the product's f50 + f62-72 resolution: the first case resolves 12 f before the other six (the readback first).
- Screen changes:
  - on the 0.5 s grid: f30 (118.0), f60 (119.0), f120 (121.0), f180 (123.0), f240 (125.0), f270 (126.0), f300 (127.0);
  - off the grid: the presses f11 (117.367), f23 (117.767), f161 (122.367), f193 (123.433), f225 (124.5, on the grid) and the state changes f50, f96, f101, f232, f245, f249, f254. AUD-01 must not snap them.
- AUD-01 candidates on recorded frames: tick-click f23 (117.767); arc-hum f23-119; ring-close f60 (119.0) and stamp-verify f65 (119.167); pop-card f96 / f101; arc-hum fade f120; tick-click f161; pop-card f193; chime-approve f232 (storyboard 700 ms ≈ f231); stamp-verify f249 (125.3); low-thud-contain f273; paper-slide f300.

## D10. Reading holds (storyboard-limited windows; capture text is the evidence)
| Text | On screen | Hold |
|---|---|---|
| `JOB-0117 · Supplier Invoice Reconciler v1.0 · AP East · 11 invoices` | 117.0-117.367, then under the dialog to 117.767; SC22 header 118.0-121.0 | 3.4 s total |
| INV-48210 $6,240.00 PO-1031 | 118.0-121.0 | 3.0 s |
| readback line + ring | 118.667-121.0 (and dimmed under drawers) | 2.3 s |
| two escalations | 120.2 / 120.367-121.0 | 0.63-0.8 s |
| 7/2/1/1 + Partially Complete | 121.0-122.367 | 1.37 s |
| INV-48220 Outcome Unknown · ERP submit timed out · Held | 122.367-123.0 (drawer settled ~122.5) | 0.5 s; again 126.0-127.0 |
| INV-48219 diff, $440.00 / 2.45%, Daniel Okafor · Tier 3 | 123.433-125.0 | 1.57 s |
| `Pending verification` | 124.733-125.0, then SC25 line 125.0-125.167 | 0.43 s |
| 8/2/0/1 | 125.633-126.0 | 0.37 s |
| Kestrel `$38.50` | 127.4-128.0 (continues in HK-12) | 0.6 s |

Several are below the 0.3 s-a-word rule; the 1 s storyboard entries set the limit (KIT-01 D19, `line_unread` expected).

## D11. Caption strip [128,630,1024,58]
There is no caption host or cue (HK-00 D2). The guards keep the relied anchors and the measured `Pending verification` ink box (y595-623) clear of the strip on every hold frame. Content that sits in the strip:
- the drawer footers (Approve / Reject / Request Changes / Close, Investigate / Close, y668-708);
- the SC23 readback card's bottom border (y632).

A future subtitle on H-098-H-101 would cover the footer buttons, not storyboard strings. The recorded Approve press sits on the strip's lower edge (D5).

## D12. Not built here
No VO captions, SFX, music or render. `lk-l9-run` was not re-captured. On its next capture it will show:
- the readback strip and ring from f33 (ring closing f43-55);
- the Approve scale f255-257 and the decided state at f262, `Pending verification`;
- the sheet slide at f480-491;
- its readback lands while SC23 is open, so the staged swap does not show there.

Work-app clips that open an attachment would show the same slide.

## D13. Process
- `history begin --who opus --label "HK-11"` ran first (only HK-10 docs changed outside the app). SO-O1 skills were read and `events` sent.
- Registers: HK-08-HK-10 read in full; HK-00, HK-02-HK-07, the KIT registers and the stage-kit README via two read-only digests.
- No registry search (no new named visual).
- Frames were extracted to /tmp for measurement and deleted afterwards. The preview answered (QA ran in it).

## D14. Audit re-capture (2026-11-25)
- Current clip sha256 `ec10fe8a7c2415dd804314c8660f6e584dca95fa9ee9b86fb86e78ae54d1e965`; sidecar `2216c2695fc860e5a1446efc30b32c1ac224d6d5064c2c7b2c68c91b40d28de6`. Earlier hashes and measurements above describe the prior capture.
- Start job press moves f23 → f27 (117.9) to provide dwell after the f11 scope press. Dialog visible f11-26; underlying queue anchor is hidden during modal occlusion. Table cut remains f30. First cyan pixels appear f29; the flickering running glyph interval has zero pixels at f54, f71, f81, f98, f108 and f118.
- The H-100 counts switch at f254 without the earlier f254-255 opacity dip; readback f245 and check f249 remain unchanged. No camera or storyboard beat changes.
- `open-summary` is hidden under drawers when occluded. Cursor visibility flags still hide f240-269, while pixels fade over six frames before hiding and after showing. Clicks retain their recorded dwell.
- Lint: 0 errors, 22 warnings elsewhere. Preview seek determinism: 0 mismatches and 0 animated elements. Media seek QA was blocked by headless Chromium's format error; separate Chrome evaluation closed its target. Decoded frames were inspected directly.

## Owner decisions
- **owner (2026-11-23, during HK-11): stop and re-capture (D1)**, with the product drawing the first-case readback and its own Oryn ring closure, the H-100 readback before the swap, and all four minor beats (Start inside H-092, 150 ms escalations, `Pending verification` at 750 ms, 400 ms paper slide).
- **owner (2026-11-23, during HK-11): keep the 117.0 seam (D6)**, with `Proposed` rows on HK-10 f239 and `Selection fixed` on hk-h4f-job f0.
- **owner (2026-11-23, recommendations accepted): D3** the f0 encoder noise stays (no encoder change). **D4** the product wording and glyphs stay as captured (`Resubmit unavailable`, `Queued` chip f30-49, split SC24 status lines, `Approved by Daniel Okafor · awaiting independent verification`). **D5** full frame throughout with no camera, transition or kit helper; the ring closure is the product's. **D6** no outgoing transition; HK-12 owns the H-103 push and the H-104 wipe.
- **Still open (not a blocker):** none for HK-11. Three unfilmed specimens (`app/Composites.tsx`, `components/domain/job-progress.tsx`, `rollout-cohort.tsx`) still say "Awaiting verification"; align them in a later product step if wanted.
- **Applied without re-asking:**
  - HK-10 D4 / D5, HK-08 D3 / HK-09 D5 (wide where unspecified);
  - KIT-05f D7 / D8 (outgoing owns crossings);
  - HK-05 D10 / KIT-05c D10 (recorded pointer only);
  - KIT-04 D24 / D7 and decisions 2 / 3 (no duplicate closure, no cyan);
  - decisions 1, 9, 10, 11;
  - HK-00 D2 / D5 / D7, HK-03 D8.

## Notes for future agents
- Rebuild by running `node work/build-hk11.mjs` from `demo/video/hackathon/`. Then run lint and check, and evaluate `work/qa-hk11.js` in the preview page. Expect 0 mismatches, inventory world / grid / clip, notWide 0 and 68/68 media seeks ok. Never hand-edit `compositions/hk-h4f-job.html`.
- The builder pins the CAP-07 sha256 values, so a new capture fails it on purpose. Re-run the frame analysis, the `F` frame table, the BEATS, the `MEASURED` box and the cyan scan, then update the pins.
- The re-sequence lives in the prototype (`clip-specs-job-hackathon.ts` `HK_H4F`, `job-hackathon-timeline.test.tsx`). `author-product-clips.ts` plus `capture.ts --cut hackathon --clip hk-h4f-job` reproduces the same bytes; the BOB-13 audit must stay 17/17.
- The ring closure is the product's. Never call `kitVerifiedRingClose` over this capture: it would draw a second ring.
- HK-12 (H-103) starts at 128.0 on its own clip frame 0. Expect Gmail with Kestrel INV-48231 like f329, and measure 127.967 vs 128.0. HK-12 owns the H-103 push and the H-104 wipe (129.0-129.4); HK-11 adds no outgoing transition.
- VO-03 / VO-04: H-092-H-102 are all voiced. Never caption approval as verification, the job as fully complete, or the unknown as failed or retried; the product's own lines say so.
- `lk-l9-run`'s next capture changes as listed in D12; re-run its audit after it.
- Accepted deviations a future change must keep (owner, 2026-11-23): the CAP-07 re-sequence (D2), including Start at f23, the f30 table cut, the INV-48210 readback strip and the product's ring (open f50-59, closing f60-72, closed after), escalations f96 / f101, the Approve scale f225-227 and `Pending verification` at f232, readback f245 / check f249 / swap f254-259, and the f300-311 paper slide; the f0 encoder noise (D3); the product wording (D4); full frame with no camera or kit helper (D5); hard cut in, no transition out (D6). Changing any reopens it with the owner.
- `APPROVAL_PENDING_VERIFICATION` is shared by both cuts and now reads `Pending verification`. Do not change it back to `Awaiting verification` (inventory SC23 / GAP-SC-H-approve wording) without the owner: the storyboard H-099 / H-100 wording won.
- HK-12 prompt conflicts to expect: (1) its KIT INPUTS name `camera.js` / `identity.html` and `kitVerifiedRingClose` "only if a separate mark is needed": first check whether `hk-h4g-heal` shows its own ring / 3/3 evidence (as CAP-07 now does for the first case); never duplicate. (2) H-103's MOTION "camera pushes 1→1.12 over 600ms" is a real storyboard camera move (unlike HK-08-HK-11), so camera.js is justified there if the capture does not already push. (3) The wipe is inside the capture at 129.0-129.4; never add one. (4) `GAP-STG-H-kestrel-po` asks for a stage PO card beside the PDF on hk-h4g-heal f0-29: that is a stage element, not a product beat; read the GAP and the BOB-12 owner line in ROADMAP before drawing anything.
