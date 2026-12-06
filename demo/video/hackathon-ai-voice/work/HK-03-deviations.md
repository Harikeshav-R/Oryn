# HK-03 deviation register (2026-11-23)

For HK-04 (H-037 incoming frame), VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running `work/build-hk03.mjs` or `work/build-hk02.mjs`. Everything here differs from the HK-03 prompt, the storyboard (H-027-H-036) or the inventory (STG-01, STG-03, FX-02, GAP-STG-H-orbit, GAP-STG-H-lifecycle). Earlier owner decisions applied are cited, not re-asked. Owner decisions taken on this register (2026-11-23, the agent's recommendations accepted) are marked **owner** and summarised in "Owner decisions" at the end.

## D1. Node path: KIT-04 D10's 324 -> 614 deg, with HK-02 holding the incoming node at 324 deg **owner**
The prompt asks for the D10 advances (H-027 +40, H-028 +40, then +30 per entry, ending at 254 deg) AND for frame 0 to equal HK-02's last frame. HK-02's incoming layer first mounted the static `orbit` with its node at the kit rest angle 240 deg; from 240 the only clockwise travel that avoids the 32 deg gap (`kitOrbitCheckPath` throws past 280.3 deg) is 40 deg, and 240 -> 324 crosses the gap. The first HK-03 pass therefore moved the node only 240 -> 274 deg.
Owner chose option (b): `work/build-hk02.mjs` now adds one zero-duration kit hold `kitOrbitNodeTravel(tl, "#SCENE-orbit", { at: 0, duration: 0, from: 324, to: 324 })` after its incoming `kitLifecycleSetup` (no motion in HK-02; the node simply rests at 324 deg in its incoming layer, visible 51.7-52.0). HK-03 runs D10 exactly: H-027 324 -> 364 (0-0.7 s, expo.out, follows the drawing ring), then one 0.5 s power2.inOut advance at each entry start: H-028 -> 404, H-029 -> 434, H-030 -> 464, H-031 -> 494, H-032 -> 524, H-033 -> 554, H-034 -> 584, H-035 -> 614 (= 254 deg), held through H-036. Never in the gap, always ink. HK-02 was rebuilt and re-QA'd (81 animated elements, 0 mismatches, 0 cyan, 0 source gaps, 0 Gartner frames); the seam is unchanged (dot-grid anti-aliasing only).
Rejected: fading the node out at 240 and back in at 324 (reads as passing through the open gap).

## D2. No zoom-through, no outgoing layer, no transitions.js (owner KIT-05f D8)
The prompt's step 0/1 ask for `kitTransition(... "zoom-through")` at 52. KIT-05f D8 (owner) and HK-02 own the H-026 -> H-027 zoom (HK-02 local 25.7-26.0). HK-03 adds none, so `transitions.js` is not copied (no call would use it). Seam proof: 51.967 vs 52.000 differ only by dot-grid anti-aliasing (notes); the ring starts drawing on 52.033.

## D3. Bindings: `lifecycle-heading`, not `lifecycle-label`; `wordmark` declared, not drawn
The prompt says bind `lifecycle-label` and `wordmark`. In the kit `lifecycle-label` is the overlay variant's current-step label (KIT-04 D19, launch L-059-L-072); the full lifecycle's `CLOSED LIFECYCLE` is bound to `lifecycle-heading`, which the scene declares (default `CLOSED LIFECYCLE`). The overlay is not mounted, so `lifecycle-label` is not declared (a key with no element would be a dead Studio control). `wordmark` is declared with the root default `Oryn` (HK-00 D5) and is not drawn: no H-027-H-036 entry shows the wordmark; the central open O is the orbit mark.

## D4. `Authorize · Execute` pair label moved 30 px down **owner**
The kit pair sits at [888,320]; the storyboard's execution card is "near x935 y330" with the label "below". The builder moves only that pair's `top` to 350 px (`P3_FROM` guard fails if the kit markup changes) and puts the execution card at [900,298,72,40] above it. All other kit labels, nodes and the ring are unchanged. The kit snippet is not edited; the move lives in the scene builder only.

## D5. Scene artifacts: textless and abstract (KIT-04 D18)
Exact strings on screen: the fourteen names, the six pairs, `CLOSED LIFECYCLE`, and the six kit microcard labels (`Suggested`, `Owner approval`, `Independent readback`, `Human correction`, `Bounded change`, `Regression suite`, GAP-STG-H-lifecycle). The builder rejects any other text and any `Verified` / `Approved` / `live` / check glyph. Abstract, textless stage cards: H-028 desktop (window + "on" toggle for consent: the storyboard's "consent check" is not drawn as a check), H-029 source card and evidence card (document glyph) with a 1.5 px connector, H-031 definition sheet and 3x3 test grid, H-032 execution card, H-033 incident frame, H-035 test grid. Gates (H-032 approval, H-035 release) are white bars with a 2 px ink outline laid across the ring, drawn by stroke in 10 frames. Glyphs are original 1.5 px outlines (person without a check, bounded sheet, question circle copied from KIT-05a). Microcards are the kit shells, repositioned; `Suggested`, `Human correction` and `Bounded change` gain a 20 px glyph (+28 px width).

## D6. H-033 incident triangle -> question circle (decision 9, KIT-05a D22)
The storyboard's "outlined incident triangle" is an incident frame holding KIT-05a's question circle (investigation). No triangle anywhere.

## D7. Layout choices the storyboard leaves open **owner**
`Suggested` reviewer card upper-left [188,84,136,44] (KIT-04 D18: no room above the ring). Source card centre x376, evidence card centre x530 (inside the ring), per "x375 / x530". H-034 "two cards on the bottom arc": `Bounded change` [288,566] left and `Human correction` [828,566] right of the bottom labels (inside the ring there is not 340 px of width); the "line draws 500 ms" is an elbow joining them below the labels at y624 (6 px above the reserved strip in the wide frame). H-035 test grid inside the lower-left arc [478,438], release gate between Re-evaluate and Release. `Owner approval`, `Independent readback`, `Regression suite` keep the kit positions. The builder rejects any overlap of labels, nodes, heading, orbit, cards, gates and connectors (pairs and their singles never coexist).

## D8. Frame quantization **owner**
Per the prompt (1/30 s), storyboard millisecond offsets are whole frames: H-031 "150 ms apart" and every pair reveal = 5 frames (0.167 s); card staggers 60 ms -> 2 frames; gates 350 ms -> 10 frames (0.333 s); H-036 pairs-out 0.15 s -> 5 frames (singles in at 9.167). KIT-01 D5's exact 60 ms applied to `kitStageEnter`, which this scene does not use.

## D9. Camera and the reserved strip (KIT-04 D22 harness suggestion, KIT-02 D6-D9)
The scene owns its framing: eight 0.6 s moves to 1.2 and the H-036 pull-back 1.2 -> 1 over 0.7 s (power2.inOut stands in for cubic-bezier(.16,1,.3,1), KIT-03 D10 / KIT-04 D17; H-027's ring draw is the kit's expo.out). At 1.2 the frame crops far labels and cards at its edges (accepted, KIT-04 D22). The ring stroke passes behind the y630-688 strip in H-028-H-033 framings; no label, node, card, gate or connector enters it on any sampled frame (builder guard, notes). No `reduced: true`; camera.js's own frame-0 wide pose is the only `tl.set` (kit-owned, KIT-02 D6).

## D10. Reading windows (storyboard windows stand, KIT-03 D19 / KIT-05a D22)
H-036's twelve new single labels are fully shown 61.367-62.0 (0.63 s; a one-word label needs 0.8 s by the 0.5 + 0.3 s rule): `line_unread`, storyboard-limited, not extended into H-037. Every pair label is readable for at least 0.97 s (`Re-evaluate · Release`); `Observe` / `Understand` for 8.7 / 7.8 s.

## D11. Not built here
No VO captions, SFX or music (prompt; HK-00 D2; AUD-01 owns H-027 whoosh-short 0 ms, H-028 tick-key 100 ms, H-029 tick-key 200 ms, H-030 pop-card 150 ms, H-031 tick-key 150 ms, H-032 tick-click 250 ms, H-033 tick-key 200 ms, H-034 slide-snap 250 ms, H-035 tick-key 100 ms, H-036 whoosh-short 0 ms). No cyan and no executing node anywhere (KIT-04 D13/D24); no `kitVerifiedRingClose`; the mark is open on every frame.

## D12. Process
`history begin --who opus --label "HK-03"` ran first (nothing changed by the person since HK-02; only the HK-02 register was edited outside the app). Registry searched (`catalog --query` "circular lifecycle diagram ring stages", "gate barrier draw line connector", "camera pull back reveal diagram"): `flowchart`, `outline-draw`, `pull-back-reveal`, `conic-progress-ring` and the rest own their timelines or were already rejected by KIT-04 / KIT-05a / KIT-05b; camera.js owns the world. Nothing installed. `work/qa-hk03.js` is the seek / cyan / open-mark / gap QA. Preview: `npx hyperframes preview` answers 200.

## Owner decisions (2026-11-23: the agent's recommendations accepted)
Binding for HK-04, VO-03 / VO-04, AUD-01, HK-assemble and anyone re-running either builder. Cite them; do not re-ask.
- **owner: D10 node path via an HK-02 hold (D1).** HK-02's incoming orbit node rests at 324 deg from its scene time 0; HK-03 advances it 324 -> 614 deg (D10). Never revert either half alone: the pair keeps the H-026/H-027 seam identical and the node out of the gap. If the kit's rest angle, gap or D10 path ever changes, change `NODE_ANGLES` in `work/build-hk03.mjs` and the 324 hold in `work/build-hk02.mjs` together and re-QA both scenes.
- **owner: `Authorize · Execute` at top 350 (D4).** The execution card sits above it near (935,330).
- **owner: bottom cards outside the ring (D7).** `Bounded change` left, `Human correction` right of the bottom labels, joined by the elbow line at y624, 6 px above the reserved strip.
- **owner: frame quantization (D8).** 150 ms -> 5 frames, 60 ms -> 2 frames, 350 ms -> 10 frames, H-036 pairs-out 5 frames.
- **Applied without re-asking (earlier owner decisions):** no zoom-through in HK-03 (KIT-05f D8, D2 here); H-036 singles 0.63 s stand (KIT-04 D9 / KIT-03 D19, D10 here); question circle for the incident (decision 9, D6); no cyan, open mark on every frame (KIT-04 D24).

## Notes for future agents
- Rebuild: `node work/build-hk03.mjs` from `demo/video/hackathon/`, then lint / check and evaluate `work/qa-hk03.js` in the preview page (expect 0 mismatches, 0 cyan, 0 rings not open, 0 node-in-gap). Never hand-edit `compositions/hk-h3a-lifecycle.html`.
- H-037 is a hard cut (storyboard TRANSITION), so HK-04 starts on its own first frame; HK-03 ends on the settled H-036 frame (wide, fourteen single labels, link on, every card and gate, node at 614 = 254 deg). Any future crossing transition here would be HK-03's (KIT-05f D8), never HK-04's.
- The ring stroke (only) passes behind the y630-688 strip while the camera is at 1.2 (H-028-H-035, D9); VO-03 / VO-04 captions there sit over the stroke, never over a label or card. The wide H-036 end frame keeps everything above y630.
- Known HK-02 warning: `line_unread` on `AP Specialist` (0.13 s) comes from HK-02's own crossing zoom (H-026 -> H-027), not from a missing HK-03; it is HK-02's, storyboard-limited.
- `NODE_ANGLES`, `ART`, `MC`, `GATE` and `LINES` in the builder are the editable layout; the guards re-check collisions, the strip (on 31 samples of every camera move, incl. the pull-back), safe framing and the gap on every build.
- HK-04 (H-037-H-047, `hk-h3b-ai`) builds on diagrams.html `ai-boundary`; KIT-05b D23 owner decisions bind it (gate opens at the H-040 cut, `Suggested` placement, no ShieldCheck, unlabelled blocked branch, route wording kept exact and never presented as running). Mount `kitAiSetup` first and use the KIT-05b timing positions with scene-local time = absolute - 62.
- VO-03 / VO-04: H-036's VO is "Private evidence,"; captions must not call the lifecycle running, verified or live.
