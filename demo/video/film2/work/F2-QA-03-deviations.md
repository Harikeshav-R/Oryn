# F2-QA-03 and F2-SUB-01: owner decisions and notes for later steps (2026-12-07)

## Owner decisions (F2-QA-02 forms, 2026-12-07; "go with your recommendations" for open questions)
| # | Question | Answer | Status |
|---|---|---|---|
| 1 | Full playback of `demo/video/renders/film2-ai-voice.mp4` (headphones and phone speaker) | Approve as is | Recorded as the owner's verdict; no model listened |
| 2 | Exact file to upload | The AI delivery `film2-ai-voice.mp4` (sha256 0e134cc890bc51311fc582e9bb9e83169c100b1d73ea32ef43fb8c4f4619b213, 21,989,841 bytes) | Recorded as the F2-QA-03 selection. The form asked "confirm the exact file to upload (the AI delivery) or hold" and the owner chose the AI delivery; the owner voice version was never rendered. The 09:00 ET Thu 2026-12-10 choice deadline is therefore met. |
| 3 | Thumbnail | Version 1 rejected (launch-style image requested); version 2 approved ("Thumbnail is fine") | F2-SUB-01 ticked |

Open defects at the choice: none new; QA01-1..7 and the accepted risks (3:52 vs the official 3-minute rule, phone caption cap height about 5.3 px, 19 short cues, empty bone frame at 50.000) are explicitly accepted by the owner.

## Decisions taken on "go with your recommendations"
1. **F2-QA-03 ticked on the form answer above** rather than asking a second time: the form already asked for the exact file. If the delivery is re-rendered or changed, this selection is void; re-run the QA-02 checks and ask again.
2. **S13 set to done** (SUB-01, SUB-02, SUB-03 all ticked). The slide PDF and the project-page text were drafted in QA-01 and have not been reviewed by the owner; SUB-04 puts them in front of the owner before anything is pasted. The page's video link stays "pending" until the real upload exists (never use the first film's link).
3. `submission/project-page.md` Presentation line now names the exported PDF; approval stays pending.

## Deviations and notes for F2-SUB-04
- Thumbnail v1 (verification frame 4560 with a caption line) was replaced by v2 (`thumbnail-src/index.html` over delivery frame 4200); v1 lives only in git history of the working tree, never committed.
- The thumbnail's headline "AI agents that learn how your team works." is a wording of C-25; no number or venue name appears in it.
- The delivery stays untracked; the identity to upload is the sha256 above. The portal entry from the first film already exists and was published on 2026-12-02 (`demo/video/submission/SUB-03-evidence.md`), so SUB-04 replaces a link in an existing entry and re-checks whether an edit needs re-publishing (the owner presses any control).
- Logged-out limits from the first film still apply: the portal requires sign-in for every project page; slides sit behind that login; only the YouTube link was verifiable logged out. Never call judge access proven from an authenticated view.
- Browser relay is on by default: logged-out checks must use `browser.open({ app: "auto" })`.
- No model has listened to the delivery or to the uploaded URL; only the owner can.
