# NV-05 deviations (N5 Learn)

**D1 · Highlight windows hold to the end of the entry.** Storyboard `motion` fields give a 1.0–1.5 s move (A4 literal reading: highlight on/off follow the old move). ROADMAP section 0.9 F2-PRT-07 lists the stage windows (`demonstration-cards` from f30, `workflow-candidate` f150–239, `playbook-approval` from f255, `agent-scope` f360–479, `simulation-results` f480–659, `agent-approval` from f675); these match the old camera, which held its framing to the entry end. Decision: start = the storyboard `from` (or entry start), end = entry end (S-501 f149, S-503 f359, S-506 f839). Note: a one-line change per entry in `HL` of `work/build-nv05.mjs` shortens any window; S-502's "1.10→1.00" pull-back has no highlight equivalent and is just the card outline over its entry. Easing is irrelevant (no motion; the outline snaps frame to frame as the helper does).

**D2 · No dim.** The design allows an optional dim of the rest of the product layer. Rejected: the dim wrapper sits under the rail but the rail pills are transparent, so the rail darkened (design says highlights leave the rail untouched), and a 0.55 dim flashed the whole bone screen. Outline only. Note: if the owner wants a dim, use it on narrow anchors only (`playbook-approval`, `agent-scope`) and give the rail pills a solid ground first.

**D3 · Cyan outline only while the simulator runs.** S-505 outline is cyan `#2FD8FF` over f480–569 (84.0–87.0, the clip's own Running ring) and ink from f570 (Completed). Nothing else in N5 is cyan.

**D4 · `f2HlChain` workaround (helper defect, reported to Main).** `f2Hl` writes a hide at `(lastFrame+1)/30`. When the next window starts on that frame (S-501→502, S-503→504, S-504→505, 505 cyan→ink) the hide and the next first sample share one time; a backward or shuffled seek to exactly that time left no outline (verified: hashes at 73.0 and 87.0 differed). The scene wraps `f2Hl` and removes that hide where the next window starts on it (`chain: true`). Note for future agents: use the same wrapper or add a `chain` option to `film2-highlight.js`.

**D5 · Rail check glyph.** The kit's `✓` (U+2713) is not in IBM Plex Mono; it renders as a small system-fallback glyph, so it can differ between machines. Left as the kit has it so the rail stays pixel-identical across N3 and N5–N9. Note: fix in the kit (draw it as inline SVG) and re-sync, then regenerate N3/N5–N9.

**D6 · Rail seek residual.** A seek that stops inside the rail entrance (68.0–68.5, opacity and y partly through) makes later seeks differ from a clean seek by at most 1/255 per channel on 1,985 pixels, all inside the rail box (x514–1422, y24–66 delivered); the product and outline regions are byte-identical. Cause is the browser's compositing of the rail after the tween, not the timeline [INFERENCE]. Does not affect a sequential render. The 11-time forward/reverse/shuffled proof avoids times inside 68.0–68.5; 68.25 alone is identical in all three orders.

**D7 · Holds under the 0.3 s per word rule (capture-owned, storyboard timing locked).** Per-item holds pass (table in the report). Group reads are short: S-504 chips Gmail · NetSuite · Google Sheets are all settled only from f456 to the cut at f480 (0.77 s for 4 words, 1.2 s); S-501 D3 card (8 words with its date and supplier line) holds 1.57 s from f102 (storyboard text is the 4-word title line: 1.2 s, passes). Open question for the owner picture review: accept, or ask F2-PRT for earlier chip landings.

**D8 · Offsets proof.** 15 snapshots versus ffmpeg-decoded clip frames (bicubic to 1920×1080), rail and outline bands masked: the matching frame has the lowest mean absolute difference at every moving time (f61 1.75 vs 2.18, f165 1.90 vs 2.83/2.79, f705 1.91 vs 2.28/2.23); the floor of 1.8–1.9/255 is resampling between the browser and ffmpeg; max pixel difference 29–61 at text edges. Static-content times are indistinguishable by pixels (frames equal), so the offset is proven by the moving ones.

**D9 · Highlights land before the click.** S-503 (from f255) and S-506 (from f675) begin before Marcus's click (f300, f720) because the storyboard `from 76.5` / `from 90.5` says so; the outline then stays through `Approved for Guidance` and `Approved`.

**D10 · File size.** The generated scene inlines a per-frame slice for each window (static rectangles repeated per frame, 79 KB). Note: the slice format is the helper's; a compact slice would need a helper change.

Open questions: none blocking. Missing inputs: none.
