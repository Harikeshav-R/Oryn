import type { FilmSurface } from '@/app/FilmSurfaces'
import { Film2HealForm } from './Film2HealForm'
import { Film2HealIncident } from './Film2HealIncident'
import { Film2HealRepair } from './Film2HealRepair'
import { healViewAt } from './film2-heal-model'
import type { TypedView } from '@/film'

/**
 * F2-SC-05 the Film 2 N9 view (176 to 198 s): an agent stops on a renamed field, Oryn contains the incident, Priya
 * corrects it, Oryn proposes and tests a repair, Marcus Webb approves and the v1.1 agent resumes. Five screens share
 * the canvas, one on at a time, each a pure function of the clip-local frame (`healViewAt`); the pointer, its cyan
 * and its labels are the film overlay layer's, driven by the clip timeline. Nothing is scaled, zoomed or panned.
 */
export function Film2Heal({ frame, typed }: { frame: number; typed: TypedView | undefined }) {
  const view = healViewAt(frame)
  return (
    <section aria-label="Incident repair" data-screen="film2-heal" data-heal-screen={view.screen} className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <Film2HealForm frame={frame} view={view} typed={typed} />
      <Film2HealIncident frame={frame} view={view} />
      <Film2HealRepair frame={frame} view={view} />
    </section>
  )
}

export const Film2HealSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Heal frame={resolved.frame} typed={resolved.view.texts['supplier-invoice-field']} />
  </div>
)
