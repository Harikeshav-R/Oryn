# F2-VO-02 narration fit estimates

Estimates only, not measured owner takes. Film times in seconds; each single-piece row is also the entry calculation. Two-piece entries have an additional **entry** row. Scratch duration is the manifest’s entry-level clip, not an owner take or a piece duration. E1–E9 remain accepted; E4 picture/narration offsets require owner judgment.

Word counts use spoken numerals: 420 = “four hundred twenty” (three); hyphenated words count as one despite extra syllables. Pauses and delivery vary. `N/S` shows needed speech time / slack, calculated as words ÷ rate and window minus needed; negative slack means estimated overflow. `+0.4` is needed at 2.6 words/s plus 0.4 s total margins, not additional speech. Rounding is display-only.

**Assembler constraint:** file duration including all silence must be ≤ piece window + 0.001 s. Natural 0.3–0.5 s margins count. Record natural margins; integrator should decide whether to trim leading/trailing silence on working copies to roughly 0.15–0.25 s per side before assembly, preserving untouched originals and documenting each listed edit. Silence trimming is not speech editing. Even this margin may not fit: use a pickup or approved timing change. Never stretch speech.

| Piece / entry | Film window | Words | N/S 2.4 | N/S 2.6 | N/S 2.8 | Needed incl. 0.4 s margins | AI scratch entry s |
|---|---|---:|---:|---:|---:|---:|---:|
| 1 S-101 | 0.00–4.50 (4.50) | 13 | 5.417/-0.917 | 5.000/-0.500 | 4.643/-0.143 | 5.400 | 3.520 |
| 2 S-102 | 4.50–9.00 (4.50) | 12 | 5.000/-0.500 | 4.615/-0.115 | 4.286/0.214 | 5.015 | 2.411 |
| 3 S-103 | 9.00–16.00 (7.00) | 19 | 7.917/-0.917 | 7.308/-0.308 | 6.786/0.214 | 7.708 | 5.632 |
| 4 S-201 | 16.00–20.00 (4.00) | 8 | 3.333/0.667 | 3.077/0.923 | 2.857/1.143 | 3.477 | 3.136 |
| 5 S-202 | 20.00–24.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 2.645 |
| 6 S-203 | 24.00–28.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 2.240 |
| 7 S-204 | 28.00–32.00 (4.00) | 10 | 4.167/-0.167 | 3.846/0.154 | 3.571/0.429 | 4.246 | 3.264 |
| 8 S-301 | 32.00–36.00 (4.00) | 7 | 2.917/1.083 | 2.692/1.308 | 2.500/1.500 | 3.092 | 2.432 |
| 9 S-302 | 36.00–40.00 (4.00) | 8 | 3.333/0.667 | 3.077/0.923 | 2.857/1.143 | 3.477 | 2.752 |
| 10 S-303 | 40.00–44.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 2.283 |
| **S-304 entry** | 44.00–50.00 (6.00) | 12 | 5.000/1.000 | 4.615/1.385 | 4.286/1.714 | 5.015 | 3.499 |
| 11 S-304 | 44.00–47.73 (3.73) | 8 | 3.333/0.394 | 3.077/0.650 | 2.857/0.870 | 3.477 | entry above |
| 12 S-304 | 47.73–50.00 (2.27) | 4 | 1.667/0.606 | 1.538/0.734 | 1.429/0.844 | 1.938 | entry above |
| 13 S-401 | 50.00–54.00 (4.00) | 8 | 3.333/0.667 | 3.077/0.923 | 2.857/1.143 | 3.477 | 2.645 |
| 14 S-402 | 54.00–58.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 3.456 |
| **S-403 entry** | 58.00–62.00 (4.00) | 7 | 2.917/1.083 | 2.692/1.308 | 2.500/1.500 | 3.092 | 2.859 |
| 15 S-403 | 58.00–59.00 (1.00) | 2 | 0.833/0.167 | 0.769/0.231 | 0.714/0.286 | 1.169 | entry above |
| 16 S-403 | 59.00–62.00 (3.00) | 5 | 2.083/0.917 | 1.923/1.077 | 1.786/1.214 | 2.323 | entry above |
| 17 S-404 | 62.00–68.00 (6.00) | 15 | 6.250/-0.250 | 5.769/0.231 | 5.357/0.643 | 6.169 | 4.053 |
| 18 S-501 | 68.00–73.00 (5.00) | 12 | 5.000/0.000 | 4.615/0.385 | 4.286/0.714 | 5.015 | 4.011 |
| 19 S-502 | 73.00–76.00 (3.00) | 7 | 2.917/0.083 | 2.692/0.308 | 2.500/0.500 | 3.092 | 2.261 |
| 20 S-503 | 76.00–80.00 (4.00) | 10 | 4.167/-0.167 | 3.846/0.154 | 3.571/0.429 | 4.246 | 3.371 |
| 21 S-504 | 80.00–84.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 2.624 |
| **S-505 entry** | 84.00–90.00 (6.00) | 12 | 5.000/1.000 | 4.615/1.385 | 4.286/1.714 | 5.015 | 3.861 |
| 22 S-505 | 84.00–89.10 (5.10) | 10 | 4.167/0.938 | 3.846/1.258 | 3.571/1.533 | 4.246 | entry above |
| 23 S-505 | 89.10–90.00 (0.90) | 2 | 0.833/0.062 | 0.769/0.126 | 0.714/0.181 | 1.169 | entry above |
| **S-506 entry** | 90.00–96.00 (6.00) | 9 | 3.750/2.250 | 3.462/2.538 | 3.214/2.786 | 3.862 | 3.904 |
| 24 S-506 | 90.00–92.26 (2.26) | 4 | 1.667/0.594 | 1.538/0.722 | 1.429/0.832 | 1.938 | entry above |
| 25 S-506 | 92.26–96.00 (3.74) | 5 | 2.083/1.656 | 1.923/1.816 | 1.786/1.953 | 2.323 | entry above |
| 26 S-601 | 96.00–99.00 (3.00) | 8 | 3.333/-0.333 | 3.077/-0.077 | 2.857/0.143 | 3.477 | 2.368 |
| 27 S-602 | 99.00–102.00 (3.00) | 6 | 2.500/0.500 | 2.308/0.692 | 2.143/0.857 | 2.708 | 1.792 |
| 28 S-603 | 102.00–105.00 (3.00) | 3 | 1.250/1.750 | 1.154/1.846 | 1.071/1.929 | 1.554 | 1.109 |
| 29 S-604 | 105.00–108.00 (3.00) | 4 | 1.667/1.333 | 1.538/1.462 | 1.429/1.571 | 1.938 | 1.728 |
| 30 S-605 | 108.00–111.00 (3.00) | 5 | 2.083/0.917 | 1.923/1.077 | 1.786/1.214 | 2.323 | 1.472 |
| 31 S-606 | 111.00–114.00 (3.00) | 5 | 2.083/0.917 | 1.923/1.077 | 1.786/1.214 | 2.323 | 1.280 |
| 32 S-607 | 114.00–117.00 (3.00) | 7 | 2.917/0.083 | 2.692/0.308 | 2.500/0.500 | 3.092 | 1.792 |
| 33 S-608 | 117.00–120.00 (3.00) | 7 | 2.917/0.083 | 2.692/0.308 | 2.500/0.500 | 3.092 | 2.027 |
| 34 S-609 | 120.00–123.00 (3.00) | 6 | 2.500/0.500 | 2.308/0.692 | 2.143/0.857 | 2.708 | 1.771 |
| 35 S-610 | 123.00–127.00 (4.00) | 10 | 4.167/-0.167 | 3.846/0.154 | 3.571/0.429 | 4.246 | 3.029 |
| 36 S-611 | 127.00–131.00 (4.00) | 7 | 2.917/1.083 | 2.692/1.308 | 2.500/1.500 | 3.092 | 2.005 |
| **S-612 entry** | 131.00–136.00 (5.00) | 12 | 5.000/0.000 | 4.615/0.385 | 4.286/0.714 | 5.015 | 3.349 |
| 37 S-612 | 131.00–134.71 (3.71) | 9 | 3.750/-0.038 | 3.462/0.251 | 3.214/0.498 | 3.862 | entry above |
| 38 S-612 | 134.71–136.00 (1.29) | 3 | 1.250/0.038 | 1.154/0.134 | 1.071/0.216 | 1.554 | entry above |
| 39 S-613 | 136.00–141.00 (5.00) | 8 | 3.333/1.667 | 3.077/1.923 | 2.857/2.143 | 3.477 | 2.965 |
| 40 S-614 | 141.00–144.00 (3.00) | 7 | 2.917/0.083 | 2.692/0.308 | 2.500/0.500 | 3.092 | 1.899 |
| 41 S-701 | 144.00–148.00 (4.00) | 7 | 2.917/1.083 | 2.692/1.308 | 2.500/1.500 | 3.092 | 1.643 |
| 42 S-702 | 148.00–152.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 2.581 |
| 43 S-703 | 152.00–156.00 (4.00) | 9 | 3.750/0.250 | 3.462/0.538 | 3.214/0.786 | 3.862 | 2.560 |
| 44 S-704 | 156.00–158.00 (2.00) | 5 | 2.083/-0.083 | 1.923/0.077 | 1.786/0.214 | 2.323 | 1.621 |
| 45 S-705 | 158.00–162.00 (4.00) | 8 | 3.333/0.667 | 3.077/0.923 | 2.857/1.143 | 3.477 | 3.243 |
| **S-801 entry** | 162.00–166.00 (4.00) | 11 | 4.583/-0.583 | 4.231/-0.231 | 3.929/0.071 | 4.631 | 3.157 |
| 46 S-801 | 162.00–163.77 (1.77) | 5 | 2.083/-0.314 | 1.923/-0.154 | 1.786/-0.016 | 2.323 | entry above |
| 47 S-801 | 163.77–166.00 (2.23) | 6 | 2.500/-0.269 | 2.308/-0.077 | 2.143/0.088 | 2.708 | entry above |
| **S-802 entry** | 166.00–171.00 (5.00) | 12 | 5.000/0.000 | 4.615/0.385 | 4.286/0.714 | 5.015 | 3.456 |
| 48 S-802 | 166.00–168.84 (2.84) | 7 | 2.917/-0.081 | 2.692/0.144 | 2.500/0.336 | 3.092 | entry above |
| 49 S-802 | 168.84–171.00 (2.16) | 5 | 2.083/0.081 | 1.923/0.241 | 1.786/0.378 | 2.323 | entry above |
| **S-803 entry** | 171.00–176.00 (5.00) | 12 | 5.000/0.000 | 4.615/0.385 | 4.286/0.714 | 5.015 | 3.221 |
| 50 S-803 | 171.00–174.58 (3.58) | 9 | 3.750/-0.168 | 3.462/0.121 | 3.214/0.368 | 3.862 | entry above |
| 51 S-803 | 174.58–176.00 (1.42) | 3 | 1.250/0.168 | 1.154/0.264 | 1.071/0.346 | 1.554 | entry above |
| 52 S-901 | 176.00–179.00 (3.00) | 6 | 2.500/0.500 | 2.308/0.692 | 2.143/0.857 | 2.708 | 1.771 |
| **S-902 entry** | 179.00–183.00 (4.00) | 11 | 4.583/-0.583 | 4.231/-0.231 | 3.929/0.071 | 4.631 | 3.093 |
| 53 S-902 | 179.00–180.71 (1.71) | 5 | 2.083/-0.369 | 1.923/-0.209 | 1.786/-0.071 | 2.323 | entry above |
| 54 S-902 | 180.71–183.00 (2.29) | 6 | 2.500/-0.214 | 2.308/-0.022 | 2.143/0.143 | 2.708 | entry above |
| 55 S-903 | 183.00–186.00 (3.00) | 6 | 2.500/0.500 | 2.308/0.692 | 2.143/0.857 | 2.708 | 2.197 |
| 56 S-904 | 186.00–189.00 (3.00) | 6 | 2.500/0.500 | 2.308/0.692 | 2.143/0.857 | 2.708 | 1.621 |
| 57 S-905 | 189.00–194.00 (5.00) | 10 | 4.167/0.833 | 3.846/1.154 | 3.571/1.429 | 4.246 | 3.264 |
| 58 S-906 | 194.00–196.00 (2.00) | 2 | 0.833/1.167 | 0.769/1.231 | 0.714/1.286 | 1.169 | 1.024 |
| 59 S-907 | 196.00–198.00 (2.00) | 3 | 1.250/0.750 | 1.154/0.846 | 1.071/0.929 | 1.554 | 1.195 |
| 60 S-1001 | 198.00–203.00 (5.00) | 6 | 2.500/2.500 | 2.308/2.692 | 2.143/2.857 | 2.708 | 1.984 |
| 61 S-1002 | 203.00–208.00 (5.00) | 9 | 3.750/1.250 | 3.462/1.538 | 3.214/1.786 | 3.862 | 2.453 |
| 62 S-1003 | 208.00–212.00 (4.00) | 8 | 3.333/0.667 | 3.077/0.923 | 2.857/1.143 | 3.477 | 2.773 |
| 63 S-1101 | 212.00–218.00 (6.00) | 16 | 6.667/-0.667 | 6.154/-0.154 | 5.714/0.286 | 6.554 | 5.141 |
| 64 S-1102 | 218.00–219.50 (1.50) | 4 | 1.667/-0.167 | 1.538/-0.038 | 1.429/0.071 | 1.938 | 1.109 |
| 65 S-1103 | 219.50–226.00 (6.50) | 15 | 6.250/0.250 | 5.769/0.731 | 5.357/1.143 | 6.169 | 3.925 |
| 66 S-1104 | 226.00–232.00 (6.00) | 8 | 3.333/2.667 | 3.077/2.923 | 2.857/3.143 | 3.477 | 2.859 |

