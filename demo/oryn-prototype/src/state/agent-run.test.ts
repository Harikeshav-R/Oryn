import { describe, expect, test } from 'bun:test'
import { jobCounts, reconstruct, transition } from '@/state'

describe('agent run submission', () => {
  test('submission does not claim independent verification or change the job ledger', () => {
    const initial = reconstruct('ST09')
    const message = transition(initial, { type: 'OPEN_MESSAGE', record: 'INV-48210' })
    const begin = transition(message.state, { type: 'AGENT_RUN_BEGIN' })
    expect(begin.ok).toBe(true)
    const opened = transition(begin.state, { type: 'OPEN_AGENT_PO' })
    expect(opened.ok).toBe(true)
    const match = transition(opened.state, { type: 'MATCH_PO' })
    expect(match.ok).toBe(true)
    const submitted = transition(match.state, { type: 'AGENT_SUBMIT' })
    expect(submitted.ok).toBe(true)
    expect(submitted.state.ui.app.agentRun.status).toBe('submitted')
    expect(jobCounts(submitted.state)).toEqual(jobCounts(initial))
    expect(submitted.state.job.outcomes).toEqual(initial.job.outcomes)
    expect(submitted.state.readback).toEqual(initial.readback)
  })
})
