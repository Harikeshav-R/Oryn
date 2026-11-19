import { useRef, useState } from 'react'
import { ApprovalDrawer } from '@/components/domain/approval-drawer'
import { UnknownDrawer } from '@/components/domain/unknown-drawer'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { TooltipProvider } from '@/components/ui/tooltip'
import { jobCounts, type DecisionState } from '@/data/approval'
import { EvidenceCard } from '@/components/domain/evidence-card'
import { EvidenceDiff } from '@/components/domain/evidence-diff'
import { EvidenceTimeline } from '@/components/domain/evidence-timeline'
import { ScenarioGrid } from '@/components/domain/scenario-grid'
import { JobProgress } from '@/components/domain/job-progress'
import { RiskTier } from '@/components/domain/risk-tier'
import { AutonomyLadder } from '@/components/domain/autonomy-ladder'
import type { RunEvent, SuiteVersion } from '@/data/simulation'
import type { Theme } from './params'
import { Section, Sub, buttonClass } from './specimen'
import { cn } from '@/lib/utils'

const RUN: readonly RunEvent[] = [
  { frame: 10, type: 'start' },
  { frame: 100, type: 'complete' },
]
const SOURCE_DETAILS: Record<string, string> = {
  'AP-RULE-009': 'Variance threshold: above 2.00% requires Tier 3 approval; at or below 2.00% auto-accepts within match.',
  'AP-RULE-017': 'Supplier handling fees: use approved supplier terms. Interpretation alone does not change policy.',
  'INV-48231': 'Invoice $4,213.50. $38.50 handling line after subtotal.',
  'PO-1051': 'Purchase order $4,175.00.',
  D1: 'Sanitized demonstration · Priya Nair · Mon 09:14 · INV-48203 · Brightwater Industrial.',
  D2: 'Sanitized demonstration · Priya Nair · Mon 10:02 · INV-48204 · Copperline Cables.',
  D3: 'Sanitized demonstration · Jamal Carter · Tue 13:40 · INV-48207 · Harlow Tooling.',
}


