# KIT-04 deviation register (2026-11-22)

For agents building HK-xx and LK-xx scenes on the identity kit (`snippets/identity.html`) and for KIT-05e (end card) and KIT-05f (morphs, glitch). Everything here differs from the inventory (STG-02, STG-03, FX-05, GAP-STG-*), the storyboards or the KIT-04 prompt. Owner decisions (2026-11-22, the agent's recommendations accepted) are marked **owner**; they are summarised in D24.

## D1. Missing inputs: no verification records, no product screens
The kit has no SC22 readback (H-094) and no SC29 cohort records (L-142). The harness shows an explicit, dashed `[HARNESS] verification event ...` / `[HARNESS] cohort event ...` marker at the beat; it never draws product UI, readback cards or `Verified`. Execution (cyan) is driven by an explicit `executing` flag in the harness steps, labelled on screen in the harness only. FX-05 against a real readback is PENDING (notes).

## D2. Decision 2 supersedes the conceptual closures
H-007 conceptual closure, the L-032/L-033 seal, its 300 ms close/reopen, the `Verified` label and the ring-close sound at reveal are superseded by section 4 decision 2 and GAP-STG-H-close / GAP-STG-L-06. The current storyboard text already agrees (H-007 "ring stays open", L-032/L-033 "open ... no ring closure"). The snippet renders no `Verified` text and owns no sound; the harness builder fails if `Verified` appears in its markup. Intro, reveal and lifecycle marks stay open on every frame (QA, D21).

## D3. Ring-close timing (FX-05, GAP-STG-L-12)
`kitVerifiedRingClose` adds close 0.4 s, hold 0.4 s, reopen 0.3 s (0.3-0.4 allowed), `power2.inOut`, on the caller's timeline. L-142's old 300 ms close is replaced. L-142 now closes at +0.2 s and holds to the entry's end (+1.0 s), so the reopen (1.0-1.3 s) falls in L-143: the harness mounts L-142-L-143 as one scene. If the film splits them, call `{ reopen: false }` in the L-142 scene and `kitVerifiedRingReopen(tl, rings, 0, { from: "<L-142 scene id>" })` in the next. H-094 closes at 0.0 s (ring-close SFX at 0 ms), reopen 0.8-1.1 s carries 0.1 s into H-095. The close animates the rings' own dash (`328 32` -> `360 0`, drawn clockwise across the gap), not a separate arc element.

## D4. API extension: verification is a required argument **owner**
The integration table says `kitVerifiedRingClose(tl, ringPath, at)`. The kit's signature is `kitVerifiedRingClose(tl, ringPath, at, verification, opts)`: `verification = { event: "independent-readback" | "cohort-3-of-3", visibleAt, readbacks: 3, verified: 3 }` is required, so "submission alone does not close" is enforced, not just documented. It throws without it, for any other event (`submitted`, `owner-approval`), for a cohort below 3/3, when `at` is before `visibleAt`, and off the 30 fps grid. `opts = { reopen: 0.3 | false, reduced }`. The first three arguments are unchanged.

## D5. Node rides the middle ring (GAP-STG-H-orbit)
H-027 says the node travels along the outer ring; the design and GAP-STG-H-orbit put it on the middle ring (r 31). Followed the inventory in every state (H-006, H-027-H-036, L-030). It never enters the 32 deg gap: `kitOrbitCheckPath` throws, QA checks every frame.

## D6. One stroke rule, stated in px
STG-02 says 1.5-unit strokes in a 100-unit viewBox; GAP-STG-H-orbit / GAP-STG-L-04 say 2 px ink. Rule: the mark renders at 133.333 authored px (4/3 px per unit), so 1.5 units = exactly 2 px authored, 3 px delivered. A scene that changes `--kit-orbit-size` scales the stroke with it (1.5 x size / 100 px). The lifecycle ring is 2 px (overlay 1.5 px). The wordmark O stroke is 0.11 em (FX-05), 8.8 px at the 80 px wordmark.

## D7. "4-unit node" read as its diameter **owner**
The node is 4 units across (r 2): 5.3 px authored, 8 px delivered; small on the 133 px mark. If 4 units was meant as the radius it would be 10.7 px authored; change `r` on `#SCENE-node` and `KIT_ORBIT.nodeR` together.

## D8. All three rings are open
STG-02 calls the identity "open-ring"; L-025 says "the open outer gap"; GAP-STG-L-04 says three rings resolve with the northeast gap; GAP-STG-L-05 says the node never crosses the gap on the middle ring. All three rings carry the same 32 deg gap centred on one o'clock (path 284-316 of 360). The wordmark O carries the same gap.

## D9. Lifecycle labels: pairs and singles, per cut
Both sets exist in the markup. Hackathon H-028-H-035 uses the GAP-STG-H-lifecycle pairs (`Observe`, `Understand` alone, then `Review · Publish` ... `Re-evaluate · Release`); at H-036 `kitLifecycleLabels` dips to the fourteen single labels (pairs out 0.15 s, singles in 0.2 s, never a crossfade) so "all fourteen labels" holds in the final neutral loop. Launch uses single labels: the large ring at L-165, and the overlay at L-059-L-072 shows only the current step's label (`lifecycle-label`). H-036's singles are on screen about 0.65 s before the 1 s entry ends (check `line_unread`); storyboard-limited.

## D10. Exact spacing versus illustrative angles
Nodes sit at exactly 360/14 = 25.714 deg, clockwise, with Publish at twelve o'clock: that puts Observe on the upper-left arc (H-028), Authorize · Execute at three o'clock near the H-032 execution card (x935, y330) and Correct · Repair on the bottom arc (H-034). The identity node's advances are illustrative and deliberately different: H-027 +40, H-028 +40 (storyboard), then +30 per entry (324 -> 614 deg, ending at 254 deg, short of the gap).

## D11. Path traces and scale reveal are separate helpers
`kitOrbitAssemble` is STG-02 / H-006 (radius .65 -> 1, 0.7 s, 60 ms stagger; it tweens `r`, so stroke width stays 2 px). `kitOrbitTrace` is GAP-STG-L-04: L-024 draws rings 1-2 to 45 % over 0.8 s (100 ms stagger), L-025 continues them from 45 % and adds ring 3, 0.8 s each, 100 ms stagger. 45 % is the kit's choice ("begin tracing"). Pass `from` to carry progress across a cut; QA confirms ring 1 never decreases across the L-024/L-025 boundary.

## D12. GAP-STG-L-05 node travel
L-030: one 180 -> 240 deg move (60 deg, 0.8 s, `power2.inOut`), the centre node fading out and the ring node in over 0.2 s at the same time. The centre node (`#SCENE-core`) is a kit element for L-023-L-029; the collapse into it (L-023) is APP-02 / FX-03.

## D13. Cyan: storyboard launch lines versus decision 3 **owner**
Decision 3 and the prompt: cyan only while a simulator, job or regression run executes. Launch lines that ask for more cyan: L-060 Understand ("current node cyan"), L-061 Review, L-062 Publish ("cyan node goes neutral after publication"), L-063 Compile, L-065 Authorize, L-067 Verify, L-068 Diagnose, L-069 Correct, L-072 Release ("cyan during release action"). Followed decision 3: the harness marks `executing: true` only at L-064 Simulate, L-066 Execute and L-071 Re-evaluate, 0-0.7 s (STG-03's 700 ms operation), then the node turns ink (current, stopped). Every other current node is ink, every other node neutral white. Hackathon H-027-H-036 has no execution at all.

## D14. Reduced motion
STG-02: static open mark. FX-05: no ring motion; the ring stays open and the product's readback text carries the status (`kitVerifiedRingClose(..., { reduced: true })` adds no tween and returns `reduced: true`). STG-03 asks for a "neutral ordered list with current label": with `reduced: true` the lifecycle helpers jump to their end states at `at`; a step marked executing is still cyan for its window because that colour is status, not motion. A text-list fallback for the clickable product build is out of the kit's scope.

## D15. Static closed end-card variant
`data-kit-closed="verified-release"` on `.kit-orbit` / `.kit-wm` draws the rings closed with no animation. Allowed only in the launch end card after L-142's verified 3/3 release (decision 2; LK-12). The hackathon end card (H-148) stays open per its storyboard. QA allows the variant only in the harness QA scene.

## D16. Wordmark build
The O is drawn (a 0.76 em cell holding a 0.72 em ring, 0.11 em stroke, same gap), never typed. The `wordmark` binding sits on a visually hidden source span; `kitWordmarkBuild` renders the letter cells from the bound value (must start with `O`) once at build. Letters are separate boxes so they can slide per letter (L-031 80 ms stagger), which means no font pair kerning is applied between them; spacing is advance + -0.04 em. The O cell sits 0.09 em from the `r` stem. Lockup: H-007 centres the wordmark on (640,330); the launch harness sets it start-aligned at x750, right of the mark (L-031 "assembles to the right"). L-033 "product name stays centered" is left to LK-02.

## D17. Chips
Five stage chips (`.kit-card`, 2 px ink, 6 px shadow), Plex Mono 500 13/18, 48 px high, widths 148-248 px (each label plus 16 px padding; the helper throws if a bound label would not fit), a pentagon around the mark: c1 upper-left, c4 upper-right, c2/c3 flanking, c5 below. STG-02 says y180-440; c5 ends at y456 to clear the mark's outer ring. Convergence: 0.8 s default, H-010 0.7 s (GAP-STG-H-chipdetail); labels fade over the first 0.2 s, before any outlines overlap (QA, every frame), chips fade over the last 0.2 s at scale .12. The morph into `Governed agent` or the mark is FX-03 (KIT-05f). The storyboard ease cubic-bezier(.16,1,.3,1) is approximated with `expo.out` (no CustomEase in the kit).

## D18. Microcards are shells; micro-compositions belong to scenes
The six microcards (`Suggested`, `Owner approval`, `Independent readback`, `Human correction`, `Bounded change`, `Regression suite`) are label-only stage cards placed outside the ring in two columns, clear of every label. GAP-STG-L-09's ten launch micro-compositions and the hackathon artifacts (consent desktop card, source/evidence cards and connector, definition sheet, test grids, approval and release gates, execution card, incident triangle) are HK/LK scene work. H-030's "reviewer card above the orbit" has no room (ring top y100, labels to y62), so `Suggested` sits upper-left.

## D19. Overlay variant and heading
The overlay ([930,100,260,260]) sits on a white stage card so it reads over product frames; ring r 92, nodes 11 px, labels hidden, the current label (`lifecycle-label`, Plex Mono 600 14/20) at [930,330,260,20]. `kitLifecycleProgress` throws if that label differs from the scene's first step. `CLOSED LIFECYCLE` sits inside the ring under the mark (y412): there is no room above the ring.

## D20. Extra variables and helpers
Beyond the table's `wordmark`, `agent-chip-1..5`, `lifecycle-label`: `identity-credit` and `identity-track` (H-007/H-008 credit lines, STG-02 exact content) and `lifecycle-heading`. Helpers beyond `kitVerifiedRingClose`: `kitIdFade`, `kitOrbitAssemble`, `kitOrbitTrace`, `kitOrbitNodeTravel`, `kitVerifiedRingReopen`, `kitWordmarkBuild`, `kitWordmarkIn`, `kitChipsIn`, `kitChipsConverge`, `kitLifecycleSetup`, `kitLifecycleDraw`, `kitLifecycleReveal`, `kitLifecycleLabels`, `kitLifecycleLinkIn`, `kitLifecycleProgress`, `kitLifecycleCardsIn`. The fourteen names, pairs and microcard labels are fixed exact content, not variables.

## D21. Seek safety
Every change goes through one primitive that writes the starting value as an `immediateRender` hold at 0, places instant changes on the frame grid (a change at 0 becomes the hold), refuses overlapping or discontinuous changes of the same property, and uses `fromTo` with both ends. Node and label states are a `data-kit-state` attribute changed by zero-duration `fromTo` (CSS styles the states). No `tl.set`, `onUpdate`, timers, randomness or repeats. QA: every frame forward, reverse and 300 seeded random seeks reproduce in all 25 harness scenes.

## D22. Harness choreography (not storyboard motion)
Camera moves: H-008 1 -> 1.04 over 1.1 s (camera.js's maximum), L-025 1 -> 1.08, L-028 1.08 -> 1, H-028-H-035 one 0.6 s move per entry to the active arc at 1.2, H-036 1.2 -> 1 over 0.7 s. At 1.2 the frame crops far labels and cards at its edges; HK-02 owns the final framing. QA scenes `qa-identity` (hackathon 30 s), `qa-lifecycle` (launch 40 s) and `qa-reduced` (launch 50 s) sit outside identity beats. `window.__kitIdHarness` and `.kq-marker` are harness-only.

## D23. Registry and checks
Registry: `catalog --query` "orbit ring logo reveal", "open ring logo mark", "circular lifecycle diagram cycle", "ring close check verified", "chips converge cluster", "stroke draw circle"; `radial-surround`, `locked-nucleus-orbit`, `state-chip-rail` and `svg-stroke-trace` were added to a throwaway project and read. Not used: each owns its stage, exit and timeline, measures path length or uses `gsap.set` / `tl.set` snaps and drift repeats, and none has an open-gap ring or a verification gate. Check (both harnesses: 0 errors): warnings left are `film_silent`/`audio_none`, `first_frame_empty`, `dead_stretch`, `composition_file_too_large` (scenes inline whole snippets), `text_below_floor` (chip, microcard and credit type are spec sizes 13-14 px authored; harness markers), `line_unread` (H-036 singles, D9; harness markers).

## D24. Owner decisions (2026-11-22: the agent's recommendations accepted)
- **owner: verification is a required argument (D4).** `kitVerifiedRingClose(tl, ringPath, at, verification, opts)` is the kit API; the integration table's three-argument form is its prefix. Every HK/LK call passes `{ event: "independent-readback", visibleAt }` (H-094) or `{ event: "cohort-3-of-3", visibleAt, readbacks: 3, verified: 3 }` (L-142), with `visibleAt` = the scene-local frame the product readback is visible in the clip (read from its sidecar). Never pass an event the screen does not show; never weaken the guard.
- **owner: the node is 4 units across (D7).** r 2 units, 5.3 px authored, 8 px delivered. Do not enlarge it.
- **owner: cyan only on Simulate, Execute, Re-evaluate (D13).** In L-059-L-072 only L-064 Simulate, L-066 Execute and L-071 Re-evaluate are `executing: true`, for the 0.7 s operation (`until: 0.7` scene-local, or the run's real window from the clip). The current node of every other entry is ink (`executing: false`), which overrides the launch lines L-060, L-061, L-062, L-063, L-065, L-067, L-068, L-069 and L-072 that ask for cyan. Hackathon H-027-H-036 and L-165 have no executing node. Record this in each LK scene's notes as a decision-3 override, not a defect.
- **owner: launch lockup keeps the wordmark right of the mark (D16).** L-031-L-033: the mark stays centred on (640,330) where L-030 left it and `Oryn` assembles start-aligned at x750 (`data-align="start"`, `--kit-wm-x:750px`), as L-031 says. L-033 "product name stays centered" is read as "stays in place"; do not re-centre the group with a move. The hackathon H-007/H-008 wordmark is centred alone (the orbit resolves into the O; the morph is KIT-05f).

## D25. Notes for future agents
- Mount order: `fonts.css`, stage.html `style`, identity.html `style`, markup inside `#SCENE-world`; scripts: stage `script`, `camera.js` (if used), identity `script`, then your calls. Chips, microcards and the overlay need `.kit-card` from stage.html.
- Call `kitLifecycleSetup` once per lifecycle before any other lifecycle helper; append every call in time order. A helper that animates a property another helper already animated must start from its end value (it throws otherwise).
- Close a ring only at the frame the readback is visible, with the event object; never at a submit, approval or release click. Pass `{ reduced: true }` in a reduced-motion render.
- `executing: true` needs a finite `until`; the next step's `at` neutralizes the prior node; `current: null` gives the final neutral ring.
- Rebuild the harness and run `qa-identity.js` after any change to identity.html (`work/KIT-04-notes.md`).
