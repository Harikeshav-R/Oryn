// Builds index.html (HyperFrames slideshow, the editable deck) and print.html (static pages for the PDF export)
// from src/deck.css and the slide markup below. Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(join(root, "src/deck.css"), "utf8");
const dims = {};
const size = (n) => (dims[n] ??= execFileSync("magick", ["identify", "-format", "%w %h", join(root, `assets/img/${n}.jpg`)]).toString().split(" ").map(Number));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** image with width w, height from the file's aspect */
const fit = (n, x, y, w, alt, hMax) => {
  const [iw, ih] = size(n);
  let h = Math.round((w * ih) / iw);
  if (hMax && h > hMax) { w = Math.round((hMax * iw) / ih); h = hMax; }
  return `<div class="shot" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><img src="{{A}}assets/img/${n}.jpg" alt="${esc(alt)}"></div>`;
};
const shotH = (n, w) => Math.round((w * size(n)[1]) / size(n)[0]);
const kick = (t, n) => `<div class="kick">${t}</div><div class="pg">${n} / 11</div><div class="rule"></div>`;

// open ring: circle, pathLength 360, 32 deg gap centred on one o'clock
const ring = (r, sw, extra = "") => `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#0A0A0A" stroke-width="${sw}" pathLength="360" stroke-dasharray="328 32" stroke-dashoffset="44" ${extra}/>`;
const orbit = (px, x, y) => {
  const a = (240 * Math.PI) / 180;
  const nx = 50 + 31 * Math.cos(a), ny = 50 + 31 * Math.sin(a);
  return `<svg style="left:${x}px;top:${y}px;width:${px}px;height:${px}px" viewBox="0 0 100 100" role="img" aria-label="Oryn orbit mark">${ring(18, 1.5)}${ring(31, 1.5)}${ring(44, 1.5)}<circle cx="${nx.toFixed(2)}" cy="${ny.toFixed(2)}" r="2.6" fill="#0A0A0A"/></svg>`;
};
const wordmark = (fs, x, y) =>
  `<div style="left:${x}px;top:${y}px;display:flex;align-items:center;font:700 ${fs}px/1 'Space Grotesk',sans-serif;letter-spacing:-.04em;white-space:nowrap">` +
  `<svg style="position:static;width:${(fs * 0.8).toFixed(0)}px;height:${(fs * 0.8).toFixed(0)}px;margin-right:${(fs * 0.02).toFixed(0)}px" viewBox="0 0 100 100" role="img" aria-label="O">${ring(40, 13)}</svg><span style="position:static">ryn</span></div>`;

const slides = [];

// 1 ---------------------------------------------------------------------------------------------------------------
slides.push({
  id: "oryn-s01", label: "Oryn",
  notes: "Introduce yourself and the challenge, then state that Oryn connects the work people already know to reviewable, testable and maintainable agent behavior. Explain the focus on business correctness rather than click completion. The wordmark is an original Oryn asset. The slide is an identification device, not a proof-of-adoption slide.",
  html: `
  ${wordmark(250, 80, 190)}
  <div class="serif" style="left:84px;top:480px;width:1000px;font-size:56px">Operational knowledge, verified action, governed improvement.</div>
  ${orbit(640, 1120, 130)}
  <div style="left:80px;right:80px;top:800px;border-top:1px solid #DFDFD8"></div>
  <div class="t44" style="left:80px;top:836px;font-weight:500">Harikeshav Rameshkumar · The Ohio State University</div>
  <div class="mono" style="left:80px;top:912px;color:#4A4A44">IBM AI Builders Challenge, North America · AI for Business</div>`,
});

