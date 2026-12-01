#!/usr/bin/env python3
"""VO-05: writes work/VO-05-hackathon-conform.txt from work/VO-05-entry-deltas.json (python3 work/VO-05-measure.py),
the VO-03 word times and the before/after `timeline --json` host rows (work/VO-05-host-rows-before.json, work/VO-05-host-rows-after.json)."""
import json

D = json.load(open("work/VO-05-entry-deltas.json"))
W = json.load(open("assets/transcripts/hackathon.json"))
HOSTS = [("hk-h1-intro", 0, 26), ("hk-h2-problem", 26, 52), ("hk-h3a-lifecycle", 52, 62), ("hk-h3b-ai", 62, 73), ("hk-h3c-bob", 73, 82),
         ("hk-h4a-enroll", 82, 88), ("hk-h4b-observe", 88, 95), ("hk-h4c-playbook", 95, 102), ("hk-h4d-agent", 102, 109),
         ("hk-h4e-simulate", 109, 117), ("hk-h4f0-agent-run", 117, 122), ("hk-h4f-job", 122, 133), ("hk-h4g-heal", 133, 147),
         ("hk-h4h-breadth", 147, 159), ("hk-h5-close", 159, 182)]
HANDOFF = {26: "zoom-through 25.4-26.0 inside hk-h1-intro", 52: "zoom 51.7-52.0 inside hk-h2-problem", 82: "Bob zoom 81.0-81.6 + still to 82.0 inside hk-h3c-bob",
           102: "playbook zoom 101.4-102.0 inside hk-h4c-playbook", 133: "frame-exact handoff 132.967=133.0 inside hk-h4f-job"}

def rows(path):
    j = json.load(open(path))
    out = []
    def walk(o):
        if isinstance(o, dict):
            if o.get("id", "").startswith("hk-h") and o.get("file") == "index.html" and o.get("kind") == "div":
                out.append((o["id"], o["absStart"], o["absEnd"]))
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(j)
    return sorted(set(out), key=lambda r: r[1])

before = rows("work/VO-05-host-rows-before.json")
after = rows("work/VO-05-host-rows-after.json")

first = {}
last = {}
for w in W:
    first.setdefault(w["entry"], w)
    last[w["entry"]] = w
host_entries = {}
for h, a, b in HOSTS:
    host_entries[h] = [d for d in D if d["host"] == h]

L = []
L.append("VO-05 hackathon conform (2026-12-01). Film clock, 30 fps, 182.000 s = 5460 frames. Source: VO-03 word times (assets/transcripts/hackathon.json), script entries, timeline --json.")
L.append("")
L.append("RESULT: no host edit (the 15 hosts and every root clip keep their data-start / data-duration). One scene-internal retime, owner-approved after the first report: hk-h1-intro H-007 earlier by 1.0 s (work/build-hk01.mjs, no timeline command can reach it). No receipt exists for it (builder edit, not a `timeline` verb); git history and work/VO-05-h1-qa.json are the record. Six --plan receipts in work/VO-05-hackathon-receipts/ show the host edits that were rejected.")
L.append("H-007 (hk-h1-intro, scene-local = film): orbit-to-O morph 12.0-12.6 -> 11.0-11.6; wordmark letters 12.2 -> 11.2 (30 fps frames 366 -> 336); challenge credit fade 12.2-12.6 -> 11.6-12.0 (frame 366 -> 348). Nothing else in the scene moved; the 10.0 cut, the first-frame fix, the zoom-through 17.6-18.0, H-010 (18.0-18.7) and H-011 (20.0) are as before. No SFX or music cue sits on the moved beats (AUD-01 cue sheet: H-007 has none), so the stems are byte-identical (sha256 unchanged).")
L.append("")
L.append("== 1. Timeline before / after (scene hosts, lane 1) ==")
L.append("ref | before start-end | after start-end | delta")
for (i, s, e), (_, s2, e2) in zip(before, after):
    L.append(f"#{i} | {s:g}-{e:g} | {s2:g}-{e2:g} | {s2 - s:+.3f}/{e2 - e:+.3f}")
L.append("hk-captions 0-182, hk-vo 0-182, hk-music 0-182, hk-sfx 0-182: unchanged. Root data-duration 182.")
L.append("")
L.append("== 2. Speech against the host cuts (a cut is aligned when it falls between the last word of the outgoing scene and the first word of the incoming one) ==")
L.append("cut | last word out (end) | first word in (start) | cut inside the gap | speech starts before the cut | handoff in the outgoing slot")
for k in range(1, len(HOSTS)):
    h0, _, b = HOSTS[k - 1]
    h1 = HOSTS[k][0]
    e0 = [d for d in D if d["host"] == h0]
    e1 = [d for d in D if d["host"] == h1]
    lo = last[e0[-1]["entry"]]["end"] if e0 else None
    fi = first[e1[0]["entry"]]["start"] if e1 else None
    lead = (b - fi) if fi is not None else None
    ok = lo is not None and fi is not None and lo - 0.05 <= b <= fi + 0.05
    L.append(f"{b:>5g} {h0} -> {h1} | {lo if lo is None else format(lo, '.2f')} | {fi if fi is None else format(fi, '.2f')} | {'yes' if ok else 'no'} | "
             f"{'' if lead is None else format(lead, '+.2f')} | {HANDOFF.get(b, 'hard cut, no handoff')}")
