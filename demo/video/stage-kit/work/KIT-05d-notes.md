# KIT-05d notes (STG-10, STG-11, FX-04, GAP-STG-H-memory)

Tempo: 30 fps, 120 BPM grid; scenes start on whole seconds. Kit owns no sound (hatch-sweep, paper-slide, slide-snap, whoosh-long are HK / LK).

| Harness scene | Start / dur | Content |
|---|---|---|
| hk-mask | 86 / 1 | H-061 `privacy-mask`, sweep 0.1 s (0.4 s, 70 ms), no boundary |
| hk-memory | 153 / 1 | H-128 `memory-collage`, frames drift 20 px 0.1-0.7 s |
| lk-unknown | 19 / 1 | L-022 `unknown-hatch` `Unverified`, sweep 0-0.5 s |
| lk-mask | 37 / 2 | L-040-L-041: camera 1 -> 1.15 (0-0.9), sweep 1.0 (0.3 s, 120 ms), boundary 1.567-1.867 |
| lk-ribbons | 54 / 1 | L-057 `knowledge-ribbons`, ribbons 0-0.7 s |
| lk-collage | 144 / 1 | L-147 dark `knowledge-collage`, drift 0.7 s, 0.1 s apart |
| qa-* (hackathon) | 20-50 | light / dark unknown hatch, four reduced scenes, demonstration stack, REMOVED, inventory headings, 32 guards |

Rebuild and QA:
1. `mkdir -p /tmp/kit05d && cd /tmp/kit05d && npm pack gsap@3.15.0 && tar xzf gsap-3.15.0.tgz`
2. `node demo/video/stage-kit/harness/build-collage-harness.mjs --gsap /tmp/kit05d/package/dist/gsap.min.js`
3. In each `work/harness-collage-{hackathon,launch}/`: `npx hyperframes history begin --who opus --label KIT-05d`, `lint`, `check --json` (0 errors), `preview --no-open --port 4791|4792 --foreground`.
4. Evaluate `harness/qa-collage.js` in `http://localhost:<port>/api/projects/harness-collage-<cut>/preview` at 1920x1080: hackathon 172/172, launch 65/65. A scene that fails to mount: read `window.__kitColErrors`.
5. Shared snippet: rebuild `build-evidence-harness.mjs`, evaluate `qa-evidence.js` (62/62). diagrams.html untouched (qa-diagrams / qa-boundary not needed).
6. `node --test demo/video/stage-kit/sync.test.mjs` (10), `KIT_GSAP=... node --test demo/video/stage-kit/camera.test.mjs` (9).
7. Snapshots: `npx hyperframes snapshot --no-end -o /tmp/... --at <times>` (the QA `stills` list gives the row no-hatch / mid / complete times); `--zoom "#lkm-mask-panel"` at 38.39, `"#qdm-kc-src-2"` at 41.433, `"#qhd-unk-field"` at 22.567.
8. `history end`, delete `work/harness-collage-*`, `work/harness-evidence-*` and the snapshots, stop previews, close tabs.

Snapshot verdicts (2026-11-23): masks opaque before the sweep (86.0, 37.967), partial rows (86.3-86.44, 38.15-38.39), complete (86.673, 38.573),
boundary after the masks (38.9); unknown hatch light / dark readable (20.25-22.567); ribbons touch both boxes (54.733); commitment apart;
D1-D3 full captions legible at zoom (41.433); dark collage readable (144.967); textures faint at .2 (153.0-153.967, D4).

PENDING (other steps): SC03 capture and the separate pause control (BOB-04, HK-06, LK-04); SC14 thumbnails (HK-08, LK-06);
real redacted user screenshots (owner waiver KIT-01 D1 stands); SFX (HK / LK); approved word timings (VO-03 / VO-04).
Risks: L-057 commitment line 1.0 s of 1.8 s (D11); texture slot 2 barely visible at .2 (D4); H-061 note added (D6).
