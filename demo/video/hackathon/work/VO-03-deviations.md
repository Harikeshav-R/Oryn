# VO-03 deviation register (2026-12-01)

For VO-05, AUD-03, QA-01 and QA-03. Owner decisions from VO-01, AUD-01 and HK-polish stand; nothing below reopens them.

## D1. Transcript location and content
`npx hyperframes transcribe demo/video/audio/hackathon-speech-reference.wav --engine whisper --model medium.en --json` wrote `demo/video/audio/transcript.json` (next to the input, not `assets/transcript.json`); it was moved to `assets/transcripts/hackathon.json`, then replaced by the reconciled 439-word file. The raw run is `work/VO-03-asr-whole-raw.json`. `medium.en` is the model the task named; Parakeet is not installed and nothing was installed.

## D2. Whisper word times are not used as delivered
Whole-file run: 46 of 432 word starts fall inside silence (for example "its" at 78.92 s and "outcome." at 79.39-80.94 s, "Priya enrolls," at 81.0 s, "playbook." at 100.4 s, "project on GitHub." at 177.9-179.7 s). Fix: one whisper.cpp medium.en DTW run per energy segment, words kept when they start inside that segment, then ownership of seven boundary words corrected by hand against the energy runs (`OWN` in `VO-03-build-words.py`), and every word clamped into its run. Segments whose last word was not heard are spread over the run by character weight.

## D3. Names and numerals (owner: correct only where listening confirms)
No listening was possible, so the captions carry the script spelling and the ASR reading is kept in each entry's `asr` field. Please confirm by ear, with the time to open:
| Script word | ASR heard | At |
|---|---|---|
| Harikeshav Rameshkumar | Harikesh of Ramesh Kumar | 6.65-8.08 s |
| Oryn | Oren / Orin / "or it" | 10.37, 15.88, 88.50, 133.99, 170.85 s |
| Ardent Partners | Arden Partners | 33.63-34.30 s |
| Elena | Alina | 136.61 s |
| nine dollars and ninety cents / eleven point six days | $9.90 / 11.6 days | 36.07-37.43 s, 38.27-39.11 s |
| eleven / Seven / two / one / one; Stage three; two percent | digits | 121.97-126.95 s, 104.84 s, 111.01-111.32 s |

## D4. Other places where the ASR and the script differ (the 437-word match claimed in VO-01 held for the whole-file run, not for every segment run)
`chooses scope` (heard "choose the scope", 83.55-84.39 s; the script has no "the"), `Accounts payable` (heard "Account", 26.06 s), `fills` (heard "fails", 117.85 s; owner confirmed "fills" in VO-01), `job.` (heard "jobs", 123.71 s), `variance` (heard "variants", 128.52 s), `never blindly retried. Next, a supplier` (heard "brand-new retry nexus applied", 131.37-133.0 s), `A bounded repair passes regression tests,` (heard "Under repair, Passage Regression Test", 141.79-143.43 s), `unsafe actions` (heard "on safe", 151.16 s), `and controlled releases` (heard "control releases", 167.38 s), `Later directions` (heard "Related", 168.05 s). The script reading is a sound-alike in each case. Words the ASR dropped, so their times are spread by characters: `and` and `outcome.` at 77.56-78.36 s (only "its" was heard), `a` 123.06 s, `submits.` 119.96 s, `GitHub.` 176.37-176.66 s. The ASR put "people are" in the 0.40 s run at 49.07-49.47 s; one word fits there, so `People` stays in that run and `are` opens the next (49.70 s). Please listen to every row.

## D5. Groups under 0.30 s per word (conflict, nothing trimmed)
15 of 86: hk-cap-006, 012, 013, 019, 020, 033, 038, 039, 048, 059, 060, 064, 070, 073, 080 (0.24-0.29 s per word, list and times in `VO-03-timing-report.md`). The speech is 3.4-4.4 words/s there; a longer hold would overlap the next group or the next word. H-133, H-138 and H-143 are not among them (HK-polish owner decision stands). Silence: 11 silent runs of 0.20-0.49 s fall inside caption windows (mostly short in-phrase pauses and readability tails, `VO-03-timing-report.md`); the longest is the 0.49 s tail of "and rerun the suite." (114.28 s).

## D6. Caption strip over product raster text and controls (conflict, scenes not edited)
With the captions host hidden, the strip rectangle holds picture content under 39 of the 86 groups outside the takes (`VO-03-strip-audit.json`, more than 600 differing pixels; the list below names the ones with readable text or controls, the rest are panel edges and the dock). It covers readable text or controls at: 73.2-78.4 s (Bob review recording, hk-cap-038 to 040); 94.5-99.9 s (playbook cards, "Verify authoritative business outcome" and "Owner review: Requested by Jamal Carter"); 104.6-108.5 s ("Stages 4 and 5 are locked: their gates are not established here. A job does not approve Tier 3 actions."); 127.7-132.2 s (the lower half of "Request Changes", "Reject" and "Approve" in the approval drawer, hk-cap-061 to 063, frame at 129.78 s); 133.9-138.1 s ("Contain and pause the three Kestrel cases before teaching.", "INV-48231 must be completed manually before the correction is taught."). Over the presenter takes (0-10 s, 170-175 s) the strip sits on the jacket as storyboarded. Options for VO-05: reframe those clips above y945, or shift the clip to move the text and the buttons clear of the strip. The strip position and style are the storyboard's and were not changed.

## D7. Group boundaries moved to the quietest point
Where two groups meet inside one energy run, the boundary is the energy valley within +-0.10 s of the ASR word boundary (the ASR words touch, so their boundary is a guess). 23 groups therefore open up to 0.097 s after their first ASR word start and 8 close up to 0.107 s before their last ASR word end (hk-cap-028 is the largest). No group otherwise opens late or closes early; every group opens before and closes after its words in the energy runs.

## D8. Interpretation of "keep the black strip in the script's silent intervals"
Silence draws nothing, as the strip host in `index.html` and KIT-02 D10 already say: no group, no black bar, from 0-0.43 s, 78.4-81.6 s, 85.3-87.5 s, 91.9-94.5 s, 99.9-101.5 s, 114.8-116.7 s, 120.1-121.7 s, 155.4-158.9 s and 176.8-182 s (gaps of a second or more between groups; 41 shorter gaps also exist, `VO-03-groups.json`). If the owner wants a permanent black bar through those gaps, add one `.cap-clip` with empty text per gap in `build-captions.py`.

## D9. Root `index.html`
Only the empty `hk-captions` div became a sub-composition host (`data-composition-src`, no `class="clip"`, same lane 2 and track kind) and its old box CSS became `z-index: 80`; `hk-vo` was added on lane 6 after the AUD-01 audio. `hk-music` and `hk-sfx` ids, volumes and files are unchanged.

## D10. Lint
0 errors, 32 warnings (31 before; the new one is `timeline_track_too_dense` for the 86 groups on the single captions host, which `captions.md` requires).