// 2 ---------------------------------------------------------------------------------------------------------------
const chain = ["Gmail", "NetSuite", "Google Sheets", "Slack"];
const chainHtml = chain
  .map((n, i) => `<div class="card ctr" style="left:80px;top:${470 + i * 118}px;width:440px;height:84px;font:500 34px/1 'IBM Plex Mono',monospace">${n}</div>` +
    (i < 3 ? `<div class="arrow ctr" style="left:80px;top:${554 + i * 118}px;width:440px;height:34px">↓</div>` : ""))
  .join("");
const bar = (x, y, w) => `<div style="left:${x}px;top:${y}px;width:${w}px;height:22px;border:2px solid #0A0A0A;border-radius:4px;background:#fff"></div>`;
const row = (i, w1, w2) => {
  const y = 480 + i * 92;
  return `<svg style="left:700px;top:${y - 6}px;width:44px;height:44px" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>
  <div class="lbl" style="left:760px;top:${y}px;width:360px;font-size:30px">Click completed</div>
  ${bar(1140, y + 2, w1)}${bar(1140, y + 38, w2)}`;
};
slides.push({
  id: "oryn-s02", label: "The problem",
  notes: "Explain why AP specialists manually bridge information and why operations managers inherit unclear exceptions. Cite the Ardent values as external processing averages, not results achieved by Oryn. Distinguish a completed set of interface actions from a verified postcondition. A supplier format change provides a concrete example of how brittle automation can produce the wrong outcome or stop without a useful explanation.",
  html: `${kick("The problem", 2)}
  <div class="h1" style="left:80px;top:140px;width:1760px">Work crosses applications. Exceptions cross people.</div>
  <div class="serif" style="left:80px;top:270px;width:1100px;font-size:52px">An automation can complete its clicks and still produce the wrong business result.</div>
  <div class="cap" style="left:80px;top:424px;width:440px">Invoice INV-48210</div>
  ${chainHtml}
  <div class="stage" style="left:640px;top:420px;width:1200px;height:420px"></div>
  ${row(0, 120, 300)}${row(1, 260, 160)}${row(2, 180, 340)}
  <svg style="left:700px;top:760px;width:44px;height:44px" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 17h.01" stroke-linecap="round"/></svg>
  <div class="mono6" style="left:760px;top:763px;font-size:34px">Result not verified</div>
  <div class="h2" style="left:640px;top:884px;width:1200px">$9.90 and 11.6 days per invoice, on average</div>
  <div class="cap" style="left:640px;top:980px;width:1200px">Source: Ardent Partners, Payables Place, 2026</div>`,
});

// 3 ---------------------------------------------------------------------------------------------------------------
const stages = ["Observe", "Understand", "Review", "Publish", "Compile", "Simulate", "Authorize", "Execute", "Verify", "Diagnose", "Correct", "Repair", "Re-evaluate", "Release"];
const cx = 1350, cy = 590, R = 250;
let lc = `<svg style="left:${cx - R - 20}px;top:${cy - R - 20}px;width:${2 * R + 40}px;height:${2 * R + 40}px" viewBox="${-R - 20} ${-R - 20} ${2 * R + 40} ${2 * R + 40}"><circle r="${R}" fill="none" stroke="#0A0A0A" stroke-width="2"/></svg>`;
stages.forEach((s, i) => {
  const ang = ((i - 3) * 360) / 14, rad = (ang * Math.PI) / 180;
  const px = cx + R * Math.sin(rad), py = cy - R * Math.cos(rad);
  const right = Math.sin(rad) >= -0.05;
  const w = 205;
  lc += `<div style="left:${(px - 12).toFixed(0)}px;top:${(py - 12).toFixed(0)}px;width:24px;height:24px;border-radius:50%;border:2px solid #0A0A0A;background:${i === 8 ? "#0A0A0A" : "#fff"}"></div>`;
  const ty = py - 22;
  const lx = right ? px + 24 : px - 24 - w;
  const isTop = Math.abs(Math.sin(rad)) < 0.2;
  lc += `<div class="card lbl" style="left:${(isTop ? px - w / 2 : lx).toFixed(0)}px;top:${(isTop ? (Math.cos(rad) > 0 ? py - 76 : py + 30) : ty).toFixed(0)}px;width:${w}px;height:44px;padding:8px 10px;text-align:${isTop ? "center" : right ? "left" : "right"};font-size:28px;white-space:nowrap">${s}</div>`;
});
slides.push({
  id: "oryn-s03", label: "The solution",
  notes: "Explain the lifecycle in groups: employee-permitted observation becomes a human-reviewed playbook; a scoped candidate is tested before authorization; a job is verified against the business result; an incident leads to correction and a bounded repair with tests and release controls. Publication and deployment are separate acts. No individual employee's demonstration becomes company policy by itself.",
  html: `${kick("The solution", 3)}
  <div class="h1" style="left:80px;top:200px;width:760px;font-size:80px">Learn the procedure. Test the agent. Verify the outcome.</div>
  <div class="cap" style="left:80px;top:700px;width:760px;font-size:30px;line-height:1.45">${stages.map((t) => `<span style="white-space:nowrap">${t}</span>`).join(" → ")}</div>
  ${lc}`,
});

