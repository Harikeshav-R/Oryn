# SUB-03 evidence (private; hackathon)

Time basis: America/New_York (EST), 2026-12-02. Model clock at publish observation: 17:08:08.

## Submission status
- Portal: https://aibuilderschallenge-na-platform.bemyapp.com (BeMyApp), challenge "AI for Business Challenge".
- The owner pressed Publish project. The model did not click Publish or Submit.
- Observed by the model at 17:08:08: the project card "Oryn" listed under "My projects" with no "Draft" badge (it showed "Draft" at the start of the session).
- Portal confirmation text, as reported by the owner: "Your project has been submitted". The model did not see the confirmation screen; this is the owner's report.
- Submission ID, as reported by the owner: `6b0e2675e88056a356bcfa8f`. It is identical to the portal project ID in the project's edit URL, which the model read from the card link.
- Submission time, as reported by the owner: 5:07 PM EST, 2026-12-02. This is consistent with the model's 17:08:08 observation.
- Public project-page URL: none exists. See logged-out verdicts.
- Deadline text: the portal banner reads "Deadline: 10th December, 05:00 PM". The Official Rules (sections 4-5) say December 2, 5:00 PM ET. Submission at 5:07 PM EST is 7 minutes after the Rules time and before the portal banner time. The event page says "November 2 - December 10, 2026" and "December 10, 2026 at 5:00 PM EST".

## Field table (as filled in the portal)
| Portal field | Value or file | Confirmed |
|---|---|---|
| About: Project name | Oryn | yes |
| About: Project description (100-char limit) | Operational knowledge, verified action, governed improvement. | yes |
| About: Project challenge(s) | AI for Business Challenge | yes |
| About: Links | https://github.com/Harikeshav-R/Oryn | yes |
| About: Background image (banner) | 1920x600 PNG cropped from slide 1, padded with the slide background (`/tmp/banner/oryn-banner-final.png`, 177,588 bytes) | yes, shown in the editor and on the page. The list card crops it. |
| About: logo | portal default | not set |
| Issue and solution: The issue | Problem + Challenge text from `project-page.md` | yes |
| Issue and solution: Our magic solution | AI and technical approach, How IBM Bob was used, Impact, Next steps | yes |
| How it works (3 steps) | three short steps written from the page copy | yes |
| Presentation | title "Oryn: contest slides"; `oryn-contest-slides.pdf`, 11 pages | yes (portal viewer showed 1/11) |
| Questions: 3-Minute Video link | https://www.youtube.com/watch?v=OgdZj3pdXt4 | yes |
| Questions: SkillsBuild certificate | `ibm-skillsbuild-bob-course-certificate-ALM-COURSE_4076311.pdf` (sha256 a85c110c...e83b7) | yes (Download button) |
| Questions: certificate text box (required) | note naming the course and ALM-COURSE_4076311 | yes |
| Team | Harikeshav Rameshkumar | yes |
| Institution | no portal field; on slide 1 only | not fillable |

## Logged-out verdicts (throwaway managed Chromium, no sign-in)
Screenshots: `demo/video/hackathon/work/SUB-03-snaps/` (gitignored).
| Check | Verdict |
|---|---|
| Project page `#/projects/6b0e2675e88056a356bcfa8f` | FAIL for a public viewer: redirects to `#/forbidden`, "Access denied", sign-in dialog. |
| Control: another team's project page and the project list | Same `#/forbidden`. The platform requires sign-in for every project page, so this is platform behavior, not an Oryn setting. No public project-page URL exists. |
| Slides from the page | NOT verified logged out (they sit behind the login). Seen logged in only, in the editor, 1/11. |
| Video link | PASS. Unlisted, "Oryn: IBM AI Builders Challenge, North America (AI for Business)", duration 182.041 s (3:02), played, not muted, no sign-in wall. 0:02 presenter; 0:12 Oryn title card with caption "Built Oryn for the IBM AI builders challenge North America"; 3:00 end card "Oryn", https://github.com/Harikeshav-R/Oryn, "IBM AI Builders Challenge, North America · AI for Business". |
| Private data, local path, unresolved slot on the page | Not checkable on the page (login wall). None seen in the video frames checked. |

The model verified playback but did not listen; it cannot hear audio.

## Not verified
- Judge-visible rendering of the page, banner on the page card as a judge sees it, and the slide file behind the login.
- Confirmation text, submission ID and time are the owner's report; the model did not see the confirmation screen.
- Whether a submission at 5:07 PM EST counts under the Official Rules (December 2, 5:00 PM ET) or the portal banner (December 10).
