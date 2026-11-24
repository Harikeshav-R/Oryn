# HK-09 notes (2026-11-23): H4 agent definition and gates, H-077-H-083

Tempo: 30 fps, scene-local 0-7 s (210 frames) = film 102.0-109.0, host `hk-h4d-agent` 102/7 (index.html untouched). No audio, no captions (HK-00 D2).
Generated: `node work/build-hk09.mjs` writes `compositions/hk-h4d-agent.html` from `assets/kit/snippets/` (stage style + script only). Edit the builder, not the output.
Media: CAP-05 re-capture (owner, D1/D2) `assets/clips/hackathon/hk-h4d-agent.{mp4,json}`, byte-identical to `../clips/hackathon/` (sha256 5ca9a6af… / f99a4c01…; 210 frames, 2560x1440, 30/1, no audio). `#hk-h4d-agent-clip` data-start 0 / duration 7 / media-start 0, full frame, muted playsinline, `clip-h4d-agent` (= root default). Frame 0 unchanged (6f8f62b8…), so HK-08's incoming still and zoom-through stay valid (`build-hk08.mjs` re-run: all guards pass, output unchanged).

| Film | Entry (re-sequenced) | Clip frames (recorded UI) | Camera |
|---|---|---|---|
| 102.0-102.4 | H-077 | `Create Agent`, empty field; pointer (700,400) -> press (744,196) f11 inside `intent`; focus outline f12-14 | wide (HK-08 zoom ended here) |
| 102.4-104.9 | H-078 | exact intent typed f12-86 (34 chars/s), one fixed-height line; pointer hidden f30-89 | wide |
| 104.9-106.0 | H-079 | `Create Agent · v0.1`; six rows + `Unverified branch` f87-119 (settled f101); pointer f90, hover branch f106-119 | wide |
| 106.0-106.767 | H-080 | hard cut f120 to Scope and gates; `Tier 3 - Consequential` + tier lines; hover scope f136 | wide |
| 106.767-107.5 | H-081 | six ladder levels; Stage 3 rail, hover outline f143-164 | wide |
| 107.5-108.067 | H-082 | 5/5 check `Satisfied`; 28/25, 6/5, Owner approval hollow `Pending`; no pointer f165-181 | wide |
| 108.067-109.0 | H-083 | press 5/5 f194 -> `Verified human examples` drawer (150 ms), hover to f209 | wide; hard cut to H-084 at 109.0 |

Anchor runs: intent f0-119; section-* / unverified-branch / branch-evidence f87-119; scope, risk, ladder, gate, approve-release, open-simulator, deploy f120-209; rule-drawer f194-209. No anchor inlined (no camera move).
Checks: lint 0 errors; `check --json` ok, 0 errors; only in-range warning `dead_stretch` from 109.08 (HK-10 placeholder). Prototype: `bun test`, typecheck, lint pass; BOB-13 audit on the new clip 17/17 PASS.
Builder guards: 9 BEATS (stop rule; incl. never pressing `approve-release` / `deploy`), relied anchors + measured Stage 5 label clear of the strip every frame, 5 presses/hovers outside the strip, one <video>, no text/pointer/pill/cyan/filter/shadow/check glyph, no tl.set/reduced/clock/fetch/media control.
QA `work/qa-hk09.js` (result `work/hk09-snaps/qa-hk09.json`): 210 frames forward, reverse, 300 mulberry32 seeks: 0 mismatches, 0 animated elements; stage = world + grid + video, 0 text nodes, 0 pointer/mask/caption, 0 CSS cursors, 0 CSS cyan, 0 filters, 0 shadows; clip at [0,0,1280,720] on all 210 frames; currentTime = elapsed at f0, 2, 86-88, 119-121, 193-195, 208, 209 (readyState 4); video gone at 109.0.
Seam 101.967 (HK-08) vs 102.0: mean |diff| 0.41 levels, 2 px-blur max 44 inside, 65 on the 1-px edge row/column (HK-08 D6 sliver). 102.0 vs clip f0: mean 0.18.
Capture cyan: 0 px on all 210 frames (identity pose). Product glyphs: amber outlined triangle beside `Unverified branch` (D4), check on the 5/5 row.
Snapshots `work/hk09-snaps/` (30 stills, 4 contact sheets, 7 zoom crops): seam, typing, f87 ±1, rows settled, f120 cut ±1, midpoints, f194 press ±1, 108.967 last, 109.0 placeholder. All storyboard strings legible in the crops.
Owner decisions 2026-11-23: stop and re-capture (D1) and the SC18 cut at f120 (D2) during the step; afterwards the agent's recommendations accepted for D3 (conflicts), D4 (captured triangle and gate wording), D5 (full frame, no kit helpers) and D6 (strip footnote). Open, not blocking: H-082 gate-row stagger (D9). Register: `work/HK-09-deviations.md`.
