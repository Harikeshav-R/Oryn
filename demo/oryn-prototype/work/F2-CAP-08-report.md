# F2-CAP-08 — f2-n9-heal

## Defects

None found in the captured light-theme frames. The first frame of the documented fades is faint: f210 Held badges, f330 correction, f525 result and f570 approval. PRT-06 documents these fades; PRT-08 accepts the result fade. The f525 result is present but low contrast. No producer files were changed.

## Outputs and probe

- `demo/video/clips/film2/f2-n9-heal.mp4` SHA-256 `5094670c9eb2a662647cc8e067f405f9c31cc549ca3a63fb08e223e619e00288`
- `demo/video/clips/film2/f2-n9-heal.json` SHA-256 `6359a26af309961a36326ae679fbecee8a0dbc6442e86403b308fe8e49c569d1`
- `ffprobe`: width 2560, height 1440, r_frame_rate 30/1, nb_read_frames 660; codec h264, pixel format yuv420p; duration 22.000000 s; video stream only, no audio.
- Capture completed with exit 0. Its per-frame DOM/sidecar comparisons passed; reverse seeks f659, f330, f329 and f0 matched the linear pass.

## Sidecar and anchors

`formatSidecar(buildSidecar(loadTimeline(...).timeline))` is byte-identical to the delivered sidecar. Metadata: cut film2, clipId f2-n9-heal, fps 30, width 2560, height 1440, coordinateSpace authored-css-1280x720, frameCount 660, durationSeconds 22. Cursor and all 11 anchors each have 660 samples with indices 0–659. Cursor visible windows: f0–209, f300–389, f540–659. Rectangles below use authored CSS pixels; every visible window was enumerated from the delivered sidecar.

| Anchor | Visible frames | Example rectangle x,y,w,h |
|---|---|---|
| reference-no-old | 0–209, 600–659 | 56,256,400,68 |
| primary-information-tab | 0–209, 600–659 | 56,352,188,40 |
| supplier-invoice-field | 0–209, 600–659 | 80,440,400,48 |
| agent-stop-message | 150–209, 600–659 | 968,180,304,66 |
| incident-id | 210–299 | 48,96,720,100 |
| affected-invoices | 210–299 | 48,220,1184,296 |
| correction-field | 300–389 | 72,280,672,56 |
| repair-diff | 390–599 | 48,172,560,312 |
| regression-results | 390–599 | 632,172,600,312 |
| marcus-approval | 540–599 | 48,504,1184,80 |
| agent-resume | 600–659 | 520,412,344,108 |

All F2-SC-05 highlight windows fall within the corresponding visible windows. The stop anchor is hidden during incident, correction and repair, but those surfaces quote the stop message instead.

## Decoded frame inspection

Viewed a 24-frame contact sheet in chronological order: f0, 30, 89, 90, 149, 150, 209, 210, 240, 299, 300, 330, 389, 390, 435, 524, 525, 539, 540, 570, 599, 600, 630, 659. Also viewed full-resolution f0, 210, 330, 525, 570 and 659.

- f0/30/89/90/149: Vendor Bill v2, vacant dashed old slot, Primary Information and Supplier Invoice #, agent log; cursor cyan after initial fade. Pass.
- f150/209: ink agent cursor and `Field 'Reference No.' not found — stopped, nothing posted`. Pass.
- f210/240/299: INC-0051 Contained; INV-49301, INV-49302, INV-49303 in next queue run, Held, Postings 0. Held badges fade in starting f210. Pass with documented fade.
- f300/330/389: Priya correction; click f330, Supplier Invoice # and Primary Information fade in, settled by f389; stop message and Postings 0 retained. Pass with documented fade.
- f390/435/524: REP-0051-1 diff, SIM-AP-RECON-34; regression runs with cyan ring f435–524; result absent at f524. Pass.
- f525/539: 34 of 34 cases run, `28 passed · 6 expected safe escalations · 0 failed`; ring dark. Result is faint at f525, legible by f539. Pass with documented fade.
- f540/570/599: Marcus approval card; f570 cursor on Approved, Resume present; approval text fades in at f570. Pass with documented fade.
- f600/630/659: resumed v1.1 agent cursor cyan, INV-49301 entered in Supplier Invoice #, stop log retained. Pass.

No banned words or disclosure marks observed in viewed frames; no essential content observed below y=1200 or cut off. These are sampled visual observations, not a fresh exhaustive OCR scan. The prior PRT-08 browser audit scanned all 660 frames for banned visible words and cyan location; it found none outside the permitted windows. PRT-08 audit also checked that next-run invoices do not overlap JOB-0118 and no `22 passed`/`of 28` appears in N9. PRT-06 records stop-message presence on every f150–659; sampled frames across all four surfaces confirmed it here. Light ring uses the accepted product token #0b7d8e.

## Determinism

Second independent capture used `/tmp/f2cap-f2-n9-heal/second`; exit 0, with reverse-seek checks passing. `cmp` reports sidecars byte-identical. `ffmpeg -f framemd5` followed by `diff -u` reports all 660 decoded frame hashes identical.

## Commands and open questions

Commands: `bun run scripts/capture.ts --cut film2 --clip f2-n9-heal`; `ffprobe` frame-count and stream/format probes; Bun `loadTimeline`, `buildSidecar`, `formatSidecar` plus sample/window enumeration; `cmp`; ffmpeg frame extraction and `framemd5`; second `capture({cut:'film2',clip:'f2-n9-heal',outDir:'/tmp/f2cap-f2-n9-heal/second'})`; `sha256sum`. Full-resolution and contact-sheet PNGs are in `/tmp/f2cap-f2-n9-heal/`.

Open questions: none. First-frame fade contrast is an accepted prior deviation, not silently treated as settled.