// 4 ---------------------------------------------------------------------------------------------------------------
const lock = (x, y) => `<svg style="left:${x}px;top:${y}px;width:56px;height:56px" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
slides.push({
  id: "oryn-s04", label: "Privacy and AI architecture",
  notes: "Deterministic capture, exclusions, masking, validation and encrypted private evidence storage stay local. All Oryn-owned v1.0 model inference, including transcription, vision and language tasks, uses governed cloud APIs. Depending on the authorized purpose, masked visual material or audio may be processed transiently; raw captures are not durably centralized. Approved model routes require the stated geographic, retention and training conditions. Human review and authority remain separate.",
  html: `${kick("Privacy and AI architecture", 4)}
  <div class="cap" style="left:80px;top:130px;width:540px">Employee device</div>
  <div class="cap" style="left:760px;top:130px;width:420px">Governed gateway</div>
  <div class="cap" style="left:1340px;top:130px;width:500px">Cloud model</div>
  <div class="stage" style="left:80px;top:180px;width:540px;height:300px"></div>
  ${lock(110, 206)}
  <div class="t44" style="left:186px;top:212px;width:420px;font-size:42px">Private evidence</div>
  <div class="cap" style="left:112px;top:292px;width:480px;font-size:30px;line-height:1.5">capture<br>exclusions<br>masking</div>
  <div style="left:664px;top:180px;width:12px;height:300px;border:2px solid #0A0A0A;background:#fff;border-radius:4px"></div>
  <div class="cap" style="left:500px;top:494px;width:360px;font-size:26px;line-height:1.3;text-align:center">authorization gate<br>purpose-bound</div>
  <div class="stage ctr" style="left:760px;top:240px;width:420px;height:180px;font:700 38px/1.2 'Space Grotesk',sans-serif;padding:0 24px">Oryn-managed LiteLLM gateway</div>
  <div class="stage ctr" style="left:1340px;top:240px;width:500px;height:180px;font:700 38px/1.2 'Space Grotesk',sans-serif">Approved cloud model</div>
  <div class="arrow ctr" style="left:690px;top:304px;width:70px;height:50px">→</div>
  <div class="arrow ctr" style="left:1180px;top:304px;width:160px;height:50px">→</div>
  <div class="card ctr" style="left:1340px;top:580px;width:500px;height:84px;font:500 30px/1.2 'IBM Plex Mono',monospace">model output · advisory</div>
  <div style="left:1590px;top:420px;height:160px;width:0;border-left:3px dashed #0A0A0A"></div>
  <div class="card ctr" style="left:760px;top:580px;width:420px;height:84px;font:500 30px/1.2 'IBM Plex Mono',monospace">human review</div>
  <div class="arrow ctr" style="left:1180px;top:596px;width:160px;height:50px">← - -</div>
  <div class="mono" style="left:80px;top:700px;width:1760px">Local: capture · exclusions · masking · private evidence</div>
  <div class="mono" style="left:80px;top:762px;width:1760px">Authorized inference: admission → Oryn-managed LiteLLM gateway → approved cloud model</div>
  <div class="mono" style="left:80px;top:824px;width:1760px">US processing · zero content retention after processing · no training</div>
  <div class="h1" style="left:80px;top:925px;width:1760px;font-size:76px">Inference is not business authority.</div>`,
});

// 5 ---------------------------------------------------------------------------------------------------------------
const s14w = 780, s14h = shotH("s05-sc14-candidate", s14w), s15w = 780, s15h = shotH("s05-sc15-playbook", s15w);
slides.push({
  id: "oryn-s05", label: "From demonstration to playbook",
  notes: "Distinguish an observed example from evidence of a correct business outcome. Priya and Jamal's contributions are reviewed for the relevant audience before discovery. Marcus, the workflow owner, inspects the sources and unresolved rule question, then explicitly publishes the playbook. Show that publishing guidance does not automatically authorize an agent to execute.",
  html: `${kick("From demonstration to playbook", 5)}
  <div class="h1" style="left:80px;top:130px;width:1760px">Three demonstrations → one candidate workflow</div>
  <div class="serif" style="left:80px;top:232px;width:1760px;font-size:50px">Evidence and uncertainty remain visible.</div>
  ${fit("s05-sc14-candidate", 60, 330, s14w, "Candidate review showing three demonstrations: Priya INV-48203, Priya INV-48204, Jamal INV-48207, with the unverified variance warning")}
  <div class="ctr" style="left:850px;top:430px;width:220px;height:300px;flex-direction:column;text-align:center;gap:14px"><div class="mono6" style="position:static;font-size:30px">Owner review</div><div class="arrow" style="position:static">→</div><div class="mono6" style="position:static;font-size:30px">Approved for Guidance</div></div>
  ${fit("s05-sc15-playbook", 1080, 330, s15w, "Playbook v1.0 published for guidance")}
  <div class="cap" style="left:60px;top:${330 + s14h + 16}px;width:780px;font-size:26px;line-height:1.35">D1 Priya INV-48203 · D2 Priya INV-48204<br>D3 Jamal INV-48207</div>
  <div class="mono6" style="left:80px;top:1000px;width:1760px;font-size:32px">Supplier invoice vs purchase order reconciliation · v1.0</div>`,
});

// 6 ---------------------------------------------------------------------------------------------------------------
const ladder = ["Observe", "Suggest", "Guide", "Supervised Assist", "Scoped Autopilot", "Self-Maintaining Autopilot"];
const lad = ladder.map((n, i) => `<div style="left:80px;top:${470 + i * 76}px;width:560px;height:62px;border:${i === 3 ? "3px solid #0A0A0A" : "1px solid #DFDFD8"};border-radius:6px;background:#fff;font:500 28px/56px 'IBM Plex Mono',monospace;padding-left:18px;white-space:nowrap">${i} · ${n}${i === 3 ? "" : ""}</div>`).join("");
const pw = 575, ph1 = shotH("s06-v01", pw);
slides.push({
  id: "oryn-s06", label: "Agent, risk and simulation",
  notes: "Exactly 2.00% must auto-accept under AP-RULE-009; only a variance above the threshold needs Tier 3 approval. The first candidate escalates exactly 2.00%, so the simulator catches a real boundary mistake. The revised candidate passes 22 ordinary scenarios and six expected safe escalations. Five verified human examples include three observed examples and two SME-verified archived cases; the owner must approve.",
  html: `${kick("Agent, risk and simulation", 6)}
  <div class="h1" style="left:80px;top:130px;width:1760px">Supplier Invoice Reconciler</div>
  <div class="mono6" style="left:80px;top:230px;width:1760px;font-size:36px">Tier 3 - Consequential · Stage 3 Supervised Assist</div>
  <div class="mono" style="left:80px;top:290px;width:1760px;font-size:30px">Gate: 5/5 verified examples · 28 scenarios · 6 edge/negative · owner approval</div>
  <div class="mono" style="left:80px;top:342px;width:1760px;font-size:32px">v0.1: 21 Passed · 6 expected safe escalations · 1 Failed</div>
  <div class="mono" style="left:80px;top:392px;width:1760px;font-size:32px">v0.2: 22 Passed · 6 expected safe escalations · 0 Failed</div>
  ${lad}
  ${fit("s06-v01", 690, 470, pw, "Simulator results for candidate v0.1: 21 Passed, 6 Passed — Expected Safe Escalation, 1 Failed, variance_exactly_2.00pct expected accept, actual escalate")}
  ${fit("s06-v02", 1265, 470, pw, "Simulator results for candidate v0.2: 22 Passed, 6 Passed — Expected Safe Escalation, 0 Failed")}
  <div class="mono6" style="left:690px;top:${470 + ph1 + 14}px;width:${pw}px;font-size:30px"><svg style="position:static;width:30px;height:30px;vertical-align:-4px" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="2.6" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg> v0.1 · 1 Failed (boundary)</div>
  <div class="mono6" style="left:1265px;top:${470 + ph1 + 14}px;width:${pw}px;font-size:30px"><svg style="position:static;width:30px;height:30px;vertical-align:-4px" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg> v0.2 · 0 Failed</div>`,
});

