#!/usr/bin/env python3
"""VO-05: per script entry, where the actual speech sits against the locked picture slot (film clock, VO-03 word times).
Lead = slot start - first word start (positive: speech starts before the picture entry). Over = last word end - slot end.
Writes work/VO-05-entry-deltas.json and prints the host-boundary table."""
import json

ENT = json.load(open("work/VO-03-script-entries.json"))
W = json.load(open("assets/transcripts/hackathon.json"))
HOSTS = [("hk-h1-intro", 0, 26), ("hk-h2-problem", 26, 52), ("hk-h3a-lifecycle", 52, 62), ("hk-h3b-ai", 62, 73), ("hk-h3c-bob", 73, 82),
         ("hk-h4a-enroll", 82, 88), ("hk-h4b-observe", 88, 95), ("hk-h4c-playbook", 95, 102), ("hk-h4d-agent", 102, 109),
         ("hk-h4e-simulate", 109, 117), ("hk-h4f0-agent-run", 117, 122), ("hk-h4f-job", 122, 133), ("hk-h4g-heal", 133, 147),
         ("hk-h4h-breadth", 147, 159), ("hk-h5-close", 159, 182)]

def host_of(t):
    for h, a, b in HOSTS:
        if a <= t < b:
            return h

by = {}
for w in W:
    by.setdefault(w["entry"], []).append(w)
rows = []
for e in ENT:
    ws = by.get(e["id"])
    if not ws:
        continue
    fs, le = ws[0]["start"], ws[-1]["end"]
    rows.append({"entry": e["id"], "host": host_of(e["start"]), "slot": [e["start"], e["end"]], "speech": [round(fs, 3), round(le, 3)],
                 "lead": round(e["start"] - fs, 3), "over": round(le - e["end"], 3), "text": " ".join(w["text"] for w in ws)})
json.dump(rows, open("work/VO-05-entry-deltas.json", "w"), indent=1)

print("entries with speech", len(rows))
big = [r for r in rows if r["lead"] >= 0.5 or r["lead"] <= -0.3 or r["over"] >= 0.3]
print("entries with lead >= 0.5 s, lag >= 0.3 s or overrun >= 0.3 s:", len(big))
for r in big:
    print(f'{r["entry"]:7s} {r["host"]:18s} slot {r["slot"][0]:6.1f}-{r["slot"][1]:6.1f} speech {r["speech"][0]:7.2f}-{r["speech"][1]:7.2f} lead {r["lead"]:+.2f} over {r["over"]:+.2f}  {r["text"][:40]}')
