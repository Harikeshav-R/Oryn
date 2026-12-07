# HK-12 deviation register (2026-11-24)

For HK-13 (H-117 incoming), VO-03 / VO-04, AUD-01, HK-assemble, the LK steps that re-capture `lk-l10-heal`, and anyone re-running `work/build-hk12.mjs`. This register lists everything that differs from the HK-12 prompt, the storyboard (H-103-H-116) or the inventory (SC26-SC29, FX-01, DAT-07, GAP-STG-H-kestrel-po, decisions 2, 8 and 12). Earlier owner decisions are cited, not asked again. Owner decisions taken during the step (2026-11-23/24: D1-D4) and afterwards (2026-11-24: D5-D7 and D10-D12, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D15. Audit re-capture (2026-11-25)
The current capture supersedes frame-specific observations in D2, D8-D12 and the future-agent instructions below where they conflict. SHA-256: MP4 `c2a61b77c9e98fccfb69d12f95db41dbd398950d15d93bb52115def9be716b39`, sidecar `717bb937641f1df862b35649682f0e57fdd12cd95a583b6b056ad76950a741bc`.

- Save press f207→211; repair cut f210→216; scope validation f224→227 and badge f227-231. Expand press f401→397; Close remains f413, and the closure settles f417-419 as accepted.
- NetSuite manual completion is light; Oryn and SC29 stay dark, including the f330 cut and f345 approval. The former light flash is gone.
- Pointer alpha fades across six frames before hides f30 and f300 and after shows f60 and f330; sidecar visibility is unchanged. Presses dwell before movement.
- Run regression moved to `[784,576,160,40]` and Request release to `[1016,576,200,40]`, inside the repair card and above the caption strip. Closed-incident glyph is inline.
- Decoded contact sheet `work/hk12-snaps/recapture-contact.png`; builder and preview QA passed. Camera and closure storyboard intent remain unchanged.

## D1. The first CAP-08 capture lacked eleven storyboard beats; stopped and re-captured **owner**
The stop rule fired on the decoded capture (old sha256 ab5db721… mp4). Evidence: `work/hk12-snaps/cap08-h103-po-card.png`, `cap08-motion-beats.png` and `cap08-release-close.png`.
- **H-103:** no PO-1051 comparison card (GAP-STG-H-kestrel-po).
- **Missing 150 ms / 300 ms motions:** each was an instant change.
  - H-106: the expected/actual panes did not slide; they were lines in one box from f30.
  - H-107: no drawer entry; the capture hard-cut to the page.
  - H-108: no question reveal.
  - H-109: no evidence chip.
  - H-110: no badge resolve.
  - H-111: no diff slide.
  - H-114: no cohort rise.
  - H-116: no status change after the owner action.
- **H-112:** the run bar was grey. The only cyan was a ~10 px running glyph.
- **Decision 2:** no Oryn ring at 3/3.

The owner chose a re-capture with the product drawing every beat (the HK-09/10/11 precedent). The PO comparison is a product card, not a stage `.kit-card`. The ring is the product's (the CAP-07 pattern), not `kitVerifiedRingClose`.

## D2. CAP-08 re-capture: what changed in the prototype **owner**
The re-capture agent changed these in `demo/oryn-prototype/`:
- `src/product/clip-specs-heal.ts` (`HK_H4G`).
- New `src/product/VerifiedMark.tsx`. The CAP-07 ring moved out of `JobScreen.tsx` unchanged, and both screens now share it.
- `src/state/{types,initial,rules}.ts`: a presentation action `SET_LINKED_PO { shown }` with a `ui.app.linkedPo` flag. Opening a message or bill resets the flag, and so does closing the message or attachment.
- `GmailView.tsx`, `gmail-layout.ts`, `IncidentScreen.tsx`, `TeachScreen.tsx`, `teach-layout.ts`, `RepairScreen.tsx`, `ReleaseScreen.tsx`, `release-layout.ts`.
- `src/film/geometry.ts` `fadeAt`: an outline or hover change landing on clip frame 0 is already settled (D3).
- Tests: `heal-timelines.test.tsx`, `release-screens.test.tsx`, `repair-screens.test.tsx`, `apps/gmail.test.tsx`.
- Regenerated `film/hackathon/hk-h4g-heal.timeline.json` and `film/launch/lk-l10-heal.timeline.json`.
- The README clip table and the ROADMAP CAP-08 checklist line.

The beats as captured (150 ms = f+0..4 from the landing, settled on f+4):

| Beat | Frames | What the product draws |
|---|---|---|
| PO card | f3-7 | `Linked purchase order` / `PO-1051` / `$4,175.00`, anchor `po-card` [500,348,200,72]; absent f0-2 (CONT-1) |
| Columns | f90-94 | expected/actual slide in |
| Drawer | f135-139 | drawer enters |
| Question | f150-158 | left-to-right reveal with `Yes` |
| Chip | f195-199 | `rule-evidence-chip` [270,372,336,32] |
| Badge | f224-228 | `✓ Scope validated`; the callout gains an outlined info glyph |
| Diff | f253-257 | rows slide 16 px |
| Cyan bar | f282-299 | arc cyan, linear 24 px a frame, 784-1216 x 409-417 |
| Cohort rise | f345-349 | 6 px rise, text fading at rest |
| Ring | from f345 | `cohort-verified-mark` [1000,173,24,24] beside `First N/3 Verified Complete`; open, closing f372-383 (400 ms), closed f383-419 |
| Expand | f401 | press re-timed from f403; status f401-405 |
| Close | f413 | press re-timed from f417; closure f413-417, settled f417-419 |

Verification (reported by the re-capture agent, not re-run here):
- `bun test` 1280/1280, typecheck and eslint clean.
- author-product-clips reports no problems.
- Two captures gave identical bytes: mp4 `dd7e3972…`, json `5dcee657…`.
- ffprobe: 2560x1440, 30/1, 420 frames, no audio.
- The full 18-timeline harvest audit is 17/17 PASS, including CONT-1.
- The re-capture agent looked at all 30 decoded beat frames; I checked them again on the frames (`sheet-*.png`, zoom crops).

## D3. The 128.0 seam: re-captured so f0 equals HK-11's last frame **owner**
In the first capture (and the first re-capture), `hk-h4g-heal` f0 dropped both the fee outline and the recorded pointer that HK-11 f329 shows. The outline then faded in over f1-3, and the pointer reappeared at (750,380) and travelled back to the fee (hover from f16). Evidence: `work/hk12-snaps/cap08-seam-128.png`. H-103's CURSOR line is "hovers fee".

The owner chose a fix. The spec now starts the pointer hovering the fee at (1000,466) with no travel. `fadeAt` treats a frame-0 outline as settled.

Measured after the fix:
- Decoded hk-h4f-job f329 vs hk-h4g-heal f0: mean |diff| 0.048, 31 px > 16 levels, all encoder noise on text edges.
- Snapshot stills 127.967 vs 128.0: mean 0.037.
- Only f0-9 differ from the pre-fix re-capture.

## D4. H-103 camera: push onto `document-page`, pull-back through the f30 cut **owner**
H-103's MOTION "camera pushes 1→1.12 over 600ms" is a real storyboard move. The capture does not push, so camera.js is copied for H-103 only (prompt conflict (a)). Every other entry is full frame (HK-08 D3 … HK-11 D5).

- **Owner choice:** centre on `document-page` [780,188,440,420], not `invoice-total` (which would add 157 px of grid at the bottom). Every H-103 anchor is centred at x=1000, and there is no clamp. At the 1.12 peak the view shows 291 world px of dot grid right of the clip: 326 authored view px, 25% of the frame width.
- **Timing:**
  - Push f1-19 (128.033-128.633). It starts one frame in, because only the wide hold sits at exactly 0.
  - Hold f19-21.
  - Pull-back to `KIT_CAMERA_FULL` f21-39 (128.7-129.3), power2.inOut.
  - Two 18-frame moves do not fit in H-103's 30 frames. The pull-back's midpoint (scale 1.06, pose (-240,-42.88)) is the f30 product cut where the in-capture wipe starts (HK-06 D6).
  - Wide f39-419.
- **Consequences:**
  - The wipe's first frame (f30) has its leading edge off screen (view x −128). It is visible from f31 (view x 52) and runs left to right on screen.
  - On f30-33 the SC26 case rows sit up to 7 authored px left of the action-safe box while the camera is moving. The guard enforces action-safe on the pushed hold and on every H-103 relied anchor; in-flight frames only need to be on screen and out of the strip.
- **Guards at the push peak:**
  - The H-103 strings and the PO card are inside action-safe: card view x 80-304, total bottom y 559.
  - The fee hover is at view (640,479), and f29's hover sits at view (766,447).
- **QA:** both landings are centred exactly at (640,360) on f19 and f39.

## D5. Wipe (decision 12, FX-01): the capture's own, unchanged **owner**
- Measured on the decoded frames: f30-41 (129.0-129.367), one left-to-right wipe at 1/12 of the frame (106.7 authored px) a frame. The dark share is 0.083 on f30 and 1.0 on f41, and the first dark-only frame is f42 (129.4).
- The state changes under the edge (`Open` → `Contained`, `Contain incident` → paused rows), so the toggle is never shown.
- The scene adds no wipe, toggle or layer (builder and QA: no wipe element).
- It starts at 129.0, one second after the clip's start, so the 0.3 s lead holds (ROADMAP CAP-08).
- The only interaction with the scene is D4's pull-back crossing it.

**owner** Recommendation accepted: accept.

## D6. Product wording and glyphs (the capture is the evidence; the scene paints nothing) **owner**
Strings that differ from the storyboard's one-line forms:
- **SC26:** `Contained` is a chip, and `3 affected cases paused` sits in the list header, not `Contained · 3 affected cases paused`. The pause glyphs appear at f42/45/47 (≈80 ms apart, 129.4-129.567, inside H-104, not H-105).
- **SC27:** the answer `Billed on top of subtotal; within approved terms` appears beside `Yes` once Yes is pressed. The NetSuite manual-completion card (f120) already reads `Yes; billed on top of subtotal and within approved terms` and `Correction is evidence, not new policy.`. Marcus's `Bounded scope: Kestrel Components layout v2 only` is on the Teach drawer from f135, before H-110. Saving reads `Correction saved` / `Review repair`.
- **SC28:** `6 new regression cases` (diff), `34 scenarios` (header) and `Original failure + 5 nearby variants`, not `6 new regression cases · 34 total`. The status lines read `… · 0 Failed · 0 Not Run` / `Completed`. `Permissions unchanged · Policy unchanged`.
- **SC29:** `Limited release` / `Kestrel Components invoices only` / `AP East only` / `Kestrel Components layout v2 only` are separate lines, not `Limited release · Kestrel Components invoices · AP East only`. `Restricted cohort approved`, then `Expanded after owner authorization` and `Owner decision recorded`. `INC-0042 · Closed` / check-in-circle glyph / `Repaired - Validated`. `Affected-case history`: INV-48231 · manually completed by Elena Ruiz, INV-48233 · contained, INV-48236 · contained.
- **Glyphs:** pause, outlined question (hypothesis), outlined info (callout), check / safe-escalation / failure (tiles), green check-in-circle `Verified Complete`, the Oryn ring. No triangle (decision 9).
- **Decision 8:** 34 = 28 + 6 + 0. No 33-test figure appears.

**owner** Recommendation accepted: keep as captured; any wording change is a product step, never a stage overlay (HK-11 D4).

## D7. Ring closure is the product's; no kit helper **owner**
The prompt's KIT INPUTS name `identity.html` / `kitVerifiedRingClose`. The product now draws `cohort-verified-mark` and closes it on the 3/3 frame (D2). The screen shows the event: each row goes `Awaiting independent readback` → `Verified Complete` under `Each outcome requires independent readback.`. Adding the helper would duplicate the closure (KIT-04 D24). `identity.html` is not copied (no dead helpers).

**owner** Recommendation accepted: accept.

## D8. Cyan (decisions 3, 8; KIT-04 D24)
The scene paints none (builder guard; QA: 0 CSS cyan). Capture pixels (r<140, g>150, b>190) at the identity pose:
- **f0-29:** 90 px of Gmail browser chrome (tab icons, y32-111).
- **f120-134:** 19 px of NetSuite browser chrome (y33-44). Product chrome, not execution (HK-07 D11).
- **f281-299 (137.367-138.0):** the regression run. f281 shows only the running tile glyph (10 px). The bar runs f282-299, 784-1216 x 409-417; the union box is 784-1216 x 200-417.
- **Every other frame:** 0 px, including the whole containment f30-119, the Teach drawer, the result f300+ and SC29.

This equals the sidecar's `running.regression` interval.

## D9. Recorded pointer against the storyboard cursor (HK-05 D10, KIT-05c D10)
No pointer is drawn (QA: 0 pointer-like elements, 0 CSS cursors).

| Entry | Storyboard cursor | Recorded pointer |
|---|---|---|
| H-103 | hovers fee | hover (1000,466) f0-29 (D3) |
| H-104 | none | hidden f30-59 |
| H-105 | (950,310) → case group, 500 ms | rest (950,310) f60, travel f61-75, hover INV-48233 (414,392) f76-89 |
| H-106 | hovers hypothesis | hover (910,442) f105-119 |
| H-107 | (890,580) → Teach, click, 500 ms | rest (890,580) f120, press (1129,600) f135-137 |
| H-108 | selects Yes | press (330,314) f168-170, hover to f179 |
| H-109 | (910,450) → rule link, 500 ms | from (330,314): press Link rule (838,388) f195; press Save correction (840,440) f207-209 (the explicit save SC27 requires) |
| H-110 | selects scope confirmation | press Validate scope (376,410) f224-226, hover to f239 |
| H-111 | opens diff | press Open repair diff (562,410) f253-255 |
| H-112 | clicks Run regression | press (1080,570) f281-283, hover to f299 |
| H-113 | none | hidden f300-329 |
| H-114 | Marcus clicks limited release | rest (700,420) f330, press Approve limited release (606,578) f345-347 |
| H-115 | hovers verified outcomes | hover (1000,372) f375-389 |
| H-116 | Expand, then Close | press Expand release (1104,510) f401, press Close incident (1104,600) f413-415 |

`Request release`, `Cancel`, `Back` and `restore-previous` are never pressed (builder: presses only at the ten allowed frames on their anchors).

## D10. Timing and quantization (HK-03 D8) **owner**
Scene-local time = absolute − 128.
- **Camera:** 600 ms = 18 f (push f1-19, pull-back f21-39).
- **Product:** 150 ms = f+0..4; 300 ms = 9 f; ring 400 ms = 12 f; the three verifies 100 ms = 3 f (f366/369/372); the run is 18 f.
- **Screen changes on the 0.5 s grid:** f30 (129.0), f90 (131.0), f120 (132.0), f135 (132.5), f150 (133.0), f210 (135.0), f300 (138.0), f330 (139.0), f345 (139.5).
- **Off the grid:** f3, f168, f195, f207, f224, f253, f281, f366/369/372, f401, f413. AUD-01 must not snap these.
- **AUD-01 candidates on recorded frames:**
  - glitch-short 128.2 (storyboard, no recorded event);
  - alarm-soft 129.1;
  - low-thud-contain 130.2;
  - tick-click f135 (132.5), f168 (133.6), f195 (134.5), f224 (135.467) and f401 (141.367);
  - slide-snap f253 (136.433; storyboard 136.15);
  - arc-hum f281-299 (storyboard start 137.3);
  - arc-hum fade 138.0 and stamp-verify 138.25;
  - tick-click f345 (139.5);
  - stamp-verify / ring-close f372 (140.4).
- **`Repaired - Validated`:** on screen from f413 (fading in) and settled f417-419, so 0.1-0.23 s before the 142.0 hard cut. Two presses, each with at least 11 travel frames, plus the 150 ms change cap it inside the 1 s H-116 entry (storyboard-limited; `line_unread` class).

**owner** Recommendation accepted: accept. VO-04's "three verified outcomes" carries H-116.

## D11. Caption strip [128,630,1024,58] **owner**
There is no caption host or cue (HK-00 D2). The guards keep these clear of the strip on every hold frame, at the pushed pose too:
- the relied anchors;
- the six MEASURED ink boxes: SC28 title, callout, `6 new regression cases`, `34 scenarios`, totals; SC29 closure y502-562.

Content that sits in the strip:
- SC26 footer (`Teach Oryn What Changed` disabled button to y635 and its note), f30-119.
- SC28 `Request release` (y604-644), f253-329. Prompt (f) expected it above y630.
- The panel borders of SC26 / SC28 / SC29 (to y632-672).

A future subtitle on H-104-H-106 or H-111-H-113 would cover only those controls and borders, never a storyboard string.

**owner** Recommendation accepted: accept, as HK-09 D6 / HK-10 D11.

## D12. Snapshot sampling at change instants **owner**
109 stills:
- 2 are outside the scene (127.967 HK-11, 142.0 HK-13 placeholder).
- 101 match their clip frame under the camera pose (mean |diff| 0.05-1.58).
- 6 are explained:
  - 129.033 / 129.1: the wipe frames during the pull-back show video frame f−1 under pose f (2.23 / 1.38).
  - 129.333 / 136.433: exactly on a change frame, the still shows the previous frame (0.48 / 0.36).
  - 128.333 / 129.167: mid-move, my pose estimate is off by a fraction of a pixel (2.09 / 2.28).

QA runtime seeks are all within ±0.02 s (75/75). This is the same snapshot-sampling effect HK-11 noted.

**owner** Recommendation accepted: accept.

## D13. Not built here
No VO captions, SFX, music or render. `lk-l10-heal` was not re-captured. Its next capture will show:
- the SC27 drawer f150-154;
- the question / Yes hidden f150-164 and revealed f165-173;
- the chip f209-213;
- the badge f240-244;
- the diff slide f267-271;
- the cyan bar f329-344;
- the approval rise f390-394;
- the ring open from f390, closing f471-482;
- Expand / Close fades f510-514 / f540-544.

It will show no PO card. Re-run its audit after that capture.

## D14. Process
- `history begin --who opus --label "HK-12"` ran first (only HK-11 docs and snapshots had changed outside the app). SO-O1 skills were read and `events` sent for all six.
- **Registers:** HK-08, HK-10 and HK-11 were read in full. HK-00, HK-02-HK-07, HK-09, the KIT registers and the stage-kit README were read via two read-only digests.
- **Registry:** not searched, because no new named visual was added.
- **Re-capture:** delegated to one task agent in two passes (beats, then the seam).
- **Frames:** extracted to /tmp for measurement and deleted afterwards.
- **Preview:** answered; QA ran in it.

## Owner decisions
- **owner (2026-11-23, during HK-12): stop and re-capture every missing beat (D1)**, with the product drawing each one, a product PO card (not a stage card) and the product's own Oryn ring at 3/3 (not `kitVerifiedRingClose`). The CAP-08 changes are in D2.
- **owner (2026-11-23, during HK-12): H-103 camera on `document-page` (D4)**, with the grid to the right at the 1.12 peak.
- **owner (2026-11-24, during HK-12): fix the 128.0 seam (D3)**, so f0 equals HK-11 f329.
- **owner (2026-11-24, recommendations accepted):** D5 the wipe stays as captured (f30-41, no scene wipe). D6 the product wording and glyphs stay as captured (split SC26 / SC28 / SC29 lines, `Correction saved`, `0 Not Run`). D7 no `identity.html` / `kitVerifiedRingClose`; the ring is the product's. D10 the timing and the storyboard-limited `Repaired - Validated` hold (settled f417-419). D11 `Request release`, the SC26 footer and panel borders may sit under a future subtitle. D12 the snapshot-sampling differences.
- **Still open (not a blocker):** none for HK-12. `lk-l10-heal` will change on its next capture (D13); re-run its audit then.
- **Applied without re-asking:**
  - HK-11 D6 (continuous seam in, HK-12 owns the push and wipe);
  - KIT-05f D7 / D8 (H-117 is a hard cut, so no outgoing transition here);
  - HK-05 D10 / KIT-05c D10 (recorded pointer only);
  - HK-08 D3 … HK-11 D5 (wide where unspecified);
  - KIT-02 D6-D9 (camera.js, landing-frame rects, no clamp, inlined sidecar);
  - HK-06 D6 (cut at a pull-back midpoint);
  - KIT-04 D24 and decisions 2 / 3 (no duplicate closure, no scene cyan);
  - decisions 8, 9, 12;
  - HK-00 D2 / D5 / D7, HK-03 D8.

## Notes for future agents
- **Rebuild:** run `node work/build-hk12.mjs` from `demo/video/hackathon/`, then lint and check, then evaluate `work/qa-hk12.js` in the preview page. Expect 0 mismatches, inventory world / grid / clip, landingsOk, notWide 0 and 75/75 media seeks ok. Never hand-edit `compositions/hk-h4g-heal.html`.
- **Pins:** the builder pins the CAP-08 sha256 values, so a new capture fails it on purpose. Re-run the frame analysis, the frame table `F_` (cuts, cyan, MEASURED, pointer), the BEATS and the camera guards, then update the pins.
- **Prototype:** the re-sequence lives in `clip-specs-heal.ts` `HK_H4G` and `heal-timelines.test.tsx`. `author-product-clips.ts` plus `capture.ts --cut hackathon --clip hk-h4g-heal` reproduces the same bytes. The audit must stay 17/17 (run the full harvest for CONT-1).
- **Ring:** the ring closure is the product's. Never call `kitVerifiedRingClose` over this capture.
- **HK-13 (H-117):** starts at 142.0 on its own clip, hard cut ("TRANSITION: hard cut"). HK-12 ends on f419 (SC29 closed incident, pointer resting at (1104,600)) with the camera wide and no outgoing transition.
- **VO-03 / VO-04:** never caption the hypothesis as confirmed, the correction as policy, the repair as released before H-114, or the release as broad (it is Kestrel Components invoices only, AP East only). Never call expansion automatic: it follows 3/3 and Marcus's press.
- **Accepted deviations a future change must keep (owner, 2026-11-23/24):** the CAP-08 re-sequence (D2), including the product PO card f3-29, the eight 150/300 ms motions, the cyan bar f282-299, the product ring closing f372-383 and Expand f401 / Close f413; the seam fix (D3); the `document-page` push with the pull-back through f30 (D4); the in-capture wipe (D5); the product wording (D6); no kit ring helper (D7); the short `Repaired - Validated` hold (D10); the strip contents (D11). Changing any reopens it with the owner.
- `SET_LINKED_PO` is a presentation-only action that only `hk-h4g-heal` sends (at f3). The launch cut has no PO card; adding one there is an LK product step, never a stage card.
- `fadeAt` now treats an outline or hover landing on clip frame 0 as settled. Any future clip that starts with an outline inherits this, which is what a continuous seam needs.
- GAP-STG-H-kestrel-po is satisfied by the product card, not a stage `.kit-card`: the ROADMAP checklist line asked for a "stage PO card", and the owner chose the product (D1).
- The H-103 push shows dot grid on the right 25% of the frame at the 1.12 peak (no clamp, KIT-02 D8). Do not "fix" it by clamping or by moving to `invoice-total` (adds bottom grid) without the owner.
