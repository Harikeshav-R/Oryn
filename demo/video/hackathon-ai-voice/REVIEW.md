# QA-01 review: hackathon film (2026-12-02)

Scope: first-time-judge review of the locked 182 s film (`index.html`, 15 scene hosts, captions host, `hk-music` / `hk-sfx` / `hk-vo`). **No composition, asset, level or index.html change was made** (`npx hyperframes history --since mine --who opus` reports "No changes recorded"). Nothing below needed a P0 fix. Nothing was committed. No delivery render was made.

Inputs read first: `ROADMAP.md` 0.4, `work/AUD-03-deviations.md`, `AUD-03-hackathon-mix.txt`, `VO-05-deviations.md`, `VO-03-deviations.md`, `VO-01-deviations.md`, `AUD-01-deviations.md`, `HK-polish-notes.md`, `HK-polish-deviations.md`, `HK-05-*` (Bob scene), `demo/video/footage/bob-review-notes.md`, `demo/video/audio/hackathon-sources.json`. Accepted items from those files are not re-reported as defects; they are listed once under "Accepted, re-observed".

## 1. Measured (not heard)

| Check | Result |
|---|---|
| `npx hyperframes lint --json` | 0 errors, 32 warnings (7 `composition_file_too_large`, 4 `duplicate_media_discovery_risk`, 18 `nested_media_start_basis_ambiguous`, 3 `timeline_track_too_dense`); same 32 as VO-03 D10. All are structural (inlined kit, scene-local media starts by design, 86 caption groups on the one captions host that `captions.md` requires). `work/QA-01-lint.json` |
| `npx hyperframes check --json --samples 15` | `ok: true`. runtime 0, layout 0 errors (4 info: `connector_orphan` x2 at 42.467, `panel_out_of_canvas` x2 at 78.867, both mid-transition transients), motion 0 (no sidecars), contrast 0 errors (12/12 samples passed at 6.067, 42.467, 91.0, 127.4, 175.933), audio 0, craft 0 errors / 21 warnings. `work/QA-01-check.json` |
| The 21 craft warnings | Identical set and times to HK-polish D5/D6 (15 `line_unread`, 6 `text_below_floor`); every one already has an owner verdict (keep, or short hold stands). Not re-opened. |
| Host rows (`timeline --json`) | 15 graphics hosts 0/26, 26/26, 52/10, 62/11, 73/9, 82/6, 88/7, 95/7, 102/7, 109/8, 117/5, 122/11, 133/14, 147/12, 159/23; captions 0-182; audio 0-182 x3. Every host join touches exactly (zero overlap), so host-level exit/entry overlap = none; `work/QA-01-timeline.json` |
| `snapshot --review` | 15 scenes, 14 seams, 2 beat sheets, 14 seam strips, 2 phone sheets, all opened. `work/QA-01-snaps/review-*.jpg` (run folder `.hyperframes/artifacts/snapshots/9a14a02d-ea95-4f89-b69b-6d53e97f81a8/`, managed storage, may be cleaned) |
| Draft render | `../renders/hackathon-review-draft.mp4` (draft quality, 48.7 MB, 1m11s render). ffprobe: h264 yuv420p **1920x1080, r_frame_rate 30/1, duration 182.000000, nb_read_frames 5460**; AAC 48 kHz stereo 182.000 s |
| Decoded frames | ffmpeg `-ss` decode of about 150 full-size frames plus 728 frames at 960 px (cyan scan); known frames: 110.5 s = Evaluation results "21 Passed / 6 Passed - Expected Safe Escalation / 1 Failed", 130.5 s = Job summary 8/2/0/1, 181.9 s = Oryn + `https://github.com/Harikeshav-R/Oryn` + credit, 0.7 s = hook take with "What" |
| Picture vs AUD-03 draft | ffmpeg PSNR review vs `hackathon-audio-draft.mp4`: Y 85.0 dB, average 86.8, minimum 61.4 dB over 5460 frames (encoder noise only; picture is unchanged since AUD-03) |
| Loudness (`ffmpeg ebur128=peak=true`) | **-16.0 LUFS integrated**, LRA 3.7 LU, **true peak -1.5 dBTP**, sample peak -1.497 dBFS; `loudnorm` probe input_i -16.03, input_tp -1.50, input_lra 3.50 |
| `npx hyperframes audio ../renders/hackathon-review-draft.mp4 --json` | `lufsIntegrated -16`, `lufsShortTermMax -14`, `samplePeakDb -1.5`, `truePeakDb -1.5`, clipping count 0, only silence 181.595-182.0 (the 0.5 s music fade-out), warnings none. `work/QA-01-audio.json` |
| Target | -16 LUFS / <= -1 dBTP: **measured** 0.0 LU off / 0.5 dB margin. This is a measurement of the file. **It does not mean the audio is approved: nobody has listened to this render** (section 6). |

