import type { FilmSurface } from '@/app/FilmSurfaces'
import { Film2LearnCards } from './Film2LearnCards'
import { Film2LearnRun } from './Film2LearnRun'
import { learnViewAt } from './film2-learn-model'

/**
 * F2-SC-06 the Film 2 N5 Learn sequence (68 to 96 s): demonstrations, the Workflow Candidate, Marcus Webb's playbook
 * approval, the agent draft, the approved SIM-AP-RECON run and Marcus's separate agent approval. Five screens share the
 * canvas, one on at a time, each a pure function of the clip-local frame (`learnViewAt`); the pointer and its label are the
 * film overlay layer's, driven by the clip timeline. Nothing is scaled, zoomed or panned.
 */
export function Film2Learn({ frame }: { frame: number }) {
  const view = learnViewAt(frame)
  return (
    <section aria-label="Learn" data-screen="film2-learn" data-learn-screen={view.screen} className="overflow-hidden bg-background text-foreground" style={{ position: 'absolute', left: 0, top: 0, width: 1280, height: 720 }}>
      <Film2LearnCards frame={frame} view={view} />
      <Film2LearnRun frame={frame} view={view} />
    </section>
  )
}

export const Film2LearnSurface: FilmSurface = ({ resolved }) => (
  <div data-theme={resolved.state.theme} style={{ position: 'absolute', inset: 0 }}>
    <Film2Learn frame={resolved.frame} />
  </div>
)
