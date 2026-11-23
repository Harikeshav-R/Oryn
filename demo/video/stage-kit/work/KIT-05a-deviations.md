# KIT-05a deviation register (2026-11-22)

For agents building HK-xx and LK-xx scenes on the diagrams kit (`snippets/diagrams.html`) and for KIT-05b (AI boundary, same file), KIT-05d (FX-04 hatch sweep) and KIT-05f (FX-02 paper wipe, zoom-throughs). Everything here differs from the inventory (STG-06, STG-07, GAP-STG-H-mismatch / -stat / -sources / -paperwipe), the storyboards or the KIT-05a prompt. Owner decisions (2026-11-22, the agent's recommendations accepted) are marked **owner**; they are summarised in D22.

## D1. Missing inputs: no crops, no Kestrel fixture, no matching fixture, no Gartner check
The kit has no Gmail / NetSuite / Slack crops (H-025, H-026), no APP-02 Kestrel v1/v2 fixture (H-023) and no authorized matching fixture (H-021, H-022). The harness shows dashed `[HARNESS] ... crop slot (APP-0x)` boxes; the snippet draws abstract paper sheets that carry only `Kestrel Components` and `Handling fee $38.50`, and abstract, nonnumeric field marks with `Illustrative comparison`. No primary-source check of the Gartner 2025 forecast exists, so the Gartner line is hidden by default (D5). Nothing draws app UI, records, amounts or a cursor.

## D2. H-021 / H-022: decision 14 and GAP-STG-H-mismatch versus the storyboard **owner**
The current storyboard already follows decision 14 (abstract differing bars, `Result not verified`, outlined question glyph, no amounts), so the panels follow it. GAP-STG-H-mismatch says to remove the scripted Submit click and its click sound. The kit draws no Submit or other control, no cursor and owns no sound. The storyboard H-021 still has "one illustrative click" on an abstract `Continue` control and `tick-click` at 650 ms: that is a cursor (FRT-01) beat for HK-02, not kit content. Recommendation: drop that click and its sound in HK-02 as GAP-STG-H-mismatch asks; if kept, it must land on an unlabeled abstract control and never on the result panel. The H-022 VO "and post the wrong result" stays a conditional ("Automation can ..."), which GAP-STG-H-mismatch requires.

## D3. Which mismatch labels show **owner**
Storyboard H-021, H-022 and H-024 show `Result not verified` (bound to `failure-label`). `Amount mismatch` (field) and `Business result: mismatch` (result), both with the not-equal glyph, are the `data-kit-labels="field"` variant of `failure-mismatch`, off by default because H-021 asks for "unlabeled bars". QA checks both variants. Recommendation: keep the storyboard default.

## D4. Glyphs: no warning triangle (decision 9) **owner**
Decision 9 reserves the warning triangle for Needs Revalidation. STG-07 asks for an outlined TriangleAlert beside the mismatch, H-024 an "outlined warning glyph", H-026 a "small outlined warning triangle". Followed decision 9: outlined question circle = `Result not verified`, `Business outcome: unverified`, `Investigation required` (the storyboard's own H-021/H-022 glyph); outlined not-equal square = `Amount mismatch`, `Business result: mismatch`; 44x20 neutral 45 deg hatch swatch beside `Unverified` (decision 11: never behind text); check = the completed click only. All ink; status is always text plus a distinct glyph.

## D5. GAP-STG-H-sources: Gartner hidden, McKinsey scoped **owner**
H-025 shows both source lines. The safe default omits the Gartner line: it is in the markup (`why-source-2`) but hidden while `data-kit-gartner="off"`; `kitWhySources` throws for `verified` without a primary-source URL in `data-kit-gartner-source`, and for a McKinsey line that does not start `McKinsey Global Institute, 2012` and name interaction workers. The verified two-line variant (Gartner at y544 above McKinsey at y566) is PENDING the source check. The storyboard line should be revised to McKinsey only until then.

## D6. Two statistic sizes: STG-06 versus GAP-STG-H-stat
`stat` (H-018-H-020) uses the STG-06 56-64 px values; `stat-exception` (H-138) uses GAP-STG-H-stat's 32 px headline `19.9% of invoices require manual exception handling` (two balanced lines) with `stat-source-2`. H-133-H-138 are outside this step's window: the group exists, HK-14 mounts it.

## D7. Cost / time card: no width tween, split cost value
- H-019 says the card "broadens"; width tweens are banned and a scaled border would distort. The card is the final [280,180,720,330] from H-018; in the cost-alone state column 1 is shifted +179 px (centred in the card), then slides to its half while column 2 fades in.
- H-018 asks ~64 px, H-019 56 px: the number is 56 px scaled 64/56 while alone, .95 -> 1 of that over 0.5 s, then 64 -> 56 px during the slide.
- `$9.90 / invoice` does not fit a 358 px column at 56 px. `stat-cost` is a visually hidden bound source; `kitStatBuild` renders `$9.90` (56 px) and `/ invoice` (Space Grotesk 500 24/30) from it (the KIT-04 wordmark pattern).
- STG-06 fades column 2 over 500 ms; the first pass started it with the slide and double-exposed `$9.90` and `11.6 days` (snapshot 36.033 s). Column 2 and the hairline now fade 2.2-2.7 s; the caption fades with the slide (2.0-2.5 s).

## D8. Role lines
Each role line's DOM text is exactly `Priya Nair · AP Specialist` / `Marcus Webb · AP Manager` (two bindings each: `role-N-name`, `role-N-title`); the ` · ` separator is in the DOM but not drawn because the name (Space Grotesk 700 24/30) and role (Plex Mono 500 13/18) sit on two lines, as H-017 specifies. At 24 px the single line would be 343 px, wider than the 300 px card. Exception slips are flat outlined shapes with field marks, no text.

## D9. Type sizes **owner**
Source lines are Plex Mono 500 12/16 (inventory 11/16; the prompt allows at least 11 px) for legibility at the 1.5 delivery scale; the cost/time caption is 14/20; `Illustrative comparison` 12/16. `check` reports `text_below_floor` on these and on the 13 px role labels: they are spec sizes, weighed and left (as KIT-03 D16).

## D10. Bindings
`failure-label` carries the central business-result label `Result not verified` (in `failure-click`, `failure-mismatch` and `failure-path`). The other STG-07 strings use suffix keys: `failure-label-2` `Clicks complete`, `-3` `Click completed`, `-4` `Amount mismatch`, `-5` `Business result: mismatch`, `-6` `Business outcome: unverified`, `-7` `Unverified`, `-8` `Kestrel Components`, `-9` `Handling fee $38.50`. Keys beyond the integration table: `role-1-name`, `role-1-title`, `role-2-name`, `role-2-title`, `stat-caption`, `stat-exception`, `stat-source-2`, `why`, `why-source-1`, `why-source-2`, `investigation`, `failure-tag`. The Ardent URL is the `data-kit-source-url` attribute of each stat card (107 characters do not fit the card at 11 px); `kitStatBuild` / `kitStatXIn` throw without it.

## D11. STG-07 split across steps
- H-012: the large check beside `Clicks complete` and the empty 1 px evidence frame are `failure-click` with `data-kit-click="single" data-kit-result="empty"`; the kinetic `Clicks complete ≠ verified outcome` and H-013 `Business result?` stay in type.html (KIT-03); not duplicated. HK-01 mounts them.
- L-016 `Submission timed out` toast is montage.html's dialog crop (KIT-01). L-017 (`Click completed`, `data-kit-label="click"`), L-018 (`Business outcome: unverified`, `data-kit-result="outcome"`, 80 px slide, hatched divider) and L-022 (`Unverified` status) are variants here, mounted by LK scenes; the L-022 hatch sweep is FX-04 (KIT-05d). The launch beats were rehearsed in the QA-only `qa-variants` scene.

## D12. Paper wipe is not here (GAP-STG-H-paperwipe)
Only the static states exist: v1 alone (`#SCENE-doc-v2` opacity 0) and settled v2 over v1 at the APP-02 overlap. The 600 ms cross-slide / paper-edge wipe is FX-02 (KIT-05f); the harness marks that window with a labelled slot and cuts to v2 at 0.6 s. The fee rectangle draws 300 ms after it (APP-02) and holds. The subtotal row is an abstract mark directly above the fee row; the film's real subtotal and total come from APP-02 (`kitDocBuild` throws if the fee does not follow the subtotal or if any other value appears).

## D13. H-024 path
Flat white boxes (1 px ink), dashed trace-gray (#6E6E68) connector revealed by a drawn mask in 600 ms, broken at x730-770, then idle: no tween touches the path after `Result not verified` fades in (2.6-2.8 s). The boxes fade in over 0.15 s: a slower fade double-exposed them over the still-opaque document (snapshot 46.15 s).

## D14. H-022 camera
`kitCameraToAnchor` 1 -> 1.1 on (640,340) over 1.1 s from the cut (camera.js's maximum duration); the result line ends at y589 delivered-authored, clear of the band.

## D15. Reading windows limited by the storyboard **owner**
H-025 McKinsey line: 2.0 s on screen, 4.8 s by 0.3 s per word; H-138 headline 1.0 s (needs 2.1 s) and its source 1.0 s (1.5 s). `check` also flags H-138 as the film's last line here (harness artefact: nothing follows it). Recommendation: as KIT-03 D19, the windows stand and the line is attribution, not narration; or hold the McKinsey line through H-026 if the owner wants it read.

## D16. First frame of H-017
The role cards rise from opacity 0 at the H-017 cut (storyboard "cards rise 10px, 500ms, stagger 80ms"), so frame 0 of that entry is the bone grid; `check` reports `first_frame_empty` for the harness root (also a harness artefact: it starts at 0 s with nothing mounted).

## D17. Registry searched, nothing installed in the kit
`catalog --query` "statistic card with source citation", "big number stat reveal", "comparison bars mismatch", "check mark draw", "broken dashed connector line", "role card person name title", "document page slide format change", "warning question badge". Added to a throwaway project and read: `mk-progress-stat` (count-up in `onUpdate`, which decision 10 and H-020 "no number change" forbid; `gsap.set` / `tl.set` visibility), `number-pop-in` (CSS blur filter, per-character spans that break `data-var-text`), `comparison-split` and `outline-draw` (own timelines, `gsap.set`), `page-slide` (writes labels with `textContent`; the wipe is KIT-05f), `success-check` (blur filter, a success mark the result side must never carry).

## D18. Truth rules enforced by the API
`kitFailBuild` throws on any digit or currency sign in a failure group, a check outside the click panel, or a business-result label that does not say mismatch or unverified; `kitWhySources` on an unverified Gartner line or a mis-scoped McKinsey line; `kitStatBuild` / `kitStatXIn` on a missing source URL, a source without publisher and year, or `Oryn` in the card; `kitDocBuild` on a fee not directly after the subtotal or any other value; `kitStatBroaden` without `kitStatIn`; every instant change off the 30 fps grid. The `qa-guards` scene proves all ten refusals. The harness builder also rejects `Verified`, `Submit`, `Continue`, cyan, CSS filters and banned APIs in the snippet.

## D19. Seek safety
Every change goes through `kitDgTween` (identity.html's `kitIdTween` pattern, copied): a hold at scene time 0, fromTo with both ends, no overlap or discontinuity per element and property, instant changes on the frame grid. Strokes draw with `stroke-dashoffset` on `pathLength` 360. No `tl.set`, `onUpdate`, timers, randomness or repeats. QA: every frame forward, reverse and 300 seeded random seeks reproduce in all nine harness scenes.

## D20. Harness-only choices
QA-only scenes `qa-variants` (60 s), `qa-reduced` (70 s), `qa-guards` (75 s) sit outside storyboard beats. `window.__kitDgHarness`, `.kq-marker` and `.kq-slot` are harness-only. Captions are the storyboard VO lines; VO-03 / VO-04 replace them.

## D21. Check warnings weighed and left (0 errors)
`composition_file_too_large` (scenes inline whole snippets), `text_below_floor` (D9), `line_unread` (QA-scene variants shown 1 s, harness markers, H-138: D15), `dead_stretch` (gaps between storyboard-timed scenes), `first_frame_empty` (D16), `film_silent` / `audio_none` (no audio). HyperFrames is now 0.9.84 (KIT-04 ran 0.9.83); the seek-safety rules held unchanged.

## D22. Owner decisions (2026-11-22: the agent's recommendations accepted)
- **owner: no H-021 click (D2).** HK-02 drops the storyboard's illustrative `Continue` click and its `tick-click` at 650 ms (GAP-STG-H-mismatch: no Submit or record action, no click sound). H-021/H-022 show no cursor at all. Record it in the HK-02 notes as a GAP-STG-H-mismatch override, not a defect.
- **owner: storyboard labels (D3).** H-021, H-022 and H-024 show `Result not verified` (`failure-label`, question glyph); `failure-mismatch` stays `data-kit-labels="result"`. The `field` variant (`Amount mismatch` / `Business result: mismatch`) exists for reuse only; do not switch to it in the hackathon problem section.
- **owner: no warning triangle (D4).** Decision 9 overrides STG-07's TriangleAlert, H-024's "warning glyph" and H-026's "warning triangle": question circle for not verified / unverified / investigation, not-equal square for mismatch, hatch swatch beside `Unverified`, check only beside the click. The triangle stays reserved for Needs Revalidation.
- **owner: Gartner omitted (D5).** H-025 shows `Why?` and the McKinsey line only (`data-kit-gartner="off"`, the snippet default) until someone checks the forecast wording against the Gartner primary source; then set `data-kit-gartner="verified"` and `data-kit-gartner-source` to that URL. The storyboard H-025 SCREEN line is read as McKinsey only. Never weaken `kitWhySources`.
- **owner: storyboard reading windows stand (D15).** H-025's McKinsey line (2.0 s) and H-138's headline and source (1.0 s) keep their storyboard windows; they are attribution, the subtitle strip carries the narration. Do not extend them into the next entry unless that entry continues the shot; record the `line_unread` warnings in the scene notes (as KIT-03 D19).
- **owner: source type 12 px (D9).** Source lines are Plex Mono 500 12/16 authored (18 px delivered), not the inventory's 11/16. Do not shrink them.

## D23. Notes for future agents
- Mount order: `fonts.css`, stage.html `style`, diagrams.html `style`, groups INSIDE `#SCENE-world`; scripts: stage `script`, `camera.js` (if used), diagrams `script`, then your calls. Role, stat, why and failure panels need `.kit-card` from stage.html.
- Call `kitWhySources` once in any scene that mounts `why`; `kitStatIn` before `kitStatBroaden`; append calls in time order (a later change of an element and property must start where the previous ended).
- Swap groups at a hard cut with `kitDgFade(..., { duration: 0 })` on the group root at a frame (hold first with `{ at: 0, from, to: from, duration: 0 }`).
- Never put amounts, invoice IDs or a check on the result side of a failure group; take the film's Kestrel values from APP-02 in the HK scene, not from this snippet.
- Rebuild the harness and run `qa-diagrams.js` after any change to diagrams.html (`work/KIT-05a-notes.md`).
- The six D22 decisions are binding for HK-01, HK-02, HK-14 and LK-02 scenes that mount these groups; cite them, do not re-ask.
- KIT-05b appends the `ai-boundary` group to the same `diagrams.html`: add new `<!-- kit:begin NAME -->` blocks and extend the header and the `script` block; reuse `kitDgTween`, `kitDgFade`, `kitDgRise`, `kitDgDraw` rather than adding a second primitive, and keep every existing group, helper and binding unchanged (re-run `qa-diagrams.js`).
