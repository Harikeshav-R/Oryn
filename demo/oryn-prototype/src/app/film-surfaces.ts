import { ProductFilmSurface } from '@/product/FilmProduct'
import { RuntimeCheckSurface, type FilmSurface } from './FilmSurfaces'
import { Film2AgentDetailSurface } from '@/product/Film2AgentDetail'
import { Film2AgentWallSurface } from '@/product/Film2AgentWall'
import { Film2VerifySurface } from '@/product/Film2Verify'
import { Film2GuideSurface } from '@/product/Film2Guide'
import { Film2HealSurface } from '@/product/Film2Heal'
import { Film2WorkSurface } from '@/product/Film2Work'
import { Film2ObserveSurface } from '@/product/Film2Observe'
import { Film2LearnSurface } from '@/product/Film2Learn'
import { Film2ValueSurface } from '@/product/Film2Value'

/**
 * Capturable surfaces by `<cut>/<clip-id>`. A product clip registers its surface here when the
 * screen it films is built; the capture script reports an unregistered clip instead of filming
 * a stand-in.
 */
export const FILM_SURFACES: Readonly<Record<string, FilmSurface>> = {
  'sample/runtime-check': RuntimeCheckSurface,
  'hackathon/hk-h2-problem': ProductFilmSurface,
  'hackathon/hk-h4a-enroll': ProductFilmSurface,
  'hackathon/hk-h4b-observe': ProductFilmSurface,
  'hackathon/hk-h4c-playbook': ProductFilmSurface,
  'hackathon/hk-h4d-agent': ProductFilmSurface,
  'hackathon/hk-h4e-simulate': ProductFilmSurface,
  'hackathon/hk-h4f0-agent-run': ProductFilmSurface,
  'hackathon/hk-h4f-job': ProductFilmSurface,
  'hackathon/hk-h4g-heal': ProductFilmSurface,
  'hackathon/hk-h4h-breadth': ProductFilmSurface,
  'launch/lk-l2-chaos': ProductFilmSurface,
  'launch/lk-l4-privacy': ProductFilmSurface,
  'launch/lk-l5-observe': ProductFilmSurface,
  'launch/lk-l6-discover': ProductFilmSurface,
  'launch/lk-l7-create': ProductFilmSurface,
  'launch/lk-l8-simulate': ProductFilmSurface,
  'launch/lk-l9-run': ProductFilmSurface,
  'launch/lk-l10-heal': ProductFilmSurface,
  'launch/lk-l11-breadth': ProductFilmSurface,
  'film2/f2-n2-work': Film2WorkSurface,
  'film2/f2-n3-observe': Film2ObserveSurface,
  'film2/f2-n5-learn': Film2LearnSurface,
  'film2/f2-n6-agent-detail': Film2AgentDetailSurface,
  'film2/f2-n6-agent-wall': Film2AgentWallSurface,
  'film2/f2-n7-verify': Film2VerifySurface,
  'film2/f2-n8-guide': Film2GuideSurface,
  'film2/f2-n9-heal': Film2HealSurface,
  'film2/f2-n11-value': Film2ValueSurface,
  'sample/shell-tour': ProductFilmSurface,
}
