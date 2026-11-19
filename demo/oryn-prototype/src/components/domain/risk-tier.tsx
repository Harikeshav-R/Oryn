import { useState } from 'react'
import { Shield, ShieldX } from 'lucide-react'
import { cn } from '@/lib/utils'

export type RiskTierLevel = 0 | 1 | 2 | 3 | 4

const TIERS: Record<RiskTierLevel, { label: string; explanation: string }> = {
  0: { label: 'Informational', explanation: 'Read actions are Tier 0.' },
  1: { label: 'Low-risk reversible', explanation: 'Tag and stage actions may be Tier 1 or Tier 2.' },
  2: { label: 'Controlled reversible', explanation: 'Tag and stage actions may be Tier 1 or Tier 2.' },
  3: { label: 'Consequential', explanation: 'Posting and approving variance are Tier 3 actions. Each consequential action requires its own authorization.' },
  4: { label: 'Restricted', explanation: 'Tier 4 actions are prohibited from agent execution; approval does not make them eligible.' },
}

/** Risk classification is informational and never grants authority. */
export function RiskTier({
  tier = 3,
  explain = false,
  className,
}: {
  tier?: RiskTierLevel
  /** Allow the chip to reveal its explanation without changing permissions. */
  explain?: boolean
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const { label, explanation } = TIERS[tier]
  const Icon = tier === 4 ? ShieldX : Shield
  const content = (
    <>
      <Icon aria-hidden="true" className="h-3 w-3 shrink-0" />
      <span>Tier {tier} {tier === 3 ? '- ' : ''}{label}</span>
      {tier === 4 && <span>· Blocked</span>}
    </>
  )
  const chipClass = cn(
    'inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-sm border bg-surface px-2 type-data text-foreground',
    explain && 'hover:border-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    className,
  )

  return (
    <span data-anchor="risk-tier" data-tier={tier} className="inline-flex flex-col items-start gap-1">
      {explain ? (
        <button type="button" className={chipClass} aria-expanded={open} onClick={() => setOpen(!open)}>
          {content}
        </button>
      ) : (
        <span className={chipClass}>{content}</span>
      )}
      {explain && open && <span className="max-w-sm text-xs text-foreground">{explanation}</span>}
    </span>
  )
}
