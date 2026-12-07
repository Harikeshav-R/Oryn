# NV-11 deviations

**D1 · Value card widened.** Kit `.kit-f2-value` is x128 w1024; the product's context labels start at x96, so `420` showed beside the card. The scene overrides it to x72 w1136 (the product column), top 170 unchanged, so it fully covers the labels. Future agents: keep the override unless the product layout changes; kit source untouched. The card's lower half is empty until 216.0 (reserved for line 2, by kit design). The product's own headline (y336) and readback (y524) repeat the card text; both are required, left as is.

**D2 · End card settles by 219.8, not 221.0.** Storyboard S-1102 types the tagline 219.0–220.5 and the kit helper types the URL to 221.0, which leaves a 3.0 s settled hold; ROADMAP N11 requires ≥4 s. Tagline now types 219.0–219.6, URL 219.2–219.8 (one monospace character per step, shrink-wrapped centred boxes), hold 4.2 s. The helper `kitFilm2EndLockup` is not called (its timing is fixed); its exact-URL guard is repeated in the scene.

**D3 · Highlight wrappers alternate.** A window's closing hide (frame k+1) and the next window's first sample (frame k+1) are two sets of the same properties at one instant; a reverse seek restored them in the wrong order and hid the highlight (seen at 214.5, 215.5, 216.0). Windows now alternate wrappers `n11-highlight-a`/`-b`. Future agents: never chain `f2Hl` calls back to back on one wrapper.

**D4 · Mark starts at 30 % opacity.** Kit `kitWordmarkIn` starts letters at opacity 0, so frame 6540 (218.0) would be bare dot grid. Same inward motion (12 px, 0.5 s, power2.out per S-1102) but from opacity 0.3. The slide animates CSS `left` on relatively positioned letter cells, not a transform: with a transform the final glyph raster differed by 1/255 on ~500 px depending on seek history.

**D5 · Storyboard motion `scale 1.00→1.06` is a highlight (A4).** `value-view` outline, 0–5.9667 s, linear, no dim (the product margin is blank). Extra highlights on the three other anchors follow the voice and the product fades; windows chosen here, not in the storyboard. Last sidecar frame is f179 so the final hide lands on the cut (6.0 s).

**D6 · Not done / for assembly.** No scene audio (SFX cues listed in NV-11-notes.md). Dim is 0.55 as in the design rule; owner may prefer 0.60 or 1.0 on review. No full-project check and no preview run (not required).

## A8 · Generality insert

**D7 · Intro timing adjusted for reading.** Owner delegated decision: fade in 218.0–218.3, hold until 219.5 (1.2 s for four words), fade out 219.5–219.7. Headline fades in 219.6–220.0, overlapping for 0.1 s; other A8 timings remain unchanged.

**D8 · Shared stage legend.** Each workflow card has six filled ink dots in the same order; the full stage names appear once above the grid. Repeating six labels inside each card would violate the 19 px authored text floor.

**D9 · Value baseline recovered.** The original `work/nv11-snaps/` directory is absent. Snapshots of the pre-A8 committed scene in an isolated project match the updated scene at 212.001, 215.001 and 217.9677 by PNG hash.
