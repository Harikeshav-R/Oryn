# NV-09 notes (n09-fix, film 176-198 s, scene-local 0-22)

Built by `node work/build-nv09.mjs` (deterministic; reads `assets/clips/f2-n9-heal.json`, the synced kit and `work/film2-highlight.js`). `compositions/n09-fix.html` is GENERATED: edit the generator, never the file.

**Layers.** One silent `<video id="n09-fix-clip" class="clip">` `assets/clips/f2-n9-heal.mp4`, `data-start=0 data-duration=22 data-media-start=0`, drawn 1280x720 (stage scale 1.5). Camera 1.00, no transform on the product. Two untimed highlight wrappers (siblings of the clip, z 20), rail (kit `film2-rail`, z 70, sibling of the world). Captions are not in the scene. Captured cursor only.

**Offsets.** Scene-local t = clip-local frame / 30. S-901 f0, S-902 f90, S-903 f210, S-904 f300, S-905 f390, S-906 f540, S-907 f600 (film 176/179/183/186/189/194/196).

**Highlights** (frames inclusive; ink outline 2 px, offset 4 px, dim = remaining brightness):
| entry | anchor | frames | scene s | dim |
|---|---|---|---|---|
| S-901 | reference-no-old | f0-44 | 0-1.467 | 0.6 |
| S-901 | -> primary-information-tab handoff, power2.inOut | f45-75 | 1.5-2.5 | 0.6 |
| S-902 | agent-stop-message | f150-180 | 5-6 | none |
| S-903 | affected-invoices | f210-240 | 7-8 | 0.6 |
| S-904 | correction-field | f300-330 | 10-11 | 0.6 |
| S-905 | repair-diff | f390-419 | 13-13.967 | 0.6 |
| S-905 | -> regression-results handoff | f420-434 | 14-14.467 | 0.6 |
| S-905 | regression-results, cyan (ring running) | f435-524 | 14.5-17.467 | 0.6 |
| S-905 | regression-results, ink (complete) | f525-539 | 17.5-17.967 | 0.6 |
| S-906 | marcus-approval | f540-570 | 18-19 | 0.6 |
| S-907 | agent-resume -> supplier-invoice-field, cyan (agent executing) | f600-630 | 20-21 | none |
All rectangles come from the sidecar (static per anchor) and sit above y600. No stage text, labels or second cursor.

**Rail.** Fix active (Watch..Guide done) from f0 with no entrance; `kitFilm2RailOut` at 21.5-22.0 (film 197.5-198.0).

**Checks run** (all in `demo/video/film2`): lint 0 errors 0 warnings on n09-fix; 40+ stills viewed in `work/nv09-snaps/` (first/last, every entry start and settle, each highlight start/mid/end, one frame before and after every highlight, rail exit start/mid/end); forward, reverse and shuffled seeks at 8 times; media offset decode at 6 times plus a moving-content check (f110, minimum difference at the exact frame); banned-word scan.

**Hand-off to F2-NV-assemble.** N8 must end with the same rail geometry (kit unchanged, Guide active) so the cut at 176.0 only switches state. `work/nv09-snaps/` is scratch (ignored by git). See `NV-09-deviations.md` for D1-D8 (helper seek-order defect, rail AA artefact, two reading-hold shortfalls inside the captured clip).
