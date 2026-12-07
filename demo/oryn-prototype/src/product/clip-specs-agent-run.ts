import { AGENT_BAR_RECTS } from './agent-run-layout'
import { AGENT_ERP_RECTS } from './apps/erp-layout'
import { GMAIL_ANCHOR_RECTS } from './apps/gmail-layout'
import { OPEN, cut, go, place } from './clip-spec-kit'
import type { ClipSpec } from './clip-specs'

export const HK_H4F0: ClipSpec = {
  cut: 'hackathon', clipId: 'hk-h4f0-agent-run', scene: 'H4f0',
  filmStartFrame: 3510, durationFrames: 150, seed: 20261201, startAt: 'ST09', start: [220, 250],
  anchors: {
    ...AGENT_BAR_RECTS,
    attachment: { x: 700, y: 260, width: 160, height: 72 },
    'document-page': GMAIL_ANCHOR_RECTS['document-page'],
    'invoice-total': GMAIL_ANCHOR_RECTS['invoice-total'],
    ...AGENT_ERP_RECTS,
  },
  moves: [
    go(0, 12, [745, 286], undefined, []),
    place(30, [745, 286]),
    go(60, 6, [820, 374], undefined, []),
    go(78, 15, [1008, 374], undefined, []),
  ],
  actions: [
    cut(0, OPEN('SC05'), { type: 'OPEN_MESSAGE', record: 'INV-48210' }, { type: 'AGENT_RUN_BEGIN' }),
    cut(15, { type: 'OPEN_ATTACHMENT' }),
    cut(27, { type: 'AGENT_RUN_STEP', step: 1 }),
    cut(30, OPEN('SC06')),
    cut(57, { type: 'AGENT_RUN_STEP', step: 2 }),
    cut(69, { type: 'OPEN_AGENT_PO' }),
    cut(75, { type: 'MATCH_PO' }),
    cut(78, { type: 'AGENT_RUN_STEP', step: 3 }),
    cut(96, { type: 'AGENT_SUBMIT' }),
    cut(99, { type: 'AGENT_RUN_STEP', step: 4 }, { type: 'AGENT_RUN_END' }),
  ],
  types: [
    { frame: 33, target: 'erp-invoice-field', text: 'INV-48210', charsPerSecond: 28, seed: 1, durationFrames: 12 },
    { frame: 45, target: 'erp-total-field', text: '$6,240.00', charsPerSecond: 28, seed: 2, durationFrames: 13 },
  ],
  overlays: [
    { frame: 0, id: 'agent:pointer', visible: true },
    { frame: 0, id: 'agent:running', visible: true },
    { frame: 99, id: 'agent:running', visible: false },
    { frame: 105, id: 'caret:erp-total-field', visible: false },
  ],
  pointer: [{ frame: 105, visible: false }],
  entryAt: (frame) => frame < 30 ? 'H-091A' : frame < 60 ? 'H-091B' : frame < 105 ? 'H-091C' : 'H-091D',
}
