# HK-02 deviation register (2026-11-23)

For HK-03 (H-027 incoming frame), VO-03 / VO-04, AUD-01 and the release checklist. Everything here differs from the HK-02 prompt, the storyboard (H-014-H-026) or the inventory (STG-06, STG-07, APP-01-APP-04). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. Gartner source line omitted (owner KIT-05a D22) - open release item **owner**
Step 5 and the H-025 SCREEN line ask for both source lines. KIT-05a D22 (owner) overrides: `why` stays `data-kit-gartner="off"`; only `Why?` and `McKinsey Global Institute, 2012: about 19% of interaction workers' workweek spent searching for and gathering information` render. QA: the Gartner line is shown on 0 of 780 frames. No primary-source check of `Gartner, 2025: over 40% of agentic AI projects forecast canceled by end of 2027` exists; the storyboard's own note (hackathon-video-script.md "Gartner wording: verify before publishing") still applies. To show it: confirm the wording against Gartner's 2025-06-25 release, set `data-kit-gartner="verified"` and `data-kit-gartner-source` to that URL in the builder, rebuild. Until then the line stays off; the storyboard H-025 SCREEN line conflicts with this and should read McKinsey only.

## D2. No H-021 cursor or click; the clip's ERP click interval is not mounted (owner KIT-05a D22, decision 14)
The clip's frames 420-479 show NetSuite with the recorded cursor travelling to `Match purchase order` and pressing it (f439-441). H-021 / H-022 use the abstract stage panels (`Clicks complete`, `Result not verified`, differing bars, no amounts), so those frames are never on screen and no cursor appears in 40-44 s.

