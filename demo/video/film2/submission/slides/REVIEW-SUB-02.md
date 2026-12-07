# F2-SUB-02 slide review

Sources: storyboard Appendix A; `script/amendments.md` A1–A8; `facts/claims.md`; Film 2 tokens and F2-SB-01 deviations. The original contest deck supplies fonts, styling and the editable deck format. Product images are stills from the Film 2 captures; Bob images are fixed crops from the reviewed Film 2 draft.

| Slide | PDF review | Copy and notes |
|---|---|---|
| 1 | Open-ring wordmark, orbit, title and event details fit. | Identity and opening notes match Appendix A. |
| 2 | Equation fits; product still illustrates the workspace. | 420 × 9 minutes = 63 hours. Notes identify the fictional example, not measured results. The still shows the tracker and purchase-order workflow rather than three separately connected windows. |
| 3 | Rail, privacy copy and control still fit. | Notes state opt-in, on-device controls and pause. |
| 4 | Four nodes and authority statement fit. | Notes distinguish cloud inference, approval and system-of-record readback. |
| 5 | Source IDs, simulation results, release gate and playbook still fit. | 22 passed + 6 expected safe escalations = 28; notes preserve separate posting authorization. Source IDs are a text line rather than three individual source cards. |
| 6 | Counts and three evidence stills fit. | 196 + 15 + 2 + 1 = 214; notes distinguish the separately held unverified case. UI detail is small in the three stills; the slide’s text carries the essential result. |
| 7 | Guidance, incident and repair stills and the approval sequence fit. | Notes identify AP-RULE-017, $38.50, the later queue and 28 + 6 outcomes. UI detail is small in the three stills. |
| 8 | Build and review crops fit; captions identify both and the speed change. | Notes limit the owner’s Bob statement, distinguish the actual build check, and do not attribute Film 2 additions to Bob. Crop text is small; slide labels carry the essential claims. The wrong regression-suite remark is absent. |
| 9 | Value figures, generality statement and repository address fit. | Notes identify illustrative figures and controlled next steps. A8 and C-28 add the screen-observable workflow statement absent from Appendix A. |

Checks: Chrome printed the generated `print.html` to a nine-page PDF; Poppler opened and rasterized all nine pages. Reviewed the nine-page contact sheet and the final Bob page, and checked extracted PDF text and generated speaker notes. Source and PDF are generated from the same slide definitions. Notes are embedded in the editable slideshow JSON and also exported to `speaker-notes.md`. The reviewed product and Bob crops contain no observed private information. No unresolved copy slots or prohibited product descriptions were found in the extracted PDF text or notes; the `{{A}}` token in the source is the resolved font-path substitution, not slide copy.

Conflicts: Appendix A predates A8; slide 9 follows C-28. Appendix A's older Bob note uses wording superseded by the owner-approved “IBM Bob helped build this product” (C-19 and deviation 6). The old 224-second end card was shifted to 226–232 seconds by A8; no runtime is stated in this deck.

Limitations: The screenshots are contextual, not readable evidence at presentation size. The deck uses a product workspace still instead of Appendix A’s three connected windows on slide 2 and a source-ID line instead of three cards on slide 5. Interactive presenter navigation was not independently exercised. Final S13 acceptance remains subject to the project’s QA-02 gate.