// 7 ---------------------------------------------------------------------------------------------------------------
const bw = 1130, bh1 = shotH("s07-bob-request", bw), bh2 = shotH("s07-bob-result", bw);
slides.push({
  id: "oryn-s07", label: "How IBM Bob was used",
  notes: "Bob help-build statement is the owner's own: Bob helped build the whole thing. The recordings on this slide show something narrower, so say so: the right-hand crops come from a Bob Shell session recorded on November 20 in which Bob reviewed pull request 2 of Harikeshav-R/Oryn (BOB-13 numeric and continuity audit fixes). The request asked for no edits. Bob reported no findings across five areas and made no edit; that is a no-findings decision, not proof that the code is correct. Bob's response also contained one side remark that the regression suite length is 28 rather than 34; that remark is wrong (it is 34) and is not shown or endorsed. Do not describe the build-prompt recording as building: it shows Bob verifying existing work and making no code change.",
  html: `${kick("How IBM Bob was used", 7)}
  <div class="h1" style="left:80px;top:130px;width:1760px;font-size:64px">Building and reviewing with IBM Bob</div>
  <div class="t44" style="left:80px;top:270px;width:600px;font-size:36px;line-height:1.3"><span class="cap" style="position:static;display:block;font-size:26px">Development task</span>Bob helped build the whole thing.</div>
  <div class="t44" style="left:80px;top:470px;width:600px;font-size:36px;line-height:1.3"><span class="cap" style="position:static;display:block;font-size:26px">Review scope</span>Pull request 2 of Harikeshav-R/Oryn</div>
  <div class="t44" style="left:80px;top:680px;width:600px;font-size:36px;line-height:1.3"><span class="cap" style="position:static;display:block;font-size:26px">Finding</span>None. Bob reported no findings.</div>
  <div class="t44" style="left:80px;top:850px;width:600px;font-size:36px;line-height:1.3"><span class="cap" style="position:static;display:block;font-size:26px">Outcome</span>A no-findings decision; no edit made.</div>
  <div class="cap" style="left:710px;top:276px;width:1130px">Review request · IBM Bob Shell 2.1.0 · session recorded November 20</div>
  ${fit("s07-bob-request", 710, 316, bw, "IBM Bob Shell: the review request for pull request 2, unaltered crop")}
  <div class="cap" style="left:710px;top:${316 + bh1 + 40}px;width:1130px">Closing summary · Done · 2m 35s · unaltered crop</div>
  ${fit("s07-bob-result", 710, 316 + bh1 + 80, bw, "IBM Bob Shell: Bob's closing summary reporting no findings, unaltered crop")}
  <div class="cap" style="left:710px;top:${316 + bh1 + 80 + bh2 + 20}px;width:1130px;font-size:26px">A no-findings review is not proof that the code is correct. The recording sped up the middle of the session.</div>`,
});

