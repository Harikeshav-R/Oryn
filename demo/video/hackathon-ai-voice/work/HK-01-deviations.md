# HK-01 deviation register (2026-11-30)

Everything that differs from the HK-01 prompt, the storyboard (H-001-H-013) or the inventory (STG-01/02/04/05, FX-02/03). Owner decisions taken 2026-11-30 (the agent's recommendations accepted: D1, D8, D10) are marked **owner**; see "Owner decisions" and "Notes for future agents" at the end.

## D1. WIDE crop window starts at authored y88, not y137 **owner**
The prompt gives WIDE = 1.5x at x53 y137 and says it puts the eyes near y235. Measured on frames 3.5 s and 7.0 s, the eyes are at y about 264 (source space), the hair top at y about 95 and the face centre at x about 632. At y137 the hair is clipped by 63 px and the eyes land at y190 (`work/hk01-src/wide-y412.png`). At y88 the hair keeps about 10 px of headroom, the eyes sit at y262, the face at x868, the outlet (source x>1062) stays out, and the whiteboard marker and eraser fall under the lower-third as SHOOT-04 expects (`wide-y264.png`). x53, 1.5x and the 853x480 window size are unchanged. TIGHT is 1.8x about the eyes placed at (900,250) (storyboard y235 would clip 67 px of hair; the top of the hair is cropped by about 50 px at 1.8x and 1.908x). Never above 2.0x.

## D2. Lower-third and word times follow the measured audio, not the prompt's approximations
Name 6.333 s (prompt "about 6.2", phrase window 6.16): 6.10-6.30 s is a -47..-54 dB breath, speech starts at 6.35. School 8.1 s (prompt "about 8.2"): "from" begins at 8.10. LEARN at 1.967 s and PROVE at 2.8 s (storyboard +600 ms; speech has them 833 ms apart). RECOVER / WHEN REALITY / CHANGES? at 4.733 / 5.133 / 5.7 s are syllable-paced inside a fast phrase (11 syllables in 1.33 s); the two minima at 5.125 and 5.65-5.80 s support them, the word edges inside the phrase are +-0.05 s.

## D3. "What if" stays under LEARN / PROVE until the 4.5 s cut
The storyboard does not say whether it persists. It stays (continuous shot, "same locked shot"); all three clear on the hard step at 4.5 s. `What if` types in 13 frames (420 ms) from the first word.

## D4. The question holds 1.7 s after it settles
RECOVER WHEN REALITY CHANGES? is complete at 6.2 s, holds to 7.9 s (0.5 s + 0.3 s x 4 words), exits 0.15 s. Nothing in the take or the lower-third collides with it.

## D5. Backing is the kit's per-line 60 % ink strip, not one panel
`kit-k-line` backing (rgba(10,10,10,.6), 12 px pad) grows with the typewriter and sits at the stated 55-65 %. Worst non-edge contrast of white type over it 6.09:1 (median 8.2:1) on a wall of 0.46 relative luminance. `check` only samples 10 s onward, so this was measured on snapshots.

## D6. H-009 chips surround the wordmark; credits leave first
STG-02 chip c5 (y408-456) overlaps the credit lines (y392-442), so `IBM AI Builders Challenge, North America` and `AI for Business` fade out 15.8-16.0 s. The chips orbit the open O of the wordmark (the bare orbit rings were resolved into it at H-007). The 400 ms zoom passes through the O's hole (40 px circle at x579.7 y330; the wordmark is start-aligned at x549.3 so the O position never depends on font loading).

## D7. Camera 1.04 returns to 1.0 at 19.0-19.6 s
H-008 pushes the world 1.00 -> 1.04 and holds it through H-009/H-010. The H-013 zoom must land on an unscaled frame 0 of the next scene, so a real 0.6 s power2.inOut move returns to 1.0 during the `Governed agent` hold (HK-02 D9 precedent).

## D8. H-012 keeps the storyboard's ink check **owner**
The prompt says "no synthetic success check". H-012's SCREEN line draws a large ink check beside `Clicks complete` over 450 ms. It is kept, on the click side only; the evidence frame is empty, `verified outcome` is a plain label, `Business result?` carries a question mark and no check, no green, no cyan. Owner accepted: the check means "the click completed", never a verified outcome.

## D9. H-012 / H-013 layout choices
Left stage card [150,250,420,170] (check + label), `≠` at x640, empty 1 px frame [710,250,420,170] with `verified outcome` top-left (20 px authored, above the 28 px delivered floor). H-013: the panel clears in 3 frames (24.0-24.1 s) and the `Business result?` card [460,270,360,140] scales .9 -> 1 from 24.1 s (storyboard 24.0) so the two never overlap. The `?` is a 72 px span beside 30 px `Business result`.

## D10. H-013 -> H-014 zoom-through lives here (KIT-05f D8) **owner**
25.4-26.0 s, scale 1.8, origin (640,340), aperture [462,272,356,136]; the incoming layer is `assets/clips/hackathon/hk-h2-problem-f0.png`, frame 0 of the H-014 clip. Last frame (25.967) vs hk-h2-problem at 26.0: PSNR 66.4 dB. On the first frame of the zoom the card's text is replaced by the invoice pane inside the aperture (kit behaviour); `Business result?` is readable 24.7-25.4 s (0.7 s for 2 words).

## D11. Small items
`presenter-credit` is bound but hidden (`data-credit="off"`, KIT-03: the storyboard shows name + school only). Marks and the dot grid exist only from 10.0 s. The `H-006` first frame (10.0) is the empty bone stage with marks; the rings start on 10.033, as in HK-04's hard cut. Storyboard SFX (mic-room-tone, riser, tick-key, whoosh, slide-snap, pop-card, hit-hard) are AUD-01's and not built.

## D12. Process
`history begin --who opus --label "HK-01"` ran first; `history --since mine` listed one outside change (index.html, before this turn), which was built on. Static guards in the builder: frame-grid timing, no clocks / randomness / fetch / media control, no `tl.set` in scene calls, exact copy, one `<video>` and one `data-has-audio`, no CSS filters, no links outside `assets/`. Registry not searched: every beat has a KIT snippet (stage, type, identity, transitions, camera).

## Owner decisions (2026-11-30: the agent's recommendations accepted)
Binding for HK-assemble, VO-03 / VO-05, AUD-01, HK-14 and anyone re-running `work/build-hk01.mjs`. Cite them; do not re-ask.
- **owner: crop (D1).** WIDE is 1.5x at authored crop x53 y88 (not y137); TIGHT is 1.8x about the eyes at (900,250), pushed to 1.908x by H-003. The measured eyes are at source y about 264; never trust the "eyes about y255" figure in the roadmap for framing. Never above 2.0x.
- **owner: ink check (D8).** H-012 keeps the storyboard's ink check on the `Clicks complete` card only. Do not add a check, green or cyan to the evidence frame or to `Business result?`.
- **owner: zoom ownership and timing (D10, D2, D4, D7).** The H-013 -> H-014 zoom-through stays in this scene (25.4-26.0, still of the H-014 clip's frame 0); speech-measured onsets stay as listed in `HK-01-notes.md`; the question holds to 7.9 s; the camera returns to 1.0 at 19.0-19.6 s.
- **Recaptures:** none required. No product clip was used and `hk-hook.mov` is unchanged (sha256 `34a189aa8bbcab01f52f9f3c0107aac92704f7a936424120de3230e319c15b75`). The only derived asset is `assets/clips/hackathon/hk-h2-problem-f0.png` (ffmpeg `select=eq(n,0)` of `hk-h2-problem.mp4`). If `hk-h2-problem` is ever re-captured, regenerate that still and re-run the builder, or the H-013 seam stops matching (PSNR 66.4 dB now).

## Notes for future agents
- Rebuild: `node work/build-hk01.mjs` from `demo/video/hackathon/`, then `npx hyperframes lint`, `check --json`, and evaluate `work/qa-hk01.js` in the preview page (expect 0 seek mismatches on 54 elements, 0 cyan, 0 head-box hits, 0 strip hits). Never hand-edit `compositions/hk-h1-intro.html`.
- QA from the omp browser tool: `tab.evaluate(new Function('return ' + src))` with the leading block comment stripped; a string expression returns undefined.
- `check` samples this scene only from 10.1 s (layout and contrast); the 0-10 s type contrast was measured from snapshots (worst 6.09:1). Redo that measurement if the type, backing or crop changes.
- The presenter `<video>` is the only timed clip in 0-10 s and carries the take's sound once (`data-has-audio="true"`, no gain). AUD-03 owns loudness (about -18.4 LUFS, peak -0.4 dBFS); never add a second audio element for the take.
- The take's `hk-hook.mov` is 4K, so 1.9x is still sharp. `hk-close.mov` is 1080p; do not assume the same crop headroom for HK-14.
- VO-03 / VO-05: the speech onsets in `HK-01-notes.md` are measured, not ASR. If the final cut changes the take, re-measure; the type is tied to them frame for frame.
- AUD-01 cue times that exist in this scene: first word 0.5 (what), learn 1.967, prove 2.8, camera cut 4.5, name 6.333 (slide-snap at +120 ms), school 8.1, orbit 10.033 (pop-card +160 ms), chips 16.0 (+150 ms), converge 18.0 (slide-snap at +700 ms), test cards 20.0 (+100 ms), check 22.0 (tick-click +200 ms), `Business result?` 24.1, hit-hard at 25.65 (1650 ms into H-013).
