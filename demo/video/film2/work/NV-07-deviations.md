# NV-07 deviations

**D1 · S-704 handoff cannot span the full 1.5 s from 156.0.** Storyboard: hold-action to priya-notification over 1.5 s from 156.0 (f360-404). Sidecar: `priya-notification` is hidden before f390, and the helper draws only where the sidecar says visible. Decision: hold-action alone f360-389, handoff f390-404 (power2.inOut, ends at 157.5 film time as in the storyboard), priya alone f405-419. Note: a future agent must not extend the handoff earlier than f390.

**D2 · S-702 holds are 1.0 s, 0.5 s handoff, 0.5 s hold, 1.0 s.** Storyboard "three 1.0 s holds" cannot all be reproduced with a handoff between two evidence rows plus a separate outcome-verified box (outcome-verified is hidden before f180). Decision: bill f120-149, bill-to-payment handoff f150-164, payment f165-179, outcome-verified f180-210. Note: the payment box is held 0.5 s after the handoff; the row values are on screen throughout.

**D3 · S-701 outline eases in over 0.5 s (wrapper opacity), starts at frame 0.** The helper has no fade. Decision: fade the highlight wrapper 0 to 1 over 0-0.5 (power2.out, the old move's easing) so the cut lands on the wide frame; per-frame outline samples still cover f0-60. Note: no change to the product layer, camera or captured pixels.

**D4 · Dim only where it does not hide evidence.** A4 allows dim 0.55. S-702 outcome-verified, S-703 and S-704 use outline only (dim 1) so the evidence rows ("No bill record found", "BILL-48210", "PAY-1207") stay at full brightness; S-701, S-702 evidence rows and S-705 dim to 0.6. Note: owner can change per call in `work/build-nv07.mjs`.

**D5 · S-703 highlight is 1.0 s (8.0-9.0), not the whole entry.** It follows the old move's start and end (A4: same window); the status stays readable un-highlighted until the cut at 156.0 (f359).

**D6 · No scene-drawn text or glyph.** Evidence rows, status glyphs and the 196 / 15 / 2 / 1 = 214 tally are the clip's own pixels; the scene never draws counts, so INV-48213 cannot be counted twice. Text-hold table therefore measures clip text: BILL-48210 settles by 4.5 and holds to 8.0; "Outcome Verified" (2 words, 0.6 s) is whole by 6.5 (f195 snapshot) and holds to 8.0; "Observed Complete — Not Verified" (4 words, 1.2 s) holds 8.0-12.0 (>=1.2 s after settle); "Held" settles f375 and "Priya notified" f405, both held to 18.0; tally words settle f435 (14.5) and hold 3.5 s (new words 196, 15, 2, 1, Escalated need 1.5 s; the storyboard itself notes the other words were read in 150-158).

**D7 · Adjacent highlight windows tied on seek.** Closing hides and opening sets shared timestamps at scene 6.0 and 13.0, making outlines depend on seek direction. Regeneration copies the current helper, which hides 1e-4 s before the next frame; windows remain directly chained. Future agents must retain that offset and regenerate after helper changes.
