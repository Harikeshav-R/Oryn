# Film 2 storyboard — F2-SB-01

v1.0 LOCKED (owner-approved section by section at F2-SB-02, 2026-12-06; changes now go through amendments.md) · 232 s / 6,960 frames (A8) · 30 fps · 120 BPM A minor, beat grid from frame 0. Film intervals are half-open; clip-local frame ranges are inclusive. Author 1280×720, capture 2560×1440, deliver 1920×1080. Essential product content stays above authored y600. Captions: IBM Plex Mono 600, 27 px authored, white on ink, at most two lines, x128–1152, bottom y688 (tokens/tokens.json). Hard cuts and cue times sit on the 0.5 s grid; every entry boundary is a multiple of 1/30 s. Reading holds are counted from the moment the text settles and are stated per entry. Conditional clicks match a visible press; do not add an unmatched click. Log timestamps (HH:MM:SS) are scripted display labels, not wall time. Anchor names are the ones declared in mock-build-inventory-delta.md (F2-SC-01…07). Owner rule (F2-SB-02): nowhere in the video, spoken or on screen, may the words prototype, mock or fixture appear; Oryn is called a product and everything looks real and functional.

**A4 (owner, 2026-12-06): no screen zooms.** Product screens are never zoomed, pushed, panned or pulled back; the camera stays at 1.00. Read every `- motion:` of the form `frame <anchor>`, `scale a→b`, `push`, `pan` or `pull back` as "highlight `<anchor>` over the same window, camera locked at 1.00". Details and the open S-609 question: `script/amendments.md` A4.

Narration counts (whitespace-delimited words):

| Section | VO words | Cap |
|---|---:|---:|
| N1 Hook | 42 | 42 |
| N2 Priya's work | 34 | 34 |
| N3 Watch | 36 | 40 |
| N4 How it works | 39 | 40 |
| N5 Learn | 59 | 62 |
| N6 Run | 95 | 96 |
| N7 Check | 38 | 40 |
| N8 Guide | 35 | 35 |
| N9 Fix | 44 | 46 |
| N10 Built with IBM Bob | 23 | 30 |
| N11 Value + close | 43 | 43 |
| Total | 488 | 508 |

## Clip table

| Clip | Section | Film interval [s) | Frames |
|---|---|---|---:|
| f2-n2-work | N2 | 16–32 | 480 |
| f2-n3-observe | N3 | 32–50 | 540 |
| f2-n5-learn | N5 | 68–96 | 840 |
| f2-n6-agent-detail | N6 | 96–120 | 720 |
| f2-n6-agent-wall | N6 | 120–144 | 720 |
| f2-n7-verify | N7 | 144–162 | 540 |
| f2-n8-guide | N8 | 162–176 | 420 |
| f2-n9-heal | N9 | 176–198 | 660 |
| f2-n11-value | N11 | 212–218 | 180 |

N1 remounts the detail, wall and verify clips at the offsets named in S-102. N4 (diagram), N10 (Bob footage) and the N11 generality screen (218–226) and end card (226–232) are stage or footage, not product captures.

## N1 Hook

### S-101
- start: 0
- end: 4.5
- section: N1 Hook
- sfx: [{"name":"impact-bass-1","time":0}]
- music: restrained
- oncam: false
- screen: Ink stage with the 24 px dot grid. Kinetic type sets the problem line in white Space Grotesk 700, 56 px, three lines in the upper two thirds; "420" lands as the heaviest word. The last word settles at 0.7 s and the line holds to 4.5 s (3.8 s; 11 words need 3.3 s).
- clip: none — stage
- cursor: none
- motion: locked off; words type in at 0.06 s steps from 0.0 to 0.7 s, power3.out
- transition: opens on frame 0 with the line already forming (no fade-in; every frame postable)
- text: “Priya and her team match 420 invoices a week by hand.”
- rail: hidden
- claims: C-01, C-27
- vo: Priya and her team match 420 invoices a week by hand.

### S-102
- start: 4.5
- end: 9
- section: N1 Hook
- sfx: [{"name":"whoosh-short","time":5.5},{"name":"whoosh-short","time":6.5},{"name":"whoosh-short","time":7.5},{"name":"riser","time":8}]
- music: restrained
- oncam: false
- screen: The question types in at the top (settles at 5.0 s, holds to 9.0 s = 4.0 s for 12 words, 3.6 s needed). Below it a 672×378 product window at [304,208] cuts on the beat through three one-second flashes: 5.5–6.5 the agent cursor typing the amount into NetSuite, 6.5–7.5 the twelve-window wall, 7.5–8.5 the readback with the check glyph and Outcome Verified. At 8.5 the window drops to black over 0.5 s.
- clip: f2-n6-agent-detail f450–f479; f2-n6-agent-wall f360–f389; f2-n7-verify f150–f179 (remounted media, no new capture)
- cursor: agent cursor (cyan, labelled) visible inside flash 1 only
- motion: each flash scales 1.04→1.00 over 1.0 s, power2.out; clips are framed wide, no sidecar anchor needed
- transition: hard cuts at 5.5, 6.5 and 7.5 on the beat; window drops out 8.5–9.0
- text: “What if her work could run itself, and check its own work?”
- rail: hidden
- claims: C-13, C-23, C-26
- vo: What if her work could run itself, and check its own work?

### S-103
- start: 9
- end: 16
- section: N1 Hook
- sfx: [{"name":"sparkle","time":9.5}]
- music: build
- oncam: false
- screen: The open Oryn mark draws on the left at 9.5 s (nothing is executing, so it stays open and neutral). The definition types beside it in white Space Grotesk 500, 40 px, three lines; it settles at 10.2 s and holds to 16.0 s (5.8 s; 19 words need 5.7 s).
- clip: none — stage
- cursor: none
- motion: locked off; mark draws 9.5–10.0 s, power2.out
- transition: continuous from the dropped window at 9.0
- text: “Oryn watches how your team really works, turns it into AI agents, checks their work, and keeps them working.”
- rail: hidden
- claims: C-25
- vo: Oryn watches how your team really works, turns it into AI agents, checks their work, and keeps them working.

## N2 Priya's work

### S-201
- start: 16
- end: 20
- section: N2 Priya's work
- sfx: [{"name":"whoosh-short","time":16},{"name":"click","time":17,"conditionalClick":true}]
- music: restrained
- oncam: false
- screen: Gmail fills the product frame. Priya opens the supplier message: invoice INV-48210 from Brightwater Industrial, total $6,240.00, PO-1031 quoted. A small stage chip names the invoice.
- clip: f2-n2-work f0–f119
- cursor: human, ink arrow labelled Priya, from the inbox row to the message (work-email)
- motion: frame work-email, scale 1.00→1.12 over 1.0 s, power2.out, starting 16.5
- transition: hard cut at 16.0 from the N1 definition (whoosh-short)
- text: “INV-48210 · Brightwater Industrial · $6,240.00”
- rail: hidden
- claims: C-13, C-21
- vo: Priya opens a supplier invoice from Brightwater Industrial.

