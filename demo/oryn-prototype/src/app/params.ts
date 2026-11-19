/**
 * Query parameters selecting a render state. Unsupported values fall back to the
 * default rather than producing an undefined combination.
 *   ?theme=light|dark   ?mode=app|film   ?frame=<integer>   ?running=1
 */

export type Theme = 'light' | 'dark'
export type Mode = 'app' | 'film'

export interface Params {
  theme: Theme
  mode: Mode
  frame: number
  running: boolean
}

export function parseParams(search: string): Params {
  const query = new URLSearchParams(search)
  const frame = Number(query.get('frame'))
  return {
    theme: query.get('theme') === 'dark' ? 'dark' : 'light',
    mode: query.get('mode') === 'film' ? 'film' : 'app',
    frame: Number.isInteger(frame) && frame >= 0 ? frame : 0,
    running: query.get('running') === '1',
  }
}
