# Thumbnail review (F2-SUB-01)

Version 2 (owner asked on 2026-12-07 for a launch-product, landing-page-style image; version 1, a plain verification frame with a caption line, was replaced).

- Files: `thumbnail.png` (1920x1080), `thumbnail-small-check.png` (320x180, Lanczos downscale), source `thumbnail-src/index.html` + `thumbnail-src/source-frame-4200.png`.
- Source frame: `demo/video/renders/film2-ai-voice.mp4`, zero-based frame 4200 = 140.000 s (N6 wall, settled: counters 214 / 196 / 15 / 2, `38 min` badge, no caption strip, no typing in progress). Decoded with `ffmpeg -i <delivery> -vf "select=eq(n\,4200)" -fps_mode passthrough -frames:v 1`.
- Build: `thumbnail-src/index.html` rendered with the HyperFrames `chrome-headless-shell`, 1920x1080, device scale 1 (`--screenshot`). Local fonts from `assets/kit/fonts/` (Space Grotesk 500/700, IBM Plex Mono 500); tokens bone #F6F6F3, ink #0A0A0A, hairline #DFDFD8, trace gray; 24 px dot grid at .12; 2 px ink outline, 6 px hard shadow on the stage card; no cyan added.
- Copy: headline "AI agents that learn how your team works." (from C-25); "Oryn watches, learns, runs, checks, guides and fixes." (the film's closing line); wordmark "Oryn". No button, no link, no number, no venue name, no Bob mention, no production, customer or traction claim.
- Product frame: the delivery frame is shown whole at 0.86 scale (no zoom into a tile, no pan); the card is cut by the canvas edge only below the last tile row, plus empty bone. Tile text is texture at small size; the product state is exactly the film's 140 s state.
- Checks (opened both sizes): headline and "Oryn" readable at 320x180; the six-step rail and the counters are readable only at full size; no private content (fictional suppliers and numbers from `facts/claims.md`: C-04, C-05, C-09, C-23); no caption strip, no half-typed state.
- Risk: dense wall reads as texture at small size; the headline carries the message. If a plainer image is wanted, `thumbnail-src/index.html` takes another delivery frame in one line.

Owner status: version 2 not yet shown to the owner (the owner's change request produced it). F2-SUB-01 stays unticked until the owner approves it.
