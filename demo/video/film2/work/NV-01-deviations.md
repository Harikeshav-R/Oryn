# NV-01 deviations

**D1 · Verification flash predates verified status.** S-102 requests Outcome Verified during frames 150–179, but F2-PRT-04 and F2-CAP-06 show it starting at frame 180. Decision: preserve the specified genuine frames and omit the absent status. Future agents must not infer verification from this flash.

**D2 · Flash motion.** S-102 specifies scaling, superseded by owner amendment A4. Decision: retain fixed framing; no anchor is specified for these wide flashes. Future agents must not restore zoom.

**D3 · Outgoing transition.** S-201 specifies a hard cut at 16.0; no crossing transition is specified. Decision: hold the definition through the last frame, then cut. Future agents must not introduce an earlier exit.
