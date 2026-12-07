#!/usr/bin/env python3
"""VO-03: which caption groups cover raster picture content. Needs work/vo03/nocap/ (snapshots taken with the captions host
temporarily data-hidden, at group open+0.15 s and group close-0.034 s). Writes work/VO-03-strip-audit.json.
'content' = pixels in the strip rect that differ from the rect median by more than 40 grey levels."""
import json, os
import numpy as np
from PIL import Image

G = json.load(open("work/VO-03-groups.json"))

def name(t):
    s = ("%.4f" % t).rstrip("0").rstrip(".")
    return f"work/vo03/nocap/at-{s}s.png"

out = []
for g in G:
    px = 0
    for t in (round(g["open"] + 0.15, 3), round(g["close"] - 0.034, 3)):
        p = name(t)
        if not os.path.exists(p):
            continue
        reg = np.asarray(Image.open(p).convert("L")).astype(int)[945:1032, 192:1728]
        px = max(px, int((abs(reg - np.median(reg)) > 40).sum()))
    out.append({"id": g["id"], "open": g["open"], "close": g["close"], "content_px": px, "text": g["text"]})
json.dump(out, open("work/VO-03-strip-audit.json", "w"), indent=1)
for o in out:
    if o["content_px"] > 600 and not (o["open"] < 10 or 170 <= o["open"] < 175.3):
        print(o["id"], f'{o["open"]:.2f}-{o["close"]:.2f}', o["content_px"], o["text"][:48])
