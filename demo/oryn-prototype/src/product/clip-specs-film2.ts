import type { ClipSpec } from './clip-specs'

// Surfaces and anchors are supplied by F2-PRT-02 through F2-PRT-07.
const definitions = [
  ['f2-n2-work', 'N2', 480, 480, [[0, 'S-201'], [120, 'S-202'], [240, 'S-203'], [360, 'S-204']]],
  ['f2-n3-observe', 'N3', 960, 540, [[0, 'S-301'], [120, 'S-302'], [240, 'S-303'], [360, 'S-304']]],
  ['f2-n5-learn', 'N5', 2040, 840, [[0, 'S-501'], [150, 'S-502'], [240, 'S-503'], [360, 'S-504'], [480, 'S-505'], [660, 'S-506']]],
  ['f2-n6-agent-detail', 'N6', 2880, 720, [[0, 'S-601'], [90, 'S-602'], [180, 'S-603'], [270, 'S-604'], [360, 'S-605'], [450, 'S-606'], [540, 'S-607'], [630, 'S-608']]],
  ['f2-n6-agent-wall', 'N6', 3600, 720, [[0, 'S-609'], [90, 'S-610'], [210, 'S-611'], [330, 'S-612'], [480, 'S-613'], [630, 'S-614']]],
  ['f2-n7-verify', 'N7', 4320, 540, [[0, 'S-701'], [120, 'S-702'], [240, 'S-703'], [360, 'S-704'], [435, 'S-705']]],
  ['f2-n8-guide', 'N8', 4860, 420, [[0, 'S-801'], [120, 'S-802'], [270, 'S-803']]],
  ['f2-n9-heal', 'N9', 5280, 660, [[0, 'S-901'], [90, 'S-902'], [210, 'S-903'], [300, 'S-904'], [390, 'S-905'], [540, 'S-906'], [600, 'S-907']]],
  ['f2-n11-value', 'N11', 6360, 180, [[0, 'S-1101']]],
] as const

export const FILM2_CLIP_SPECS: readonly ClipSpec[] = definitions.map(([clipId, scene, filmStartFrame, durationFrames, entries]) => ({
  cut: 'film2', clipId, scene, filmStartFrame, durationFrames, seed: 20261206,
  start: [0, 0], anchors: {}, moves: [], actions: [], pointer: [],
  entryAt: (frame) => {
    let current: string = entries[0][1]
    for (const [start, entry] of entries) {
      if (frame < start) break
      current = entry
    }
    return current
  },
}))
