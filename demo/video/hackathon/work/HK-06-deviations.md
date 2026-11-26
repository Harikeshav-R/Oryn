# HK-06 deviation register (2026-11-23; CAP-02 re-capture 2026-11-24)

For HK-07 (H-063 incoming frame), VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk06.mjs`. Everything here differs from the HK-06 prompt, the storyboard (H-057-H-062) or the inventory (SC01-SC03, STG-11, FX-04, GAP-SC-H-notice, decision 18). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23: D1 during the step, the rest on the agent's recommendations; 2026-11-24: the CAP-02 re-capture, D14) are marked **owner** and summarised in "Owner decisions" at the end.

Current timing is recorded in D15. D1-D14 below preserve the earlier capture and owner decisions.

## D1. H-061 hatch sweep (CAP-02) **owner (2026-11-24): re-captured (CAP-02)**
First capture (2026-11-23): the prompt's stop rule fired. My Privacy cut in at clip f105 (85.5) with `BANK ACCT`, `TAX ID`, `CARD` already fully hatched and pixel-static f106-f149; the storyboard's "three hatch bands sweep 400ms, stagger 70ms" (and its hatch-sweep SFX at 100 ms) was never recorded. The owner chose to build on the real capture with no sweep and no stand-in and to log the sweep as CAP-02. The 2026-11-24 re-capture records it (D14): masks opaque f105-120, then a left-to-right stroke reveal per row, BANK ACCT f121-130, TAX ID f123-132, CARD f125-134 (settled f135). Values are covered on every frame; no value exists anywhere in the clip. Still no `privacy-mask` layered (KIT-05d owner D2) and no `Masked on device` (the product has no such string; its own line is `Values are masked before storage.`).

## D2. H-060 "side panel enters 150ms" (CAP-02) **owner (2026-11-24): re-captured (CAP-02)**
First capture: My Privacy replaced Home in one frame at f105. Re-capture: the My Privacy content slides in 16 px with a fade, f105 at opacity 0 (empty content area beside the nav), f106-109 in motion, static from f110 (about 150 ms); the sidecar anchors sit at their rest boxes from f105. Shown at the wide pose (D14).

## D3. Storyboard cursor beats are whatever the capture recorded (HK-05 owner D10, KIT-05c owner D10)
No pointer is drawn; QA finds 0 pointer-like elements. Recorded vs storyboard: H-057 (950,588) -> Review notice, press f13-15 (storyboard 500 ms; recorded 433 ms); H-058 I understand at f46 and Accept at f56-57 (storyboard "press .97 for 90 ms, ink ring 260 ms": the product's own press/focus ring as recorded); H-059 click on `Work applications` (500,276) at f68, not the storyboard's (920,395) checkbox; then a recorded Continue click f78 that the storyboard does not list; H-060 starts from the Home screen at (860,576), not (120,400); H-062 travels to the tray (1100,14) f162 and hovers `Pause observation` (1060,112) f176-179, never clicking. No beat needed a synthetic pointer.

## D4. H-059 framed on `sharing-consent`, not on a scope checkbox anchor **owner**
Centring `capture-consent` or `work-applications` at any scale >= 1 puts the Continue button (y552-592), which the recorded pointer clicks at f78, into or below the caption strip; the Work scope step after f79 has no sidecar anchors. `sharing-consent` at 1.35 (centre (640,448)) keeps `Permitted work observation`, the `Work applications` / `Excluded windows` checkboxes, the separate `Organizational contribution` choice and the Continue click in frame, above y630, with no dot grid. It frames exactly what the storyboard says H-059 shows (observation consent independent of sharing consent). The `Work applications` click (f68) lands while the move settles (57 % eased).

## D5. H-058 returns to the full frame instead of an anchor push **owner**
Framing `understand` at 1.05 exposed 91 px of dot grid under the capture; framing `notice` at 1.15 puts Accept and continue (clicked f56-57) in the strip. The full frame keeps `Priya Nair`, `Calder & Vance`, `Organization notice`, `Review notice`, `I understand` and the footer in frame for 82-84 as the prompt asks. During H-057's 1.15 hold the (still disabled) footer sits in the strip area; nothing is clicked there.

## D6. Pull-backs across both hard cuts **owner**
The clip's hard cuts f90 (85.0) and f150 (87.0) each fall on the midpoint (fastest frame) of a 0.6 s pull-back to the full frame (84.7-85.3, 86.7-87.3; motion.md "cut at the fastest frame"). At 87.0 the masked-fields pose would otherwise show an empty white slice of the desktop (first pass, snapshot 87.0 / 87.033). Cost: the H-061 1.8 framing is settled only 86.6-86.7 (the rows are on screen and readable from 85.5, at 1.5x+ from about 86.35), and since the re-capture the recorded sweep (86.033-86.5) plays during the push, not on the settled 1.8 hold (D14).

## D7. Dot grid beside the capture at 1.8 (KIT-02 owner D8, HK-02 D5) **owner**
`masked-fields` (right column) and `pause-observation` (menu bar, top right) sit at the clip's edge; any anchor-centred pose shows the stage grid. Grid only shrinks with scale, so 1.8 (camera.js maximum) is the least: H-061 266 px at the right; H-062 158 px above the menu bar and 325 px at the right (delivered px). No clamp, no product pixels covered. The alternative `companion-menu` would show 101 px at the top; the prompt names "menu-bar Pause", so `pause-observation` is used.

## D8. Capture colours (HK-02 D11) **owner**
The recorded Slack logo carries cyan-range pixels: in the Work scope list (visible 84.70-84.97) and in the browser tab bar (visible 87.03-87.60 during the pull-back and push). Product capture, never painted over. The scene draws nothing (0 CSS cyan). `Capture active` uses the product's neutral ink circle-dot glyph; nothing in the scene suggests an agent job.

## D9. Wording on screen is the product's, with storyboard differences
Recorded strings that differ from the storyboard / inventory: SC02 says `Accept and continue` and the notice body (`Durable private evidence stays on this device.` / `Authorized cloud inference is transient: nothing is kept by it.` / `Sharing with the organization requires a separate review.`), matching GAP-SC-H-notice; the `I understand` checkbox and its `Accepted. Use Decline to withdraw.` hint precede Accept (acknowledgement is not capture or sharing consent: capture is chosen separately on the next step and `Organizational contribution` stays `Not shared`). The SC03 summary column reads `Local retention: 7 days`, `Delete local history`, `Pause observation`. The popover reads `Observation active` / `Capture active`, `Pause observation` + `Pause`. No string was added.

## D10. Timing and quantization (HK-03 D8)
Scene-local = absolute - 82. 600 ms -> 18 f, 700 ms -> 21 f (H-059's move only). The storyboard's 150 ms transitions, 90 ms press and 260 ms ring are the product's recorded timing (no stage tweens; nothing to quantize). Hard cuts are the clip's own (f90, f150), on the 0.5 s grid.

## D11. Caption strip [128,630,1024,58]
No caption host or cue (HK-00 D2). Builder guard: on every hold frame the relied anchors (notice rows, footer, scope rows and Continue, My Privacy controls, masked rows, popover) stay clear of the strip; every recorded click is outside it. Inside the strip: the disabled SC02 footer during H-057's 1.15 hold, empty product canvas and the dot grid elsewhere.

## D12. Not built here
No VO captions, SFX or music (AUD-01 owns H-057 tick-click 550 ms, H-058 tick-click 550 ms, H-059 tick-click 400 ms, H-060 tick-click 500 ms, H-061 hatch-sweep 100 ms, H-062 pop-card 100 ms; cue the clicks on the recorded frames f13, f46/f56, f68, f105 and the popover f163, and the hatch-sweep on the recorded sweep: onset f121 = 86.033, rows staggered f121 / f123 / f125, last row settled f135 = 86.5). No stage masks, labels or effects. No render.

## D13. Process
`history begin --who opus --label "HK-06"` ran first (only HK-05 docs and index.html changed outside the app since). Skills per SO-O1 read and `events` sent. Registry not searched: the scene adds no named visual (no effect, transition, card or caption) beyond camera.js. `work/qa-hk06.js` is the seek / truth / landing / media-time QA. Preview answered 200. Source frames were extracted with ffmpeg for measurement and deleted afterwards. The 2026-11-24 rebuild ran inside the parent's history session (no own `history begin/end`).

## D14. CAP-02 re-capture (2026-11-24): H-060 entrance and H-061 sweep recorded **owner**
New pair copied unchanged: `hk-h4a-enroll.mp4` sha256 06006ab1…520b (180 f, 2560x1440, 30 fps, video only), `hk-h4a-enroll.json` eb1d20e9…7af4 (byte-identical to the first capture's sidecar). The builder pins both (SHA) and adds a frame table `F_` and `BEATS` (sidecar checks: My Privacy anchors at rest f105-149, press f105-107 on `nav-my-privacy`, pointer hidden exactly f120-149, presses only f13-15 / f105-107) plus a sweep guard (mask rows on screen and out of the strip on every sweep frame under the eased pose; H-061 lands after CARD settles).
- Decoded diff against the first capture: only f105-f129 differ (mean 6.6 at f105 falling to 0.07 at f129); f0 identical (max 0), so the 82.0 seam is unchanged. Change scan (1/4 res, pointer masked) adds 105-109 and 122-133 to the existing windows.
- H-060: f105 content at opacity 0, f106-109 slide/fade, static from f110 (85.5-85.633), wide pose; snapshots 85.5-85.667 match f105-110.
- H-061: mask boxes x1079-1240, rows y212-238 / 252-278 / 292-318; hatch ink x1081-1238. Masks opaque f105-120; BANK ACCT f121-130 (settled f131), TAX ID f123-132 (f133), CARD f125-134 (f135); last change f133.
- What the camera shows of the sweep (H-061 push 86.0-86.6, 1 -> 1.8, lands f138): every sweep frame keeps the three rows whole on screen and above the strip. Onset f121 at scale 1.00 (rows delivered at 1619,318, 243 px wide), row 2 starts f123 at 1.015, row 3 f125 at 1.07, mid-sweep f128 at 1.28, row 1 settles f131 at 1.61, row 3 settles f135 at 1.785 (rows delivered at 990,398, 434 px wide). So the sweep is fully visible but plays while the camera accelerates through the push; the finished hatch holds at 1.8 for 86.6-86.7 and at the full frame through the f150 cut. Snapshots 86.033-86.5 show the rows partially hatched in the expected order (`sheet-h061-sweep.png`).
- Deviation: the storyboard puts the sweep on the H-061 framing; here it runs during the move (D6's pull-backs and the 86.0 start are owner-fixed; the product drew the sweep at 86.033-86.5). **Recommendation: accept** (owner pre-accepted 2026-11-24); a settled sweep would need either an earlier push (into H-060's wide My Privacy beat) or a later sweep in the product.
- Unchanged: pointer (presses f13, f105; tray f162; hover f176-179), cyan (f81-89 Slack logo x344-359; f150-179 browser chrome y32-111; identical frame set to the first capture), all seven moves and landings, grid exposure (D7).
- Checks: builder guards pass; lint 0 errors (no HK-06 warnings); `check --json` ok, 0 errors, no warning in 82-88. QA (preview :3002): 0 mismatches over 180 forward / reverse / 300 random seeks, inventory world / grid / clip, 0 text / pointer / cyan / filters, frame 0 wide, 7/7 landings at (640,360), media ok at f0, 2, 89-91, 149-151, 178.
- Seams: 81.967 vs 82.0 mean |diff| 0.242, 2 px-blur max 11 levels on 36 px (as before); 87.967 vs 88.0 hard cut (mean 8.51; HK-07 opens on its Gmail frame). Stills vs posed clip frames: mean 1.9-4.0 levels (resampling baseline), always the expected frame or f-1 on change instants (85.0 f90 2.44 vs 11.59; 85.5 f105 1.95 vs 5.38; 87.0 f150 2.25 vs 11.64). Stills, sheets, zoom and `compare-hk06.json` in `work/hk06-snaps/recap/`.

## D15. Audit re-capture (2026-11-25)
The unchanged media copies now hash to `f198a0c9364dee0b166c5369fd5fb9756d1ea967f971b2f40c1089c71f825732` (MP4) and `d17b4e06b6921c9b988c658a7a053426f31b63bc5e3e18d9bf7a2d550628fe42` (JSON). Click starts move f13/46/57/68/79/90/105/162 to f11/27/43/59/75/91/107/162; each now has three recorded press frames. The first hard cut moves f90 to f91. My Privacy enters f107-111 and settles f112. The pointer hides f121-149 rather than f120-149, with six-frame fades at visibility changes.

Camera landings move f18/48/78/99/138/159/177 to f29/47/68/100/139/159/177. The notice push starts on f11; sharing-consent follows the earlier consent screen; the first pull-back midpoint tracks the f91 cut; masked-fields starts f121. Anchors and mask boxes remain unchanged. The recorded hatch still starts f121 and settles f135; every sweep frame remains in view and clear of the caption strip.

Builder passed all guards. Lint returned 0 errors and 22 warnings outside HK-06. Preview QA returned 0 seek mismatches, 7/7 landings and 9/9 media seeks. Decoded stills at f105, 107, 109, 111, 112, 120, 121, 123, 125, 131 and 135 show the entrance and covered sweep.

## Owner decisions
- **owner (2026-11-23, during HK-06): build on the real capture (D1).** H-061 showed the real pre-hatched rows; no sweep, no `privacy-mask` stand-in, no `Masked on device`. The missing sweep (and H-060's instant side panel, D2) was logged as CAP-02.
- **owner (2026-11-24): re-captured (CAP-02) (D1, D2, D14).** The product now draws the H-060 entrance (f105-109) and the H-061 sweep (f121-135); the scene still paints nothing. Recommendation accepted: the sweep plays during the H-061 push (D6 / D14), camera unchanged.
- **owner: H-059 on `sharing-consent` at 1.35 (D4).** Landing f78; keeps the capture checkboxes, the separate `Organizational contribution` choice and the recorded Continue click in frame and above the strip. Do not re-centre on `capture-consent` / `work-applications`.
- **owner: H-058 at the full frame (D5).** No `understand` push (it exposed 91 px of grid).
- **owner: pull-backs across both cuts (D6).** 84.7-85.3 and 86.7-87.3 to the full frame, each cut on the move's midpoint; the 0.1 s H-061 settle at 1.8 (86.6-86.7) is accepted.
- **owner: dot grid beside the 1.8 framings (D7).** H-061 266 px right; H-062 158 px top / 325 px right (delivered). No clamp, no lower scale, no switch to `companion-menu`.
- **owner: Slack-logo cyan in the capture (D8).** Product capture, never painted over (as HK-02 D11).
- **Still open:** none.
- **Applied without re-asking:** HK-05 D8/D10/D12/D13 (continuity at 82.0, recorded pointer only, `enroll-frame` untouched), KIT-05c D10, KIT-05d D2/D6, KIT-02 D6-D9, KIT-04 D24, HK-00 D2/D5, HK-03 D8.

## Notes for future agents
- The seven camera moves and their anchors are `MOVES` in the builder; changing any reopens D4-D7. The builder guards (landing visibility, action-safe for pushed poses, strip on every hold frame, every recorded click on screen) must keep passing; never loosen them to fit a framing.
- Frame 0 must stay pixel-equivalent to HK-05's 81.967 (camera wide, clip at [0,0,1280,720], media-start 0); measure the seam after any change (mean |diff| about 0.24, 2 px-blur max about 11 levels).
- The scene draws nothing over the capture: no pointer, mask, caption, label or effect. A missing product beat is a CAP item, never a stage stand-in.
- Rebuild: `node work/build-hk06.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk06.js` in the preview page (expect 0 mismatches, inventory = world / grid / clip, 7/7 landings ok, media ok). Never hand-edit `compositions/hk-h4a-enroll.html`.
- The pair is pinned (`SHA` in the builder): any new capture must fail the build until it is re-measured. Then copy the mp4/json unchanged, update `SHA`, `F_` (entrance, sweep rows, change windows, cyan, pointer-hidden) and `BEATS`, rerun the builder (its guards re-check every landing, strip, click and the sweep rows against the new sidecar and the measured mask box) and re-measure D8 / D14 and both seams.
- If the sweep should play on a settled 1.8 framing, move the H-061 push earlier (it would cut into H-060's wide My Privacy beat, reopening D6) or ask for a later product sweep; do not slow or re-time the clip.
- HK-07 (H-063) is a hard cut: HK-06 ends at 87.967 on the 1.8 `pause-observation` framing with the hover; HK-07 starts on its own first frame. Any crossing transition would be HK-06's (KIT-05f D8).
- VO-03 / VO-04: H-057 "Priya enrolls," over an acknowledgement, not consent; never caption the notice step as consent or say observation is shared. H-061 / H-062 are silent.
- AUD-01: hatch-sweep at H-061 on the recorded sweep, onset f121 = film 86.033 (rows f121 / f123 / f125, settled f135 = 86.5); `Masked on device` is never shown or spoken.