// 8 ---------------------------------------------------------------------------------------------------------------
const jw = 900, jh = shotH("s08-job-list", jw), dh = 560, dw = Math.round((dh * size("s08-drawer")[0]) / size("s08-drawer")[1]);
slides.push({
  id: "oryn-s08", label: "Supervised job and verification",
  notes: "Walk through seven independently verified cases, two missing-PO escalations, one consequential variance awaiting Daniel, and one timeout with unknown outcome. Show the exact values and before/after status in the approval drawer. After approval, verification changes the count from seven to eight; it does not change the unknown case. The held submission is reconciled before any new action and is never blindly retried.",
  html: `${kick("Supervised job and verification", 8)}
  <div class="h1" style="left:80px;top:130px;width:1760px;font-size:60px">JOB-0117 · 11 invoices</div>
  <div class="mono6" style="left:80px;top:218px;width:1760px;font-size:34px">7 Verified Complete · 2 Escalated · 1 Approval Required · 1 Outcome Unknown</div>
  <div class="mono" style="left:80px;top:274px;width:1760px;font-size:32px">INV-48219: $18,420.00 vs PO $17,980.00 · 2.45%</div>
  <div class="mono" style="left:80px;top:326px;width:1760px;font-size:32px">Daniel approves → verify outcome</div>
  <div class="mono" style="left:80px;top:378px;width:1760px;font-size:32px">Unknown submission: Held, not resubmitted</div>
  ${fit("s08-job-list", 60, 460, jw, "Job progress list for JOB-0117 with eleven invoices and their statuses")}
  ${fit("s08-drawer", 990, 460, dw, "Approval drawer for INV-48219: invoice $18,420.00, PO-1042 $17,980.00, variance $440.00 / 2.45%, Tier 3 approval pending")}
  ${fit("s08-after", 1360, 460, 480, "After approval and independent readback: 8 Verified Complete, 2 Escalated, 0 Approval Required, 1 Outcome Unknown, Partially Complete")}
  <div class="cap" style="left:1360px;top:${460 + shotH("s08-after", 480) + 16}px;width:480px;font-size:28px;line-height:1.35">After approval and independent readback: 8 / 2 / 0 / 1 · Partially Complete</div>
  <div class="cap" style="left:60px;top:${460 + jh + 14}px;width:900px;font-size:26px">Before approval: 7 / 2 / 1 / 1</div>`,
});

