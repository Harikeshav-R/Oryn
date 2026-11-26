# HK-07 deviation register (2026-11-23)

For HK-08 (H-070 incoming frame), CAP-03 (re-capture), VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk07.mjs`. Everything here differs from the HK-07 prompt, the storyboard (H-063-H-069) or the inventory (SC04, SC05, SC06, SC09, SC11, APP-01-APP-08, GAP-STG-H-d1overlay). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. H-064 side-by-side NetSuite / Sheets is not in the capture (CAP-03) **owner**
The storyboard and GAP-STG-H-d1overlay ask for the PO form in the main panel with the tracker as a narrow right-hand sheet. The capture records them as two full-window screens joined by hard cuts: NetSuite f30-47 (89.0-89.6, 0.6 s) and the AP Exceptions Tracker f48-59 (89.6-90.0, 0.4 s). Building a side-by-side would mount the clip twice and duplicate product surfaces, which the prompt forbids. Built sequentially as recorded; the one D1 label spans both screens. Recommendation: accept; if the owner wants the composite, it is a CAP-03 re-capture of SC06 + SC07 in one window, not a stage remount.

## D2. The 100 px pan uses `po-total` at 1.15, and its start pose is that anchor offset 100 px **owner**
The prompt fixes the pan (100 authored px right over 600 ms on the actual PO anchor). camera.js only lands on rectangles, and no Gmail anchor sits 100 px left of any PO anchor at a usable scale, so the pan's start pose is `po-total` (read on the pan's landing frame f41) shifted 100/1.15 world px left, reached by the H-063 push (f5-23); the pan (f23-41) is then exactly 100 px at constant scale (builder and QA assert dx 100, dy 0) and lands centred on the real anchor. `erp-po` (the PO panel) was rejected: at any scale 1.0-1.8 its landing shows 57-316 px of grid at the right and crops the bill's `INV-48203`; at 1.8 the band for the D1 label is off screen. `po-total` at 1.15 keeps the message, the PDF, the bill's `INV-48203`, the PO panel and the label band in frame, with 20 px grid at the top and 102 px at the right on landing. The pan starts 7 frames before the f30 cut (88.767), so it crosses the cut (cut-on-motion, HK-06 D6 precedent); the storyboard places it entirely in H-064. Recommendation: accept.

## D3. "Match cut on invoice identity" is the capture's hard cut with `INV-48203` on both sides **owner**
At f29 the PDF's `INV-48203` sits at view x≈1083 and at f30 the bill's `INV-48203` at view x≈86: one clip under one pose cannot align them, and repositioning a second mount would duplicate the product. The identity carries across the f30 cut (message header, PDF, bill field, then the tracker row after f48). Storyboard conflict reported (SO-O10): its TRANSITION lines describe each entry's outgoing cut, which puts "match cut on invoice number" at 90.0 into the Zoom meeting, where no invoice number exists; the prompt puts the match at 88-90. Built per the prompt; 90.0 is a plain hard cut. Recommendation: accept.

## D4. The tracker is seen during the pull-back only **owner**
With the pan landing on f41 (the latest that leaves 18 f for a pull-back to land by f59), the tracker frames f48-59 play while the camera returns to the full frame: the `INV-48203` row enters frame about f54 and is settled wide on f59 (89.8-90.0, about 0.2 s). Landing on a tracker anchor instead would expose 47-120 px of grid (they sit at the clip's top-left) and still need the same 18 f. Recommendation: accept; the D1 label ties the two screens.

## D5. D1 provenance label: geometry, style and timing **owner**
GAP-STG-H-d1overlay is built (the capture never shows the string). World-space (it pans with the capture, "keeping overlay synchronized"), `left 728 / top 125`, 279 x 24 world px, left-aligned with the PO card (`erp-po` x), in the empty bone band between the NetSuite header (y ≤ 122) and the cards (y ≥ 152). IBM Plex Mono 500 12/16 (the storyboard's 12 px, in world px: 13.8 authored / 20.7 delivered at 1.15, hence `text_below_floor`), ink `#0A0A0A` on white, the stage's 2 px ink outline, radius 4, no shadow (not a card). Timed as its own `.clip` 1.0/1.0: on at the f30 cut, off at the f60 cut (no tweens). On f48-59 the same world box lies over the empty right part of the tracker's formula bar. Pixel check of the recaptured clip under [728,125,280,24] on every frame f30-59: darkest RGB channel 216/255, so no product text or rule is covered. Text is the scene variable `d1-provenance` (scene-only; the root has no such key and index.html stays untouched). Registry searched ("label tag", "provenance caption over footage", "badge chip"): hand-drawn, lower-third, karaoke and badge-pop items only; none is a flat static label. Recommendation: accept.