## D3. H-023 paper wipe on stage sheets; the clip's Kestrel composite is not mounted at H-023 (owner KIT-05f D3)
Frames 540-659 (Kestrel INV-48231 with the product's `Earlier layout` / `Current layout` composite and fee outline) are not shown. The wipe runs on diagrams.html `failure-doc` exactly as owner D3 specifies (18.0-18.6, outFrom [175,0], inFrom [120,0], slant 24, fee 18.6-18.9). The clip already contains a v1/v2 visual, but the owner decision forbids cutting a fake v1 out of it, so this is not a duplicate stage layer over a mounted clip frame. The Kestrel Gmail message (f660-779) appears only as the H-025 Gmail crop.

## D4. "Use the full 26-second film": which intervals are on screen
Per owner decisions D2/D3 and the inventory's stage (S) rows H-017-H-024, the clip carries H-014-H-016 and the H-025/H-026 crops. Mounted: f0-59, f30-59 (x2), f60-89 (x2), f90-149 (title-row crop), f120-149, f149 (still), f180-239, f180-299, f480-539 (x2), f660-779. Not mounted: f150-179 (Slack with the leftover resting cursor), f240-419 (static Slack, unused), f420-479 (D2), f540-659 (D3).

## D5. H-014 framing shows the dot grid right of the clip
`kitCameraToAnchor` centres `document-page` (f45) at 1.15; the visible world is x 443-1556, so about 25 % of the landing frame right of the clip edge (x 1280) is bone dot grid. KIT-02 D8 (owner): no clamp. `Calder & Vance Supply Co.` sits in the message pane and is readable only while the shot is wide (26.0-~26.8); the PDF keeps `Brightwater Industrial`, `INV-48210`, `PO-1031` on screen.

## D6. H-015 match cut: PDF record -> NetSuite record (owner KIT-05f D9 applied with HK-02 framing)
KIT-05f D9 lets HK-02 choose the framing. At the specified 1.15 PDF framing the Gmail chip record lies off screen (x -236), so the outgoing record is the PDF viewer's `INV-48210`, measured here as [1124,281.5,63.5,8.5] on f18-59 with the same dark-pixel method that reproduces D9's NetSuite rect [266,243.5,63.5,8.5] exactly. The incoming layer is authored so the NetSuite video sits at (858,38): pose (0,0,1), landed = outRecord. Delivered check: the ink box is (1174,339,109,15) at both 27.967 and 28.000. The prompt's "match PO-1031 between email and NetSuite" is read with the storyboard (TRANSITION "match cut on invoice number", TEXT `PO-1031`): `PO-1031` is visible in both windows.

## D7. H-015 holds repeat static intervals
The clip shows NetSuite for 1 s (f60-89) and then the tracker; H-015 needs both the invoice and NetSuite for 2 s. Each window repeats its own static 1 s interval twice (PDF f30-59, NetSuite f60-89; max pixel difference 3 / 26 levels, encoder noise), the KIT-05c held-frame precedent. The tracker sliver crop holds only the title row (`AP Exceptions Tracker`), static over f90-149. The NetSuite crop starts below the app header (clip [224,124]-[1280,580]) because the left window covers the header's `NetSuite` mark; the vendor bill and `PO-1031` stay. H-015 "cursor holds over invoice": the recaptured cursor rests at (1120,454) in the right-hand PO panel instead of over the bill's `Purchase order` field; no cursor is added or moved.

## D8. H-016 layout, held tracker frame, Slack in-point, exact 120 px pan
Two stage cards (kit-card): tracker rows 1-6, columns Invoice-Owner (clip [0,76]-[836,352]); Slack `#ap-escalations` with two messages (clip [220,76]-[776,284]). The tracker interval ends at f149, so the real frame 149 is held as a PNG still 5.0-6.0 (row highlight settled from f146). Slack starts at f180, the first frame with the capture's cursor hidden; f150-179 would show a second cursor beside the tracker's moving one. The tracker video is placed at [375.652,172] so `tracker-row-inv-48210` (f141) lands 120/1.15 world px left of the H-014 framing centre: camera x -510 -> -390, the specified 120 px pan, with the INV-48210 row at frame centre. The clip's own cursor performs the H-016 "(780,350) -> sheet row, 550 ms" beat (f120-137 = 30.0-30.6 s).

## D9. Camera returns are real moves (no instant reset)
camera.js's only instant pose (`reduced: true`) writes `tl.set`, which the prompt's seek-safety rule forbids, so the stage beats get wide framing by moves: 5.4-6.0 (H-016 pulls back to 1.0 before the H-017 hard cut; not in the storyboard) and 22.0-22.7 (H-022's 1.1 push holds through H-023/H-024 and returns with the H-025 crop drift). The scene therefore ends wide, matching HK-03's frame 0. Only camera.js's own frame-0 wide pose uses `tl.set` (kit-owned, KIT-02 D6).

## D10. H-025 / H-026 crops are real frames in flat windows
Gmail = the Kestrel message at its own clip time (f660-779), NetSuite = vendor bill f480-539 (cursor hidden, twice), Slack = f180-299; 0.75 scale, 1 px hairline windows (no stage shadow, so `Why?` stays the only stage card). They drift 30 px outward (kitDgDrift) and fade 1 -> .15 over 600 ms at H-026.

## D11. Product colours in the capture
The Slack logo in the clip's browser tab bar contains cyan-range pixels (third-party brand mark baked into the capture), visible only in the H-014 full frame before the zoom crops the tab bar (~26.0-27.0); the Slack sidebar logo is cropped out everywhere. Tracker `Escalated` / `Approval Required` glyphs are orange product status marks. Nothing in the stage layer is cyan (QA: 0 visible CSS cyan). Weighed and left; never painted over (product capture).

## D12. Storyboard items not built here
No VO captions, SFX or music (prompt; HK-00 D2, AUD-01). H-021's cursor and tick-click are dropped (D2). H-024 "outlined warning glyph" and H-026 "warning triangle" are the question circle (KIT-05a D22, decision 9). The kit's `Illustrative comparison` tag stays on the H-021 / H-022 panels (kit default).

## D13. Process
`history begin --who opus --label "HK-02"` ran first (nothing changed by the person since HK-00). The scene is generated by `work/build-hk02.mjs` (static guards: frame-grid timing, no clocks / randomness / fetch / media control, no `tl.set` in scene calls, no cyan outside identity's executing-node rule, no audio or caption host). `work/qa-hk02.js` is the seek / cyan / source QA (evaluate in the preview page). Registry searched ("split screen two windows slide apart", "floating app window frames pan", "video crop window card"): nothing fits beyond what KIT-05a/05f already rejected; the window slides use the kit's `kitDgTween`.

## D14. Incoming orbit node held at 324 deg (added by HK-03, owner HK-03 D1) **owner**
The incoming H-027 layer's orbit node no longer rests at the kit's 240 deg: one zero-duration kit hold `kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: 0, duration: 0, from: 324, to: 324 })` follows the incoming `kitLifecycleSetup`, so HK-03 can run KIT-04 D10's node path (324 -> 614 deg) without crossing the open gap. No motion in this scene; it is visible only in the incoming layer (25.7-26.0). Rebuilt and re-QA'd: 81 animated elements, 0 mismatches, 0 cyan, 0 source gaps, 0 Gartner frames. Change this hold only together with `NODE_ANGLES` in `work/build-hk03.mjs` (see `work/HK-03-deviations.md` D1).

## D15. Recaptured pointer and retained still
The recaptured sidecar preserves all anchor samples. Pointer rest moves (280,384) -> (1120,454) on f60-92 (NetSuite f60-89, tracker f90-92); the pointer glides f93-120 rather than jumping at f120. The tracker hover still lands f138. Cursor visibility flags are unchanged; the recorded pixels fade over six frames before hiding or after showing. The retained f149 PNG differs from the new decoded f149 by at most 8 levels, with no pixel over 20 levels. No camera or geometry change was needed.

## Notes for HK-03
- Frame 0 of HK-03 must equal this scene's 26.0: camera wide, identity `lifecycle` with `kitLifecycleSetup({ labels: "pairs", drawn: false, revealed: [], link: false })` plus the `orbit` with its node held at 324 deg (D14), `CLOSED LIFECYCLE` visible.
- The incoming layer here never draws the ring; HK-03 draws it from 0 (KIT-05f D8).

## Owner decisions (2026-11-23: the agent's recommendations accepted)
Binding for HK-03, VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk02.mjs`. Cite them; do not re-ask.
- **owner: Gartner stays off (D1).** H-025 shows `Why?` and the McKinsey line only. The Gartner line is a tracked release item, not a blocker for later steps: it may appear only after someone verifies the wording against Gartner's 2025-06-25 primary release and sets `data-kit-gartner="verified"` + `data-kit-gartner-source` in the builder. Never paraphrase it, never weaken `kitWhySources`. Read the storyboard H-025 SCREEN line as McKinsey only.
- **owner: clip intervals (D2-D4).** f420-479 (ERP click) and f540-659 (Kestrel composite) stay unmounted; H-021-H-024 remain the abstract stage panels and stage sheets. Do not re-mount them to "use the full film".
- **owner: H-014 framing (D5).** 1.15 on `document-page` with the dot grid right of the clip edge (no clamp, KIT-02 D8); `Calder & Vance Supply Co.` readable only in the wide first ~0.8 s.
- **owner: H-015 match cut (D6-D7).** The cut matches `INV-48210` PDF -> NetSuite (pose recomputed from measured rects; `PO-1031` visible both sides); the windows hold by repeating their own static 1 s intervals.
- **owner: H-016 layout (D8).** Two stage cards, held real frame 149, Slack from f180 (cursor hidden), exact 120 px pan to the INV-48210 row.
- **owner: camera return moves (D9).** Pull-backs 5.4-6.0 and 22.0-22.7 stay as eased moves (no `tl.set` resets); the scene ends wide.
- **owner: capture colours (D11).** The recorded Slack logo (cyan-range pixels, ~26.0-27.0) and orange tracker status glyphs are product capture, not stage cyan; never painted over.
- **owner: reading windows (notes).** H-025 McKinsey 2.0 s of 4.8 s stands (KIT-05a D22); the `line_unread` warnings on `CLOSED LIFECYCLE` / `AP Specialist` are a film-end artefact and disappear when HK-03 lands.

## Notes for future agents (all)
- Rebuild: `node work/build-hk02.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk02.js` in the preview page (expect 0 mismatches, 0 cyan, 0 source gaps, 0 Gartner frames). Never hand-edit `compositions/hk-h2-problem.html`.
- The builder reads `assets/kit/snippets/`; after a kit sync re-run it so the scene picks up kit changes.
- VO-03 / VO-04 captions: H-021's VO "Automation can complete every click" stays conditional; no caption may call the result verified, matched or posted.
- AUD-01: H-021's tick-click is dropped (D2); the other SFX cues are the storyboard's (H-014 paper-slide 200 ms, H-015 slide-snap 100 ms, H-016 whoosh-short 0 ms, H-017 pop-card 100 ms, H-018/H-019 tick-key 100 ms, H-022 / H-024 glitch-short on the glitch frames 42.1 / 46.5, H-023 paper-slide 0 ms, H-025 whoosh-short 0 ms, H-026 low-thud-contain 1400 ms).
- HK-03 prompt conflict: its step 1 says "At 52 begin with the specified 300ms zoom-through". KIT-05f D8 (owner) puts that zoom in HK-02 (25.7-26.0 local, already built); HK-03 starts on the settled incoming frame and adds no zoom-through.
