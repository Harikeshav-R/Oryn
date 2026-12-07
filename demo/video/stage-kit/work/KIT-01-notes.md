# KIT-01 notes (2026-11-22)

Tempo: none; static kit. Harness is one scene template, local time 0, 18 s, 30 fps, no audio.

Scene list (harness `stage-qa`, local seconds):
- 0.0-1.0 empty field | 1.0-4.0 card (enter 1.0-1.7) | 4.0-8.0 collage (enter 4.0-4.88), world pan 5.5-6.5 and back 7.0-8.0
- 8.0 toolbar | 9.0 calendar push | 10.0 dialog toast | 11.0 ticket slip (each 1.0 s slot)
- 12.0-14.0 texture slot 1 + "Permitted work" card | 14.0-16.0 slot 2 | 16.0-18.0 slot 3 (optional)

Risks / deviations:
- STG-13: textures are online stand-ins, accepted as final by the owner on 2026-11-22 (deviation D1). Ledger: assets/textures/slots.json. Full list: KIT-01-deviations.md.
- Fonts sync to `assets/kit/fonts/` (prompt step 4) while SO-O4 says `assets/fonts/`; fonts.css points at `assets/kit/fonts/`.
- Stagger is 60 ms exact (not frame-quantized); GSAP interpolates per frame.
- STG-01 near-black collage variant (STG-10) not built (prompt scoped empty/card/collage).
- Dialog and toolbar add glyphs `circle-question-mark` and `pause` (Lucide, ISC) so Outcome Unknown and Held carry glyph + text.
- Harness craft warnings weighed: first_frame_empty (empty field is a required state), film_silent (kit), text_below_floor (crops are authored 12-14 px per inventory), line_unread x3 (1.0 s harness slots; storyboard beats are 0.5 s glimpses).
- GSAP is vendored locally in the harness only; the project scaffold's CDN script tag is not used.
