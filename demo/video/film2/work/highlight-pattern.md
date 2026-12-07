# Film 2 highlight copy-in pattern

Copy `film2-highlight.js` into the scene's `<script>` inside its template. Replace `SCENE-` in markup with the scene id. The stage owns delivery sizing; all positions below use authored 1280×720 pixels. Keep the wrapper a direct sibling of the video, above it but below the rail and captions. Do not use it on Bob's recording.

Generate an inclusive clip-local frame slice; paste stdout as the `SLICE` literal, never fetch it at runtime:

```sh
node work/sidecar-slice.mjs f2-n2-work --anchors work-email,work-po --frames 15-150
```

S-201 highlights `work-email` at scene-local 0.5–1.5 s; S-202 hands it to `work-po` at 4–5 s. The following is a fragment inside the existing scene template, stage/world and paused-timeline script. Use the actual generated JSON in place of `SLICE_LITERAL`.

```html
<style>
  #SCENE-highlight { position:absolute; inset:0; pointer-events:none; z-index:20; }
  #SCENE-highlight > * { position:absolute; opacity:0; box-sizing:border-box; }
  #SCENE-highlight [outline] { border:2px solid #0A0A0A; border-radius:4px; }
  #SCENE-highlight [top], #SCENE-highlight [bottom],
  #SCENE-highlight [left], #SCENE-highlight [right] { background:#0A0A0A; }
  #SCENE-highlight [label] { font:600 19px/1.2 'IBM Plex Mono', monospace;
    color:#FFFFFF; background:#0A0A0A; padding:2px 6px; white-space:nowrap; }
</style>
<video id="SCENE-product" class="clip" data-start="0" data-duration="16"
  muted playsinline src="assets/clips/f2-n2-work.mp4"></video>
<div id="SCENE-highlight" aria-hidden="true">
  <i top></i><i bottom></i><i left></i><i right></i><i outline></i><span label></span>
</div>
<script>
  /* Copy the entire film2-highlight.js snippet here. */
  var SLICE = SLICE_LITERAL;
  var hl = f2HlBuild({ wrapper: document.querySelector('#SCENE-highlight'),
    product: document.querySelector('#SCENE-product'), slice: SLICE, clipStart: 0 });
  f2Hl(tl, { anchor: hl.anchor('work-email'), from: 0.5, to: 1.5,
    ease: 'power2.out', dim: 0.55 });
  f2Hl(tl, { anchor: hl.anchor('work-email'), handoffTo: 'work-po',
    from: 4, to: 5, ease: 'power2.inOut', dim: 0.55 });
</script>
```

`from` and `to` are scene-local seconds; samples run through the last frame at or before `to`, then hide at the next frame. `dim` is remaining product brightness: 1 disables dim, 0.55 is the default design's dim, and 0.35 or 0.60 are allowed. Supply `{ reduced: true }` to snap a handoff to its destination at its first sample. `executing: true` alone enables cyan; passive highlights remain ink. Set `label` to optional text. The label is screen-space, not captured footage.

`f2HlBuild` validates sibling placement and the product's inline style. Call `f2HlGuard` separately on every product ancestor or additional inline style that may change the product; also ensure no stylesheet or later animation moves or clips the product. Hidden or null samples draw nothing; an absent sample or unsafe anchor throws. The outline is expanded by 4 px and clamped to the authored frame and y600. Avoid overlapping calls on the same wrapper, including the final one-frame hide.

Update (2026-12-06, F2-NV wave): back-to-back windows on one wrapper are now safe. `f2Hl` lands the closing hide 1e-4 s before the next frame, so a window that starts on that frame no longer ties with it (equal-time sets resolve by seek direction; regression test `back-to-back windows keep the outline…`). Scenes N5, N6, N8, N9 and N11 carry earlier inline copies with their own workarounds (f2HlChain, alternating wrappers, a dropped hide); those stay valid and need no regeneration. Any new or regenerated scene takes the current snippet and chains windows directly.