### S-202
- start: 20
- end: 24
- section: N2 Priya's work
- sfx: [{"name":"click","time":21,"conditionalClick":true},{"name":"click","time":23,"conditionalClick":true}]
- music: restrained
- oncam: false
- screen: NetSuite opens beside the email. Priya searches PO-1031 and compares the invoice lines with the purchase-order lines; both totals read $6,240.00.
- clip: f2-n2-work f120–f239
- cursor: human, ink arrow labelled Priya, work-po then work-invoice
- motion: pan work-email → work-po over 1.0 s from 20.0, power2.inOut, scale 1.12→1.08
- transition: continuous, 0 s
- text: “PO-1031”
- rail: hidden
- claims: C-02, C-13
- vo: She finds its purchase order and compares the lines.

### S-203
- start: 24
- end: 28
- section: N2 Priya's work
- sfx: [{"name":"click","time":25,"conditionalClick":true},{"name":"click","time":27,"conditionalClick":true}]
- music: restrained
- oncam: false
- screen: Priya posts the bill in NetSuite, then types the status into the Google Sheets AP Exceptions Tracker row for INV-48210.
- clip: f2-n2-work f240–f359
- cursor: human, ink arrow labelled Priya, work-tracker
- motion: pan work-po → work-tracker over 1.0 s from 24.5, power2.inOut
- transition: continuous, 0 s
- text: “AP Exceptions Tracker”
- rail: hidden
- claims: C-02, C-21
- vo: Then she posts the bill and updates a tracker.

### S-204
- start: 28
- end: 32
- section: N2 Priya's work
- sfx: [{"name":"pop","time":28},{"name":"pop","time":28.5},{"name":"pop","time":29},{"name":"impact-bass-2","time":29}]
- music: restrained
- oncam: false
- screen: The product layer dims to 35% over 0.5 s. A stage counter builds on the beat: "9 min" (28.0), "× 420 / week" (28.5), "= 63 hours" (29.0). Settled at 29.0 and held to 32.0 (3.0 s for 9 tokens).
- clip: f2-n2-work f360–f479
- cursor: none
- motion: locked off; product layer dims 1.00→0.35 at 28.0
- transition: continuous, 0 s
- text: “9 min × 420 / week = 63 hours”
- rail: hidden
- claims: C-01, C-02, C-03
- vo: Nine minutes each, 420 a week: sixty-three hours.

## N3 Watch

### S-301
- start: 32
- end: 36
- section: N3 Watch
- sfx: [{"name":"whoosh-short","time":32},{"name":"click","time":33,"conditionalClick":true}]
- music: restrained
- oncam: false
- screen: Employee desktop companion: Priya turns observation on. A recording indicator reads Observation active and a Pause observation control stays visible for the whole section. The progress rail enters with Watch active.
- clip: f2-n3-observe f0–f119
- cursor: human, ink arrow labelled Priya, observation-toggle
- motion: frame observation-toggle, scale 1.00→1.10 over 1.0 s, power2.out, from 32.5
- transition: hard cut at 32.0; rail enters 32.0–32.5 (8 px down, opacity 0→1)
- text: “Observation active” · “Pause observation”
- rail: Watch active; done: none; future: Learn, Run, Check, Guide, Fix
- claims: C-18, C-21
- vo: With Priya’s permission, Oryn watches her work.

### S-302
- start: 36
- end: 40
- section: N3 Watch
- sfx: []
- music: restrained
- oncam: false
- screen: The exclusions list opens beside the work window: personal apps and windows are blocked before capture; the pause control stays in frame.
- clip: f2-n3-observe f120–f239
- cursor: human, ink arrow labelled Priya, excluded-apps
- motion: pan observation-toggle → excluded-apps over 1.0 s from 36.0, power2.inOut
- transition: continuous, 0 s
- text: “Personal apps excluded”
- rail: Watch active; done: none; future: Learn, Run, Check, Guide, Fix
- claims: C-18
- vo: Personal apps are excluded before anything is captured.

### S-303
- start: 40
- end: 44
- section: N3 Watch
- sfx: [{"name":"click-soft","time":41}]
- music: restrained
- oncam: false
- screen: In the invoice view the BANK ACCT field turns into hatch bars from the first frame of this entry; a label confirms the masking happens on the device and no value is recoverable.
- clip: f2-n3-observe f240–f359
- cursor: human, ink arrow labelled Priya, masked-bank-account
- motion: frame masked-bank-account, scale 1.10→1.20 over 1.0 s, power2.out, from 40.0
- transition: continuous, 0 s
- text: “BANK ACCT” · “Masked on device”
- rail: Watch active; done: none; future: Learn, Run, Check, Guide, Fix
- claims: C-18
- vo: A bank account field is masked on her device.

### S-304
- start: 44
- end: 50
- section: N3 Watch
- sfx: [{"name":"pop","time":44.5},{"name":"pop","time":45.5},{"name":"pop","time":46.5},{"name":"pop","time":47.5},{"name":"pop","time":48.5}]
- music: restrained
- oncam: false
- screen: An Observed steps list builds beside the work window, one line per second from 44.5: Opened email, Read invoice, Found PO, Compared, Posted. The whole list holds from 48.5 to 50.0.
- clip: f2-n3-observe f360–f539
- cursor: human, ink arrow labelled Priya, moving through the five steps
- motion: frame observed-steps, scale 1.00→1.12 over 2.0 s, power2.inOut, from 44.0
- transition: rail exits 49.5–50.0 (8 px up, opacity 1→0); hard cut at 50.0
- text: “Observed steps” · “Opened email” · “Read invoice” · “Found PO” · “Compared” · “Posted”
- rail: Watch active; done: none; future: Learn, Run, Check, Guide, Fix
- claims: C-18
- vo: As she works, each step appears in order. From email to comparison.

## N4 How it works

### S-401
- start: 50
- end: 54
- section: N4 How it works
- sfx: [{"name":"whoosh-short","time":50}]
- music: build
- oncam: false
- screen: Bone stage with the dot grid. Card 1, Laptop, enters with its interior copy; protected-field hatch bars are already opaque inside it.
- clip: none — stage (F2-STG-03)
- cursor: none
- motion: card 1 grows 0.90→1.00 over 0.5 s, power2.out; world locked at 1.00
- transition: hard cut at 50.0 from the product to the stage (rail already exited)
- text: “Laptop” · “Capture · exclusions · masking stay here”
- rail: hidden
- claims: C-17
- vo: Capture, exclusions and masking stay on the laptop.