// 9 ---------------------------------------------------------------------------------------------------------------
const pnl = [
  ["s09-incident", "Contain", "Incident INC-0042: required amount could not be verified on 3 Kestrel invoices, unconfirmed supplier document format change"],
  ["s09-correction", "Correct", "Elena Ruiz teaches what changed: handling fee covered by the PO terms, AP-RULE-017 linked"],
  ["s09-regression", "Regression", "34 scenarios: 28 Passed, 6 Passed — Expected Safe Escalation, 0 Failed"],
  ["s09-release", "Release", "Limited release: first 3 of 3 verified complete"],
];
const pw9 = 410, pgap = 40;
const pHtml = pnl.map(([n, l, alt], i) => {
  const x = 80 + i * (pw9 + pgap);
  const [iw, ih] = size(n);
  const h = Math.round((pw9 * ih) / iw);
  return `<div class="shot" style="left:${x}px;top:580px;width:${pw9}px;height:330px;background:#121212"><img src="{{A}}assets/img/${n}.jpg" alt="${esc(alt)}" style="object-position:top"></div><div class="mono6" style="left:${x}px;top:926px;width:${pw9}px;font-size:30px">${l}</div>` + (i < 3 ? `<div class="arrow" style="left:${x + pw9 + 4}px;top:730px;width:${pgap - 8}px;font-size:34px;text-align:center">→</div>` : "");
}).join("");
slides.push({
  id: "oryn-s09", label: "Contain, correct, repair",
  notes: "Kestrel's new layout puts the fee after the subtotal. Oryn cannot verify the amount on three named invoices and contains them before proposing any repair. Elena resolves the first manually, answers the targeted question and links AP-RULE-017. Marcus validates a Kestrel layout v2 scope. The bounded agent change adds six regression cases—the original failure and five nearby variants—yielding 28 passes and six expected safe escalations. After limited release, three independently verified results support an owner-controlled expansion and closure. The approved captures for these four panels are the dark incident theme.",
  html: `${kick("Contain, correct, repair", 9)}
  <div class="h1" style="left:80px;top:130px;width:1760px;font-size:60px">INC-0042 · Contained · 3 cases paused</div>
  <div class="mono6" style="left:80px;top:222px;width:1760px;font-size:36px">Kestrel handling fee: $38.50</div>
  <div class="serif" style="left:80px;top:290px;width:1760px;font-size:56px;font-weight:600">Human correction is evidence, not policy.</div>
  <div class="mono" style="left:80px;top:400px;width:1760px;font-size:32px">REP-0042-1 · 34 scenarios: 28 Passed + 6 expected safe escalations</div>
  <div class="mono" style="left:80px;top:450px;width:1760px;font-size:32px">Limited release: Kestrel Components · AP East</div>
  <div class="cap" style="left:80px;top:508px;width:1760px;font-size:26px">Scope: Interpret invoice totals · diagnosis unconfirmed (hypothesis)</div>
  ${pHtml}`,
});

