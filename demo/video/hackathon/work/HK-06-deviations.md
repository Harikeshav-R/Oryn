# HK-06 deviation register (2026-11-23)

For HK-07 (H-063 incoming frame), CAP (re-capture of H-061), VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk06.mjs`. Everything here differs from the HK-06 prompt, the storyboard (H-057-H-062) or the inventory (SC01-SC03, STG-11, FX-04, GAP-SC-H-notice, decision 18). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23: D1 during the step, the rest on the agent's recommendations) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. H-061 hatch sweep not in the capture (CAP-02) **owner**
The prompt's stop rule fired: My Privacy cuts in at clip f105 (85.5) with `BANK ACCT`, `TAX ID`, `CARD` already fully hatched, and the protected-fields card is pixel-static f106-f149 (max frame-to-frame difference 15 levels, encoder noise; no hatch band ever moves). The storyboard's "three hatch bands sweep 400ms, stagger 70ms" (and its hatch-sweep SFX at 100 ms) was never recorded. Values are covered on every frame; no value exists anywhere in the clip. Asked during the step; owner chose: build on the real capture, H-061 frames the real pre-covered rows, no sweep and no stand-in, and log the sweep for re-capture. No `privacy-mask` was layered (KIT-05d owner D2), so `Masked on device` is not shown either (KIT-05d owner D6 pairs it with a privacy hatch the stage draws; the product's own line is `Values are masked before storage.`). CAP item: re-record SC03 so the three bands sweep over already-opaque fields at 86.1-86.6, then rerun the builder (no code change needed if the anchors keep their names).

## D2. H-060 "side panel enters 150ms" is a cut in the capture (CAP-02)
The My Privacy page replaces Home in one frame at f105, with the click press. Kept as recorded; reported with D1.

## D3. Storyboard cursor beats are whatever the capture recorded (HK-05 owner D10, KIT-05c owner D10)
No pointer is drawn; QA finds 0 pointer-like elements. Recorded vs storyboard: H-057 (950,588) -> Review notice, press f13-15 (storyboard 500 ms; recorded 433 ms); H-058 I understand at f46 and Accept at f56-57 (storyboard "press .97 for 90 ms, ink ring 260 ms": the product's own press/focus ring as recorded); H-059 click on `Work applications` (500,276) at f68, not the storyboard's (920,395) checkbox; then a recorded Continue click f78 that the storyboard does not list; H-060 starts from the Home screen at (860,576), not (120,400); H-062 travels to the tray (1100,14) f162 and hovers `Pause observation` (1060,112) f176-179, never clicking. No beat needed a synthetic pointer.

## D4. H-059 framed on `sharing-consent`, not on a scope checkbox anchor **owner**
Centring `capture-consent` or `work-applications` at any scale >= 1 puts the Continue button (y552-592), which the recorded pointer clicks at f78, into or below the caption strip; the Work scope step after f79 has no sidecar anchors. `sharing-consent` at 1.35 (centre (640,448)) keeps `Permitted work observation`, the `Work applications` / `Excluded windows` checkboxes, the separate `Organizational contribution` choice and the Continue click in frame, above y630, with no dot grid. It frames exactly what the storyboard says H-059 shows (observation consent independent of sharing consent). The `Work applications` click (f68) lands while the move settles (57 % eased).

## D5. H-058 returns to the full frame instead of an anchor push **owner**
Framing `understand` at 1.05 exposed 91 px of dot grid under the capture; framing `notice` at 1.15 puts Accept and continue (clicked f56-57) in the strip. The full frame keeps `Priya Nair`, `Calder & Vance`, `Organization notice`, `Review notice`, `I understand` and the footer in frame for 82-84 as the prompt asks. During H-057's 1.15 hold the (still disabled) footer sits in the strip area; nothing is clicked there.

## D6. Pull-backs across both hard cuts **owner**
The clip's hard cuts f90 (85.0) and f150 (87.0) each fall on the midpoint (fastest frame) of a 0.6 s pull-back to the full frame (84.7-85.3, 86.7-87.3; motion.md "cut at the fastest frame"). At 87.0 the masked-fields pose would otherwise show an empty white slice of the desktop (first pass, snapshot 87.0 / 87.033). Cost: the H-061 1.8 framing is settled only 86.6-86.7 (the rows are on screen and readable from 85.5, at 1.5x+ from about 86.35).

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
No VO captions, SFX or music (AUD-01 owns H-057 tick-click 550 ms, H-058 tick-click 550 ms, H-059 tick-click 400 ms, H-060 tick-click 500 ms, H-061 hatch-sweep 100 ms (no sweep on screen: D1), H-062 pop-card 100 ms; cue the clicks on the recorded frames f13, f46/f56, f68, f105 and the popover f163). No stage masks, labels or effects. No render.

## D13. Process
`history begin --who opus --label "HK-06"` ran first (only HK-05 docs and index.html changed outside the app since). Skills per SO-O1 read and `events` sent. Registry not searched: the scene adds no named visual (no effect, transition, card or caption) beyond camera.js. `work/qa-hk06.js` is the seek / truth / landing / media-time QA. Preview answered 200. Source frames were extracted with ffmpeg for measurement and deleted afterwards.

## Owner decisions
- **owner (2026-11-23, during HK-06): build on the real capture (D1).** H-061 shows the real pre-hatched rows; no sweep, no `privacy-mask` stand-in, no `Masked on device`. The missing sweep (and H-060's instant side panel, D2) is a CAP-02 re-capture item.
- **owner: H-059 on `sharing-consent` at 1.35 (D4).** Landing f78; keeps the capture checkboxes, the separate `Organizational contribution` choice and the recorded Continue click in frame and above the strip. Do not re-centre on `capture-consent` / `work-applications`.
- **owner: H-058 at the full frame (D5).** No `understand` push (it exposed 91 px of grid).
- **owner: pull-backs across both cuts (D6).** 84.7-85.3 and 86.7-87.3 to the full frame, each cut on the move's midpoint; the 0.1 s H-061 settle at 1.8 (86.6-86.7) is accepted.
- **owner: dot grid beside the 1.8 framings (D7).** H-061 266 px right; H-062 158 px top / 325 px right (delivered). No clamp, no lower scale, no switch to `companion-menu`.
- **owner: Slack-logo cyan in the capture (D8).** Product capture, never painted over (as HK-02 D11).
- **Still open (not a blocker): CAP-02 re-capture of the H-061 sweep and H-060 panel entrance (D1/D2).** Until it lands, H-061 stays the real static rows.
- **Applied without re-asking:** HK-05 D8/D10/D12/D13 (continuity at 82.0, recorded pointer only, `enroll-frame` untouched), KIT-05c D10, KIT-05d D2/D6, KIT-02 D6-D9, KIT-04 D24, HK-00 D2/D5, HK-03 D8.

## Notes for future agents
- The seven camera moves and their anchors are `MOVES` in the builder; changing any reopens D4-D7. The builder guards (landing visibility, action-safe for pushed poses, strip on every hold frame, every recorded click on screen) must keep passing; never loosen them to fit a framing.
- Frame 0 must stay pixel-equivalent to HK-05's 81.967 (camera wide, clip at [0,0,1280,720], media-start 0); measure the seam after any change (mean |diff| about 0.24, 2 px-blur max about 11 levels).
- The scene draws nothing over the capture: no pointer, mask, caption, label or effect. A missing product beat is a CAP item, never a stage stand-in.
- Rebuild: `node work/build-hk06.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk06.js` in the preview page (expect 0 mismatches, inventory = world / grid / clip, 7/7 landings ok, media ok). Never hand-edit `compositions/hk-h4a-enroll.html`.
- After a CAP-02 re-capture: copy the new mp4/json unchanged, rerun the builder (its guards re-check every landing, strip and click against the new sidecar) and re-measure D1 / D8.
- HK-07 (H-063) is a hard cut: HK-06 ends at 87.967 on the 1.8 `pause-observation` framing with the hover; HK-07 starts on its own first frame. Any crossing transition would be HK-06's (KIT-05f D8).
- VO-03 / VO-04: H-057 "Priya enrolls," over an acknowledgement, not consent; never caption the notice step as consent or say observation is shared. H-061 / H-062 are silent.
- AUD-01: no hatch-sweep at H-061 until the sweep exists on screen.
