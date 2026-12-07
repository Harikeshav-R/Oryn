# HK-assemble notes (2026-11-30)

Only `index.html` changed. No scene, asset, audio, caption or render was touched.

## Scene list (host id = scene root id = timeline key; hard cuts at every join)
hk-h1-intro 0/26, hk-h2-problem 26/26, hk-h3a-lifecycle 52/10, hk-h3b-ai 62/11, hk-h3c-bob 73/9, hk-h4a-enroll 82/6,
hk-h4b-observe 88/7, hk-h4c-playbook 95/7, hk-h4d-agent 102/7, hk-h4e-simulate 109/8, hk-h4f0-agent-run 117/5,
hk-h4f-job 122/11, hk-h4g-heal 133/14, hk-h4h-breadth 147/12, hk-h5-close 159/23. Sum 182 s = 5460 frames, no gap, no overlap.

## What changed in index.html
- Scene hosts share graphics lane 1 (they never overlap); captions host lane 2; film order is z-order (z-index 1-15; captions stay z 80).
  hk-h4f0-agent-run was lane 16 (out of order); the old 1-14 staircase is gone.
- Root variables added with the scene defaults: `agent-frame` (HK-08 asked for it), `still-h136/-h137/-h139/-h141` (HK-14).
- Presenter variable labels no longer say "not yet supplied" (both takes exist).
- Comments updated; root timeline still empty (no scene timeline attached, no kitTransition copied: no root-level handoff is needed).

## Handoffs live inside the outgoing slot (checked frame-exact)
H1 -> H2 (25.967 = 26.000), H2 -> H3a (51.967 = 52.000), H3c -> H4a (81.967 = 82.000), H4c -> H4d (101.967 = 102.000),
H4f-job -> H4g (132.967 = 133.000). The H-104 wipe runs 134.0-134.4 inside hk-h4g-heal; 133.0 and 133.967 carry no wipe.

## Risks for HK-polish (owner steps, not edited here)
- 62.000 and 159.000 and 10.000 are one empty bone frame (scene entry fades up from 0); 159.0 documented in HK-14 D11.
- Stale header comments in hk-h4f-job and hk-h4g-heal are fixed (builders re-run, comment-only diff). The address bars now read as real service addresses and six clips were recaptured: see `HK-assemble-deviations.md` (D1-D5), which also records the decisions taken on the open questions.
- craft warnings (21) are reading-hold and sub-28 px product text, all storyboard-limited in their owner steps.
