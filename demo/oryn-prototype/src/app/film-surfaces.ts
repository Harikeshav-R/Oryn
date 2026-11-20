import { ProductFilmSurface } from '@/product/FilmProduct'
import { RuntimeCheckSurface, type FilmSurface } from './FilmSurfaces'

/**
 * Capturable surfaces by `<cut>/<clip-id>`. A product clip registers its surface here when the
 * screen it films is built; the capture script reports an unregistered clip instead of filming
 * a stand-in.
 */
export const FILM_SURFACES: Readonly<Record<string, FilmSurface>> = {
  'sample/runtime-check': RuntimeCheckSurface,
  'hackathon/hk-h4a-enroll': ProductFilmSurface,
  'launch/lk-l4-privacy': ProductFilmSurface,
  'sample/shell-tour': ProductFilmSurface,
}
