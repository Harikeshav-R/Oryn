# F2-NV-01…11 consolidated deviations

Per-scene registers: `work/NV-01-deviations.md` … `NV-11-deviations.md` (each D-list with decision and notes for future agents). Items below need the owner or NV-assemble.

**D1 · Shared highlight helper tie (all chained scenes).** `f2Hl` hid at (last+1)/30; a next window on that frame tied at one timeline time and reverse/shuffled seeks dropped the outline. Worked around locally in N5, N6, N8, N9, N11 (registers NV-05 D4, NV-06 D4, NV-08 D3, NV-09 D3, NV-11 D3). **Resolved in the helper (2026-12-06):** the hide now lands 1e-4 s before the next frame; the new test fails on the old helper and passes on the new one (8/8). The five scenes keep their inline copies and workarounds, which remain valid; do not regenerate them for this. Note: N3 D3 also needs `will-change: opacity` on the wrapper for byte-stable fades.

**D2 · Kit rail glyph and rail label size.** The kit `✓` (U+2713) is absent from IBM Plex Mono and falls back to a system glyph (NV-05 D5, NV-08 D5); check flags the rail label at 19.5 px delivered below the 28 px floor (6 warnings). Rail is kit-owned and identical across N3/N5–N9, so kept. Fix belongs to the kit plus re-sync.

**D3 · Rail 1/255 compositing differences (NV-05 D6, NV-09 D4).** After a seek through the rail tween, up to 1/255 differences appear in the rail box; sequential render is unaffected [INFERENCE: browser compositing]. Confirm on the real render in NV-assemble.

**D4 · N1 verify flash predates the verified stamp (NV-01 D1).** `outcome-verified` starts at f180; the flash ends f179. Genuine frames kept, no status invented.

**D5 · N2 stat card (NV-02, V2).** The 9 min × 420 / week = 63 hours card overlaps the INV-48210 row on the dimmed product in the last frames. Dim 35% per S-204; owner picture review decides placement.

**D6 · N4 first frame is bare dot grid (NV-04 D1), N5 and N11 open on a build-in state (NV-05, NV-11 D1).** Kit helpers start at opacity 0; the first frame of each hard cut is the scene's own early frame, not a full wide frame. NV-04 D2: kit card copy is 16 px; scene overrides to 20 px.

**D7 · N6 rail plate (NV-06 D2).** The detail clip's run bar lies under the rail band; a white plate x276–1032, y0–54 hides the title tail and four step pills in the detail half. The mid-fade at 120.5 is a three-way blend (NV-06 D6). The comparison card sits over tiles 6–7 (NV-06 D7), storyboard says "beside the wall".

**D8 · Reading holds inside captured clips (fixed by the capture).** N9 S-902 stop message 2.0 s vs 2.7 s; N5 Google Sheets chip 0.77 s vs 1.2 s group read; N8 warning card 9.0 s vs 9.9 s. Need an amendment or a recapture if the owner objects.

**D9 · N10 legibility (NV-10).** The review excerpt is small inside the KIT-05c contain frame at 1920×1080; exterior labels readable. Owner picture review decides. Seek-order and decoded-frame proofs for N10 are owed.

**D10 · Added highlights not named by the storyboard.** N3 `pause-observation` (NV-03 D4), N11 extra anchors (NV-11 D5), N9 S-905 hand-off (NV-09 D1). Remove the call if not wanted.

**D11 · Verification gap.** Independent V3/V4 runs failed on provider rate limits; V3 was redone statically by the integrator, V4 only for N1's third offset. Builders' own hold/offset tables stand in; NV-assemble repeats the audit.

**D12 · Lint warnings accepted.** 6 nested_media_start_basis_ambiguous (local starts intended), 2 composition_file_too_large (N6, N11 inline kit copies), 1 timeline_track_too_dense (N1).

## Owner decisions (2026-12-06: "go with your recommendations")

Each open question takes the recommendation below; none changes the locked storyboard or a clip.

| Item | Decision | Who acts |
|---|---|---|
| D1 helper tie | Fix in the helper (done); keep scene workarounds | closed |
| D2 rail ✓ glyph and rail label under 28 px | Keep the kit rail as is: it is identical in N3/N5–N9 and a kit change forces a re-sync and regeneration of six scenes. Log as an accepted `check` warning; revisit only if the polish review finds the glyph unreadable | NV-polish |
| D3 rail 1/255 compositing | Accept; confirm on the real render in QA-02 | QA-02 |
| D4 N1 flash predates the stamp | Keep; no status invented | closed |
| D5 N2 card over the INV-48210 row | Keep (product is dimmed to 35% there); move the card only if the owner picture review objects | NV-polish |
| D6 N4/N5/N11 opening frames | Keep (build-in starts the storyboard describes) | NV-polish |
| D7 N6 rail plate, midpoint blend, card position | Keep; if the midpoint looks muddy, the fix is an A5-compatible helper variant that holds the detail opaque and fades only the wall in | NV-polish |
| D8 short holds inside captured clips (N9 S-902, N5 Sheets chip, N8 warning card) | Do not recapture; list for the owner and decide by amendment at polish | NV-polish |
| D9 N10 review strip legibility | Owner decides at picture review; do not enlarge or reveal the uncropped source | NV-polish |
| D10 added highlights | Keep | NV-polish |
| D11 verification gap | NV-assemble re-runs the truth, hold and offset audits independently | NV-assemble |
| D12 lint warnings | Accepted | closed |
