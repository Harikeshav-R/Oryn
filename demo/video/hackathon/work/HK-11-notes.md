# HK-11 notes (2026-11-23): H4 supervised job, exceptions, approval and readback, H-092-H-102

Tempo: 30 fps. Scene-local 0-11 s (330 frames) = film 117.0-128.0. Host `hk-h4f-job` 117/11 (index.html untouched; root default `clip-h4f-job` = scene default). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk11.mjs` writes `compositions/hk-h4f-job.html` from `assets/kit/snippets/` (stage style and script only). Edit the builder, not the output.
Media: CAP-07 audit re-capture `assets/clips/hackathon/hk-h4f-job.{mp4,json}`, byte-identical to `../clips/hackathon/` (sha256 ec10fe8a… / 2216c269…; 330 frames, 2560x1440, 30/1, no audio). `#hk-h4f-job-clip`: data-start 0, duration 11, media-start 0, full frame, muted playsinline.

| Film | Entry | Clip frames (recorded UI) | Camera |
|---|---|---|---|
| 117.0-118.0 | H-092 | SC21 JOB-0117 · Supplier Invoice Reconciler v1.0 · AP East · 11 invoices; press Confirm job scope f11 (dialog f11-26); press Start job f27, cyan first detected f29 | wide (hard cut from HK-10) |
| 118.0-119.0 | H-093 | f30 cut to SC22; INV-48210 $6,240.00 PO-1031 Running; hover first row f50; f50 Verified Complete + `Independent NetSuite readback · INV-48210` + open Oryn ring | wide |
| 119.0-120.0 | H-094 | ring closes f60-72 (product), stays closed; six more verified f62-72 = 7 Verified Complete | wide |
| 120.0-121.0 | H-095 | INV-48215 f96, INV-48218 f101 `Escalated: Missing Purchase Order`; f108 approval, f112 unknown; hover INV-48215 | wide |
| 121.0-122.0 | H-096 | f120 cut: SC25 `Partially Complete` 7/2/1/1, cyan off | wide |
| 122.0-123.0 | H-097 | press f161 on unknown card: SC24 INV-48220 Northgate $2,732.50 PO-1044 Outcome Unknown / ERP submit timed out / Held, hatch beside | wide |
| 123.0-124.0 | H-098 | f180 cut (Daniel); press f193 opens SC23 INV-48219 $18,420.00 / PO-1042 $17,980.00 / $440.00 / 2.45% / Daniel Okafor · Tier 3 | wide |
| 124.0-125.0 | H-099 | Approve press f225 (scaled f225-227); `Pending verification` f232 | wide |
| 125.0-126.0 | H-100 | f240 SC25 pending; readback line f245, check f249; counts swap at f254 to 8/2/0/1 without an opacity dip; no pointer | wide |
| 126.0-127.0 | H-101 | f270 SC24 `Held · Reconciliation required · Not resubmitted`, `Resubmit unavailable`; Investigate hovered f286, never pressed | wide |
| 127.0-128.0 | H-102 | f300 Gmail Kestrel INV-48231; paper slides f300-311; fee hover f316, outline from f316; `$38.50` | wide; HK-12 continues at 128.0 |

Checks on audit re-capture: `npx hyperframes lint` 0 errors, 22 warnings elsewhere; none for HK-11.
Prototype checks and prior capture evidence below are historical; they were not re-run for this re-capture.
Builder guards: 15 BEATS (presses f11/f27/f161/f193/f225), relied anchors and measured `Pending verification` box clear of the strip, 16 presses/hovers outside the strip.
Preview QA: 330 frames forward, reverse and 300 seeded seeks: 0 mismatches, 0 animated, full-frame pose throughout, no scene-painted text, pointer, cyan, filter or shadow. Media seeks could not be verified: headless Chromium reported media format error and readyState 0; separate Chrome QA closed during evaluation.
Decoded stills inspected at f23, 27, 161, 225, 239, 240, 253-255, 259, 270 and 275. The count changes at f254 without a dim frame. Recorded pointer fades before f240 and after f270.
Capture cyan: f29-119 (running glyphs, flickering) and f300-329 (Gmail browser chrome tab icons); 0 px f0-28 and f120-299.
Owner decisions 2026-11-23: during the step, re-capture H-094 readback + product ring, H-100 readback-before-swap and all four minor beats (D1/D2), and keep the 117.0 seam (D6); afterwards, the agent's recommendations accepted for D3 (f0 encoder noise), D4 (product wording), D5 (full frame, no kit helper, against the prompt) and D6 (no outgoing transition). Nothing open. Register: `work/HK-11-deviations.md`.
