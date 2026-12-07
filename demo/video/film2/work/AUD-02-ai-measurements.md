# AI delivery mix measurements

- Integrated: -16 LUFS; LRA: 3.6 LU; true peak: -1.7 dBTP; sample peak: -1.67 dBFS.
- Stereo 48 kHz 24-bit PCM; 232 seconds; 66816102 bytes.
- Voice: compressor threshold 0.18, ratio 3:1, attack 5 ms, release 100 ms, then +3 dB.
- Music: -6 dB duck, 120 ms attack, 500 ms release; 10 ms speech RMS, -42 dBFS threshold, 350 ms gap hold.
- SFX: 100 ms comparison against gained uncompressed voice; default -6 dB, 120 ms lead, 250 ms tail, 15 ms attack, 120 ms release.
- Deeper SFX lanes: S-101 -12 dB at 0–0.89 s; S-204 -9 dB at 28.62–29.09 s, 29.11–29.54 s, 29.68–30.4 s; S-609 -9 dB at 120–121.25 s; S-601 -12 dB at 95.92–97.08 s; S-613 -12 dB at 135.9–137.08 s. The 0 s impact and 120 s whoosh lanes start at their cue onsets.
- Limiter: 4x oversampled, 0.825 ceiling, latency compensated.
- Limiter >1 dB block RMS reduction: 3 regions; times and maxima in JSON.
- SFX exceeds voice: 20 regions; times and dip lanes in JSON.
- Speech-to-bed RMS: RMS of gained compressed voice versus post-duck stereo music+SFX, pooled over 10 ms windows with raw voice RMS above -42 dBFS; pre-limiter.
- Worst ten: S-613 11.33 dB; S-601 11.77 dB; S-204 13.23 dB; S-101 13.61 dB; S-609 13.69 dB; S-607 14.3 dB; S-604 14.7 dB; S-704 14.8 dB; S-1102 14.87 dB; S-701 14.95 dB.
- Entries below 10 dB: none.
- Measurements do not establish listening approval. Guide track excluded.
