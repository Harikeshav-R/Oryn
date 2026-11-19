export type VersionId = 'playbook-v1.0' | 'agent-v0.1' | 'agent-v0.2' | 'agent-v1.0' | 'agent-v1.1'
export interface VersionRecord {
  id: VersionId
  kind: 'Playbook' | 'Agent'
  version: string
  status: string
  detail: string
}
export const VERSION_HISTORY: readonly VersionRecord[] = [
  { id: 'playbook-v1.0', kind: 'Playbook', version: 'v1.0', status: 'Approved for Guidance', detail: 'Published playbook guidance' },
  { id: 'agent-v0.1', kind: 'Agent', version: 'v0.1', status: 'Candidate · Failed evaluation', detail: 'SIM-AP-RECON · 21 Passed · 6 Passed — Expected Safe Escalation · 1 Failed' },
  { id: 'agent-v0.2', kind: 'Agent', version: 'v0.2', status: 'Candidate · Passed evaluation', detail: 'SIM-AP-RECON · 22 Passed · 6 Passed — Expected Safe Escalation · 0 Failed' },
  { id: 'agent-v1.0', kind: 'Agent', version: 'v1.0', status: 'Released · Stage 3', detail: 'Stage 3 Supervised Assist · AP East' },
  { id: 'agent-v1.1', kind: 'Agent', version: 'v1.1', status: 'Repair', detail: 'SIM-AP-RECON-34 · 28 Passed · 6 Passed — Expected Safe Escalation · 0 Failed' },
]
export type VersionComparison = 'evaluation' | 'repair'