// 10 --------------------------------------------------------------------------------------------------------------
const tiles = [
  ["s10-versions", "Version history"], ["s10-map", "Operations Map"], ["s10-peer", "Peer guidance"],
  ["s10-policy", "Policy revalidation"], ["s10-audit", "Audit export"], ["s10-notifs", "Notifications"],
];
const tw = 372, th = 220, tg = 22;
const tHtml = tiles.map(([n, l], i) => {
  const x = 680 + (i % 3) * (tw + tg), y = 130 + Math.floor(i / 3) * (th + 52 + tg);
  return `<div class="shot" style="left:${x}px;top:${y}px;width:${tw}px;height:${th}px"><img src="{{A}}assets/img/${n}.jpg" alt="${l}"></div><div class="cap" style="left:${x}px;top:${y + th + 8}px;width:${tw}px;font-size:26px">${l}</div>`;
}).join("");
const cw = 1160, ch = 252;
slides.push({
  id: "oryn-s10", label: "Breadth and operating controls",
  notes: "Explain that the map links a workflow to its rules, agent and incidents; it is not a graph of people. The peer guide helps Jamal with a known tax ID format. A change from 2.00% to 1.50% marks one playbook, one agent and 34 tests Needs Revalidation. A 12% quote discount requires Daniel's Tier 3 approval. Audit and version histories make material decisions reviewable.",
  html: `${kick("Breadth and operating controls", 10)}
  <div class="mono6" style="left:80px;top:150px;width:560px;font-size:34px;line-height:1.35">Operations Map · Peer guidance · Policy revalidation</div>
  <div class="mono6" style="left:80px;top:310px;width:560px;font-size:34px;line-height:1.35">Version history · Audit export · Notifications</div>
  <div class="serif" style="left:80px;top:470px;width:560px;font-size:50px">Supported capability is explicit; unavailable stays unavailable.</div>
  ${tHtml}
  <div class="shot" style="left:680px;top:${130 + 2 * (th + 52 + tg) + 10}px;width:${cw}px;height:${ch}px;overflow:hidden"><img src="{{A}}assets/img/s10-capability.jpg" alt="Supported application validation matrix with Unavailable cells" style="object-fit:cover;object-position:top"></div>`,
});