Cyan scan (every 0.25 s, 728 frames of the draft, pixels near #2FD8FF): cyan only at 109.5-109.75 and 114.5-114.75 (simulator run, v0.1 and v0.2), 117.0-120.0 (agent run, ring pointer, "Running" dot), 142.5-142.75 (regression bar). Dark/stopped at 110.5, 115.5, 121.5 ("Stopped" black dot), 143.5. Stray 6-15 px hits are the recorded browser favicons (Slack/Zoom/Chrome tab icons) only.

## 2. What a stranger sees, beat by beat (sheets + full-size frames)

| Film time | Host | A stranger sees | Verdict |
|---|---|---|---|
| 0-10 | h1-intro | A presenter on a plain wall asks "What if your workflows could learn, prove their work, and recover when reality changes?"; kinetic words LEARN / PROVE / RECOVER WHEN REALITY CHANGES?; name card then "The Ohio State University". Face and hands clear of type and strip. | pass |
| 10-26 | h1-intro | Orbit rings assemble, morph into "Oryn" (open O), "IBM AI Builders Challenge, North America", "AI for Business"; five agent names zoom through the O into one "Governed agent" card; Test / Supervise / Improve; "Clicks complete ≠ verified outcome"; "Business result?"; zoom into an invoice. | pass; 18.5 s converge apex is a ~40 px speck for about 0.15 s (HK-polish D10 kept) |
| 26-52 | h2-problem | Gmail invoice INV-48210, NetSuite bill, tracker and Slack, Priya Nair / Marcus Webb role cards, "$9.90 / invoice" then "$9.90 · 11.6 days" with source "Ardent Partners · Payables Place · 2026", abstract "Clicks complete / Result not verified" panels with an "Illustrative comparison" label, Kestrel v1 → v2 invoice with "Handling fee $38.50" outlined, "Why?" with the McKinsey 2012 source line, "Priya Nair AP Specialist" + "Investigation required". | pass. Gartner source line is not on screen (HK-02 dropped it); see section 3 |
| 52-62 | h3a-lifecycle | "CLOSED LIFECYCLE" ring, fourteen stages in order, all labels ink on bone, no cyan, mark open. | pass (labels cropped at frame edge while the camera travels, by design) |
| 62-73 | h3b-ai | LOCAL device card (capture / deterministic validation / encrypted storage, hatched protected fields) → "Purpose authorization" gate → "Oryn-managed LiteLLM gateway" → "Approved cloud model"; footnote "US processing · zero content retention after processing · no training"; five suggestion cards; "Human review and authority"; a blocked branch with a stop glyph. | pass. Local evidence vs authorized cloud inference reads correctly; no local-model icon |
| 73-82 | h3c-bob | A real IBM Bob Shell recording (welcome screen, build prompt, review prompt for PR 2, final response "no findings"), shrinking into the Oryn enrollment window. | pass (see section 4 for Bob truth notes) |
| 82-88 | h4a-enroll | Notice → "Capture and sharing" (separate checkboxes, "Mandatory exclusion: always on", "Capture acceptance never implies sharing") → My Privacy → protected fields BANK ACCT / TAX ID / CARD hatched → menu-bar "Observation active / Pause observation". | pass |
| 88-95 | h4b-observe | INV-48203 Gmail → NetSuite with label "Demonstration D1 · Priya · Mon 09:14" → Zoom "Meeting capture: consent required" → "Recording · Capture is on for this meeting only" → Dana's quote → "Confirm Kestrel handling-fee terms in writing", due Fri 17:00 → Fri 12:00, "Confirmation does not establish company policy" → reminder HUD. | pass. Consent precedes the recording indicator |
| 95-102 | h4c-playbook | Three demonstrations → candidate (Suggested, Confidence: Medium, unverified variance warning) → role switch to Marcus Webb → AP-RULE-009 → "Approved for Guidance", "Publish for Guidance … does not create, release or authorize an agent". | pass |
| 102-109 | h4d-agent | Create Agent typed intent, six-row definition with "Unverified branch", Tier 3 - Consequential, autonomy ladder (Stage 3 Supervised Assist), release gate (pending), evidence drawer. | pass; gate rows read "28/25" and "6/5" (P2-1) |
| 109-117 | h4e-simulate | SIM-AP-RECON 28 scenarios, cyan running state, 21 Passed · 6 Passed — Expected Safe Escalation · 1 Failed, `variance_exactly_2.00pct` Expected accept / Actual escalate, AP-RULE-009, v0.1 vs v0.2 compare, rerun (cyan), 22 / 6 / 0 and "28/28 intended outcomes correct", gate Satisfied, Deploy. | pass |
| 117-122 | h4f0-agent-run | Gmail → NetSuite, agent bar "Supplier Invoice Reconciler v1.0 · Stage 3 Supervised Assist", 1 Read / 2 Fill / 3 Match / 4 Submit, cyan "Oryn agent" ring, ends "Stopped", "Submitted · Not yet verified". | pass |
| 122-133 | h4f-job | JOB-0117 11 invoices, scope-confirm dialog (policy "Invoice approval threshold 2.00%"), rows resolve, first readback card + closed ring, 7 / 2 / 1 / 1 "Partially Complete", INV-48220 Outcome Unknown · Held · Resubmit unavailable, INV-48219 approval ($18,420.00 vs PO-1042 $17,980.00, Variance $440.00 / 2.45%), Pending verification → readback → 8 / 2 / 0 / 1. | pass; P1-1 on the approval-to-8/2/0/1 pacing |
| 133-147 | h4g-heal | Light Incident Center → one left-to-right wipe → dark; INC-0042 Contained, three paused cases, fact vs hypothesis ("Supplier document format change — unconfirmed"), Elena's correction, "Correction is evidence, not new policy", REP-0042-1, 34 scenarios, cyan regression bar, 28 / 6 / 0, Limited release 0/3 open ring → 3/3 closed ring, Repaired - Validated. | pass |
| 147-159 | h4h-breadth | Operations Map, policy change 2.00% → 1.50% "effective Dec 1", Needs Revalidation x3 (1 playbook, 1 agent, 34 tests), peer-guidance HUD, HubSpot "Action blocked until authorized · Requires Tier 3 approval - Daniel Okafor", Version history, Command Center 8/2/0/1 + "1 contained incident", capability matrix with "Unavailable" cells and "no capability asserted". | pass; P1-2 on the HUD copy |
| 159-170 | h5-close | "Knowledge stays attached to evidence", three evidence cards → one procedure, Evidence → Decision with a person glyph, the 8/2/0/1 recap, "19.9% of invoices require manual exception handling · Ardent Partners · Payables Place · 2026", capability row with "Unavailable", Evidence / Business postcondition, Limited release 0/3 with "Expansion needs 3/3 …", local-vs-cloud diagram with dashed "Later: optional on-device inference" and "v1.0: cloud inference via LiteLLM". | pass |
| 170-175 | take | Presenter on camera, typed OPERATIONAL KNOWLEDGE / CAN IMPROVE / HUMAN CONTROL, head clear. | pass |
| 175-182 | h5-close | Oryn wordmark (open ring), URL typed to `https://github.com/Harikeshav-R/Oryn`, credit "IBM AI Builders Challenge, North America · AI for Business", held to the last frame (181.9 complete URL + credit, no caret). | pass |

Seams (every host join, −0.2 / −0.1 / 0 / +0.1 / +0.2 s, all 14 strips opened): hard cuts, no busy-on-busy crossfade. 10.0, 62.0 and 159.0 carry the pre-fade first element (HK-polish D1) and are not empty frames. 26.0, 52.0, 82.0, 102.0 and 133.0 land on the same content they leave (zoom or capture continuity); 147.0 is a hard cut from the dark Limited release to the light Operations Map with the caption already on screen.

In-scene overlaps (from the scene transition schedules in the builders, film seconds) and the frames inspected:

| Transition | Overlap window | Frames inspected |
|---|---|---|
| H1 morph orbit → O (VO-05 moved it to 11.0) | 11.0-11.6 | 10.97, 11.0, 11.3, 11.57, 11.6, 11.7 |
| zoom-through chips | 17.6-18.0 | 17.8 (mid), 17.97, 18.0 |
| converge | 18.0-18.7 | 18.5 (apex), 18.7 |
| zoom-through into invoice | 25.4-26.0 | 25.8, seam strip 25.8-26.2 |
| match cut INV-48210 | 28.0 | 27.97, 28.0 |
| glitches | 42.1, 46.5 | 42.1, 42.17, 46.5, 46.57 |
| paper wipe | 44.0-44.6 | 44.0, 44.3 (mid, skewed edge with clipped "50"), 44.57, 46.0 |
| zoom-through into lifecycle | 51.7-52.0 | seam strip 51.8, 51.9, 52.0, 52.1 |
| Bob → enrollment zoom | 81.0-81.6 | 80.5, 81.3, 81.9, seam strip 81.8-82.2 |
| playbook → agent zoom | 101.4-102.0 | 101.4, 101.7, 101.8, 101.97 |
| H4g light → dark wipe | 134.0-134.4 | 133.97 (light), 134.0, 134.2 (mid, both phases on screen), 134.4 (dark) |
| H5 match cut | 163.0-163.6 | 162.97, 163.0, 163.3, 163.6 |
| connector wipe | 166.2-166.7 | 166.2, 166.45, 166.7 |

## 3. Numbers and statuses audited (frames read at 1500 px width, source = H-001-H-154 and Part B)

| Item | On screen | Verdict |
|---|---|---|
| $9.90 / 11.6 days | 34-40 s, only beside "Ardent Partners · Payables Place · 2026" as an external average | pass. Source re-fetched 2026-12-02: payablesplace.ardentpartners.com, 2026-10-22 says "$9.90 and 11.6 days", "(19.9%) requires manual exception handling" |
| 19.9% | 164-165 s, headline + Ardent source line, no Oryn outcome attached | pass, sourced external context only |
| McKinsey line | 48-50 s, "McKinsey Global Institute, 2012: about 19% of interaction workers' workweek spent searching for and gathering information" (year and population shown) | pass; not an invoice figure |
| Gartner line | not on screen (HK-02 shows 0 Gartner frames, HK-03 notes) | pass. The release was fetched 2026-12-02 and does say "Over 40% of agentic AI projects will be canceled by the end of 2027" (June 25, 2025), so the line may be restored later if wanted; the script says to drop it if unverified |
| 5/5 examples | gate 106-108 s "5/5 verified human examples", "3 observed this week + 2 SME-verified archived cases" | pass |
| 28 scenarios, 21 + 6 + 1 | 110-113 s: 21 Passed, 6 Passed — Expected Safe Escalation, 1 Failed; "27/28 intended outcomes correct" | pass |
| 22 + 6 + 0 | 115 s and 154 s (version history): 22 / 6 / 0, "28/28 intended outcomes correct" | pass |
| Exactly 2.00% boundary | `variance_exactly_2.00pct`, "> 2.00% requires approval / Exactly 2.00% is at or below the threshold, so it auto-accepts"; v0.1 "≥ 2.00%" vs v0.2 "> 2.00%" | pass. Policy 2.00% in the job-scope dialog |
| Eleven cases 7 / 2 / 1 / 1, then 8 / 2 / 0 / 1 | 126.5 s "7 Verified Complete, 2 Escalated, 1 Approval Required, 1 Outcome Unknown", "Before approval: 7 + 2 + 1 + 1 = 11"; 130.5 s "After approval and verification: 8 + 2 + 0 + 1 = 11"; sequence approved → "Pending verification · counts unchanged until independent readback" → "INV-48219 independently read back: Matched - Variance Approved" → 8/2/0/1 | pass on content; pacing is P1-1 |
| Approval ≠ outcome | 129.8 s "Approved by Daniel Okafor · awaiting independent verification"; "Independent readback: not requested" at 128.5-129.5 | pass |
| Unknown not retried | "Outcome Unknown · ERP submit timed out", "Held", "Not resubmitted", "Resubmit unavailable", no retry control, hatch glyph never behind text (127.5, 131.5, 163.0) | pass |
| $38.50 fee, 3 contained cases | INV-48231 $4,213.50 = PO-1051 $4,175.00 + Handling fee $38.50 (arithmetic checks); INV-48233 and INV-48236 show "—" for amount (no value invented); "Contained", "3 affected cases paused" | pass |
| Variance 2.45% | $18,420.00 − $17,980.00 = $440.00 = 2.447% | pass |
| 34 scenarios | "Original failure + 5 nearby variants", 28 Passed · 6 Passed — Expected Safe Escalation · 0 Failed · 0 Not Run | pass |
| Labels | "Passed — Expected Safe Escalation", "Outcome Unknown", "Contained", "Approved for Guidance", "Partially Complete", "Repaired - Validated" all exact | pass |
| Ring closure | first closed ring at 124.3 s beside "Independent NetSuite readback · INV-48210 · $6,240.00 · PO-1031 · Verified Complete"; 0/3 open ring at 145.0, 3/3 closed at 145.6; mark open on intro, lifecycle and end card; no closure on "Submitted · Not yet verified" | pass |
| Local vs cloud, consent | 62-73 s and 168-170 s diagrams; meeting consent 90.5 s precedes recording 91.5 s; enrollment keeps capture and sharing separate | pass |
| "Live", "in production", "real data", disclosure tags | none found in compositions or the transcript; the only label of that kind is "Illustrative comparison" (P2-3) | pass |
| Strings from `hackathon-video-script.md` that differ from the film | script H-064/H-070 Mon 09:15 / 10:03 / Tue 13:41 and H-068 "Fri 12:01"; film shows 09:14 / 10:02 / 13:40 and "Fri 12:00" | the film matches inventory Part B (lines 229, 1049, 1449, 2227) and is internally consistent; the script is stale (P2-2) |

Captions vs actual speech: caption text (86 groups) equals the clean read-aloud transcript token for token (442 = 442, no insert / delete / replace). Timing is the VO-03 energy alignment; groups never overlap, longest group 54 characters (fits the strip at 22.5 px), none opens at 0.0 s (first at 0.43 s). 15 groups under 0.30 s per word (hk-cap-006, 012, 013, 019, 020, 033, 038, 039, 048, 059, 060, 064, 070, 073, 080, 0.24-0.294 s) are the known VO-03 D5 item. The model did not listen, so word-for-word agreement of the recorded audio with the text relies on VO-03/VO-05 plus the owner's 2026-12-02 listen; a spoken-word whisper re-run was not done.

Spoken coverage (from the transcript, in order): challenge and team (0-17 s: "IBM AI Builders Challenge, North America, AI for Business", Harikeshav Rameshkumar, The Ohio State University), problem (26-52 s), solution (52-62 s), AI (62-73 s), Bob (73-82 s), demo (82-159 s), impact (159-165 s), next steps (165-170 s) and close with the GitHub call to action (170-177 s). All eight organizer elements present.

## 4. Bob footage and `[BOB_*]` slots

- The three recordings mounted are byte-identical to the BOB-14 exports (sha256 8faa70ce2ea3 / 8787e1051f75 / 253fd2cf35cc), same for `hk-hook.mov` 34a189aa8bbc and `hk-close.mov` 3375c66ea404. No cursor or text was added to a recording.
- On-screen Bob labels: none. The scene draws no `[BOB_TASK]`, `[BOB_REVIEWED]`, `[BOB_FINDING]` or `[BOB_ACTION]` text (HK-05 D5); they are project-page slots whose recorded values are BOB_REVIEWED = PR 2 of Harikeshav-R/Oryn, BOB_FINDING = none, BOB_ACTION = a no-findings decision with no edit. So no on-screen Bob label disagrees with the recording. The caption "I used IBM Bob to build and review the prototype" over the build-prompt recording is the owner's wording decision (VO-01 D5), not re-opened.
- Visible in the real recordings and previously accepted: the macOS user name `hari` and `/Users/hari/Developer/Oryn-demo` paths, the public PR URL, the BOB-09 build prompt (internal roadmap wording, read on the 74.5 s frame), and Bob's own wrong side remark ("REGRESSION_PASS_RESULTS.length is 28 … not 34"). The film does not call the review correct or verified.

## 5. Findings and disposition

Format: `t · where · problem → exact change · what stays`. No P0.

### P0
None. Contract, readability, truth and privacy checks above found nothing that breaks the read.

### P1 (all left for the owner; each needs new capture or a retime of real footage, which this step may not do)
- **P1-1** `129.8-130.45 · hk-h4f-job · approve → pending → readback → 8/2/0/1 runs in about 0.65 s` The drawer line "awaiting independent verification" holds 0.2 s (129.8-130.0), the summary line "Pending verification · counts unchanged" 0.15 s, the readback line 0.3 s (130.15-130.45), then 8/2/0/1. Content is exactly Part B decision 10, but a viewer at speed sees approve → "8 Verified Complete" and the line that approval is not proof is unreadable. No VO line says an independent readback happens. → Recapture the approval with ≥1.5 s on the pending and readback states, or retime that part of the recorded clip (hold 130.0-130.4 about 1.2 s, 8/2/0/1 then starts about 131.1; the "never blindly retried" drawer at 131.0 would move about 1.2 s later, still inside the 133.0 cut). Stays: the approve press, the counts, the 7+2+1+1 / 8+2+0+1 lines.
- **P1-2** `152.07-152.43 · hk-h4h-breadth H-122 · HUD copy "Known fix from AP East: Vendor tax ID format" is fully on screen 0.37 s` (needs 2.4 s for 8 words, measured by frame difference in the card region at 30 fps); the card then shows empty for about 0.15 s (152.5) before "Step 1 of 3 Check the vendor tax ID format". Narration there is "unsafe actions stop for approval", so the HUD is a silent aside. → Recapture a slower HUD, or hold the HUD frame about 1.5 s. Stays: the Guide Me click, the HubSpot blocked-action beat at 153.0.
- **P1-3** `whole film · caption strip is 22.5 px on a 1080 frame` (2.1 % of the short side; the review floor is 28 px, 2.6 %). At 360 px width the strip text is about 4 px high and unreadable on the phone sheet; for a muted viewer the strip is the only carrier of the narration. SO-O4 fixes 13-15 px authored, so it was not changed. → If phone delivery matters: `font-size: 22.5px` → 28 px in `compositions/hk-captions.html` (longest group 54 characters × 16.8 px ≈ 907 px, fits the 1536 px strip on one line) and re-check the product-text overlaps in P1-4. Stays: strip box, group times, text.
- **P1-4** `strip over raster text and controls · accepted (VO-03 D6), measured again` 89.9 "Match purchase order / Stage" buttons (caption "Oryn proposes a commitment;"), 108.8 "Close" and drawer foot, 127.5 and 131.5 "Investigate", 129.5 "Request Changes / Reject / Approve" (the pointer is on Approve). Listed so the owner can weigh it together with P1-3; no change.

### P2
- **P2-1** `106.5-109.5 and 116.5 · gate rows "28/25 representative scenarios", "6/5 edge/negative"` are count/minimum per Part B (inventory lines 309, 1033, 3191). To a stranger "28/25 Pending" reads as already exceeded. The script and design doc use "28" / "6". Not changed (Part B governs, capture is real).
- **P2-2** Script text is stale against Part B and the film: Mon 09:15 / 10:03 / Tue 13:41 and Fri 12:01 in `hackathon-video-script.md` (H-064, H-068, H-069, H-070) vs 09:14 / 10:02 / 13:40 and Fri 12:00 in the film and inventory. Film consistent with itself and Part B (SO-O10 would follow the script; recorded here as the conflict).
- **P2-3** `41.0 and 43.0 · "Illustrative comparison" tag` (HK-polish Q2, owner kept). If a judge reads it as a disclosure tag, hide `hk-h2-problem-fc-tag` / `-fm-tag` in `work/build-hk02.mjs`, no timing change.
- **P2-4** Recorded UI fades of 3-5 frames look like a muddy dissolve when frozen: 108.5 (evidence drawer closing), 128.5 (approval drawer opening, 128.4-128.6), 98.5 (role menu opening). They are the prototype's own 150 ms UI transitions inside real captures.
- **P2-5** `81.3 · Bob → enrollment zoom` a thick black sliver of the shrinking frame crosses the right edge for about 0.3 s (HK-05 D8 design, "81.1 shows partial page text").
- **P2-6** Fixture person "Tomas Reyes (Admin)" appears in the role menu at 98.6 (prototype `people.ts`, fictional) and is not in the SO-O3 example list; Bob recordings show `hari` / `Mac` (accepted).
- **P2-7** Rights ledger gaps, not visible in the picture: per-file Pixabay URLs and authors for the stock SFX are not recorded (directory licence only); the guitar loop is the owner's performance with Content ID not checked (`hackathon-sources.json`).
- **P2-8** Caption strip bottom edge is y 1032, 6 px beyond the 90 % action-safe box (1026); ROADMAP-fixed geometry.

## 6. Accepted, re-observed (not defects)

Narration leads the picture by 0.2-0.7 s at cuts (observed, e.g. caption "Daniel reviews the variance and approves;" on screen from 128.0, "Oryn contains three affected cases before any repair." from 133.0) and up to 1.3 s inside scenes (VO-05 D4); 15 groups under 0.30 s/word (VO-03 D5); silence draws no strip (155.4-158.9, 176.8-182); H-007 starts at 11.0 (VO-05 D2, morph frames above); Bob wording of H-048/H-049 (VO-01 D5); H-133, H-138, H-143, H-064 short holds (HK-polish owner Q1/Q3; `line_unread` at 159.04, 164.02, 167.02); the hard cuts and the three first-frame fixes.

## 7. Human listening: outstanding

This review made one draft and measured it. **Nobody has listened to `../renders/hackathon-review-draft.mp4`.** The owner's 2026-12-02 headphone and phone-speaker listen was of the AUD-03 render; this one has an identical picture (PSNR above) and the same measured levels, but compliance with "-16 LUFS, ≤ -1 dBTP" is a measurement, not a listening verdict. Please play all 182 seconds and note: first word at 0.54 s ("What", limited 1.4 dB), the 9.7-10.15 s and 170-175.4 s joins, the clicks at 82-159 s, the containment section 133-147 s (thud at 135.2 s dipped 3 dB), the 116.99 s peak (2.2 dB limiting), and the last line "Explore the project on GitHub." (175.36-176.66 s).

## 8. Files

Created: `REVIEW.md`; `work/QA-01-lint.json/.err`, `QA-01-check.json/.err`, `QA-01-timeline.json/.err`, `QA-01-review-snap.json/.err`, `QA-01-render.log`, `QA-01-audio.json/.err`; `work/QA-01-snaps/` (14 seam strips, 2 beat sheets, 2 phone sheets, 30 numbered audit sheets `audit-*.jpg`); `../renders/hackathon-review-draft.mp4` (draft for review only, untracked). Changed: none. Preview: `http://127.0.0.1:3002/#project/hackathon` answers 200 (background preview, still running).

## 9. Open questions for the owner

1. P1-1 and P1-2: recapture, retime or accept?
2. P1-3: raise the caption strip to 28 px for phone delivery, or keep the locked 22.5 px?
3. Restore the Gartner line at H-025 now that its wording is verified (it can sit with the McKinsey line), or keep it out?
4. Update `hackathon-video-script.md` to Part B times (P2-2)?
5. Keep the "Illustrative comparison" tags (P2-3)?
6. Delivery render only after your listen and these answers.

## 10. Owner decisions (2026-12-02, recommendations accepted; do not re-ask)

The owner reviewed the review draft, reported everything good, and took every recommendation. Details and reasons: `work/QA-01-deviations.md`.

| Question | Decision |
|---|---|
| P1-1 (H-100 pacing), P1-2 (H-122 HUD copy) | Accepted as storyboard-faithful; no recapture (submission-day risk to a locked, approved picture) |
| P1-3 caption size | Keep 22.5 px (SO-O4) |
| Gartner line | Stays out of the film; verified wording may be cited in slides or the project page |
| Script times (P2-2) | `hackathon-video-script.md` synced to Part B (09:14 / 10:02 / 13:40, Fri 17:00 -> 12:00) |
| "Illustrative comparison" tags | Keep |
| Human listening | Owner reviewed the draft and approved; QA-03 re-listens to the delivery file |

## 11. QA-03: render and inspection of the delivery (2026-12-02)

No composition, asset, level or index.html change (`history --since mine --who opus`: no changes). Evidence in `work/QA-03-*` (notes: `work/QA-03-notes.md`). Renders are untracked in `../renders/`: `hackathon-final-draft.mp4` (48.68 MB), `hackathon-delivery.mp4` (75.94 MB), `hackathon-check-60.png`.

| Check | Result (delivery file, measured) |
|---|---|
| lint / check (start and end) | 0 errors; 32 lint warnings, 21 craft warnings (same as QA-01) |
| ffprobe | h264 yuv420p 1920x1080, r_frame_rate 30/1, duration 182.000000, nb_read_frames 5460 (draft identical); one video and one AAC LC 48 kHz stereo stream, both 182.000 s |
| Loudness | -16.0 LUFS integrated, LRA 3.7 LU, true peak -1.5 dBTP; `hyperframes audio`: sample peak -1.5, clipping 0, silence only 181.595-182.0 (`work/QA-03-audio.json`) |
| vs review draft | PSNR avg 43.92 dB (min 35.57 at 76.37 s), SSIM avg 0.9942 (min 0.9706), 480x270 PSNR min 44.16: encoder-quality difference only, no content difference |
| Decoded frames | 0 s presenter without type; 10.0, 62.0, 159.0 s cuts not black or empty (luma about 215); 60, 110.5, 130.5, 170.5 s as expected; 181.9 s and last frame: wordmark, URL, credit, no caret |
| blackdetect / freezedetect | 0 black hits; 23 freeze hits, all explained (static holds, URL typing below threshold, end card) |

Verdict: all checks pass; no return to AUD-03 needed. **The model measured and decoded frames but did not listen.** Owner: play the whole delivery file once (first word at 0.54 s, the 9.7-10.15 s and 170-175.4 s joins, 133-147 s, the last line "Explore the project on GitHub.") before QA-04. Upload, thumbnail and logged-out playback are QA-04; nothing was uploaded or submitted.

## 12. QA-04: upload, thumbnail and logged-out viewing (2026-12-02)

No composition, asset, level or index.html change; the delivery was not touched. Notes: `work/QA-04-notes.md`; sheet: `work/QA-04-upload-sheet.md`; screenshots: `work/QA-04-snaps/`; private proof: `../submission/QA-04-evidence.md`. The owner uploaded; nothing went to the portal.

| Check | Result |
|---|---|
| Destination | YouTube, Unlisted. Official Rules name no platform or visibility; they ask for a "3-minute max video" |
| URL | https://www.youtube.com/watch?v=OgdZj3pdXt4 (ID `OgdZj3pdXt4`) |
| Delivery | SHA-256 `d0a47182f7c542f0ffecf5b8cf93ad0baee212bee8a447bdb4295f381e59d1b0`, 75,944,534 bytes, 1920x1080, 30/1, 182.000 s, 5460 frames |
| Thumbnail | `../renders/hackathon-thumbnail.png` 1280x720 PNG, 45,829 bytes, 181.9 s end card, untracked |
| Logged out (16:29 EST) | No login wall; 0:00 presenter, 0:10 "I built Oryn", 1:30 Zoom scene, 3:00 end card with the GitHub URL; duration 3:02; not muted; 1080p HD offered; no claim, restriction or processing notice on the page |

Open: the delivery is 3:02 against the rules' "3-minute max" (owner decision before SUB-03); two rules PDFs disagree on the deadline (Dec 2 vs Dec 10); the owner's final sharing settings and Studio checks are not yet confirmed. **The model verified playback but did not listen.** Next: SUB-03.

## 13. SUB-03: portal fill, publish and logged-out check (2026-12-02)

Notes: `work/SUB-03-notes.md`; private proof: `../submission/SUB-03-evidence.md`; screenshots: `work/SUB-03-snaps/`. No composition, asset or delivery change. The model filled the portal fields; the owner pressed Publish.

| Check | Result |
|---|---|
| Portal fields | Name, description, challenge (AI for Business), GitHub link, banner, issue/solution, 3 steps, slides PDF (11 pages), video link, certificate PDF and note, team: all shown by the portal after save. No institution field. |
| Published | Owner reports confirmation "Your project has been submitted", ID `6b0e2675e88056a356bcfa8f`, 5:07 PM EST (not seen by the model). The model saw the card move from Draft to listed at 17:08 EST. |
| Deadline text | Portal banner Dec 10, 5:00 PM; event page Dec 10 5:00 PM EST; Official Rules Dec 2, 5:00 PM ET. Publish observed after 17:00 EST on Dec 2. |
| Logged out: project page | FAIL as a public page: `#/forbidden` sign-in wall; other teams and the list behave the same, so no public URL exists. |
| Logged out: video | PASS: Unlisted, 3:02, plays, presenter first frame, title card near 0:12, end card with the GitHub URL. |
| Logged out: slides | Not verifiable (behind login). |

Open: submission at 5:07 PM EST is after the Rules deadline of 5:00 PM ET and before the portal banner of Dec 10; slide 7 "Bob helped build the whole thing." vs review-only recordings; certificate is a print-to-PDF copy. **The model verified playback but did not listen; the owner pressed Publish.**