### S-402
- start: 54
- end: 58
- section: N4 How it works
- sfx: [{"name":"pop","time":54}]
- music: build
- oncam: false
- screen: Connector Laptop→Oryn draws 53.5–54.0; card 2, Oryn, reveals at 54.0. Model output is advisory: no cyan, no check.
- clip: none — stage (F2-STG-03)
- cursor: none
- motion: card 2 grows 0.90→1.00 over 0.5 s; connector draws left to right 0.5 s
- transition: continuous, 0 s
- text: “Oryn” · “Cloud AI through Oryn’s gateway builds playbooks and agents”
- rail: hidden
- claims: C-17
- vo: Cloud AI drafts playbooks and agents, through Oryn’s gateway.

### S-403
- start: 58
- end: 62
- section: N4 How it works
- sfx: [{"name":"click-soft","time":58}]
- music: build
- oncam: false
- screen: Connector Oryn→People draws 57.5–58.0; card 3, People, reveals at 58.0 with a visible approval gate.
- clip: none — stage (F2-STG-03)
- cursor: none
- motion: card 3 grows 0.90→1.00 over 0.5 s; connector draws 0.5 s
- transition: continuous, 0 s
- text: “People” · “Approve before anything runs”
- rail: hidden
- claims: C-17
- vo: AI suggests. People approve before anything runs.

### S-404
- start: 62
- end: 68
- section: N4 How it works
- sfx: [{"name":"ping","time":62}]
- music: build
- oncam: false
- screen: Connector People→Your apps draws 61.5–62.0; card 4, Your apps, reveals at 62.0 and the full four-node diagram holds to 68.0 (6.0 s).
- clip: none — stage (F2-STG-03)
- cursor: none
- motion: card 4 grows 0.90→1.00 over 0.5 s; hold complete diagram 62.5–68.0
- transition: continuous; hard cut at 68.0 into the product (rail enters at 68.0)
- text: “Your apps” · “Agent works; results checked against the system of record”
- rail: hidden
- claims: C-17, C-26
- vo: Agents work in your apps, and Oryn checks the results against the system of record.

## N5 Learn

### S-501
- start: 68
- end: 73
- section: N5 Learn
- sfx: [{"name":"whoosh-short","time":68},{"name":"pop","time":69},{"name":"pop","time":70},{"name":"pop","time":71}]
- music: build
- oncam: false
- screen: Learn view: three demonstration cards stagger in at 69.0, 70.0 and 71.0: D1 · Priya Nair · INV-48203 (Mon 09:14), D2 · Priya Nair · INV-48204 (Mon 10:02), D3 · Jamal Carter · INV-48207 (Tue 13:40). The rail enters with Learn active and Watch done.
- clip: f2-n5-learn f0–f149
- cursor: none
- motion: frame demonstration-cards, scale 1.00→1.10 over 1.0 s, power2.out, from 69.0
- transition: hard cut at 68.0; rail enters 68.0–68.5
- text: “D1 · Priya Nair · INV-48203” · “D2 · Priya Nair · INV-48204” · “D3 · Jamal Carter · INV-48207”
- rail: Learn active; done: Watch; future: Run, Check, Guide, Fix
- claims: C-11
- vo: Three examples from Priya and Jamal show how invoices really get matched.

### S-502
- start: 73
- end: 76
- section: N5 Learn
- sfx: [{"name":"whoosh-short","time":73}]
- music: build
- oncam: false
- screen: The three cards slide together and merge into one Workflow Candidate card; matching steps align.
- clip: f2-n5-learn f150–f239
- cursor: none
- motion: frame workflow-candidate, scale 1.10→1.00 over 1.0 s, power2.inOut
- transition: continuous, 0 s
- text: “Workflow Candidate”
- rail: Learn active; done: Watch; future: Run, Check, Guide, Fix
- claims: C-11
- vo: Oryn merges them into one draft process.

### S-503
- start: 76
- end: 80
- section: N5 Learn
- sfx: [{"name":"click","time":78,"conditionalClick":true}]
- music: build
- oncam: false
- screen: Playbook view: Marcus Webb reviews the steps and selects Approve; the card gains the neutral status Approved for Guidance.
- clip: f2-n5-learn f240–f359
- cursor: human, ink arrow labelled Marcus, playbook-approval
- motion: frame playbook-approval, scale 1.00→1.10 over 1.0 s, power2.out, from 76.5
- transition: continuous, 0 s
- text: “Approved for Guidance”
- rail: Learn active; done: Watch; future: Run, Check, Guide, Fix
- claims: C-21
- vo: Marcus, the AP manager, reviews it and approves the playbook.

### S-504
- start: 80
- end: 84
- section: N5 Learn
- sfx: [{"name":"pop","time":81},{"name":"pop","time":82},{"name":"pop","time":83}]
- music: build
- oncam: false
- screen: Agent draft assembled from the playbook with sections Purpose, Inputs, Actions, Rules, Outputs, Stopping points. Scope chips Gmail, NetSuite and Google Sheets land on 81.0, 82.0 and 83.0; the stop rule reads Never guess an amount.
- clip: f2-n5-learn f360–f479
- cursor: none
- motion: frame agent-scope, scale 1.00→1.10 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “Gmail” · “NetSuite” · “Google Sheets” · “Never guess an amount”
- rail: Learn active; done: Watch; future: Run, Check, Guide, Fix
- claims: C-22
- vo: Oryn then drafts an agent, limited to three apps.

### S-505
- start: 84
- end: 90
- section: N5 Learn
- sfx: [{"name":"typing","time":84},{"name":"ping","time":87}]
- music: build
- oncam: false
- screen: Simulator view: SIM-AP-RECON runs 28 past-invoice scenarios. The arc ring is cyan while it runs (84.0–87.0) and goes dark when it stops; the result row reads 22 passed, 6 expected safe escalations, 0 failed.
- clip: f2-n5-learn f480–f659
- cursor: none
- motion: frame simulation-results, scale 1.00→1.08 over 1.5 s, power2.inOut
- transition: continuous, 0 s
- text: “SIM-AP-RECON” · “22 passed · 6 expected safe escalations · 0 failed”
- rail: Learn active; done: Watch; future: Run, Check, Guide, Fix
- claims: C-12
- vo: Before it runs, Oryn tests it on twenty-eight past cases. None fail.

