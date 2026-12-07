# Bob footage notes (BOB-14, H-048–H-056)

Everything below was observed in the recordings or checked against the repository by the session that produced these notes. Nothing is inferred about Bob's behaviour beyond what is on screen. Anything not observed is marked **unresolved**.

## Files

| File | Length | Content | Source (original recording) |
|---|---|---|---|
| `bob-enter.mov` | 1.5 s | Bob Shell welcome screen, real time | `bob-review` original, 3.0 s to 4.5 s |
| `bob-code.mov` | 19.5 s | Bob given the BOB-09 build prompt | `bob-code` original: 7.5–11.0 s real time, 11.0–189.0 s at 16x, 190.0–191.4 s real time then the last frame held 3.5 s |
| `bob-review.mov` | 16.6 s | Bob reviewing PR 2 | `bob-review` original: 11.5–14.5 s real time, 14.5–105.0 s at 10x, 106.0–107.5 s real time then the last frame held 3.0 s |

All three are 1784x1114, 30 fps, silent H.264. The originals (t-rec at 15 fps, natural timing) are kept privately in `~/bob-originals/`, outside the repository.

**Speed-ups and holds are edits, not live time.** The 16x and 10x sections are time-lapses of the real session; the held final frames are stills. Nothing was re-ordered, no text or cursor was added, and the on-screen text is unaltered except the redaction below. Any stage caption must say the middle section is sped up.

## Redactions and cuts (irreversible in the exported files)

- The first 3.0 s (review) and the first 7.5 s (code) of the originals are not used: they show shell history, system information including the local IP address and an ssh target, and the account line.
- `bob-enter.mov` has the "Logged in as …" account line covered by an opaque black box (x 268, y 574, 356 x 44 px).
- The final seconds of both originals (Ctrl+C, the `bob --resume` task id and the shell prompt) are not used.
- Every sampled frame of the three exports was checked by OCR (6 fps for the long clips, 15 fps for `bob-enter`) for the account email, the ssh host, the local IP and the resume id: no match.
- Still visible and not redacted (decided acceptable, change before publishing if not): the macOS short user name `hari` in tab titles and in `/Users/hari/Developer/Oryn-demo` paths, and the host name `Mac` in the last seconds of `bob-review.mov`.

## Slots

- `[BOB_CAPTURE]` (H-048): `bob-enter.mov`, the real Bob Shell welcome screen (IBM Bob Shell version 2.1.0, workspace `~/Developer/Oryn-demo`).
- `[BOB_BUILD]` (H-049): `bob-code.mov`. See "What the build clip shows" below before using this slot.
- `[BOB_REVIEW_REQUEST]` (H-050): `bob-review.mov`, first 3 s: the prompt below, visible in Bob's input history, with Bob starting its first tool calls.
- `[BOB_REVIEW_RESULT]` (H-051–H-052): `bob-review.mov`, last 4.5 s: Bob's final response.
- `[BOB_OUTCOME]` (H-053–H-054): the same final frame of `bob-review.mov` (`Done · 2m 35s`), or the final frame of `bob-code.mov` (`Done · 4m 43s`).

## Session metadata

- Tool: IBM Bob Shell 2.1.0, `bob chat --workspace ~/Developer/Oryn-demo`, Agent mode. Bob invoked its `code-review` skill and read the PR with `gh pr diff 2`; its shell commands waited for the user's approval (`Approve Once` is on screen).
- `BOB_PR_NAME`: BOB-13: numeric and continuity audit fixes
- `BOB_PR_URL`: https://github.com/Harikeshav-R/Oryn/pull/2 (base `bob13-base`, head `review/bob13-audit`; 29 files, +1070 −45)
- `BOB_REVIEW_SCOPE`: deterministic seeking and replay, separate consent, a held Outcome Unknown case with no retry, numeric consistency, authorization gates.
- Tool: IBM Bob Shell 2.1.0, `bob chat --workspace ~/Developer/Oryn-demo`, Agent mode. Bob invoked its `code-review` skill and read the PR with `gh pr diff 2`, approving each shell command once.

## BOB_REVIEW_REQUEST (typed by the user, verbatim from the frame)

> Review pull request 2 in Harikeshav-R/Oryn (https://github.com/Harikeshav-R/Oryn/pull/2). Use `gh pr diff 2` to read the real diff. Focus on: deterministic seeking and replay (no timers or randomness in anything the film captures), separate consent, a held Outcome Unknown case that never gets a retry or resubmit control, numeric consistency (11 = 7+2+1+1 before approval and 8+2+0+1 only after independent readback; 28 = 21+6+1, 22+6+0, 28+6+0; 34 = 28+6+0), and authorization gates. Do not edit any files. Report each finding with file and line, or say there are none.

## BOB_REVIEW_RESULT and BOB_FINDING

- `BOB_FINDING`: **none**. Bob's closing line, as shown: "Summary: no findings across all five areas. The diff is internally consistent with its own stated requirements. Each of the five concerns — deterministic seeking, separate consent clips, Outcome Unknown isolation, numeric invariants, and authorization gates — is both implemented and test-covered in the PR."
- Bob reported the five areas as "No findings" and cited the PR's tests and `audit-rules.ts` rules (NUM-1, NUM-3) as evidence. The run took 2m 35s.
- `BOB_OUTCOME` (review): a decision of no findings. Bob made no edit (it was told not to); no code changed and no commit followed. `git status` after the session shows only the untracked `demo/video/footage/`.

### Accuracy of Bob's response (checked after the recording; the film must not present the response as verified)

- Bob's "one small observation, not a defect" says `REGRESSION_PASS_RESULTS.length` "is 28 (the new regression suite), not 34". That is wrong: it is 34 (28 base + 6 added scenarios), and the repository's own tests assert 34. The statement is on screen in the final frame, above the Summary line. A stage crop on the Summary and `Done` lines does not include it.
- Several line numbers Bob cites (for example `audit-rules.ts` "lines ~464-480", `bob13-job-audit.test.ts` "lines ~1268-1276") are marked approximate (`~`) and do not exist: those files have 308 and 70 lines.
- Bob did not find or claim any real defect, so there is nothing to fix from this review.

## What the build clip shows (BOB_BUILD, important)

- The prompt is the BOB-09 prompt from `docs/video/ROADMAP.md` ("implement SC21–SC25 and job timelines", visible on screen in full).
- Bob read the roadmap and inventory, listed the project, ran `bun run typecheck`, `bun run lint`, targeted `bun test` runs and `bun run build` (0 errors, 0 warnings, 66 and 289 tests passing, build succeeded), and found the implementation already present.
- Bob's own report: "Deviations from inventory: None." and "Open questions: None. The working tree is clean (no uncommitted changes); all changes were committed in prior BOB-09 sessions on branch demo/video."
- Bob made **no code change and no commit** in this session. The SC21–SC25 code was written earlier by a different coding-agent session, not by Bob.
- So this clip is genuine footage of Bob verifying and self-reviewing against the BOB-09 "Done when" list. It is **not** footage of Bob building the prototype. Narration such as "I used IBM Bob to build" over H-049 would overstate it; "I used IBM Bob to review" is supported. (`ROADMAP.md` and `docs/video/bob-12-gap-ledger.md` already record that the build was not done in Bob.)

## Unresolved

- Owner decision 2026-11-30: the H3 narration keeps the script's wording, including that Bob was used to build as well as review. The recording still shows verification and review only; this note is kept so the gap between the wording and the footage stays on record.
- The cost figures on screen (3.07 and 11.74) are Bob's own counters; their unit is not shown, so they are not used.
