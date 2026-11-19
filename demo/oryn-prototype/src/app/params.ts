/**
 * Query parameters selecting a render state. Unsupported values fall back to the
 * default rather than producing an undefined combination.
 *   ?theme=light|dark   ?mode=app|film   ?frame=<integer>   ?running=1
 *   ?view=foundation|controls   ?open=role  (controls view: start with the role menu open)
 */

export type Theme = 'light' | 'dark'
export type Mode = 'app' | 'film'
export type View = 'foundation' | 'controls'

export interface Params {
  theme: Theme
  mode: Mode
  frame: number
  running: boolean
  view: View
  roleOpen: boolean
}

export function parseParams(search: string): Params {
  const query = new URLSearchParams(search)
  const frame = Number(query.get('frame'))
  return {
    theme: query.get('theme') === 'dark' ? 'dark' : 'light',
    mode: query.get('mode') === 'film' ? 'film' : 'app',
    frame: Number.isInteger(frame) && frame >= 0 ? frame : 0,
    running: query.get('running') === '1',
    view: query.get('view') === 'controls' ? 'controls' : 'foundation',
    roleOpen: query.get('open') === 'role',
  }
}
