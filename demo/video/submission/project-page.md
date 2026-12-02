# Oryn — project-page copy (SUB-02)

**Status: READY for paste.** No `[BOB_*]` slot or placeholder remains in the paste blocks. Two caveats stay open and are listed under "Open items": the slide PDF does not exist yet, and the portal field names and limits are unverified.

Paste only the text under each heading, not the heading notes. Copy is final prose; limits are not applied (see "Field mapping").

---

## Project name

Oryn

## Tagline

Operational knowledge, verified action, governed improvement.

## Team

Harikeshav Rameshkumar, The Ohio State University

## Challenge and track

IBM AI Builders Challenge, North America · AI for Business

## Links

- Demo video (3:02, narrated, Unlisted): https://www.youtube.com/watch?v=OgdZj3pdXt4
- Contest slides (attach as a file): `demo/video/submission/oryn-contest-slides.pdf`
- Source repository: https://github.com/Harikeshav-R/Oryn

---

## Problem

Operational procedures are scattered across inboxes, enterprise applications, spreadsheets, conversations and the experience of the people doing the work. Accounts payable specialists must connect an invoice to its purchase order, interpret the right rule and resolve exceptions; operations leaders need a clear view of what happened. A conventional automation may complete every click while leaving the wrong business result. Small changes in a supplier’s document format can break an otherwise familiar process. Ardent Partners reports an average $9.90 and 11.6 days to process an invoice, and 19.9% requiring manual exception handling. These are industry context, not results attributed to Oryn.

## Challenge

I built Oryn for the IBM AI Builders Challenge, North America, in the AI for Business track. The challenge I chose is making operational knowledge useful without confusing observed behavior with policy or completed clicks with correct outcomes. A workflow needs a human owner, evidence, explicit permissions, representative tests and a way to handle uncertainty. An agent should not gain blanket authority because someone started a job. A financial exception should reach the appropriate approver, and an uncertain external submission should stay held until reconciled. The reference journey follows supplier invoice versus purchase order reconciliation, from employee demonstrations to controlled agent repair.

## AI and technical approach

Oryn organizes a governed loop from permitted observation through workflow discovery, review, publication, agent definition, simulation, authorization, execution and independent outcome verification. Failures create incidents that can lead to human corrections, bounded repair proposals, regression tests and controlled releases. Deterministic capture, exclusions, protected-field masking and private evidence storage stay local. Authorized AI inference uses approved cloud models through an Oryn-managed LiteLLM gateway; v1.0 does not use on-device model inference. Cloud AI assists with discovery, agent definitions, scenario generation, verification and repair proposals. Model output is not authorization to publish a policy, approve a payment or broaden an agent’s scope.

## How IBM Bob was used

I used IBM Bob during development and code review. In a recorded IBM Bob Shell session on November 20, 2026, I gave Bob the project’s build prompt for the job screens and timelines. Bob read the project documents, ran the type check, lint, tests and build, and reported that the implementation was already present; it made no code change and no commit in that session. In the review session, I asked Bob to inspect pull request 2 of Harikeshav-R/Oryn, “BOB-13: numeric and continuity audit fixes”. Its recorded response was no findings, and the resulting action was a no-findings decision with no edit. That response is a recorded result, not a verification of the change. The video shows the actual workspace, review request, response and outcome rather than a reconstructed finding. Bob’s contribution supports my implementation and review; business authorization remains separate.

## Impact

Oryn is designed to help teams preserve useful procedural knowledge, reduce repeated investigation and distinguish verified results from cases that need attention. In the illustrated job, seven cases are Verified Complete, two are Escalated for missing purchase orders, one requires approval and one remains Outcome Unknown. After Daniel approves the consequential variance and the outcome is verified, eight are Verified Complete; the unknown case is still held. These numbers describe the demonstrated job, not a measured customer outcome or savings estimate. The intended benefit is a more accountable operational process: evidence for decisions, visible exceptions and a clear path from correction to reviewed improvement.

## Next steps

My next priorities are deeper application-specific validation, clear evidence-backed outcome verification and the controls needed for safe, limited releases. The v1.0 scope includes employee privacy controls, reviewable playbooks, a simulator, supervised execution, incident handling, version history and auditability. Each supported application and action needs an explicit capability and authorization boundary; unsupported operations must remain unavailable. Future directions include optional on-device inference, which is not part of the v1.0 cloud inference design. I also want to strengthen regression coverage and make the relationship among workflows, rules, agents, incidents and releases easier for an authorized owner to inspect.

---

## Field mapping (unverified)

