import { FPS } from './frame'

/**
 * Deterministic film typing (RT-03 subset needed by CMP-04). Characters appear at
 * 28-34 chars/s. Each character's interval comes from a stateless hash of
 * (seed, target, index), so the revealed prefix is a pure function of the frame:
 * seeking forward, backward or rendering a single frame gives identical characters.
 * Intervals are positive, so character times are strictly monotonic.
 */
export const TYPE_MIN_CPS = 28
export const TYPE_MAX_CPS = 34

/** FNV-1a over the target text and indices, finished with an integer avalanche. No state, no Math.random. */
function hash(seed: number, target: string, index: number): number {
  let h = 0x811c9dc5 ^ seed
  for (let i = 0; i < target.length; i += 1) {
    h = Math.imul(h ^ target.charCodeAt(i), 0x01000193)
  }
  h = Math.imul(h ^ index, 0x85ebca6b)
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35)
  h ^= h >>> 16
  return h >>> 0
}

/** Text revealed `frame - startFrame` frames after the type event starts. Counts code points, never splits one. */
export function typedText(text: string, seed: number, target: string, frame: number, startFrame = 0): string {
  const elapsed = (frame - startFrame) / FPS
  if (elapsed <= 0) return ''
  const chars = Array.from(text)
  let shown = 0
  let t = 0
  for (let i = 0; i < chars.length; i += 1) {
    const unit = hash(seed, target, i) / 0x100000000
    t += 1 / (TYPE_MIN_CPS + unit * (TYPE_MAX_CPS - TYPE_MIN_CPS))
    if (t > elapsed) break
    shown = i + 1
  }
  return chars.slice(0, shown).join('')
}