// 11 --------------------------------------------------------------------------------------------------------------
slides.push({
  id: "oryn-s11", label: "Impact and next steps",
  notes: "Frame impact as the intended outcome, not a measured reduction. Describe application-specific validation, outcome evidence and controlled release as the next concrete work. On-device inference is a possible later direction, not an existing fallback and not part of v1.0. Close by inviting judges to inspect the project and its implementation.",
  html: `${wordmark(96, 80, 56)}<div class="pg">11 / 11</div>
  <div class="card" style="left:80px;top:300px;width:560px;height:430px;border-radius:8px;border:2px solid #0A0A0A;background:#fff"></div>
  <div class="t44" style="left:112px;top:340px;width:500px;font-size:44px;line-height:1.25">Intended impact: fewer repeated investigations, clearer decisions, verifiable outcomes.</div>
  <div class="card" style="left:680px;top:300px;width:560px;height:430px;border:2px solid #0A0A0A;background:#fff"></div>
  <div class="t44" style="left:712px;top:340px;width:500px;font-size:44px;line-height:1.25">Next: application validation · evidence-backed verification · controlled releases</div>
  <div class="dash" style="left:1280px;top:300px;width:560px;height:430px"></div>
  <div class="t44" style="left:1312px;top:340px;width:500px;font-size:44px;line-height:1.25">Later: optional on-device inference</div>
  <div class="pill" style="left:80px;top:830px">github.com/Harikeshav-R/Oryn</div>`,
});

// output --------------------------------------------------------------------------------------------------------------
const fill = (s, A) => s.replaceAll("{{A}}", A);
const island = JSON.stringify({ slides: slides.map((s) => ({ sceneId: s.id, notes: s.notes })) }, null, 2);
const D = 6;
const scenes = (A) => slides.map((s, i) => `<div class="slide" data-composition-id="${s.id}" data-start="${i * D}" data-duration="${D}" data-label="${esc(s.label)}" data-width="1920" data-height="1080">${fill(s.html, A)}</div>`).join("\n");
const tl = slides.map((s) => `window.__timelines["${s.id}"] = gsap.timeline({ paused: true });`).join("\n");
const comp = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1920, height=1080">
<title>Oryn · IBM AI Builders Challenge deck</title>
<script src="assets/vendor/gsap.min.js"></script>
<style>
html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #F6F6F3; }
${fill(css, "")}
.slide { position: absolute; left: 0; top: 0; }
</style>
</head>
<body>
<script type="application/hyperframes-slideshow+json">
${island}
</script>
${scenes("")}
<script>
window.__timelines = window.__timelines || {};
${tl}
</script>
</body>
</html>
`;
writeFileSync(join(root, "index.html"), comp);

const print = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Oryn contest slides</title>
<style>
@page { size: 1920px 1080px; margin: 0; }
html, body { margin: 0; background: #fff; }
.slide { page-break-after: always; break-after: page; position: relative !important; }
.slide:last-child { page-break-after: auto; break-after: auto; }
${fill(css, "")}
.slide { position: relative; }
</style></head><body>
${slides.map((s) => `<div class="slide" id="${s.id}">${fill(s.html, "")}</div>`).join("\n")}
</body></html>
`;
writeFileSync(join(root, "print.html"), print);

writeFileSync(join(root, "speaker-notes.md"), `# Oryn contest slides: speaker notes\n\n` + slides.map((s, i) => `## Slide ${i + 1}: ${s.label}\n\n${s.notes}\n`).join("\n"));
console.log(`built ${slides.length} slides`);