L.append("")
L.append("== 3. Speech against the 1 s entry slots, per scene (lead = slot start - first word start; positive = speech earlier than the picture entry) ==")
L.append("scene | entries voiced | lead <= 0.35 | lead 0.35-0.70 | lead > 0.70 | lag > 0.35 | largest lead (entry)")
for h, a, b in HOSTS:
    es = host_entries[h]
    if not es:
        continue
    n = len(es)
    a1 = sum(1 for e in es if -0.35 <= e["lead"] <= 0.35)
    a2 = sum(1 for e in es if 0.35 < e["lead"] <= 0.70)
    a3 = sum(1 for e in es if e["lead"] > 0.70)
    a4 = sum(1 for e in es if e["lead"] < -0.35)
    m = max(es, key=lambda e: e["lead"])
    L.append(f"{h} | {n} | {a1} | {a2} | {a3} | {a4} | {m['lead']:+.2f} ({m['entry']})")
L.append("The 1 s grid assumes 144.7 wpm for the whole film; the narration runs faster inside each scene and its pauses sit between scenes, so the lead grows inside a scene (about 0.3 s at the first entry, 0.9-1.3 s at the last) and resets at the next scene. Entries listed in work/VO-05-entry-deltas.json; the ones with lead >= 0.5 s or lag >= 0.3 s print from `python3 work/VO-05-measure.py`.")
L.append("")
L.append("== 4. Why no host edit is safe (each point checked against files and plans, not assumed) ==")
L.append("a) Five cuts carry a handoff that lives inside the outgoing slot and lands frame-exact on the cut (26, 52, 82, 102, 133; HK-assemble notes, HK-polish D7). Trimming the outgoing host removes the end of that zoom or wipe and leaves a visible jump; they can only move together with the whole outgoing scene.")
L.append("b) Every product-clip scene is a fixed-length capture that fills its slot exactly (timeline rows: hk-h4a-enroll-clip 82-88 ... hk-h4h-breadth-clip 147-156, matrix 156-158, summary 158-159). A host that starts earlier and keeps its end grows, and the clip ends before its slot (blank frames); a host that starts earlier and ends earlier pushes the same shift onto the next cut, and so on to the end of the film. Plan 02 and plan 04: `timeline move` is refused with 'would overlap' unless the neighbour trims first, and a trimmed tail is lost content (plan 01, 03, 05 are legal trims).")
L.append("c) The film cannot absorb a block shift. 159.0 (H5) and 26.0 (H2) are aligned within 0.07 s and their neighbours are handoff-locked; the take at 170-175 s and its transcript/captions are fixed to the stem; root duration stays 182.")
L.append("d) Moving a host moves its whole internal timeline, but hk-sfx and hk-music are separate picture-timed stems built by AUD-01 (recorded press clicks, ring-close, per-character URL ticks) and music moods land on bar lines. A 0.2-0.6 s shift leaves them late against their cause and the hard cuts off the 0.5 s grid. VO-05 asks to keep them causal; that needs the AUD-01 cue ledger re-timed, which is AUD-03's step.")
L.append("e) The slips that matter are inside scenes (entry beats of scene builders and recorded UI), which `timeline` cannot reach: the clips there are one video per scene and the beats are GSAP tweens in the scene files (not edited: owned by their HK steps).")
L.append("")
L.append("== 5. Differences by film time, classified ==")
L.append("SAFE (no action): cuts inside the speech gap or within 0.07 s: 26.0, 133.0, 159.0 (all three also carry a frame-exact handoff or are aligned); 73.0 lags the speech by 0.20 s (picture leads: 'authority.' ends 73.20).")
L.append("HOLD/TRIM possible in principle but blocked by section 4: 62.0 (lead 0.37), 88.0 (0.38), 95.0 (0.45), 109.0 (0.31), 117.0 (0.21), 122.0 (0.21), 147.0 (0.63).")
L.append("HANDOFF-LOCKED: 52.0 (0.69), 82.0 (0.33), 102.0 (0.46).")
L.append("DONE: H1 H-007 (was +1.00 at 12.0; the wordmark now appears at 11.0-11.6, 0.6 s after 'Oryn' is spoken at 10.37, with the credit at 11.6 as 'AI Builders' is spoken).")
L.append("CHECKED, KEPT: H1 H-008 (+0.68 measures from 'North America'; the picture event 'AI for Business' at 14.0-14.5 is 0.5 s before its word 'AI' at 14.53), H-010 (+0.77: an earlier converge needs the zoom-through earlier, which cuts the five chip names to 0.73-0.87 s, below the 0.9 s floor of the 3-word ones), H-011 (+0.88: 'Governed agent' is in place only from 19.17, so H-011 can move to 19.8 at best: 0.2 s gained, not worth a score rebuild).")
L.append("PICKUP (scene builder, internal retime or accept): H3c H-052/H-053 (+0.71/+1.07; Bob recording is fixed footage); H4b H-065-H-067 (+0.77 to +1.03); H4d H-078/H-079 (+1.11/+1.31); H4g H-113-H-116 (+0.57 to +0.97); H4h H-118-H-125 (+0.54 to +0.94); H5 H-134 (+0.68); H1 H-010/H-011 as above. Recorded UI captures cannot move; narration there is earlier than the click it describes by up to 1.3 s.")
L.append("No retake is requested: every spoken line is shorter than its slot, so no hold needs to grow.")
L.append("")
L.append("== 6. Captions ==")
L.append("Caption groups follow the actual speech (VO-03: one at a time, one line, strip x192-1728 y945-1032 at 1920x1080, silence draws nothing). Nothing moved, so no caption retiming.")
open("work/VO-05-hackathon-conform.txt", "w", encoding="utf-8").write("\n".join(L) + "\n")
print("\n".join(L[:40]))
