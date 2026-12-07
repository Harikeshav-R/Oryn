# F2-SUB-04 evidence (private; Film 2)

Time basis: America/New_York (EST), Monday 2026-12-07. Times marked "model clock" come from the model's browser/shell clock; "owner" marks the owner's form answers. The model never listened to audio; no audible-sound claim is made by any observation below.

## Selected delivery identity
| Item | Value |
|---|---|
| File | `demo/video/renders/film2-ai-voice.mp4` (untracked) |
| Size | 21,989,841 bytes |
| SHA-256 | `0e134cc890bc51311fc582e9bb9e83169c100b1d73ea32ef43fb8c4f4619b213` (recomputed in wave 0 before the upload, equal to QA-02; the browser upload read the same path) |
| Probe | 1920x1080, 30/1, 6,960 frames, 232.000 s, H.264 + one AAC stereo 48 kHz stream (ffprobe -count_frames in wave 0) |
| Selected by | owner, F2-QA-02/QA-03 form 2026-12-07 ("the AI delivery"); upload run confirmed again on F2-SUB-04 form 1 |

## Submission status (four separate statuses)
| Status | Verdict | Basis |
|---|---|---|
| Upload | Done. Unlisted video `https://www.youtube.com/watch?v=R_G1uy-wW08` (share link `https://youtu.be/R_G1uy-wW08`). Studio "Video published / Saved" dialog at 15:55:01 model clock. | Observed by the model in YouTube Studio. The owner authorized the model to drive a new relay tab in the owner's signed-in Chrome (form 1, "relay"); the owner created the channel "Harikeshav R" in that tab when Studio showed none (owner: "I created the channel"). The file was attached by the model through the Studio upload control. |
| Playback (logged out) | Observed to load and play, picture matches the delivery. Audio not heard by the model. | Throwaway browser, no sign-in, 16:01-16:02 model clock (see tables below). |
| Owner listening on the uploaded URL | Approved. | Owner report, form 2, about 16:10 model clock ("approve": sound audible and correct, start to end). No timestamps of defects reported. |
| Portal fields | Saved: Issue, Our magic solution, How it works (3 steps), Presentation (new PDF, viewer 1/9), 3-Minute Video link. Owner reported the saved page "looks right" (form 2). | Saved by the model in the owner's signed-in tab at 15:58-16:00 model clock; read back after reload by the model (15:59) and by an independent read-only agent (16:01:32). |
| Final Publish/Submit | No model action. The entry already shows "Unpublish project" (published) and saved sections reported "Section successfully updated". Owner reported: "No further control exists; the entry is already published and saved edits are live (I looked)". No confirmation text, ID or time was given: **unconfirmed by receipt**. | Owner report only. |

## YouTube upload fields (as set; observed in Studio)
| Field | Value | Note |
|---|---|---|
| Title | `Oryn: watch, learn, run, check, guide and fix (IBM AI Builders Challenge, North America)` | Equals `upload-sheet.md`; read back logged out exactly (L2). |
| Description | the two-paragraph text in `upload-sheet.md` (438 chars) | Read back logged out, exact match; no banned word. |
| Visibility | Unlisted | Studio content list: "Unlisted"; logged-out metadata `isUnlisted: true`. |
| Audience | "No, it's not made for kids" | Set in Studio. Logged-out `isFamilyFriendly: true` does not establish this. |
| Category | Science & Technology | Set in Studio. |
| Video language | English (set on the subtitles page; "Make this the default" left unchecked) | |
| Studio copyright check | "No issues found" (15:5x model clock, during upload) | Studio notice list empty at 15:57. Checks "aren't final". |
| Custom thumbnail | NOT set. YouTube requires phone-number verification for custom thumbnails on this new channel; the owner chose not to do it now (form 2). Automatic frame shown ("Agent draft"). | Deviation from the approved `thumbnail.png`. |
| English SRT track | NOT uploaded. Studio offered no add control while automatic captions were "Processing..." (retried 16:08). Captions are burned into the picture. | Deviation; optional per the upload sheet. |
| "AI use" and "paid promotion" questions | Left unanswered (YouTube allowed Save). | Owner was told in form 1 and did not select them. |
| Comments | On (YouTube default, Basic moderation) | |

## Portal field / value / confirmation table (existing entry "Oryn")
Portal: `https://aibuilderschallenge-na-platform.bemyapp.com`, project edit id `6b0e2675e88056a356bcfa8f`. Before the edit the page held the first film's text and link (captured at 15:5x model clock, not committed).

| Portal field | Value now | Confirmed how |
|---|---|---|
| About: name, description, challenge, links | unchanged (Oryn; "Operational knowledge, verified action, governed improvement."; AI for Business Challenge; github.com/Harikeshav-R/Oryn) | read-only check 16:01:32 (display shows "ORYN" casing) |
| Issue and solution: The issue | `portal-fields/the-issue.txt` (445 chars) | exact match after reload (model) and by L4b |
| Issue and solution: Our magic solution | `portal-fields/magic-solution.txt` (6 paragraphs, 2,093 chars) | exact match |
| How it works | 1 "Watch and learn" / 2 "Run and check" / 3 "Guide and fix" with the descriptions in `portal-fields/how-it-works.txt` (limits seen: title 45, description 200) | exact match |
| Presentation | title "Oryn: contest slides"; file `oryn-film2-slides.pdf` (2,348,765 bytes) uploaded to the existing presentation section; viewer shows 1/9 | viewer page count read; the stored file name is not displayed (not checked) |
| Questions: 3-Minute Video link | `https://www.youtube.com/watch?v=R_G1uy-wW08`; the first film's `OgdZj3pdXt4` is absent from the page text | exact match |
| Questions: SkillsBuild certificate file and text | untouched; file `ibm-skillsbuild-bob-course-certificate-ALM-COURSE_4076311.pdf` and the existing text are still shown | read-only check |
| Team | Harikeshav Rameshkumar | read-only check |
| Banner | "Deadline: 11th December, 03:00 PM" at 15:5x-16:01 (earlier on 2026-12-02: "Deadline: 10th December, 05:00 PM") | recorded, not resolved |

