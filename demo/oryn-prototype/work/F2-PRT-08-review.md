# F2-PRT-08 independent review (read-only reviewer, working-tree diff)

Verdict: correct. No blocker, major, minor or nit found in the patch by source review; the reviewer ran no tests.

- N9's 11th overlay (caret off, f629, seq 100) shares its frame with no anchor visibility event; `validateTimeline` rejects duplicate `(frame, seq)` pairs (`src/film/timeline.ts:239`) but has no count limit. The cap of 10 is a conservative collision guard, not a contract the validator enforces.
- Storyboard motion windows converted to clip-local frames and compared with the PRT hand-off windows for all nine clips (all agree after the S-506 correction f690 → f675): N2 f15–45, f120–150, f255–285; N3 f15–45, f120–150, f240–270, f360–420; N5 f30–60, f150–180, f255–285, f360–390, f480–525, f675–705; N6 detail f15–45, f90–120, f180–210, f270–300, f360–390, f450–465, f540–570; wall f90–210, f210–270, f345–375, f480–510; N7 f0–60, f120–210, f240–270, f360–405, f420–525 (PRT-04's owner-approved tally highlight start f435); N8 f0–60, f150–180, f285–315; N9 f0–75, f150–180, f210–240, f300–330, f390–540, f540–570, f600–630; N11 f0–180.
