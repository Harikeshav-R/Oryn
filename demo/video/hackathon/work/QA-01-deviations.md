# QA-01 deviation register (2026-12-02)

For QA-03, QA-04, SUB-01, SUB-02, SUB-03 and anyone touching the hackathon project. Read with `../REVIEW.md` (findings, measurements, sheets). Owner decision 2026-12-02: the owner reviewed the review draft (`../renders/hackathon-review-draft.mp4`, picture identical to the AUD-03 draft) and reported everything good, and told the agent to take every recommendation on the open questions. Nothing below is to be re-asked.

## D1. No composition, asset, level or index.html change
QA-01 found no P0. `npx hyperframes history --since mine --who opus` recorded no changes. The picture, captions, stems and mix are exactly as AUD-03 left them. Measured on the review draft (not heard by the model): 1920x1080, 30/1, 182.000 s, 5460 frames, -16.0 LUFS, -1.5 dBTP, sample peak -1.497 dBFS.

## D2. P1-1 accepted: approve -> pending -> readback -> 8/2/0/1 runs in about 0.65 s (129.8-130.45)
Cause: the clip follows storyboard H-099/H-100 exactly (`demo/oryn-prototype/film/hackathon/hk-h4f-job.timeline.json`: approve action f225, `job:awaiting-verification` shown f225-245, `VERIFY_READBACK` f245, readback check f249, summary swap about f253, i.e. the 150/300/450 ms timings of H-100 and Part B decision 10). The content is correct (pending state, independent readback, then 8/2/0/1); only the pace is fast. No recapture: a retime needs the entry grid, the clip sidecar, the scene builder and the narration join to move together, and it was judged not worth the risk to a locked, owner-approved picture on submission day. If a future agent does want it: re-author the H-100 events in `scripts/author-product-clips.ts` (swap later inside the same 1 s entry, for example f253 -> f265), re-capture `hk-h4f-job`, re-run `node work/build-hk0N.mjs` for `hk-h4f-job`, and re-check 126-133 s against the captions and the 131.0 drawer.

## D3. P1-2 accepted: peer-guidance HUD copy readable for 0.37 s (152.07-152.43)
Same cause (H-122 is a 1 s entry with a 150 ms HUD enter; the narration there, "unsafe actions stop for approval", carries the meaning). Not recaptured.

## D4. P1-3 kept: caption strip 22.5 px delivered (15 px authored)
SO-O4 fixes 13-15 px authored. A phone viewer sees about 4 px text at 360 px width; the owner listened and watched on a phone speaker/headphones and approved. Not changed. If phone delivery is ever primary, raise `.cap` `font-size` in `compositions/hk-captions.html` to 28 px (longest group 54 characters fits one line) and re-check the product-text overlaps listed in `REVIEW.md` P1-4.

## D5. Gartner line stays out of H-025
The Gartner release was fetched on 2026-12-02 and its wording is verified ("Over 40% of agentic AI projects will be canceled by the end of 2027", 2025-06-25). It is still not added to the film: adding it changes a locked scene and its reading time. It may be cited in the slides or project page with the release URL.

## D6. Script synced to Part B (doc-only)
`docs/video/hackathon-video-script.md` H-064 / H-070 now read Mon 09:14, Mon 10:02, Tue 13:40 and H-068 / H-069 read Fri 17:00 -> Fri 12:00 (types "12:00"), as in `mock-build-inventory.md` Part B and on screen. Word counts and VO are unchanged. `launch-video-script.md` was not touched in this step (it already uses Fri 17:00 at L-053; check it when LK work resumes).

## D7. "Illustrative comparison" tags stay
HK-polish owner decision Q2 stands. If a reviewer reads them as a disclosure tag, hide `hk-h2-problem-fc-tag` / `-fm-tag` in `work/build-hk02.mjs` (no timing change).

## D8. Facts for QA-03 / QA-04 / SUB-*
- Review draft `../renders/hackathon-review-draft.mp4` is untracked (`../renders/` is not committed). QA-03 makes its own `hackathon-final-draft.mp4` and `hackathon-delivery.mp4`.
- Gate rows read `28/25 representative scenarios` and `6/5 edge/negative` (count/minimum, Part B lines 309, 1033, 3191); the slides (SUB-01) use `28 scenarios` and `6 edge/negative` per Appendix A. Do not "correct" either.
- Bob: the recordings are genuine and byte-identical to BOB-14 exports; Bob found nothing and its "28 not 34" remark is wrong (`demo/video/footage/bob-review-notes.md`). `[BOB_TASK]` and `[BOB_SESSION_DATE]` remain unresolved: the owner must supply them in their own words before SUB-02. The bob-code recording shows verification and review, not building.
- Source/rights ledger gaps (not visible in the picture): per-file Pixabay URLs and authors for the stock SFX are not recorded (directory licence only); the guitar loop is the owner's performance, Content ID not checked (`demo/video/audio/hackathon-sources.json`).
- Visible and owner-accepted in real recordings: macOS user name `hari`, `/Users/hari/Developer/Oryn-demo` paths, the public PR URL, the fixture person "Tomas Reyes (Admin)" in the role menu at 98.6 s.
- Owner action still open from SHOOT-04: second copy of the camera originals on another disk.
- Submission deadline: December 2, 2026, 5:00 PM ET.
- The managed snapshot folder `.hyperframes/artifacts/snapshots/9a14a02d-...` may be cleaned automatically; the sheets are copied to `work/QA-01-snaps/`.
