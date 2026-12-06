import { expect, test } from 'bun:test'
import { clipsOf } from './clips'
import { FILM_SURFACES } from '../src/app/film-surfaces'
import { ProductFilmSurface } from '../src/product/FilmProduct'

test('existing product cut registrations retain their timing and surfaces', () => {
  const expected = {
    hackathon: [
      ['hk-h2-problem', 26, 780], ['hk-h4a-enroll', 82, 180], ['hk-h4b-observe', 88, 210],
      ['hk-h4c-playbook', 95, 210], ['hk-h4d-agent', 102, 210], ['hk-h4e-simulate', 109, 240],
      ['hk-h4f0-agent-run', 117, 150], ['hk-h4f-job', 122, 330], ['hk-h4g-heal', 133, 420], ['hk-h4h-breadth', 147, 480],
    ],
    launch: [
      ['lk-l2-chaos', 10, 360], ['lk-l4-privacy', 32, 360], ['lk-l5-observe', 44, 360],
      ['lk-l6-discover', 56, 480], ['lk-l7-create', 72, 540], ['lk-l8-simulate', 90, 480],
      ['lk-l9-run', 106, 525], ['lk-l10-heal', 123.5, 615], ['lk-l11-breadth', 144, 600],
    ],
  } as const
  for (const cut of ['hackathon', 'launch'] as const) {
    expect(clipsOf(cut).map(({ clipId, startSeconds, frames }) => [clipId, startSeconds, frames])).toEqual(expected[cut].map((row) => [...row]))
    for (const [id] of expected[cut]) expect(FILM_SURFACES[`${cut}/${id}`]).toBe(ProductFilmSurface)
  }
})
