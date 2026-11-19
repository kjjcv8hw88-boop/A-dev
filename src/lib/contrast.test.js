import { describe, expect, it } from 'vitest'
import { NICHES, NICHE_IDS } from '../data/niches.js'
import { contrast, textOn } from './contrast.js'

describe('textOn', () => {
  it.each(NICHE_IDS)('%s: demo button text reaches 4.5:1 on its accent', (id) => {
    const p = NICHES[id].palette
    expect(contrast(p.accent, textOn(p.accent, p))).toBeGreaterThanOrEqual(4.5)
  })
})