## Two-sentence first-piece boundary risk

Boundary is proportional to character count, not measured delivery. Overflow = first-sentence needed at 2.6 minus first-piece window; positive exceeds it before margins. Entry rows above show combined entry slack, which cannot override the individual assembler limit.

| Entry (pieces) | First needed / window / overflow s |
|---|---:|
| S-304 (11, 12) | 3.077 / 3.727 / -0.650 |
| S-403 (15, 16) | 0.769 / 1.000 / -0.231 |
| S-505 (22, 23) | 3.846 / 5.104 / -1.258 |
| S-506 (24, 25) | 1.538 / 2.261 / -0.722 |
| S-612 (37, 38) | 3.462 / 3.712 / -0.251 |
| S-801 (46, 47) | 1.923 / 1.769 / 0.154 |
| S-802 (48, 49) | 2.692 / 2.836 / -0.144 |
| S-803 (50, 51) | 3.462 / 3.582 / -0.121 |
| S-902 (53, 54) | 1.923 / 1.714 / 0.209 |

## Tight pieces and remedies

Tight means **piece** slack < 0.300 s at 2.6 words/s, before margins. First try a natural-paced pickup for every row. If it still does not fit, consider the listed F2-VO-04 picture hold; available extension is not established unless stated. Then use an owner-approved boundary move via `docs/video/film2/script/amendments.md`. A picture hold alone does not enlarge a piece window: approved timing must also reach the piece schedule/assembler. These are candidates, not approved changes; picture and E1–E9 remain locked. All times below are film time.

