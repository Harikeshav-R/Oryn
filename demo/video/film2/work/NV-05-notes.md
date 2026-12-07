# NV-05 notes (N5 Learn, film 68–96 s, host n05-learn)

Generated: `compositions/n05-learn.html` by `node work/build-nv05.mjs` (run from demo/video/film2; edit the generator, not the file). Inputs: `assets/clips/f2-n5-learn.{mp4,json}` (840 f, sha256 mp4 `ad911727…c8d61b`, json `dce8f278…a2c3`), `work/film2-highlight.js`, `work/sidecar-slice.mjs`, kit `film2-rail` and `fonts.css`.

**Mount:** one `<video id="n05-product" class="clip" data-start="0" data-duration="28" data-media-start="0" data-track-index="1">` at 1280×720 authored inside `#n05-stage` (kit scale 1.5 on the stage only; no transform, clip, filter or scale on the video). Scene-local time = film − 68; clip-local frame f = f/30 s. Camera 1.00 always (A4).

**Rail:** `#n05-rail` (kit film2-rail, x332 y16 w616 h28) Learn active, Watch done (✓), Run/Check/Guide/Fix future; enters 0–0.5 (film 68.0–68.5, `kitFilm2RailIn`); no exit. N6 must start with the same rail already in place (Run active, Learn ✓).

**Highlights** (2 px ink outline, 4 px offset; stage wrapper `#n05-highlight` z 20 under the rail; no dim; windows are inclusive clip frames; film time in brackets):
| Entry | Anchor | Frames (film s) |
|---|---|---|
| S-501 | demonstration-cards | 30–149 (69.0–73.0) |
| S-502 | workflow-candidate | 150–239 (73.0–76.0) |
| S-503 | playbook-approval | 255–359 (76.5–80.0) |
| S-504 | agent-scope | 360–479 (80.0–84.0) |
| S-505 | simulation-results | 480–569 cyan while SIM-AP-RECON runs (84.0–87.0), 570–659 ink (87.0–90.0) |
| S-506 | agent-approval | 675–839 (90.5–96.0) |
Anchors are visible and above y600 (max bottom 532) on every frame of every window (checked against the sidecar).

**Cursor:** only the captured one (Marcus: f240–359, f660–839). No second cursor, no overlay text, no labels.

**States that must survive:** D1·D2·D3 cards (INV-48203/48204/48207), Workflow Candidate, `Approved for Guidance` (settled f306), Scope Gmail · NetSuite · Google Sheets and `Never guess an amount`, SIM-AP-RECON `22 passed · 6 expected safe escalations · 0 failed` (28 scenarios; settled f578), `Supplier Invoice Reconciler v1.0` · `Supervised Assist` · `Posting needs its own separate authorization` (approval is not verification) · `Approved`.

**Checks run:** lint 0 errors (PATH 0.10.17 and 0.9.85; 6 warnings, all in n01/n10, none in n05); snapshots 52 times in `work/nv05-snaps/` (gitignored) viewed; seek proof 11 times × forward/reverse/shuffled byte-identical; offsets decoded at 15 times (see deviations D8); banned-word scan clean (only `Object.prototype` in the helper); no network/timers/random.

Scratch narration is timing only (owner has not listened). Deviations D1–D9: `work/NV-05-deviations.md`.