## D6. H-065 / H-066 stay wide; consent precedes the indicator in the capture
Centring `meeting-consent` (top of the clip) at any scale ≥ 1 shows ≥ 160 px of grid above the browser chrome; H-066 says camera locked. The recorded order holds: `Meeting capture: consent required` f60-76, press on `Start for this meeting` f77 (inside `consent-action`), banner resolves f77-80 (the product's 150 ms crossfade), `Recording` / `Capture is on for this meeting only` readable from f78. The sidecar's `recording-indicator` rectangle starts f77 (the pill's empty placeholder). Zoom crops 90.533 (before) and 90.667 (after).

## D7. H-067 / H-068 framing: `deadline` at 1.8, then the full frame for Confirm **owner**
H-067 is wide (title, owner, `Fri 17:00`, `Zoom 00:14:32`, `subject to company approval` all in frame); 92.4-93.0 pushes to `deadline` at 1.8, landing as the recorded pointer presses it (f147), with 208 px of grid at the right (the card sits on the clip's right edge; KIT-02 D8 / HK-06 D7). `Fri 17:00` (selected) -> `Fri 12:00` (complete by f163) is read at 1.8. 93.433-94.033 returns to the full frame: the Confirm press f173 is at view (1012,621), above the strip; `Confirmed Commitment` shows from f176 at about 1.05-1.15. Not landed on `confirm-commitment`: any Confirm-centred pose drops the status chip above the frame, and a card pose showing chip and Confirm needs scale ≤ 1.33 with ≥ 340 px grid; the full frame was preferred (HK-06 lesson). The f180 cut falls on the pull-back's last frame (scale 1.0004). The recorded typing replaces the storyboard's 350 ms text swap. Recommendation: accept.

## D8. H-069 framed on `vendor-record` at 1.1, not on `hud-reminder`
Any `hud-reminder`-centred pose puts the vendor name and the recorded hover (572,200) off screen. 1.1 is the largest scale that keeps the whole reminder card inside action-safe; grid 2 px. The reminder appears only on the Kestrel record (f180, sliding in f180-185) and reads `Confirm Kestrel handling-fee terms in writing` / `Priya Nair · Fri 12:00` / `subject to company approval` (storyboard: one line `… · Fri 12:00`).

## D9. Recorded pointer vs storyboard cursor (HK-05 D10, HK-06 D3, KIT-05c D10 owner)
No pointer is drawn (QA: 0 pointer-like elements, 0 CSS cursors). The capture matches every storyboard path: H-063 (550,250) -> attachment, press f15; H-064 (800,310) -> PO (820,374) f31-45; H-065 (850,110) -> consent (977,160), press f77; H-066 hidden f90-119; H-067 (810,442) -> deadline (1062,360), press f147; H-068 typing, Confirm (1128,564) press f173; H-069 (500,300) -> vendor name (572,200) f181-196.

## D10. Wording on screen is the product's
Recorded strings beyond or differing from the storyboard: Gmail `Invoice INV-48203`, `to Calder & Vance Supply Co.`, `Priya Nair · Mon 09:14`, `Invoice document`; NetSuite `Purchase order not stated in this record` (no invented PO, APP-03); Zoom `Meeting notice and consent`, `Not for this meeting`, `Start for this meeting` (storyboard "Consent"; APP-08 exact), `Recording`, `Capture is on for this meeting only`, quote panel `Dana Whitfield 00:14:32`; SC11 `Suggested`, `Proposed from the meeting` (struck through after the edit), `Due`, `Source Zoom 00:14:32`, `Note`, `Confirmation does not establish company policy or another person's acceptance.`, button `Confirm` -> `Confirmed`, chip `Confirmed Commitment` with the product's check glyph (storyboard "textual status with a check glyph"). The scene adds only the D1 label.

## D11. Capture colours (HK-02 D11, HK-06 D8 owner)
Cyan-range pixels in the capture: Gmail / Slack / Zoom tab icons and the browser profile dot in the chrome, and the Zoom app logo, on every frame that shows browser chrome (f0-119, f180-209; the camera crops some at 1.15 / 1.1). Never painted over; the scene paints no cyan; observation status stays neutral.

## D12. Timing and quantization (HK-03 D8)
Scene-local = absolute − 88. 600 ms -> 18 f for all six moves (f5, 23, 41, 132, 163, 181). The storyboard's 150 ms panel / banner changes, 90 ms press and the card's 12 px rise are the product's recorded timing (nothing to quantize). Hard cuts are the clip's: f30, f60, f120, f180 on the 0.5 s grid; f48 (89.6) NetSuite -> tracker is off it (recorded, not moved).

## D13. Caption strip [128,630,1024,58]
No caption host or cue (HK-00 D2). Guards: relied anchors clear of the strip on every hold frame; every press / hover outside it; the D1 label inside action-safe on f30-59.

## D14. Not built here
No VO captions, SFX or music (AUD-01: H-063 tick-click on the recorded press f15 = 88.5; H-064 whoosh-short at 89.0; H-065 tick-click on f77 = 90.567; H-067 pop-card 100 ms = 92.1; H-068 tick-key from f150 and tick-click on Confirm f173 = 93.767; H-069 pop-card on the reminder slide f180 = 94.0). No render.

## D15. Process
`history begin --who opus --label "HK-07"` ran first (only HK-06 docs and the copied clip changed since). SO-O1 skills read and `events` sent. Inputs copied unchanged (sha256 checked by the builder). `work/qa-hk07.js` is the seek / truth / landing / media / label QA. Preview answered 200. Frames were extracted with ffmpeg to /tmp for measurement and deleted afterwards.

## D16. Recaptured cursor fade
The new capture keeps the sidecar byte-identical: anchor geometry, cuts, cursor positions, phases and visibility flags are unchanged. Pointer pixels fade over six frames around hidden/visible transitions. The existing camera moves, product-beat guards and D1 label geometry remain unchanged.

## Owner decisions
- **owner: sequential NetSuite -> tracker as recorded (D1).** No side-by-side composite and no second clip mount; a composite would be a CAP-03 re-capture of SC06 + SC07 in one window (open, not blocking).
- **owner: pan on `po-total` at 1.15 (D2).** Start pose = `po-total`@f41 offset 100 px left (f5-23), pan f23-41 exactly 100 px at constant scale, crossing the f30 cut. Do not switch to `erp-po`.
- **owner: match cut = invoice identity across the f30 hard cut (D3).** 90.0 is a plain hard cut; the storyboard's TRANSITION placement at 90.0 is a recorded conflict, resolved in favour of the prompt (88-90).
- **owner: tracker glimpse during the pull-back (D4).** `INV-48203` row settled wide only 89.8-90.0; no tracker anchor push.
- **owner: D1 label as built (D5).** World [728,125,279,24], IBM Plex Mono 500 12/16 world px, ink on white, 2 px ink outline, radius 4, no shadow, clip 1.0/1.0 (film 89.0-90.0), scene variable `d1-provenance`. `text_below_floor` on it is accepted (storyboard 12 px).
- **owner: `deadline` 1.8 push, then full frame for Confirm (D7).** 208 px grid at the right at 1.8 accepted; no `confirm-commitment` landing.
- **Applied without re-asking:** HK-06 hard cut at 88.0 (scene starts on its own frame 0, wide), KIT-05f D8 (no crossing transition), HK-05 D10 / HK-06 D3 / KIT-05c D10 (recorded pointer only), KIT-05d D2 (product beats from the capture), KIT-02 D6-D9 (camera.js only, landing-frame rects, no clamp, inlined sidecar), KIT-04 D24 (no cyan), HK-02 D5 / HK-06 D7 (grid beside edge framings), HK-02 D11 / HK-06 D8 (capture colours), HK-00 D2 / D5, HK-03 D8.

## Notes for future agents
- The six camera moves are `MOVES` in the builder; the D1 label box is `D1`. Changing either reopens D2-D5 / D7. Never loosen the guards (beats present, pure 100 px pan crossing f30, H-066 locked, landings visible, action-safe, strip, pointer on screen, label band) to fit a framing.
- Frame 0 is the clip's frame 0 at full frame, camera wide (HK-06 ends on its own 1.8 popover; hard cut).
- The scene draws nothing over the capture except the D1 label. A missing product beat is a CAP-03 item, never a stage stand-in.
- Accepted deviations a future change must keep (owner, 2026-11-23): sequential NetSuite/tracker (D1), `po-total` pan with an offset start pose (D2), invoice-identity match across the f30 hard cut (D3), 0.2 s tracker glimpse (D4), D1 label geometry/style/timing (D5), deadline 1.8 then full frame (D7). Changing any reopens it with the owner.
- The D1 label is the only stage element; it is world-space so it pans with the capture. If a CAP-03 re-capture moves NetSuite, re-run the builder: its band guard and the QA pixel check under [728,125,280,24] must still pass, or re-place the label in an empty band (never over product text).
- Storyboard conflict to remember: H-064's TRANSITION "match cut on invoice number" sits on the 90.0 cut into Zoom in the storyboard; the scene treats the match as the 89.0 cut (D3). VO / AUD steps should not cue a match-cut SFX at 90.0.
- Capture cut f48 (89.6) is off the 0.5 s beat grid (D12); AUD-01 must not snap a hit there.
- Rebuild: `node work/build-hk07.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk07.js` in the preview page (expect 0 mismatches, inventory world / grid / clip / d1, 6/6 landings, pan dx 100, media ok, d1 ok). Never hand-edit `compositions/hk-h4b-observe.html`.
- HK-08 (H-070) starts at 95.0 after a hard cut: HK-07 ends on the `vendor-record` 1.1 framing with the reminder; HK-08 starts on its own first frame.
- VO-03 / VO-04: H-063-H-065, H-067 voiced; H-068 / H-069 silent. Never caption the confirmed commitment as approval or policy; the product's caveat line says so on screen.
