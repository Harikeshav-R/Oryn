# NV-03 deviations

**D1 · Highlights replace camera moves (A4).** S-301/S-303/S-304 `frame … scale` and S-302 `pan` become ink-outline highlights on the real anchors; the product never moves. Note: do not restore zooms.

**D2 · Highlights are held after the move.** The storyboard's moves end at 1.0 s (S-301, S-303), 1.0 s (S-302) and 2.0 s (S-304); the camera would have stayed framed afterwards, so the highlight holds (S-301 to 2.0, S-302 excluded-apps to 7.0, S-303 to 11.0, S-304 to 17.5) and fades out ahead of the next beat. Note: windows are one table in `build-nv03.mjs`.

**D3 · Ease via wrapper opacity.** `f2Hl` draws hard-edged boxes per frame; a GSAP fade of `#n03-watch-highlight` (with `will-change: opacity`) gives the dim and outline their in and out. Without `will-change`, a seek that followed a fractional-opacity frame rendered ±1 level differently on 3% of pixels (forward 45 s → 48.5 s versus a fresh 48.5 s). Note: keep it on any scene that fades the wrapper.

**D4 · Pause control highlighted (2.5–3.5).** The storyboard names Pause observation only in S-301 `screen` and `text`, with the toggle as the `motion` anchor; the task and the roadmap BUILD (step 1: pause) ask for it. Anchor `pause-observation`, real samples. Note: remove the call if the owner wants S-301 toggle-only.

**D5 · Rail backing.** The dim bars span the full frame width and would grey the rail; `#n03-watch-rail` has a bone background and 6 px bone box-shadow. It is invisible on undimmed frames and reads as a light chip on dimmed ones. Note: kit rail CSS is unchanged; the rule is scene-level.

**D6 · Outline touches the Priya label.** At 33.0–34.0 s the toggle outline's lower edge (anchor y168 + 4) crosses the top of the captured cursor label. Anchors and the 4 px offset are kit-fixed; accepted. Note: owner review.

**D7 · Hand-off passes over the pause row.** The S-302 outline travels from the toggle row to the exclusions card over the pause row and over the card while it fades in (f120–127). Storyboard-faithful pan; accepted.

**D8 · Adjacent highlight windows tied at 5 + 1/30 s.** The older inline helper hid the outline and four dim panels at the same instant the excluded-apps hold showed them, so reverse seeks hid the highlight. Regenerating with the current helper moves the hide 0.0001 s earlier; the windows remain directly chained. This creates a 0.0001 s sub-frame gap: 37.0333 s is inside it, while the exact frame at 37 + 1/30 s is highlighted. Note: retain the current helper when regenerating, and avoid equal-time conflicting sets.

**No other deviations.** No beat, frame or anchor missing; no invented text or number; no scene audio (S-301 sfx, S-304 pops are F2-AUD-01's).
