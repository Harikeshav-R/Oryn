import { RuntimeCheckSurface, type FilmSurface } from './FilmSurfaces'

/**
 * Capturable surfaces by `<cut>/<clip-id>`. A product clip registers its surface here when the
 * screen it films is built; the capture script reports an unregistered clip instead of filming
 * a stand-in.
 */
export const FILM_SURFACES: Readonly<Record<string, FilmSurface>> = {
  'sample/runtime-check': RuntimeCheckSurface,
}