/** Development specimen; film states are sampled from a frame, never a timer. */
export function Composites({ theme, onThemeChange, initialFrame }: {
  theme: Theme
  onThemeChange: (theme: Theme) => void
  initialFrame: number
}) {
  const [frame, setFrame] = useState(initialFrame)
  const [version, setVersion] = useState<SuiteVersion>('v0.1')
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null)
  const [source, setSource] = useState<string | null>(null)
  const [selectedCase, setSelectedCase] = useState<string | null>(null)
  const [decision, setDecision] = useState<DecisionState>('pending')
  const [drawer, setDrawer] = useState<'approval' | 'unknown' | null>(null)
  const [jobPhase, setJobPhase] = useState<'initial' | 'running' | 'paused' | 'snapshot'>('snapshot')
  const returnFocus = useRef<HTMLElement | null>(null)
  const effectiveDecision = frame >= 180 ? 'approved' : decision
  const counts = jobCounts(effectiveDecision, frame >= 210)
  function selectCase(id: string) {
    setSelectedCase(id)
    if (id === 'INV-48219' || id === 'INV-48220') {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      setDrawer(id === 'INV-48219' ? 'approval' : 'unknown')
    }
  }

  const approvalState = frame >= 210 ? 'verified' : frame >= 180 ? 'approved' : 'required'

  return (
    <TooltipProvider><main className="mx-auto max-w-[1040px] px-6 py-8">
      <header className="flex items-start justify-between gap-6">
        <div>
          <h1 className="type-title">Evidence and simulation</h1>
          <p className="mt-2 type-prose text-muted-foreground">Review evidence, scenario results, job outcomes, risk and supervision.</p>
        </div>
        <div role="group" aria-label="Theme" className="flex gap-2">
          {(['light', 'dark'] as const).map((value) => (
            <button key={value} type="button" aria-pressed={theme === value} onClick={() => onThemeChange(value)} className={cn(buttonClass, theme === value && 'bg-foreground text-background hover:bg-foreground')}>
              {value === 'light' ? 'Light' : 'Dark'}
            </button>
          ))}
        </div>
      </header>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-y py-3 type-data">
        <label htmlFor="composite-frame">Frame {frame}</label>
        <input id="composite-frame" type="range" min="0" max="330" value={frame} onChange={(event) => setFrame(Number(event.target.value))} />
        <button type="button" className={buttonClass} onClick={() => setFrame(version === 'v0.1' ? 10 : 50)}>Run scenarios</button>
        <button type="button" className={buttonClass} onClick={() => setFrame(version === 'v0.1' ? 100 : 140)}>Complete evaluation</button>
        <button type="button" className={buttonClass} onClick={() => setFrame(180)}>Approve</button>
        <button type="button" className={buttonClass} disabled={frame < 180} onClick={() => setFrame(210)}>Independent readback</button>
      </div>
      <div className="mt-8 space-y-12">
        <Section id="timeline" title="Evidence timeline (CMP-15)">
          <Sub title="Audit history"><EvidenceTimeline throughOrder={frame >= 210 ? Math.min(15, 7 + Math.floor((frame - 210) / 15)) : frame >= 180 ? 6 : 5} selectedId={selectedEvent} onSelect={setSelectedEvent} onOpenSource={setSource} /></Sub>
          <Sub title="Demonstrations"><EvidenceTimeline variant="demonstrations" onOpenSource={setSource} /></Sub>
        </Section>
        <Section id="comparison" title="Before and after (CMP-16)">
          {frame >= 60 ? <>
            <Sub title="Approval"><EvidenceDiff onOpenSource={setSource} /></Sub>
            <Sub title="Repair"><EvidenceDiff variant="repair" onOpenSource={setSource} /></Sub>
            <Sub title="Comparator"><EvidenceDiff variant="comparator" onOpenSource={setSource} /></Sub>
            <Sub title="Version comparison"><EvidenceDiff variant="version" onOpenSource={setSource} /></Sub>
          </> : <p className="type-data">Comparison opens at frame 60.</p>}
        </Section>
        <Section id="scenarios" title="Scenario grid (CMP-17)">
          <div role="group" aria-label="Evaluation version" className="flex gap-2">
            {(['v0.1', 'v0.2'] as const).map((value) => <button key={value} type="button" className={buttonClass} aria-pressed={version === value} onClick={() => setVersion(value)}>{value}</button>)}
          </div>
          <ScenarioGrid events={RUN} frame={version === 'v0.1' ? frame : Math.max(0, frame - 40)} version={version} />
        </Section>
        <Section id="evidence" title="Sources (CMP-18)">
          <div className="grid gap-3 md:grid-cols-2">
            {(['rule009', 'rule017', 'invoice', 'purchaseOrder', 'handling'] as const).map((item) => <EvidenceCard key={item} source={item} onOpenSource={setSource} />)}
            <EvidenceCard source="rule009" state="unverified" onOpenSource={setSource} />
            <EvidenceCard source="invoice" state="restricted" />
            <EvidenceCard state="none" />
          </div>
        </Section>
        <Section id="job" title="Case outcomes and progress (CMP-19–20)">
          <div role="group" aria-label="Job phase" className="flex flex-wrap gap-2">
            {(['initial', 'running', 'paused', 'snapshot'] as const).map((phase) => <button key={phase} type="button" className={buttonClass} aria-pressed={jobPhase === phase} onClick={() => setJobPhase(phase)}>{phase}</button>)}
          </div>
          <p className="type-data">{approvalState === 'approved' ? 'Approved · Awaiting verification' : approvalState === 'verified' ? 'Independent readback verified' : 'Approval required'}</p>
          <JobProgress phase={jobPhase} frame={Math.min(11, Math.floor(frame / 10))} approvalState={approvalState} selectedId={selectedCase} onSelect={selectCase} />
        </Section>
        <Section id="risk" title="Risk tiers (CMP-21)">
          <div className="flex flex-wrap gap-3">{([0, 1, 2, 3, 4] as const).map((tier) => <RiskTier key={tier} tier={tier} explain />)}</div>
        </Section>
        <Section id="autonomy" title="Autonomy ladder (CMP-22)">
          <AutonomyLadder />
        </Section>
      </div>
      <ApprovalDrawer open={drawer === 'approval'} onOpenChange={(open) => { if (!open) setDrawer(null) }} authority="valid" decision={effectiveDecision} readbackVerified={frame >= 210} counts={counts} returnFocusRef={returnFocus} onOpenSource={setSource} onDecide={(next) => { setDecision(next); if (next === 'approved') setFrame(180) }} />
      <UnknownDrawer open={drawer === 'unknown'} onOpenChange={(open) => { if (!open) setDrawer(null) }} counts={counts} returnFocusRef={returnFocus} />
      {source && <Dialog open onOpenChange={(open) => { if (!open) setSource(null) }}><DialogContent title={source} description="Authorized source detail"><p className="type-data">{SOURCE_DETAILS[source] ?? 'Source detail unavailable.'}</p></DialogContent></Dialog>}
    </main></TooltipProvider>
  )
}