### S-506
- start: 90
- end: 96
- section: N5 Learn
- sfx: [{"name":"riser","time":94},{"name":"click","time":92,"conditionalClick":true}]
- music: build
- oncam: false
- screen: Release view: Marcus approves Supplier Invoice Reconciler v1.0 at Supervised Assist. The release card keeps the scope and stop rule visible.
- clip: f2-n5-learn f660–f839
- cursor: human, ink arrow labelled Marcus, agent-approval
- motion: frame agent-approval, scale 1.00→1.08 over 1.0 s, power2.out, from 90.5
- transition: riser 94.0 into the hard cut at 96.0
- text: “Supplier Invoice Reconciler v1.0” · “Supervised Assist”
- rail: Learn active; done: Watch; future: Run, Check, Guide, Fix
- claims: C-22
- vo: Marcus approves the agent. Posting still needs separate authorization.

## N6 Run

### S-601
- start: 96
- end: 99
- section: N6 Run
- sfx: [{"name":"impact-bass-1","time":96}]
- music: lift
- oncam: false
- screen: The detail window fills the frame: Gmail on the left shows INV-48210 from Brightwater Industrial; the Agent log docks right (320 px) and types its first line; the labelled agent cursor lands on the email.
- clip: f2-n6-agent-detail f0–f89
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) to invoice-email
- motion: frame detail-window at 1.00, then push to invoice-email 1.00→1.10 over 1.0 s from 96.5, power2.out
- transition: hard cut at 96.0 on the downbeat (riser from 94.0 peaks here); rail Learn→Run
- text: “09:00:00  › Opened INV-48210 email”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13
- vo: The agent opens the same invoice Priya did.

### S-602
- start: 99
- end: 102
- section: N6 Run
- sfx: []
- music: lift
- oncam: false
- screen: NetSuite opens PO-1031 in the same window; the second Agent log line types.
- clip: f2-n6-agent-detail f90–f179
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) to po-number
- motion: pan invoice-email → po-number over 1.0 s from 99.0, power2.inOut
- transition: continuous, 0 s
- text: “09:00:03  › Found PO-1031”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13
- vo: It finds the matching purchase order.

### S-603
- start: 102
- end: 105
- section: N6 Run
- sfx: [{"name":"ping","time":103}]
- music: lift
- oncam: false
- screen: Invoice total and PO total are highlighted side by side: $6,240.00 on both; the third log line types with a check glyph.
- clip: f2-n6-agent-detail f180–f269
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) to po-total
- motion: frame po-total, scale 1.10→1.14 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “09:00:06  ✓ Invoice and PO: $6,240.00”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13
- vo: Both totals match.

### S-604
- start: 105
- end: 108
- section: N6 Run
- sfx: [{"name":"click-soft","time":106}]
- music: lift
- oncam: false
- screen: The log shows the recorded approval for this posting; the authorization line is highlighted in the panel. Authority comes from the recorded approval, not from the AI.
- clip: f2-n6-agent-detail f270–f359
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) resting by authorization-line
- motion: frame authorization-line (log panel), scale 1.14→1.10 over 1.0 s, power2.inOut
- transition: continuous, 0 s
- text: “09:00:09  ✓ Posting authorized for INV-48210”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-22
- vo: Posting is authorized separately.

### S-605
- start: 108
- end: 111
- section: N6 Run
- sfx: [{"name":"typing","time":108}]
- music: lift
- oncam: false
- screen: The agent types the bill reference into the NetSuite Vendor Bill form at 18 characters per second.
- clip: f2-n6-agent-detail f360–f449
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) typing at bill-reference
- motion: frame bill-reference, scale 1.10→1.14 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “09:00:12  › Entered INV-48210”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13
- vo: It enters the bill reference.

### S-606
- start: 111
- end: 114
- section: N6 Run
- sfx: [{"name":"typing","time":111}]
- music: lift
- oncam: false
- screen: The agent types the amount into the bill form: $6,240.00.
- clip: f2-n6-agent-detail f450–f539
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) typing at bill-amount
- motion: pan bill-reference → bill-amount over 0.5 s, power2.inOut, scale 1.14
- transition: continuous, 0 s
- text: “09:00:15  › Entered $6,240.00”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13
- vo: Then it enters the amount.

### S-607
- start: 114
- end: 117
- section: N6 Run
- sfx: [{"name":"click","time":114,"conditionalClick":true}]
- music: lift
- oncam: false
- screen: The agent clicks Submit; the form changes to a submitted state; the last log line types.
- clip: f2-n6-agent-detail f540–f629
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) pressing submit-bill
- motion: frame submit-bill, scale 1.14→1.10 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “09:00:18  › Submitted bill”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13, C-22
- vo: Then it submits the bill in NetSuite.

### S-608
- start: 117
- end: 120
- section: N6 Run
- sfx: []
- music: lift
- oncam: false
- screen: The camera eases back to the whole detail window with the complete Agent log; this last frame is the seam frame for the wall (frame 719).
- clip: f2-n6-agent-detail f630–f719
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) idle at submit-bill
- motion: locked off at 1.00 (no zoom; amendment A4)
- transition: continuous into the cross-fade to the wall at 120.0
- text: “Agent log”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-13, C-22
- vo: Every step is logged in plain English.

### S-609
- start: 120
- end: 123
- section: N6 Run
- sfx: [{"name":"whoosh-cinematic","time":120}]
- music: drive
- oncam: false
- screen: The detail screen dissolves into the wall (120.0–121.0, kitFilm2DetailToWallFade, no zoom; amendment A4). The wall is already complete beneath it: JOB-0118 header, counters and twelve windows, tile 1 holding the same window as the detail's last frame. The agents in tiles 2–12 start moving.
- clip: f2-n6-agent-wall f0–f89
- cursor: eleven cyan agent cursors, one per executing tile (tiles 2–12); tile 1 holds the idle ink cursor from the detail run (no cyan outside an executing interval); human cursors none
- motion: locked off at 1.00; detail layer opacity 1→0 and wall layer opacity 0→1 over 1.0 s, power2.inOut on both (kitFilm2DetailToWallFade)
- transition: cross-fade 120.0–121.0 (detail frame 719 held; wall frame 0 starts at 120.0; tile 1 shows the same window)
- text: “JOB-0118 · 214 invoices” · “Processed” · “Outcome Verified” · “Held” · “Escalated”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-04, C-23
- vo: Now twelve agents work at once.

### S-610
- start: 123
- end: 127
- section: N6 Run
- sfx: []
- music: drive
- oncam: false
- screen: The wall holds wide: each tile shows a different step (open email, find PO, fill bill) with its own three-line log; the counters begin to climb.
- clip: f2-n6-agent-wall f90–f209
- cursor: eleven cyan agent cursors on independent paths (tiles 2–12); tile 1's cursor is idle ink
- motion: frame agent-wall, slow push 1.00→1.04 over 4.0 s, linear
- transition: continuous, 0 s
- text: “JOB-0118 · 214 invoices”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-23
- vo: Each window is one invoice, handled by its own agent.