| Entry (tight pieces) | F2-VO-04 hold candidate after pickup |
|---|---|
| S-101 (1) | `n01-hook.html`: problem text settled 0.7–4.5; extend at 4.5. Available extension not established. |
| S-102 (2) | `n01-hook.html`: question visible 4.5–9.0; flash fades 8.5–9.0. Freeze near 9.0; available extension not established. |
| S-103 (3) | `n01-hook.html`: definition completes 10.2 and holds to 16.0; extend at 16.0. Available extension not established. |
| S-204 (7) | `n02-work.html`: equation tokens finish 29.0, overlay remains to 32.0; freeze at 32.0. Underlying clip moves; available extension not established. |
| S-403 (15) | `n04-how.html`: People node settles 58.5; connector begins 61.5. Hold before connector, 58.5–61.5; available extension not established. |
| S-404 (17) | `n04-how.html`: complete diagram hold 62.5–68.0; extend at 68.0. Available extension not established. |
| S-503 (20) | `n05-learn.html`: approval highlight 76.5–79.97; freeze near 80.0. Underlying clip moves; available extension not established. |
| S-505 (23) | `n05-learn.html`: simulation-results highlight 87.0–89.97; freeze near 90.0. Underlying clip moves; available extension not established. |
| S-601 (26) | `n06-run.html`: invoice highlight 96.5–97.5; freeze near 99.0. Underlying clip moves; available extension not established. |
| S-610 (35) | `n06-run.html`: agent-wall highlight 123.0–126.97; freeze near 127.0. Underlying clip moves; available extension not established. |
| S-612 (37, 38) | `n06-run.html`: held tile highlight 131.5–134.97; freeze near 135.0. Underlying clip moves; available extension not established. |
| S-704 (44) | `n07-check.html`: hold/notification highlight 156.0–157.97; freeze near 158.0. Underlying clip moves; available extension not established. |
| S-801 (46, 47) | `n08-guide.html`: identity/invoice highlights 162.0–164.0; freeze near 164.0. Underlying clip moves; available extension not established. |
| S-802 (48, 49) | `n08-guide.html`: warning highlight 167.0–168.0; freeze near 168.0. Underlying clip moves; available extension not established. |
| S-803 (50, 51) | `n08-guide.html`: guided-total handoff 171.5–172.5; freeze near 172.5. Underlying clip moves; available extension not established. |
| S-902 (53, 54) | `n09-fix.html`: stop-message highlight 181.0–182.0; freeze near 182.0. Underlying clip moves; available extension not established; E1 stop-message exception applies. |
| S-1101 (63) | `n11-close.html`: posted-bills highlight 216.0–217.97; freeze near 218.0. Underlying clip moves; available extension not established; E4 applies. |
| S-1102 (64) | `n11-close.html`: intro shown 218.0–219.5, fades 219.5–219.7; extend before fade. Available extension not established. |

S-614 / piece 40 is near-tight, not under the cutoff: 0.308 s speech-only slack, before margins.

## Order of recording

Record tight pieces early while fresh: 1, 2, 3, 7, 15, 17, 20, 23, 26, 35, 37, 38, 44, 46, 47, 48, 49, 50, 51, 53, 54, 63, 64. Then record piece 40 and remaining pieces.
