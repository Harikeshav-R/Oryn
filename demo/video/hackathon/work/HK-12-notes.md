# HK-12 notes (2026-11-24): H4 containment, human correction and controlled repair, H-103-H-116

Tempo: 30 fps. Scene-local 0-14 s (420 frames) = film 128.0-142.0. Host `hk-h4g-heal` 128/14 (index.html untouched; root default `clip-h4g-heal` = scene default). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk12.mjs` writes `compositions/hk-h4g-heal.html` from `assets/kit/snippets/` (stage style and script, camera.js). Edit the builder, not the output.
Media: CAP-08 re-capture (owner, D1-D3) `assets/clips/hackathon/hk-h4g-heal.{mp4,json}`, byte-identical to `../clips/hackathon/` (sha256 dd7e3972… / 5dcee657…; 420 frames, 2560x1440, 30/1, no audio). `#hk-h4g-heal-clip`: data-start 0, duration 14, media-start 0, full frame, muted playsinline.

| Film | Entry | Clip frames (recorded UI) | Camera |
|---|---|---|---|
| 128.0-129.0 | H-103 | Gmail Kestrel PDF INV-48231 / PO-1051 / $4,175.00 / Handling fee $38.50 (outlined from f0) / $4,213.50; product `Linked purchase order` PO-1051 $4,175.00 card enters f3-7; pointer hovers the fee f0-29 | push 1->1.12 onto `document-page` f1-19, hold f19-21, pull-back f21-39 (midpoint f30) |
| 129.0-130.0 | H-104 | f30 cut to SC26; the capture's FX-01 wipe f30-41 left->right (first dark-only frame f42); INC-0042 `Contained`; no pointer | pull-back lands 129.3; wide after |
| 130.0-131.0 | H-105 | `3 affected cases paused`, INV-48231 / 48233 / 48236 with pause glyphs (f42/45/47); pointer (950,310) -> INV-48233 hover f76 | wide |
| 131.0-132.0 | H-106 | `Expected: verifiable invoice total` / `Actual: cannot verify` columns slide f90-94; `Supplier document format change — unconfirmed` hovered f105 | wide |
| 132.0-133.0 | H-107 | f120 cut: NetSuite `Vendor Bill · Manual completion`, Elena Ruiz · INV-48231 · manually completed; Teach press f135, drawer f135-139 | wide |
| 133.0-134.0 | H-108 | question reveals f150-158 with `Yes`; Yes press f168 | wide |
| 134.0-135.0 | H-109 | Link rule press f195, `AP-RULE-017 Supplier handling fees` chip f195-199; Save press f207 (`Correction saved`) | wide |
| 135.0-136.0 | H-110 | f210 cut (Marcus): REP-0042-1, `Kestrel Components layout v2 only`, `Correction is evidence, not new policy` (info glyph); Validate press f224, `Scope validated` f224-228 | wide |
| 136.0-137.0 | H-111 | Open repair diff press f253; diff for `Interpret invoice totals` slides f253-257; `6 new regression cases`, `34 scenarios`, SCN-029-034 | wide |
| 137.0-138.0 | H-112 | Run regression press f281; cyan bar f282-299 (glyph f281), linear | wide |
| 138.0-139.0 | H-113 | f300 `28 Passed · 6 Passed — Expected Safe Escalation · 0 Failed · 0 Not Run`, `Completed`, v1.1 candidate, cyan off, no pointer | wide |
| 139.0-140.0 | H-114 | f330 hard cut to light SC29 `Limited release`, `Kestrel Components invoices only`, `AP East only`; approve press f345, rise f345-349 | wide |
| 140.0-141.0 | H-115 | `First N/3 Verified Complete`, rows f366/369/372; product Oryn ring open from f345, closing f372-383, closed after; hover f375 | wide |
| 141.0-142.0 | H-116 | Expand press f401 (status f401-405); Close press f413; `INC-0042 · Closed` / `Repaired - Validated` / `Affected-case history` f413-417, settled f417-419 | wide; hard cut to H-117 at 142.0 |

Anchor inlined: document-page (full per-frame array). Quantization (HK-03 D8): 600 ms -> 18 f (push, pull-back); product 150 ms = f+0..4, 300 ms = 9 f, 400 ms ring = 12 f.
Checks: lint 0 errors. `check --json` ok, 0 errors; only in-range warning `dead_stretch` from 142.14 (HK-13 placeholder); rest pre-existing/expected (line_unread, nested_media_start_basis_ambiguous, text_below_floor, composition_file_too_large, duplicate_media_discovery_risk HK-02, first_frame_empty, film_silent, audio_none).
Prototype (CAP-08): full `bun test` 1280/1280, typecheck, eslint, author-product-clips clean, two identical captures, full-harvest audit 17/17 incl. CONT-1 (re-capture agent's report; not re-run here).
Builder guards: 15 BEATS (stop rule; 10 presses only on their anchors), push exactly 1->1.12 over 18 f inside H-103, pull-back midpoint = f30, wide f39-419, relied anchors + 6 MEASURED boxes on screen and clear of the strip every hold frame (action-safe on the pushed pose), 18 recorded presses/hovers on screen and outside the strip, one <video>, no scene text/pointer/ring/wipe/cyan/filter/shadow, no kitVerifiedRingClose/kitTransition.
QA `work/qa-hk12.js` (`work/hk12-snaps/qa-hk12.json`): 420 frames forward, reverse, 300 seeded seeks, 0 mismatches (animated: world only); stage = world + grid + video; 0 text, pointer, CSS cursor, cyan, filter, shadow; frame 0 wide; 2/2 landings centred (640,360); wide f39-419; 75/75 media seeks ok (start, ±1 f at 25 cuts, end − 2 f); video gone at 142.0.
Snapshots `work/hk12-snaps/`: 109 stills (101 match their clip frame under the camera pose, mean |diff| 0.05-1.58; 6 sit on change instants or mid-move, D9), 14 zoom crops, 3 sheets, CAP-08 evidence sheets. Seam 127.967 -> 128.0 stills mean |diff| 0.04 (decoded frames 0.048).
Capture cyan: f0-29 Gmail and f120-134 NetSuite browser-chrome tab icons; f281-299 the regression run (glyph f281, bar f282-299); 0 px elsewhere.
Owner decisions 2026-11-23/24: during the step, re-capture every missing beat with the product drawing it, a product PO card, a product ring, the camera on `document-page` (D1, D2, D4), and the 128.0 seam fix (D3); afterwards, the agent's recommendations accepted for D5 (wipe as captured), D6 (product wording), D7 (no kit ring helper), D10 (timing, short closure hold), D11 (strip contents) and D12 (snapshot sampling). Nothing open. Register: `work/HK-12-deviations.md`.
