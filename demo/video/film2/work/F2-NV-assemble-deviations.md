# F2-NV-assemble deviations

**D1 · Scratch-narration durations are off the 30 fps grid (audits A1, A3).** All 52 `data-duration` values on track 6 are the real WAV lengths (e.g. S-101 4.309 s); starts are on the manifest grid. Decision: keep. Rounding down would truncate speech, up would stretch it (NV-00 D10). Note: the grid rule applies to scenes and hosts; F2-VO-04 conforms audio by holds only.

**D2 · N8 and N9 open dimmed (A2 SEAM-1).** The first highlight window starts on f0 (NV-09 D6), so the rail band's backdrop is grey at 162.0 and 176.0 against bone at 161.967 and 175.967. No slide and identical pills, so no binding rule is violated. Decision: logged, not fixed. Note: polish may start the N8/N9 first dim after f0, or accept it as a hard-cut dim; changes belong in `build-nv08.mjs` / `build-nv09.mjs`.

**D3 · 119.967 vs 120.0 "not identical" in the browser (A2 SEAM-2).** Rejected: a live browser decode of the video differs from the extracted still (mean 0.84/255); the render pipeline (CLI snapshot) gives 0 differing pixels across 119.9667, 120.0, 120.001. Note: confirm on the real render in QA-02.

**D4 · S-1001 shows `/Users/hari/Developer/Oryn-demo` paths (A7-1).** Covered by the accepted short-name record (ROADMAP 0.9). Decision: recorded, not changed (footage is protected). Note: owner decides at polish whether to add tracked boxes; every affected frame would need re-inspection.

**D5 · Seek ties in N7 and N3 (A6-02, A6-03), fixed.** Adjacent highlight windows on one wrapper put an outline/dim hide and show on the same time (N7 150.0, 157.0; N3 37+1/30). Fix: regenerate with the current `film2-highlight.js` (hide 1e-4 s before the next frame). Notes: 37.0333 is not a frame time and falls in the 1e-4 s gap by design; test exact k/30. A first A6-01 (N5 84.0) did not reproduce and is retracted.

**D6 · Residual screenshot differences after seeks (A6).** Differences at 7.5, 126.97, 130.97 and 181.0 s had no computed-style difference; most vanished with a longer settle. [INFERENCE] decoded-video paint lag in the headless browser. Note: the delivery render is sequential; verify on the real render in QA-02, and treat D3 (rail 1/255) the same way.

**D7 · N10 and N11 frame matching inconclusive (A4).** Footage is near static or covered by overlays; attributes equal the ledger and the clip pair hashes match. Note: decode-compare the N10 excerpts at polish with a moving-content frame.

**D8 · Coverage limits.** Captured raster text, cyan and banned words inside the clips were not scanned on every frame; the capture steps and PRT-08 scanned them. N10 privacy was sampled at 17 times, not all 420 frames. The CLI wrote gitignored `.hyperframes/video-state.json` during snapshots.

**D9 · Audit tooling.** 18 `check` warnings and 9 lint warnings are the accepted set (NV-wave D12, D2). Agents on the default model ran all audits and both fixes; no 429 occurred.

**Carried to F2-NV-polish (owner decisions already recorded):** D2 rail glyph and rail label size; D5 N2 card over the INV-48210 row; D6 opening frames of N4/N5/N11; D7 N6 plate, midpoint blend, card position; D8 short holds inside clips (N9 S-902 2.0 vs 2.7 s, N5 Sheets chip 0.77 vs 1.2 s, N8 warning card 9.0 vs 9.9 s); D9 N10 strip size (strip about 1311x106 px at delivery; a static 10% wider card gives about 1443x117, not applied); D10 extra highlights; the above D2, D4, D7 here; the scratch-voice listening check.

## Owner decisions (2026-12-07: "go with your recommendations")

| Item | Decision | Who acts |
|---|---|---|
| D1 audio durations off the frame grid | Keep the true WAV lengths; never round them. The 1/30 s rule applies to scene and host timing only | closed |
| D2 N8/N9 open dimmed (rail backdrop grey at 162.0 and 176.0) | Keep: S-801 and S-901 name an f0 highlight, pills and geometry are identical, no slide. Polish shows it to the owner; the fix, if wanted, is to start the first dim after f0 in `build-nv08.mjs` / `build-nv09.mjs` | NV-polish |
| D3 119.967 vs 120.0 browser capture | Closed: the CLI render is pixel-identical; confirm on the real render | QA-02 |
| D4 `/Users/hari/Developer/Oryn-demo` paths in S-1001 | Keep (accepted short-name record; the repository path is public). Polish lists it once for the owner; if boxed, add tracked opaque boxes in the footage step and re-inspect every affected frame, never blur | NV-polish |
| D5 N7 and N3 seek ties | Closed (fixed, commits d7d9d40 and ee4f13b). Test exact k/30 frame times | closed |
| D6 residual browser-screenshot seek differences | Accept; polish compares a sequential draft render against snapshots at the sampled times, QA-02 confirms | NV-polish, QA-02 |
| D7 N10 and N11 frame-exact proof inconclusive | Polish decodes moving-content frames (N10 code excerpts, N11 clip) and compares at f/30 and f/30 + 0.001 | NV-polish |
| D8 coverage limits | Polish scans every third frame of N10 (all three excerpts) and the settled frame of every other scene for banned words, secrets and idle cyan | NV-polish |
| D9 audit tooling | Closed | closed |

**Notes for future agents.** (1) Highlight ties: any generated scene must carry the current `film2-highlight.js`; test seeks at exact `k/30`, never at a rounded time (37.0333 falls in the 1e-4 s gap by design). (2) `npx hyperframes snapshot` and `check` write gitignored state under `.hyperframes/` (`video-state.json`, `artifacts/checks/`); audits are not strictly side-effect free, but nothing tracked changes. (3) Audit agents on the default model did the work; none hit a rate limit, and the A6 audit needs a long settle (wait for `readyState>=2`, two animation frames, 600–800 ms) before screenshots, or video decode lag looks like a seek defect. (4) The browser tool is `app: "auto"` (WebKit); Chromium shows 1/255 differences outside the rail after seeks: do not chase them without a computed-style cause.
