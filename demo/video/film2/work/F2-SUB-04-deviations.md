# F2-SUB-04 deviations, owner answers and notes (2026-12-07, America/New_York)

## Owner answers (forms in this session; model clock)
| # | When | Question | Answer | Status |
|---|---|---|---|---|
| 1 | ~15:51 | S14 grill: destination, who uploads | YouTube, Unlisted; the model drives a relay tab in the owner's signed-in Chrome (not the wizard) | Applied |
| 2 | ~15:51 | Exact upload run (file, sha256, title, description, thumbnail, SRT) | Confirm; upload the SRT as a separate track | Applied except the thumbnail and SRT (see deviations) |
| 3 | ~15:51 | Slide PDF and paste-ready page text | Approve | Recorded as the owner's approval; the owner never saw the bytes beyond the form summary and later looked at the saved portal page |
| 4 | ~15:51 | Upload time | "Right now" | |
| 5 | ~15:53 | Studio shows no channel on the account | "create-here"; then "I created the channel" | The owner created it; the model never clicked Create channel |
| 6 | ~16:00 | Correct new upload? Portal route? Thumbnail? | Yes, R_G1uy-wW08; relay edit of the portal, no Publish/Submit by the model; thumbnail: "I will verify my phone" | Portal applied. Thumbnail not done (see form 7) |
| 7 | ~16:10 | Listening on the uploaded URL; portal reviewed; final submit; open items | Listening: approve; portal: looks right; final control: none needed (owner looked); open items: only "close the relay tabs" (so no thumbnail upload now and no SRT retry) | Tabs closed. Thumbnail and SRT stay open; owner gate open |

## Deviations
1. Upload and portal edits were performed by the model in relay tabs under the owner's authorization, not by the owner with the wizard. The prompt's acceptance "the owner uploaded" is met in substance (authorized, observed, owner-approved); the evidence names who did what.
2. Custom thumbnail not set (YouTube phone verification, owner-only). YouTube shows an automatic frame. Owner gate open.
3. English SRT not uploaded (Studio showed no add control while automatic captions processed; checked 16:08). Optional; picture captions are burned in. Owner gate open.
4. YouTube "AI use" and "paid promotion" declarations left blank; the narration is a Kokoro AI voice. The owner was told in form 1 and did not choose to answer.
5. Video language set to English on the Studio subtitles page as a side effect of reaching the SRT control.
6. Portal presentation: the model replaced the first deck's file by the hidden file input; the stored file name is not displayed.
7. Portal banner now reads "Deadline: 11th December, 03:00 PM" (third deadline text). Not resolved.
8. Subagent contract typo: the SRT size is 6,271 bytes (was 6,285 in the contract).
9. U3 portal fields: the project page copy was updated to the field files (qualifications "In the product design", "fictional employees", "How it works" plain text) and the three steps were split into title and description for the portal.

## Notes for the future
- Relay tabs: `browser.open({ app: "relay", name })` without `target` opens a new background tab; `persist:true` plus `browser.close({name})` left only the owner's tab afterwards.
- Studio: attach files with `tab.uploadFile('input[type=file]', path)` after clicking Upload videos; the title is a contenteditable `#title-textarea #textbox` (select all, delete, type); the thumbnail upload and "Subtitles Add" can need account verification.
- Portal (BeMyApp, Froala rich text): editors are `.fr-element` (use xpath `(//div[contains(@class,'fr-element')])[n]`, Meta+a, Backspace, type, Enter between paragraphs); presentation uses `input#file` (hidden); video link is a textarea; each section has its own Save and shows "Section successfully updated".
- A published entry stays published while sections are edited (button "Unpublish project" shown throughout).
- Never infer the exact deadline: five texts disagree.
