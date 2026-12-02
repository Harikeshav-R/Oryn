# SUB-01 slide review: oryn-contest-slides (2026-12-02)

Files: `oryn-contest-slides/` (editable source: `build.mjs`, `src/deck.css`, `index.html` = HyperFrames slideshow with speaker notes in its island, `print.html`, `speaker-notes.md`, `assets/`), `oryn-contest-slides.pdf` (export), this note.
Export: 16:9 PDF, 11 pages, 1920x1080 px per page, vector text, embedded fonts and full-resolution captures. No PPTX (the slideshow skill does not build one). The portal's slide field type is unknown: the PDF is the format chosen. PDF pages carry no speaker notes; they are in `index.html` and `speaker-notes.md`.

## Order check (Appendix A)
1 Oryn, 2 The problem, 3 The solution, 4 Privacy and AI architecture, 5 From demonstration to playbook, 6 Agent, risk and simulation, 7 How IBM Bob was used, 8 Supervised job and verification, 9 Contain, correct, repair, 10 Breadth and operating controls, 11 Impact and next steps. 11 of 11 present, same order. Each Appendix A copy line appears; small mono kickers (the slide names) and a page number were added.

## Checks run
- `hyperframes check --json`: ok true; lint 0 errors / 10 warnings; runtime, layout, motion, contrast, craft, audio 0 errors.
- PDF opened with `pdfinfo` (11 pages, 1440x810 pt = 16:9); every page rendered at 96 dpi and read at full size; `pdftotext` finds no "live", "in production", "real data", `[OWNER`, `BOB_` or `/Users/`.
- Not run: `hyperframes present` in a browser; fragments and hotspots are not used.

## Numbers cross-checked
Against `hackathon/REVIEW.md` section 3 (which audited the film against Part B) and the captures on the slides: $9.90 / 11.6 days only as external Ardent context; 5/5 examples; 21+6+1 then 22+6+0 of 28; job 7/2/1/1 then 8/2/0/1; INV-48219 $18,420.00 vs $17,980.00, 2.45%; 2.00% boundary; $38.50; 3 contained cases; 34 = 28+6+0. I did not re-open Part B itself.

## Corrections and deviations
1. Slide 7 uses the owner's BOB_TASK verbatim ("Bob helped build the whole thing."). `footage/bob-review-notes.md` shows the SC21-SC25 code was written by another session and the recordings show review and verification only. The slide says so beside the crops; the owner must confirm or reword BOB_TASK.
2. Slide 7 crops: PR 2 request and closing summary of `bob-review.mov`. Bob's wrong side remark (REGRESSION_PASS_RESULTS 28 vs 34) is not in the crops; the notes say it is wrong. BOB_FINDING none, BOB_ACTION no-findings decision, no edit. Session date shown as "November 20" (no year given).
3. Slide 9 panels are the approved dark incident captures; Appendix A asks for light SC27-SC29 panels. Not recaptured.
4. Slide 6 and 8 use real simulator and job captures (v0.1 "1 Failed", v0.2 "0 Failed"; list, approval drawer, 8/2/0/1). Slide 10 includes the product capability matrix (app names are the prototype's own marks).
5. Slide 3 ring labels carry the fourteen stages; the arrow string is repeated as a small caption so the exact copy is preserved.
6. Capture text is small on a 1920 px page (evidence, not copy); zoom the PDF. Slide 7 crops are the smallest.
7. Gartner line not used. Bob crops show no `hari` path or account line.

## Unresolved
- BOB_TASK wording and year of the Bob session date (owner).
- Whether the portal accepts PDF.
- The owner must still approve the deck. Nothing was uploaded or submitted.