The project-page form needs a login, so its field names and character limits were not read. The public challenge page (fetched 2026-12-02) says a project page takes: team members, IBM SkillsBuild certificate(s), project overview, 3-minute video demo and presentation slides. It lists no limits.

- If the form has one “project overview” field, paste Problem through Next steps in order, each under its own heading line.
- If the form has separate fields, map by meaning: Problem, Challenge, AI and technical approach, How IBM Bob was used, Impact, Next steps.
- If a field is shorter than its block, shorten that block yourself and keep its figures and attributions. Do not drop the Ardent attribution, the “demonstrated job, not a measured customer outcome” sentence or the privacy boundary.
- Certificates: upload your own SkillsBuild certificate file in the portal. This file does not create or assert one.

## Open items

1. **Slide PDF missing.** `demo/video/submission/oryn-contest-slides.pdf` does not exist as of this writing (only `QA-04-evidence.md` is in `demo/video/submission/`). SUB-01 has not delivered it. Attach it when it does.
2. **Owner wording for `BOB_TASK` not used.** You supplied “Bob helped build the whole thing”. The retained evidence does not establish it (see Evidence notes, Bob). The paste copy states what the evidence shows instead. If you have retained Bob build sessions that show it, add them and change the sentence; do not paste the owner wording without them. The film’s H3 line (“I used IBM Bob to build and review the prototype”) is your recorded wording decision of 2026-11-30 and is unchanged.
3. **Field mapping unverified** (above).
4. **Gartner source line** is not used in this copy.

## Evidence notes

**Slot values used**

| Slot | Value | Source |
|---|---|---|
| `BOB_TASK` | Not used verbatim; evidence-bound description (build prompt run, verification only, no change) | `demo/video/footage/bob-review-notes.md` “What the build clip shows” |
| `BOB_REVIEWED` | PR 2 of Harikeshav-R/Oryn, “BOB-13: numeric and continuity audit fixes” | `bob-review-notes.md`; `demo/video/hackathon/REVIEW.md` §4 |
| `BOB_FINDING` | None. Bob: “no findings across all five areas” | `bob-review-notes.md` |
| `BOB_ACTION` | A no-findings decision; no edit, no test change, no commit | `bob-review-notes.md` |
| `BOB_SESSION_DATE` | November 20, 2026 (owner-supplied) | Owner; matches the recording file times (`bob-code.mov` 20:35, `bob-review.mov` 20:37, 2026-11-20) and the footage commit 001aae6 of 2026-11-20 |

**Bob**

- Both recordings are verification and review, not building. In `bob-code.mov` Bob ran typecheck, lint, tests and build, and found the SC21–SC25 implementation already present. The code was written earlier by a different coding-agent session (`bob-review-notes.md`; `ROADMAP.md` and `docs/video/bob-12-gap-ledger.md` record that the build was not done in Bob).
- No retained Bob session evidence in the repo establishes that the project was “built primarily with IBM Bob”. The copy does not claim it. The challenge page asks for Bob as the primary development tool; if that is true, it needs evidence that is not in the repo.
- Bob’s side remark that `REGRESSION_PASS_RESULTS.length` “is 28 … not 34” is wrong (the repository asserts 34). Several line numbers Bob cites do not exist. The copy therefore never calls the review correct or verified.
- Privacy: the copy names no host, account, IP address or resume id. The recordings keep the macOS short user name in paths; they are not attached to this page.

**Figures**

- Demonstrated job: 11 invoices; 7 Verified Complete, 2 Escalated (missing PO), 1 Approval Required, 1 Outcome Unknown; after Daniel’s approval and separate verification 8/2/0/1. Source: `docs/video/hackathon-video-script.md` “Job table” (INV-48210–INV-48220).
- Ardent Partners, Payables Place, 2026-10-22: $9.90, 11.6 days, 19.9%. Attribution kept in Problem; stated as industry context, not an Oryn result.
- Appendix B text is preserved word for word except the Bob section and typographic apostrophes (’) replacing straight ones.
- No ROI, customers, deployment, awards, certifications, endorsements, “live”, “in production” or “real data” claim appears.

**Links**

- Video: https://www.youtube.com/watch?v=OgdZj3pdXt4, Unlisted, 3:02. Logged-out check 2026-12-02 16:29:07 EST: loaded, player advanced, not muted (`QA-04-evidence.md`). Owner accepted the 2 s over the 3-minute limit.
- Repository: https://github.com/Harikeshav-R/Oryn (PR 2 URL in `bob-review-notes.md`: https://github.com/Harikeshav-R/Oryn/pull/2).
- Slide path: see Open items 1.
