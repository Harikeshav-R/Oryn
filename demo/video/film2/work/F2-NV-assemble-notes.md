# F2-NV-assemble notes (2026-12-07)

Eleven built scenes mounted once at fixed absolute starts on one 224 s / 6,720-frame timeline; scratch voice (52 clips, track 6) timing-only; captions host empty. No score, final captions, render or owner approval. Mount-level changes: none (index.html unchanged; every mismatch audit found was a scene or a recorded item). Manifest: `work/F2-NV-assemble-manifest.json` (15 video rows, 19 graphics rows, 1 captions host, 52 audio clips, duration 224).

| Host | Start / dur | Host | Start / dur |
|---|---|---|---|
| n01-hook | 0 / 16 | n07-check | 144 / 18 |
| n02-work | 16 / 16 | n08-guide | 162 / 14 |
| n03-watch | 32 / 18 | n09-fix | 176 / 22 |
| n04-how | 50 / 18 | n10-bob | 198 / 14 |
| n05-learn | 68 / 28 | n11-close | 212 / 12 |
| n06-run | 96 / 48 | | |

**Seam verdicts (A2, A8; stills viewed).** 16, 32: pass. 50, 68: pass (bare/build-in opening frames, recorded D6). 96, 144: pass (N6 rail plate, recorded D7). 162, 176: pass with a note: N8 and N9 open dimmed by their first highlight window, so the rail band backdrop is grey against the bone of the outgoing frame (pills, geometry and states identical, no slide). 198, 212: pass. Rail joins 68/96/144/162/176: no slide; geometry identical. 120 s fade: CLI snapshots at 119.9667, 120.0 and 120.001 are pixel-identical (0 differing pixels); no scale or translation; 120.5 is the recorded muddy three-way blend (D7). N1 frame 0 and frame 6719 not blank.

**Audit verdicts.** A1 gates pass (lint 0 errors / 9 accepted warnings and `check` ok with 18 accepted warnings under 0.10.17 and 0.9.85; protected paths and capture hashes identical). A3 holds: no unrecorded shortfall in authored text (three recorded in-clip items). A4 offsets: every attribute equals storyboard/ledger; 11 product rows frame-matched; N1 f179 and N6 f719 stills decode-identical (0/0); N10 and N11 frame matches inconclusive. A5 truth: no untraceable authored name or number; banned words, second cursors, idle cyan, product transforms and no-network clean in scene markup. A7 N10: crop is the 1480x120 asset, no "28, not 34", 16x only 201.5-203.0, boxes present at sampled frames. A8 story: 55 entries present at their times.

**Seek verdict (A6).** Two real D1-class ties found and fixed by regenerating the scenes with the current helper: N7 at 150.0 and 157.0, N3 at 37+1/30. All other chains: no conflicting equal-time sets. After the fix the outline and dim opacity are identical forward, reverse and shuffled at those times (checked in page). Residual browser-screenshot differences (video decode lag, 1/255) were not attributable to the timeline; the render is sequential.

**Privacy verdict (A7).** No banned word, token, e-mail or the uncropped S-1003 source seen in 17 sampled times; short name `hari` and `/Users/hari/Developer/Oryn-demo` paths are visible in S-1001 (accepted per ROADMAP 0.9; owner may want them boxed). Not every frame was inspected.

**Commits.** N3 and N7 fixes (composition, generator, notes) as separate commits; manifest, these notes, deviations and ROADMAP together.