Page note found in the video field: "Note: Video should be 3 minutes MAX".

## Logged-out verdicts (throwaway managed browser, no sign-in; screenshots gitignored under `demo/video/film2/work/sub04-snaps/`)
| Check | Verdict | Observed |
|---|---|---|
| Exact URL loads | PASS | 16:01:36 and 16:02:12: no consent dialog, age gate or sign-in wall; title exact; "Unlisted" label shown. |
| Duration | PASS (observation) | `video.duration` 232.021 s (delivery 232.000 s; Studio list shows 3:53). |
| Progression, sound state | PASS (state only) | currentTime 0.047 to 2.121 s after play; `muted` false, `volume` 1. Audible sound: NOT checked by the model. |
| Beginning | PASS | 0 s: black frame with the word "Priya". |
| Middle | PASS | 149.2 s: JOB-0118 verification (invoice, bill record, payment schedule). |
| End | PASS | 228.8 s: end card with Oryn, the tagline and `https://github.com/Harikeshav-R/Oryn`. |
| Resolution | PASS | 1080p HD, 720p, 360p, 144p, Auto listed; no processing banner (16:02). |
| Captions | No track | CC button "unavailable", no subtitles entry; picture captions burned in. |
| Frame identity | PASS (8 samples) | t = 1, 30, 60, 100, 140, 175, 205, 230 s at 1080p vs the delivery: RGB MAD 2.4-6.7/255, grayscale SSIM 0.9155-0.9906 (threshold MAD < 10, SSIM > 0.90). Samples only; not full-file identity. |
| Page facts | recorded | Channel "Harikeshav R"; `isUnlisted` true; 0 comments, comments enabled; no copyright/content-claim notice, no age restriction; og:image is the automatic frame, not `thumbnail.png`. |
| Portal project page, edit page, project list | FAIL for a public viewer | Redirect to `https://aibuilderschallenge-na-platform.bemyapp.com/#/forbidden`: "Access denied. You're not allowed to access this page. If you think it is a mistake check with the organizer or contact makenna@bemyapp.com." plus a sign-in dialog (Facebook, Google, LinkedIn, email). Observed 16:01:42-16:01:45. |
| Slides from the portal | NOT verified logged out | No logged-out file link found; slides sit behind the login. Seen signed in only (viewer 1/9). |

An access denial is a recorded limit; judge-visible rendering of the page, banner and slides is not verified.

## Rules and conflicts (no compliance claim)
- Film runtime 3:52 (232 s, A8) versus the portal-linked Official Rules PDF "A 3-minute max video presentation" (read 2026-12-07) and the portal video field note "Video should be 3 minutes MAX"; the portal checklist separately says "Videos exceeding 4 minutes will not qualify for judging". The owner accepted the overlength risk (A8). Eligibility is **not** established either way.
- Deadline texts: Official Rules PDF linked from the portal footer: entries by 5:00 PM ET December 10; older PDF linked from the event page: 5:00 PM ET December 2; an alternate unlabelled PDF: 11 AM ET December 2; portal banner on 2026-12-02: "Deadline: 10th December, 05:00 PM"; portal banner on 2026-12-07: "Deadline: 11th December, 03:00 PM". The owner's internal buffer was 12:00 ET Thursday 2026-12-10; the upload and link replacement were done at about 15:55-16:00 ET Monday 2026-12-07.
- Whether a published entry may be edited after the deadline text is unverified.

## Not verified
- Audible sound by the model (the owner reports it audible and correct on the uploaded URL).
- Judge-visible rendering of the portal page, its banner and the slide file; the stored slide file name; the saved casing of the project name.
- Portal receipt: no confirmation text, ID or time; whether any pending publish step exists (owner reported none).
- Custom thumbnail, English SRT track, YouTube "AI use" and "paid promotion" declarations; a later automatic-captions result.
- Whether the 3:52 runtime is accepted by the organizers; which deadline governs; post-deadline edit rules.
- YouTube re-checks of copyright after processing ("results aren't final").

## Direct observations versus owner reports
| Fact | Direct observation (model) | Owner report |
|---|---|---|
| Upload exists, unlisted, title/description | yes (Studio, logged-out page) | owner confirmed the URL was the intended upload (form 1) |
| Channel created | not observed (appeared in Studio afterwards) | "I created the channel" |
| Playback picture | yes | |
| Sound audible and correct | no | "approve", form 2 |
| Portal fields saved | yes (reload + independent read-only agent) | "looks right" |
| Final Publish/Submit | not pressed by the model; entry shows "Unpublish project" | "No further control exists ... (I looked)" |
