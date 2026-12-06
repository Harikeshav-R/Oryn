import { FILM2_GUIDANCE, FILM2_GUIDANCE_STEP } from '@/data/film2'
import { formatCents } from '@/data/invoices'
import { PEOPLE } from '@/data/people'
import { PLAYBOOK_RULES } from '@/data/playbook'
import { KESTREL_DOCUMENT } from '@/data/work-records'

/**
 * F2-SC-04 what the Film 2 guidance view draws: a pure function of the clip-local frame and the Kestrel
 * document (SO-P4). Sofia Marin, in her first week, keys INV-48231 against PO-1051. The HUD lists one next
 * step from the start and, at 167.0 s, raises the warning card before the common mistake: the $38.50
 * handling fee is covered by approved terms (AP-RULE-017), so it goes on its own line and is never flagged
 * as a mismatch. Sofia types the fee, adds the line, and only then does the bill total read $4,213.50
 * and the HUD mark the step done. No timer, clock or randomness; every amount comes from `KESTREL_DOCUMENT`.
 */

/** Clip-local frames (30 fps); storyboard S-801 f0, S-802 f120, S-803 f270 (clip starts at 162.0 s). */
export const GUIDE_FRAMES = {
  /** S-802: the HUD raises the warning card at 167.0 s (`notification` SFX); it is fully in 12 frames later and held to the end of the clip. */
  warning: 150,
  warningEnterFrames: 12,
  /** S-803: the highlight hands `guided-total` to `handling-fee-line` from 171.5 s while the pointer travels to the fee line. */
  handoff: 285,
  /** The `key-press` SFX at 172.0 s: the first character of the fee lands. */
  typeStart: 300,
  /** The last character of the fee lands; the Add control enables. */
  typeEnd: 324,
  /** The caret leaves the field. */
  caretOff: 330,
  /** The conditional click at 174.0 s: Sofia adds the line, the bill total reads the invoice total and the HUD marks the step done. */
  add: 360,
  /** Frames a state change takes to fade in. */
  fade: 5,
} as const

const person = PEOPLE.find((candidate) => candidate.id === FILM2_GUIDANCE.personId)
if (!person) throw new Error(`Guidance person ${FILM2_GUIDANCE.personId} is not in PEOPLE.`)
const rule = PLAYBOOK_RULES.find((candidate) => candidate.id === FILM2_GUIDANCE_STEP.ruleId)
if (!rule) throw new Error(`Guidance rule ${FILM2_GUIDANCE_STEP.ruleId} is not in PLAYBOOK_RULES.`)

const DOC = KESTREL_DOCUMENT
if (DOC.invoice !== FILM2_GUIDANCE_STEP.invoice) throw new Error('The guidance step names a different invoice than the Kestrel document.')
if (DOC.poTotalCents + DOC.handlingFeeCents !== DOC.totalCents) throw new Error('PO subtotal plus the handling fee must equal the invoice total.')

/** Exact strings of F2-SC-04, built from the fixtures. */
export const GUIDE_TEXT = {
  identity: `${person.name} \u00b7 ${person.title} \u00b7 ${FILM2_GUIDANCE.tenure}`,
  viewpoint: `${person.role ?? 'Employee'} view \u00b7 NetSuite \u00b7 Accounts Payable`,
  initials: person.name.split(/\s+/).map((word) => word.charAt(0)).join(''),
  tenure: FILM2_GUIDANCE.tenure,
  supplier: DOC.supplier,
  invoice: DOC.invoice,
  po: DOC.po,
  poSubtotal: formatCents(DOC.poTotalCents),
  subtotal: formatCents(DOC.subtotalCents),
  fee: formatCents(DOC.handlingFeeCents),
  total: formatCents(DOC.totalCents),
  step: FILM2_GUIDANCE_STEP.text,
  warning: `The ${formatCents(DOC.handlingFeeCents)} handling fee is covered by approved terms. Enter it on its own line; do not flag a mismatch.`,
  rule: `${rule.id} \u00b7 ${rule.title}`,
  equation: `PO subtotal ${formatCents(DOC.poTotalCents)} + fee ${formatCents(DOC.handlingFeeCents)} = total ${formatCents(DOC.totalCents)}`,
} as const

export interface GuideView {
  /** The warning card: absent before 167.0 s, then entering for `warningEnterFrames`, then settled. */
  readonly warning: 'hidden' | 'entering' | 'shown'
  /** 0 to 1 entry progress of the warning card (opacity and a 10 px settle). */
  readonly warningProgress: number
  /** The fee as typed so far into its own line. */
  readonly fee: { readonly text: string; readonly caret: boolean; readonly complete: boolean }
  /** The Add control on the fee line enables once the amount is typed. */
  readonly addEnabled: boolean
  /** The fee line is added to the bill from the click. */
  readonly feeAdded: boolean
  /** What the bill's Total field reads: nothing until the fee line is added, then the invoice total. */
  readonly total: string | null
  /** The HUD's next step is done from the click; `null` before. */
  readonly stepDoneSince: number | null
}

/** Frame on which each character of the fee lands, spread evenly from `typeStart` to `typeEnd`. */
const charFrame = (index: number): number => GUIDE_FRAMES.typeStart + Math.round((index * (GUIDE_FRAMES.typeEnd - GUIDE_FRAMES.typeStart)) / (GUIDE_TEXT.fee.length - 1))

/** Opacity 0 to 1 of an element that appears on frame `at` and is fully in `frames` frames later. A pure function of the frame. */
export const ramp = (frame: number, at: number, frames: number = GUIDE_FRAMES.fade): number => Math.min(1, Math.max(0, Math.round(((frame - at + 1) / frames) * 1000) / 1000))

export function guideViewAt(frame: number): GuideView {
  const warningProgress = frame < GUIDE_FRAMES.warning ? 0 : ramp(frame, GUIDE_FRAMES.warning, GUIDE_FRAMES.warningEnterFrames)
  let typed = 0
  for (let index = 0; index < GUIDE_TEXT.fee.length; index += 1) if (frame >= charFrame(index)) typed = index + 1
  const complete = typed === GUIDE_TEXT.fee.length
  const added = frame >= GUIDE_FRAMES.add
  return {
    warning: frame < GUIDE_FRAMES.warning ? 'hidden' : warningProgress < 1 ? 'entering' : 'shown',
    warningProgress,
    fee: { text: GUIDE_TEXT.fee.slice(0, typed), caret: typed > 0 && frame < GUIDE_FRAMES.caretOff, complete },
    addEnabled: complete,
    feeAdded: added,
    total: added ? GUIDE_TEXT.total : null,
    stepDoneSince: added ? GUIDE_FRAMES.add : null,
  }
}
