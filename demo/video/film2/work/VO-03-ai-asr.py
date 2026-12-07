#!/usr/bin/env python3
"""Transcribe each mounted AI voice clip on its own, retaining word timestamps."""
import json
from pathlib import Path
import subprocess
import sys

root = Path(sys.argv[1]).resolve()
scratch = Path('/tmp/f2vo03-AICaptions')
scratch.mkdir(parents=True, exist_ok=True)
ledger = json.loads((root / 'audio/ai/vo-ai-ledger.json').read_text())
model = Path('~/.cache/hyperframes/whisper/models/ggml-medium.en.bin').expanduser()
for clip in ledger['clips']:
    name = clip['entry']
    wav = scratch / (name + '.wav')
    out = scratch / name
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(root / clip['file']), '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', str(wav)], check=True)
    subprocess.run(['whisper-cli', '-m', str(model), '-f', str(wav), '-dtw', 'medium.en', '-ml', '1', '-sow', '-ojf', '-of', str(out), '-nth', '0.6', '-np'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(name, flush=True)
