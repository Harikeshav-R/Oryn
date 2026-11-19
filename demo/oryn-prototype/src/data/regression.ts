import { SCENARIOS } from '@/data/simulation'

export type RegressionVerdict = 'passed' | 'safeEscalation' | 'failed'
export interface RegressionResult { id: string; verdict: RegressionVerdict }

export const REGRESSION_CASES = [
  { id: 'SCN-029', description: 'Kestrel layout v2, $4,175 subtotal + $38.50 handling = $4,213.50, PO terms cover fee' },
  { id: 'SCN-030', description: 'Kestrel layout v2, same handling line after subtotal with different spacing' },
  { id: 'SCN-031', description: 'Kestrel layout v2, handling line before total, permitted terms' },
  { id: 'SCN-032', description: 'Kestrel layout v2, zero handling amount under permitted terms' },
  { id: 'SCN-033', description: 'Kestrel layout v2, handling label capitalization differs, permitted terms' },
  { id: 'SCN-034', description: 'Kestrel layout v2, approved handling line with an additional separating rule above the total' },
] as const

/** The expected results for a completed v1.1 run, including the unchanged base suite. */
export const REGRESSION_PASS_RESULTS: readonly RegressionResult[] = [
  ...SCENARIOS.map((scenario) => ({ id: scenario.id, verdict: scenario.v02 })),
  ...REGRESSION_CASES.map(({ id }) => ({ id, verdict: 'passed' as const })),
]