### S-611
- start: 127
- end: 131
- section: N6 Run
- sfx: []
- music: drive
- oncam: false
- screen: The counters climb quickly and the tiles cycle through their steps; the voice (A6) names the rising counters. The eye follows the header counters.
- clip: f2-n6-agent-wall f210–f329
- cursor: eleven cyan agent cursors (tiles 2–12; each turns ink when its agent stops)
- motion: push to job-header 1.04→1.12 over 2.0 s from 127.0, power2.inOut; return to agent-wall by 131.0
- transition: continuous, 0 s
- text: “Processed” · “Outcome Verified”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-23
- vo: The counters rise as the windows update.

### S-612
- start: 131
- end: 136
- section: N6 Run
- sfx: [{"name":"ping","time":132}]
- music: drive
- oncam: false
- screen: Tile 10 (INV-48219, Brightwater Industrial) stops mid-fill: its cursor turns from cyan to ink and the tile reads Held — amount differs from PO, with $18,420.00 against PO-1042 $17,980.00. The other tiles keep working.
- clip: f2-n6-agent-wall f330–f479
- cursor: tile 10 agent cursor stops, cyan→ink; the other cursors keep moving
- motion: frame wall-tile-10-held, scale 1.04→1.80 over 1.0 s from 131.5; pull back to agent-wall by 136.0
- transition: continuous, 0 s
- text: “INV-48219” · “Held — amount differs from PO” · “$18,420.00” · “$17,980.00”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-06
- vo: When an amount doesn’t match, the agent holds it. It never guesses.

### S-613
- start: 136
- end: 141
- section: N6 Run
- sfx: [{"name":"pop","time":136},{"name":"impact-bass-2","time":138}]
- music: drive
- oncam: false
- screen: Counters settle: Processed 214, Outcome Verified 196, Held 15, Escalated 2. A stage badge 38 min appears beside the header at 136.0.
- clip: f2-n6-agent-wall f480–f629
- cursor: agent cursors finish; all tiles stop and go neutral
- motion: frame job-header, scale 1.04→1.10 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “214” · “196” · “15” · “2” · “38 min”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-05, C-09
- vo: Two hundred fourteen invoices, done in thirty-eight minutes.

### S-614
- start: 141
- end: 144
- section: N6 Run
- sfx: []
- music: drive
- oncam: false
- screen: A stage comparison card beside the wall reads 38 min versus ~32 hours by hand; the wall dims to 60%.
- clip: f2-n6-agent-wall f630–f719
- cursor: none
- motion: locked off; wall dims 1.00→0.60 over 0.5 s at 141.0
- transition: hard cut at 144.0 into N7 on the beat
- text: “38 min” · “~32 hours by hand”
- rail: Run active; done: Watch, Learn; future: Check, Guide, Fix
- claims: C-09
- vo: By hand, that is about thirty-two hours.

## N7 Check

### S-701
- start: 144
- end: 148
- section: N7 Check
- sfx: [{"name":"whoosh-short","time":144}]
- music: drive
- oncam: false
- screen: Verification view for JOB-0118 with INV-48210 selected: two evidence rows, NetSuite bill record and Payment schedule, are still empty while the ring runs cyan (Oryn is reading back). No success stamp yet.
- clip: f2-n7-verify f0–f119
- cursor: none (readback is automatic)
- motion: frame verification-case, scale 1.00→1.06 over 2.0 s, power2.out
- transition: hard cut at 144.0; rail state Run→Check without sliding
- text: “NetSuite bill record” · “Payment schedule”
- rail: Check active; done: Watch, Learn, Run; future: Guide, Fix
- claims: C-24, C-26
- vo: But finishing the clicks is not proof.

### S-702
- start: 148
- end: 152
- section: N7 Check
- sfx: [{"name":"chime","time":150}]
- music: drive
- oncam: false
- screen: Both rows fill: bill record BILL-48210 found, payment schedule PAY-1207 found. Only after both are read back, the check glyph and Outcome Verified land on the row; the ring goes dark.
- clip: f2-n7-verify f120–f239
- cursor: none
- motion: bill-record-evidence → payment-schedule-evidence → outcome-verified, three 1.0 s holds, power2.inOut
- transition: continuous, 0 s
- text: “BILL-48210” · “PAY-1207” · “Outcome Verified”
- rail: Check active; done: Watch, Learn, Run; future: Guide, Fix
- claims: C-24, C-26
- vo: Oryn reads back each bill and its payment schedule.

### S-703
- start: 152
- end: 156
- section: N7 Check
- sfx: [{"name":"ping","time":153}]
- music: drive
- oncam: false
- screen: Row INV-48213 (Orchard Lane Foods, $12,480.00, PO-1036): the bill-record row reads No bill record found, the payment-schedule row is empty, and the status shows a hollow circle with Observed Complete — Not Verified.
- clip: f2-n7-verify f240–f359
- cursor: none
- motion: frame not-verified, scale 1.00→1.12 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “INV-48213” · “No bill record found” · “Observed Complete — Not Verified”
- rail: Check active; done: Watch, Learn, Run; future: Guide, Fix
- claims: C-08
- vo: One invoice looked finished, but has no bill record.

### S-704
- start: 156
- end: 158
- section: N7 Check
- sfx: [{"name":"click-soft","time":156.5},{"name":"notification","time":157}]
- music: drive
- oncam: false
- screen: The status moves to Held (pause-bar glyph) and a notification row Priya notified appears.
- clip: f2-n7-verify f360–f419
- cursor: none
- motion: hold-action → priya-notification over 1.5 s, power2.inOut
- transition: continuous, 0 s
- text: “Held” · “Priya notified”
- rail: Check active; done: Watch, Learn, Run; future: Guide, Fix
- claims: C-08
- vo: Held, and Priya is notified.

### S-705
- start: 158
- end: 162
- section: N7 Check
- sfx: [{"name":"pop","time":158.5}]
- music: drive
- oncam: false
- screen: The batch tally lands at 158.5: 196 Outcome Verified · 15 Held · 2 Escalated · 1 Observed Complete — Not Verified, adding up to 214. Outcome Verified, Held and Observed Complete — Not Verified were read in 150–158; the new words are 196, 15, 2, 1 and Escalated (1.5 s needed, 3.5 s given).
- clip: f2-n7-verify f420–f539
- cursor: none
- motion: frame batch-tally, scale 1.00→1.04 over 3.5 s, linear
- transition: hard cut at 162.0 into N8 on the beat
- text: “196 Outcome Verified” · “15 Held” · “2 Escalated” · “1 Observed Complete — Not Verified”
- rail: Check active; done: Watch, Learn, Run; future: Guide, Fix
- claims: C-05, C-07, C-08
- vo: A hundred ninety-six verified, fifteen held, two escalated.

