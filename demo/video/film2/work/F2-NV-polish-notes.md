# F2-NV-polish notes (2026-12-07)

Picture reviewed by eight independent audits (P1–P8), then owner form answers; picture **locked 2026-12-07** by the owner with exceptions (`F2-NV-polish-deviations.md`). Voice changed to `am_adam` and silences filled (A6); N6 120–121 s fade changed (A7). No score, final captions or delivery render.

| Audit | Verdict |
|---|---|
| P1 reading holds | Authored text N1–N11 meets 0.3 s/word. 10 in-clip shortfalls (3 recorded + 7 new, mostly lists), all need recapture: accepted (E1) |
| P2 UI safety | Rail exact at all 12 times; no authored text/outline below y600 or under the caption strip; 1 minor captured cursor label at y607 (E2); no contrast failure |
| P3/P3b story | 55 entries in order, 55 clips fit (min slack 0.379 s); minor lead/trail items (E4); text of all clips matches the storyboard |
| P4 transitions | Ten cuts, rail joins, N1 flashes, N10 labels, N11 cut: pass; N6 midpoint muddy → variant adopted |
| P5 N10 privacy | 140 frames (every third) scanned: no banned word, secret, e-mail, "28, not 34"; crop 1480×120; S-1001 path in all 150 frames (kept); review strip barely legible (kept) |
| P6 offsets | 51 highlight windows measured, geometry on the sidecar anchor at full opacity; N2 chip hides 63% of the work-email outline top edge (kept with form item 3); cursor uniqueness not fully proven |
| P7 sweep | 55 entry frames + 11 midpoints: no banned word, no idle cyan (119 frames), N7 196/15/2/1, N9 28/6/0; phone-size notes (E7) |
| P8 draft render | 224.000 s, 6,720 frames, 1920×1080 H.264 + 48 kHz AAC; 41 times compared with snapshots (lossy, inconclusive on D3/D6); audio = scratch clips only. Now stale (E9) |

**Defects fixed:** N6 midpoint (owner choice): `build-nv06.mjs` + `compositions/n06-run.html`; lint 0/9, 59-time seek identity, 5 boundary frames pixel-identical. **Logged, not fixed:** E1–E9 (owner accepted).

**Owner decisions:** N6 variant; N8/N9 dim, N2 card/chip, N10 strip, S-1001 paths kept; in-clip holds accepted; voice `am_adam` 1.15×; A6 narration (9 entries, 52 → 55 clips); picture locked.

**Seams:** cuts 16, 32, 50, 68, 96, 144, 162, 176, 198, 212 pass; rail slides only at 32.0–32.5, 49.5–50.0, 68.0–68.5, 197.5–198.0; 120.0–121.0 wall fades over opaque detail.

**Gates after the last edit:** `lint` 0 errors / 9 accepted warnings; `check` ok under 0.10.17 and 0.9.85 (18 accepted warnings); `audio-check` and `build-scaffold --check` no hard failure; 224 s, 6,720 frames, 11 hosts, 1 captions host, 55 clips (`F2-NV-polish-manifest.json`); preview `http://localhost:5194/#project/film2` HTTP 200 and `__player.renderSeek` at 1920×1080.
