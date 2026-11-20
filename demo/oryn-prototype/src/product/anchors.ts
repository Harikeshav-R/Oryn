import type { ScreenId } from '@/state'
import { DESTINATION_IDS } from './destinations'

/** People the role selector lists: every internal viewpoint with one of the four roles. */
export const ROLE_OPTION_IDS = ['priya', 'jamal', 'marcus', 'daniel', 'tomas'] as const

/**
 * Film anchor names (`data-film-anchor`) each screen renders, and the scene each route draws. A
 * film surface hides every timeline anchor that belongs to another scene with a stand-in, so the
 * capture finds one element per anchor on every frame. `anchors.test.tsx` renders every scene and
 * checks these lists against the DOM in both directions.
 */
export const SHELL_ANCHORS = [
  'role-selector',
  'search',
  'bell',
  'navigation',
  'breadcrumbs',
  'command-palette',
  ...ROLE_OPTION_IDS.map((id) => `role-option-${id}`),
  ...DESTINATION_IDS.map((id) => `nav-${id}`),
] as const

export const HOME_ANCHORS = ['home-cards', 'card-approvals', 'card-incidents', 'card-verified-outcomes', 'card-recent-changes'] as const

export const ENROLLMENT_ANCHORS = [
  'notice',
  'review-notice',
  'understand',
  'capture-consent',
  'work-applications',
  'visual-observation',
  'sharing-consent',
  'contribution',
  'continue',
  'back',
  'decline',
] as const

export const PRIVACY_ANCHORS = ['exclusions', 'retention', 'masked-fields', 'privacy-pause', 'delete-local-history', 'delete-dialog', 'delete-confirm', 'delete-cancel'] as const

export const DESKTOP_ANCHORS = [
  'browser-tabs',
  'tab-gmail',
  'tab-netsuite',
  'tab-tracker',
  'tab-slack',
  'tab-zoom',
  'tab-hubspot',
  'tray-icon',
  'companion-menu',
  'pause-observation',
  'my-privacy-link',
  'excluded-window',
  'excluded-cue',
  'dock',
] as const

/** SC02 enrollment and the desktop (SC01, SC05-SC09) stand outside the organizational shell. */
export type Scene = 'enrollment' | 'desktop' | 'privacy' | 'home' | 'pending'

const DESKTOP_ROUTES: readonly ScreenId[] = ['SC01', 'SC05', 'SC06', 'SC07', 'SC08', 'SC09']

export function sceneOf(route: ScreenId): Scene {
  if (route === 'SC02') return 'enrollment'
  if (DESKTOP_ROUTES.includes(route)) return 'desktop'
  if (route === 'SC03') return 'privacy'
  if (route === 'SC12') return 'home'
  return 'pending'
}

/** Anchor names the current route renders. */
export function sceneAnchors(route: ScreenId): readonly string[] {
  switch (sceneOf(route)) {
    case 'enrollment':
      return ENROLLMENT_ANCHORS
    case 'desktop':
      return DESKTOP_ANCHORS
    case 'privacy':
      return [...SHELL_ANCHORS, ...PRIVACY_ANCHORS]
    case 'home':
      return [...SHELL_ANCHORS, ...HOME_ANCHORS]
    case 'pending':
      return SHELL_ANCHORS
  }
}