## N8 Guide

### S-801
- start: 162
- end: 166
- section: N8 Guide
- sfx: [{"name":"whoosh-short","time":162},{"name":"click","time":164,"conditionalClick":true}]
- music: restrained
- oncam: false
- screen: HUD guidance view: Sofia Marin · AP Associate · Week 1 has NetSuite open with INV-48231 (Kestrel Components) next to PO-1051; the HUD lists the next step.
- clip: f2-n8-guide f0–f119
- cursor: human, ink arrow labelled Sofia, guided-invoice
- motion: frame sofia-identity, then guided-invoice, 1.0 s each, power2.inOut, scale 1.00→1.10
- transition: hard cut at 162.0; rail state Check→Guide
- text: “Sofia Marin · AP Associate · Week 1” · “INV-48231” · “Kestrel Components”
- rail: Guide active; done: Watch, Learn, Run, Check; future: Fix
- claims: C-14, C-21
- vo: Sofia is new this week. Oryn guides her step by step.

### S-802
- start: 166
- end: 171
- section: N8 Guide
- sfx: [{"name":"notification","time":167}]
- music: restrained
- oncam: false
- screen: As Sofia’s cursor reaches the total field, the HUD raises a warning card at 167.0 (settled; held through 176.0). Beneath it: PO subtotal $4,175.00 + fee $38.50 = total $4,213.50. The warning cites the rule.
- clip: f2-n8-guide f120–f269
- cursor: human, ink arrow labelled Sofia, pausing at guided-total
- motion: frame handling-fee-warning, scale 1.10→1.18 over 1.0 s from 167.0, power2.out
- transition: continuous, 0 s
- text: “The $38.50 handling fee is covered by approved terms. Enter it on its own line; do not flag a mismatch.” · “AP-RULE-017 · Supplier handling fees”
- rail: Guide active; done: Watch, Learn, Run, Check; future: Fix
- claims: C-14
- vo: Before a common mistake, it speaks up. The warning explains the fee.

### S-803
- start: 171
- end: 176
- section: N8 Guide
- sfx: [{"name":"key-press","time":172},{"name":"click","time":174,"conditionalClick":true}]
- music: restrained
- oncam: false
- screen: Sofia enters $38.50 as its own line; the total reads $4,213.50 and the HUD marks the step done. The warning stays readable on screen until the cut.
- clip: f2-n8-guide f270–f419
- cursor: human, ink arrow labelled Sofia, handling-fee-line
- motion: pan guided-total → handling-fee-line over 1.0 s from 171.5, power2.inOut
- transition: hard cut at 176.0 into N9 on the beat; rail Guide→Fix
- text: “$38.50” · “$4,213.50”
- rail: Guide active; done: Watch, Learn, Run, Check; future: Fix
- claims: C-14
- vo: The fee is covered, so she enters it separately. The step completes.

## N9 Fix

### S-901
- start: 176
- end: 179
- section: N9 Fix
- sfx: [{"name":"whoosh-short","time":176},{"name":"glitch-1","time":177}]
- music: build
- oncam: false
- screen: NetSuite v2 Vendor Bill form: Reference No. is gone from the main form; the Primary Information tab now holds Supplier Invoice #. A callout marks the rename and the move.
- clip: f2-n9-heal f0–f89
- cursor: agent cursor (cyan arrow, bot glyph, label Agent · Supplier Invoice Reconciler v1.0) (v1.0) hovering at reference-no-old
- motion: frame reference-no-old then primary-information-tab, pan over 1.0 s from 177.5, power2.inOut
- transition: hard cut at 176.0; rail state Guide→Fix
- text: “Reference No.” · “Supplier Invoice #” · “Primary Information”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-15
- vo: A NetSuite update moves a field.

### S-902
- start: 179
- end: 183
- section: N9 Fix
- sfx: [{"name":"error","time":181}]
- music: build
- oncam: false
- screen: The agent searches the form, then stops at 181.0: its cursor turns from cyan to ink and the Agent log prints the stop message.
- clip: f2-n9-heal f90–f209
- cursor: agent cursor searching, then stopping: cyan→ink at 181.0
- motion: frame agent-stop-message, scale 1.00→1.10 over 1.0 s from 181.0, power2.out
- transition: continuous, 0 s
- text: “Field ‘Reference No.’ not found — stopped, nothing posted”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-15
- vo: The agent can’t find it. It stops, and nothing is posted.

### S-903
- start: 183
- end: 186
- section: N9 Fix
- sfx: [{"name":"click-soft","time":184}]
- music: build
- oncam: false
- screen: Incident view: INC-0051 is contained; three affected invoices INV-49301, INV-49302 and INV-49303 each read Held.
- clip: f2-n9-heal f210–f299
- cursor: none
- motion: frame affected-invoices, scale 1.00→1.10 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “INC-0051” · “INV-49301” · “INV-49302” · “INV-49303”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-15
- vo: Oryn pauses the three affected invoices.

### S-904
- start: 186
- end: 189
- section: N9 Fix
- sfx: [{"name":"click","time":187,"conditionalClick":true}]
- music: build
- oncam: false
- screen: Correction form: Priya points to the moved field; the form fills in Supplier Invoice # on Primary Information.
- clip: f2-n9-heal f300–f389
- cursor: human, ink arrow labelled Priya, correction-field
- motion: frame correction-field, scale 1.10→1.14 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “Supplier Invoice #” · “Primary Information”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-16
- vo: Priya shows where the field went.

### S-905
- start: 189
- end: 194
- section: N9 Fix
- sfx: [{"name":"typing","time":190.5},{"name":"ping","time":193.5}]
- music: build
- oncam: false
- screen: Repair view: REP-0051-1 shows the diff Reference No. → Supplier Invoice # (Primary Information) and Supplier Invoice Reconciler v1.0 → v1.1. Regression SIM-AP-RECON-34 runs 190.5–193.5 (ring cyan while running, dark after) and reads 28 passed · 6 expected safe escalations · 0 failed.
- clip: f2-n9-heal f390–f539
- cursor: none
- motion: frame repair-diff 189.0–190.5, then regression-results 190.5–194.0, scale 1.00→1.08, power2.inOut
- transition: continuous, 0 s
- text: “REP-0051-1” · “Supplier Invoice Reconciler v1.0 → v1.1” · “SIM-AP-RECON-34” · “28 passed · 6 expected safe escalations · 0 failed”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-16
- vo: Oryn drafts a repair and tests it on thirty-four cases.

