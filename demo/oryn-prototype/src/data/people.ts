import type { Role } from './labels'

/**
 * DAT-01 (people and organization). Names, titles and roles are exact fixture strings.
 * `role` is the demo viewpoint, never an authorization: a role confers no authority.
 * Dana Whitfield is an external supplier representative and has no internal role.
 */
export interface Person {
  id: string
  name: string
  title: string
  /** Internal role. `null` for the external supplier representative. */
  role: Role | 'SME' | null
}

export const PEOPLE: readonly Person[] = [
  { id: 'priya', name: 'Priya Nair', title: 'AP Specialist', role: 'Employee' },
  { id: 'jamal', name: 'Jamal Carter', title: 'AP Specialist', role: 'Employee' },
  { id: 'marcus', name: 'Marcus Webb', title: 'AP Manager', role: 'Workflow Owner' },
  { id: 'elena', name: 'Elena Ruiz', title: 'Senior Accountant', role: 'SME' },
  { id: 'daniel', name: 'Daniel Okafor', title: 'Controller', role: 'Approver' },
  { id: 'tomas', name: 'Tomas Reyes', title: 'IT/Security Admin', role: 'Admin' },
  { id: 'dana', name: 'Dana Whitfield', title: 'Kestrel Components', role: null },
]

export const ORGANIZATION = 'Calder & Vance Supply Co.'
export const ORGANIZATION_SELECTOR = 'Calder & Vance'
export const TEAM = 'AP East'

/** Required reason when a Tier 3 decision is attempted without valid delegation (RT-02). */
export const TIER3_REASON = 'Requires Tier 3 approval - Daniel Okafor'

/** Initials for the avatar fallback: first letters of up to two words, ignoring "&". */
export function initials(name: string): string {
  const words = name.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word))
  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}
