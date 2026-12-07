# NV-04 deviations

**D1 · Bare first frame.** S-401 grows card 1 from 0.90/opacity 0 over 0.5 s, and `kitFilm2HowNode` always starts at opacity 0, so frame 0 (film 50.0) is the dot-grid stage alone and the Laptop card forms over the next 15 frames. Decision: keep the kit helper and the storyboard motion; no static placeholder. Future agents: if the owner wants a card on the first frame, change the helper's start state additively in the kit, not in this scene.

**D2 · Copy size.** The kit group sets card copy at 16 px (24 px delivered), below the 19 authored px floor for new reading text. Decision: scene override to 20 px / 1.35 with 12 px card inset (same 260×224 geometry, label text unchanged, all copy ≤ y387). Future agents: do not shrink it back; the kit group itself still carries 16 px.

**D3 · "Visible approval gate" (S-403).** The kit draws no separate gate glyph; the People card (person icon plus `Approve before anything runs`) is the gate, as the design delta states. Decision: invent nothing. Future agents: a dedicated gate mark needs a design-delta change first.

**D4 · Laptop masking cue (S-401).** The storyboard mentions opaque protected-field bars; the kit icon carries two solid ink bars and no hatch. Decision: use the kit icon as is. Future agents: no sensitive values appear anywhere in the card.

**D5 · Transitions.** Hard cut in at 50.0 (from N3, rail already gone) and hard cut out at 68.0 (N5 brings the rail in at 68.0); the last frame (67.967) is the complete diagram. No crossing transition exists in the storyboard for either edge.

**D6 · Kit script trimmed.** Only the helpers N4 calls were copied (shared tween core and the F2-STG-03 group helpers), unchanged, to keep the composition under the lint file-size warning. The generator re-extracts them by marker, so a kit re-sync flows through.