### S-906
- start: 194
- end: 196
- section: N9 Fix
- sfx: [{"name":"click","time":195,"conditionalClick":true}]
- music: build
- oncam: false
- screen: Marcus Webb selects Approve; v1.1 is released.
- clip: f2-n9-heal f540–f599
- cursor: human, ink arrow labelled Marcus, marcus-approval
- motion: frame marcus-approval, scale 1.08→1.14 over 1.0 s, power2.out
- transition: continuous, 0 s
- text: “Marcus Webb” · “Approve”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-16
- vo: Marcus approves.

### S-907
- start: 196
- end: 198
- section: N9 Fix
- sfx: [{"name":"typing","time":196}]
- music: drive
- oncam: false
- screen: The agent cursor is cyan again with the label Agent · Supplier Invoice Reconciler v1.1, typing into Supplier Invoice # on INV-49301.
- clip: f2-n9-heal f600–f659
- cursor: agent cursor cyan again (v1.1), agent-resume → supplier-invoice-field
- motion: pan agent-resume → supplier-invoice-field over 1.0 s, power2.inOut
- transition: rail exits 197.5–198.0 (8 px up, opacity 1→0); hard cut at 198.0
- text: “Agent · Supplier Invoice Reconciler v1.1”
- rail: Fix active; done: Watch, Learn, Run, Check, Guide; future: none
- claims: C-16
- vo: The agent resumes.

## N10 Built with IBM Bob

### S-1001
- start: 198
- end: 203
- section: N10 Built with IBM Bob
- sfx: [{"name":"whoosh-short","time":198}]
- music: restrained
- oncam: false
- screen: Stage Bob frame (KIT-05c): bone stage, 2 px ink frame, the real recording inside. Excerpt of bob-code.mov 0.0–5.0 s: the prompt in real time (0.0–3.5 s), then the 16× section begins; a label 16× sits outside the recording from 201.5. In-points are final at F2-FTG-01.
- clip: none — footage: bob-code.mov 0.0–5.0 s (muted)
- cursor: original capture cursor only; nothing added
- motion: camera eases 1.00→1.05 toward the Bob panel over 5.0 s, linear
- transition: hard cut at 198.0 from the N9 resume; rail already exited
- text: “Built with IBM Bob” · “Middle section sped up” · “16×”
- rail: hidden
- claims: C-19
- vo: IBM Bob helped build this product.

### S-1002
- start: 203
- end: 208
- section: N10 Built with IBM Bob
- sfx: []
- music: restrained
- oncam: false
- screen: bob-code.mov 14.6–19.5 s: the closing real-time seconds, then the held final frame (Done · 4m 43s). A caption outside the recording reads Build check.
- clip: none — footage: bob-code.mov 14.6–19.5 s (muted)
- cursor: original capture cursor only; nothing added
- motion: locked off at 1.05
- transition: continuous, 0 s
- text: “Built with IBM Bob” · “Build check”
- rail: hidden
- claims: C-19
- vo: Here, Bob checks a finished build against its list.

### S-1003
- start: 208
- end: 212
- section: N10 Built with IBM Bob
- sfx: [{"name":"ping","time":210}]
- music: restrained
- oncam: false
- screen: bob-review.mov 12.0–16.6 s: the real-time end of the review and the held final response, cropped to the Summary and Done lines; the span containing the "28, not 34" remark is cropped out.
- clip: none — footage: bob-review.mov 12.0–16.6 s (muted, cropped)
- cursor: original capture cursor only; nothing added
- motion: fixed crop to the Summary and Done lines for the whole entry (no animated crop reveal: it would expose the excluded remark)
- transition: hard cut at 212.0 into the value view on the beat
- text: “PR 2 review” · “No findings”
- rail: hidden
- claims: C-19
- vo: And reviews a pull request, reporting no findings.

## N11 Value + close

### S-1101
- start: 212
- end: 218
- section: N11 Value + close
- sfx: [{"name":"whoosh-short","time":212},{"name":"pop","time":214},{"name":"chime","time":216}]
- music: resolve
- oncam: false
- screen: Value view with the stage value card: manual-hours 63 on the left, review-hours about 6 on the right; the second line Every posted bill checked lands at 216.0. No traction marks, no disclosure tags.
- clip: f2-n11-value f0–f179
- cursor: none
- motion: frame value-view, scale 1.00→1.06 over 6.0 s, linear
- transition: hard cut at 212.0 from the Bob frame
- text: “63 hours a week of matching → ~6 hours of review” · “Every posted bill checked”
- rail: hidden
- claims: C-03, C-10, C-26
- vo: Sixty-three hours of matching becomes about six hours of review, and every posted bill is checked.

### S-1102
- start: 218
- end: 219.5
- section: N11 Value + close
- sfx: [{"name":"whoosh-short","time":218}]
- music: resolve
- oncam: false
- screen: A8. Bone stage with the dot grid, hard cut at 218.0 from the value view. The line "That was one example." settles at 218.3 and holds to 219.5 (1.2 s for four words), then cross-dissolves into the next entry's headline.
- clip: none — stage (A8)
- cursor: none
- motion: locked off at 1.00; line fades in 218.0–218.3, power2.out
- transition: hard cut at 218.0 from the value view
- text: “That was one example.”
- rail: hidden
- claims: C-28
- vo: That was one example.

### S-1103
- start: 219.5
- end: 226
- section: N11 Value + close
- sfx: [{"name":"pop","time":220.6},{"name":"pop","time":222}]
- music: resolve
- oncam: false
- screen: A8. The first line fades out 219.5–219.7 while the headline "Any workflow, in any business" fades in (settled 220.0) and "that can be observed on a screen" settles at 220.5. Below it a grid of eight workflow cards (2 × 4) pops in one after another from 220.6, each with the six-stage Watch · Learn · Run · Check · Guide · Fix dot row: Invoice matching (marked "This film"), Payroll review, Claims intake, Customer onboarding, Order entry, Month-end close, Support triage and a dashed "Your workflow" card last (222.0). All settled by 222.5 and held to 226.0. Labels are generic; no customer, integration or traction is implied.
- clip: none — stage (A8)
- cursor: none
- motion: locked off at 1.00; no zoom, push or pan
- transition: line cross-dissolve 219.5–219.7; hard cut at 226.0
- text: “Any workflow, in any business” · “that can be observed on a screen” · “Invoice matching” · “This film” · “Payroll review” · “Claims intake” · “Customer onboarding” · “Order entry” · “Month-end close” · “Support triage” · “Your workflow”
- rail: hidden
- claims: C-28
- vo: Oryn works for any workflow, in any business, that can be observed on a screen.

