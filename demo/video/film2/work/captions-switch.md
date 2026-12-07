# Film 2 caption and voice switch

Use exactly one caption host and its matching premixed audio lane in each root composition. The default `index.html` mounts AI captions on track 2 and the AI premix `f2-mix-ai` (voice + music + SFX, F2-AUD-02) on track 4; owner captions and the owner premix lane (track 7, `f2-mix-owner`) are reserved, not mounted. Empty caption hosts draw nothing.

For an owner render, copy the completed `index.html` to `index-owner.html` in the same project directory. In the copy, replace the entire `n-captions-ai` host element with:

```html
<div id="n-captions-owner" data-composition-id="n-captions-owner" data-composition-src="compositions/n-captions-owner.html" data-start="0" data-duration="232" data-track-index="2" data-track-kind="captions" data-width="1920" data-height="1080" data-layout-allow-caption-zone></div>
```

Add `#n-captions-owner { z-index: 80; pointer-events: none; }` to the root stylesheet; this rule is absent from the default root. Remove the `f2-mix-ai` audio element (track 4) from the owner copy and add the approved owner premix `f2-mix-owner` on track 7 (built like the AI premix from the owner speech stem, music and SFX; F2-AUD-02). Do not add owner audio until the owner recording, its timing and its mix exist. Never mount both caption hosts or both premix lanes in one render. To switch back, use the untouched AI root, or reverse both replacements together.

From the project directory, render the default AI root with `npx hyperframes render . -o renders/film2-ai.mp4`. Render the owner copy with `npx hyperframes render . --composition index-owner.html -o renders/film2-owner.mp4`. The CLI's `--composition` selects a composition file; `--variables` does not perform this host swap. Keep the owner copy beside `index.html` so project-relative assets resolve.

## Downstream work

- F2-VO-03: replace the `VO-03` comment inside each `*-f2-captions` host with that voice's approved transcript as uniquely identified `<p class="clip kit-f2-cue">` elements. Give each `data-start`, `data-duration`, and `data-track-index` values, using actual voice-specific word timings and half-open intervals; no cue during silence. Generate separate matching AI and owner `.srt` files. After fonts and variable bindings are ready, run `kitFilm2SubtitleFit` against each populated host; split overlong cues at natural phrases, never shrink or clip text.
- F2-QA-02: render both voice variants after their recordings and captions exist. Verify exactly one matching host and narration lane per render, transcript and timing against each recording and its `.srt`, no strip in silence, no overlaps or third lines, and legibility at 360 px playback width without covering essential UI.
