# F2-VO-02 deviations and open items (2026-12-07)

**Owner gate OPEN.** No take, no assembly, no owner approval.

| # | Item | State |
|---|---|---|
| 1 | Owner recording | Deferred by the owner on 2026-12-07 ("skip this for now"; AI voice captions and mix first). Recording planned Wed 2026-12-09 afternoon. |
| 2 | Owner-take silence trim (0.12 s lead / 0.10 s tail on working copies) | Proposed, not approved; needed because the assembler counts margins against the window. Ask the owner at the VO-02 form. |
| 3 | Tight pieces | 23 pieces at or under 0.3 s slack at 2.6 words/s (`VO-02-fit.md`); measured numbers only after real takes. |
| 4 | Words check | `small.en` proven; `medium.en` not tested; ASR is not listening. |
| 5 | Originals | Nothing copied yet; manifest `audio/vo-source-original/manifest.json` is created with the first batch. |
| 6 | `npx hyperframes` on PATH | 0.10.21 (the prompt said 0.10.17); the project still pins 0.9.85; both pass the gates. |

Notes for later steps: **VO-03/VO-04 (owner)** need `audio/vo.wav` and `vo-ledger.json` from the assembler and a per-entry owner caption pass; **AUD-02 (owner)** reuses `work/AUD-02-mix.mjs` with the owner stem and mounts `f2-mix-owner` on track 7 of `index-owner.html`; **QA-01** must not call the owner version reviewed until the owner records and listens.