### S-1104
- start: 226
- end: 232
- section: N11 Value + close
- sfx: [{"name":"whoosh-short","time":226},{"name":"sparkle","time":227}]
- music: resolve
- oncam: false
- screen: Bone end card: the open Oryn mark settles at 226.5; the tagline types 227.0–228.5; the repository URL types and the final frame holds through 232.0 (six seconds, at least four required). Same card as before A8, shifted by 8 s.
- clip: none — stage (F2-STG-06)
- cursor: none
- motion: locked off; mark draws 226.0–226.5, power2.out
- transition: hard cut at 226.0
- text: “Oryn” · “Watch · Learn · Run · Check · Guide · Fix” · “https://github.com/Harikeshav-R/Oryn”
- rail: hidden
- claims: C-20, C-25
- vo: Oryn watches, learns, runs, checks, guides and fixes.

## Appendix A — Slides

Use `demo/video/submission/oryn-contest-slides/` as the layout model: 16:9, bone background, ink text, Space Grotesk titles, IBM Plex Mono labels and generous margins. Third-party interfaces are independently built mocks. Cyan denotes execution only. Story figures are illustrative, not measured customer results.

### Slide 1 — Oryn
**On-slide copy:** Oryn · Operational knowledge, verified action, governed improvement. · Harikeshav Rameshkumar · The Ohio State University · IBM AI Builders Challenge, North America · AI for Business
**Visual spec:** Open-ring mark at left, restrained orbit at right; warm hairline above event and team details.
**Speaker notes:** Introduce Oryn as a way to learn a team's work, build controlled agents and check their results.

### Slide 2 — The problem
**On-slide copy:** 420 invoices / week · 9 minutes each · 63 hours of matching
**Visual spec:** Invoice, purchase order and tracker in three connected flat mock windows. Show the equation as one stable line.
**Speaker notes:** These are illustrative numbers for fictional Calder & Vance, not measured customer outcomes. Completed clicks do not prove the right result.

### Slide 3 — Watch and privacy
**On-slide copy:** Watch · Learn · Run · Check · Guide · Fix
**Visual spec:** Priya's observation control, excluded personal apps, masked bank field and pause control; six-stage rail.
**Speaker notes:** Observation is opt-in. Capture, exclusions and masking stay on the employee's device.

### Slide 4 — Architecture and authority
**On-slide copy:** Device → Oryn gateway → People → Apps · AI output is not authority.
**Visual spec:** Four connected nodes; mark capture and privacy controls local, cloud AI through the gateway, human approval before execution, and readback from the system of record.
**Speaker notes:** Explain the separation between cloud inference and business authority. People approve; agent actions remain scoped and authorized.

### Slide 5 — Learn and test
**On-slide copy:** Priya × 2 + Jamal × 1 → reviewed playbook · 28 scenarios: 22 passed + 6 expected safe escalations
**Visual spec:** Three source cards lead to a playbook and simulation result, then Marcus's release gate.
**Speaker notes:** D1 INV-48203, D2 INV-48204 and D3 INV-48207 inform a reviewed process. The agent uses Gmail, NetSuite and Google Sheets; posting requires separate authorization.

### Slide 6 — Run and check
**On-slide copy:** JOB-0118 · 214 invoices · 196 verified · 15 held · 2 escalated · 1 not verified
**Visual spec:** Show INV-48210 detail alongside the 12-window wall; below, show bill-record and payment-schedule evidence.
**Speaker notes:** The mismatch INV-48219 is held; INV-48213 lacks a bill record, remains unverified and is held separately from the 15 mismatch cases. These outcomes are illustrative.

### Slide 7 — Guide and fix
**On-slide copy:** Guide Sofia · Stop safely · Correct → test → approve → resume
**Visual spec:** Sofia's fee guidance beside INC-0051 and REP-0051-1, connected by a human approval gate.
**Speaker notes:** AP-RULE-017 covers the $38.50 handling fee. The later NetSuite field change stops three next-queue invoices without posting. Priya corrects the field mapping; Marcus approves after 28 passes and six expected safe escalations.

### Slide 8 — IBM Bob
**On-slide copy:** IBM Bob · Build check · PR 2 review: no findings · Footage sped up
**Visual spec:** Authorized, redacted crops of the actual recordings; never show the erroneous 28-not-34 remark.
**Speaker notes:** The owner says Bob helped build the prototype. The retained build clip shows Bob checking an already-present implementation with no code change or commit. The review clip reports no findings; that response does not prove correctness. Film 2 additions are not attributed to Bob.

### Slide 9 — Value and next steps
**On-slide copy:** 63 hours matching → about 6 hours review · Every posted bill checked · github.com/Harikeshav-R/Oryn
**Visual spec:** One value card and a clear Oryn mark; keep figures legible and show no customer or traction marks.
**Speaker notes:** Figures describe the fictional example, not measured savings. Next work includes application-specific validation, evidence-backed verification and controlled releases.

## Appendix B — Project-page copy

### Project name and tagline
Oryn — Operational knowledge, verified action, governed improvement.

### Team and challenge
Harikeshav Rameshkumar · The Ohio State University · IBM AI Builders Challenge, North America · AI for Business.

### Problem
Operational knowledge is scattered across inboxes, applications and the experience of the people doing the work. In the fictional Calder & Vance story, the accounts payable team matches 420 invoices a week. At nine minutes each, that represents 63 hours of matching. Those figures illustrate the problem; they are not measured customer results. An automation can finish its clicks without achieving the intended business result.

### AI and technical approach
Oryn watches permitted work, helps people turn examples into a reviewed playbook and a scoped agent, tests the agent, and checks its results against the system of record. Capture, exclusions and masking stay on the employee's device. Cloud AI works through Oryn's managed gateway; its output does not grant business authority. People approve before execution, and consequential actions require their own authorization. The film's independently built application interfaces and fictional company illustrate the product design, not a production deployment.

### Demonstration and impact
Priya and Jamal's examples lead to a reviewed supplier-invoice process. The supervised agent handles the fictional 214-invoice JOB-0118: 196 verified, 15 held for mismatches, two escalated for missing purchase orders and one observed complete but not verified. For the last case, Oryn finds no bill record, holds the case and notifies Priya. The illustrated workflow shifts about 63 hours of weekly matching to about six hours of review; this is an illustrative calculation, not a measured saving. Sofia receives guidance on a covered handling fee. When a later application update moves a field, the agent stops without posting; Priya's correction informs a tested repair, which Marcus approves before work resumes.

### How IBM Bob was used
The owner says IBM Bob helped build the prototype. In the retained build recording, Bob checks an implementation already present; that session makes no code change or commit. In the retained review recording, Bob reviews PR 2 and reports no findings. That response is a recorded result, not proof of correctness. The displayed recordings are sped up. Film 2 additions are not attributed to Bob.

### Next steps and links
Continue application-specific validation, evidence-backed outcome verification and controlled releases. Source repository: https://github.com/Harikeshav-R/Oryn. Attach the new film and slide PDF after they are produced and approved; do not reuse the old video link as the new deliverable.
