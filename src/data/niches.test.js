import { describe, it, expect } from 'vitest'
import { NICHE_IDS, NICHES, previewName, toDomain } from './niches.js'

describe('niches', () => {
  it('has ordered ids', () => {
    expect(NICHE_IDS).toEqual(['coffee', 'nails', 'sto', 'dental'])
  })

  it('previewName', () => {
    expect(previewName('', 'sto')).toBe('Гараж 17')
    expect(previewName('   ', 'dental')).toBe('Посмішка Плюс')
    expect(previewName('  Зерно ', 'coffee')).toBe('Зерно')
    expect(previewName('x'.repeat(60), 'coffee')).toHaveLength(32)
  })

  it('previewName cuts by code points, never splitting an emoji', () => {
    expect(previewName('x'.repeat(31) + '🙂y', 'coffee')).toBe('x'.repeat(31) + '🙂')
  })

  it('toDomain', () => {
    expect(toDomain('Зерно')).toBe('zerno.kyiv.ua')
    expect(toDomain('Гараж 17')).toBe('harazh17.kyiv.ua')
    expect(toDomain('Щастя')).toBe('shchastia.kyiv.ua')
    expect(toDomain('<b>x</b>')).toBe('bxb.kyiv.ua')
    expect(toDomain('!!! 🙂')).toBe('site.kyiv.ua')
    expect(toDomain('Coffee Lab')).toBe('coffeelab.kyiv.ua')
    expect(toDomain('Я'.repeat(30))).toBe('ia'.repeat(10) + '.kyiv.ua')
  })

  it('every niche is complete', () => {
    const hex = /^#[0-9a-fA-F]{6}$/
    const pool = ['Literata', 'Golos Text', 'Oswald', 'Tenor Sans']
    for (const id of NICHE_IDS) {
      const n = NICHES[id]
      expect(n.id).toBe(id)
      expect(n.services).toHaveLength(3)
      expect(n.perks).toHaveLength(3)
      for (const s of n.services) {
        expect(s.name).toBeTruthy()
        expect(s.price).toBeTruthy()
      }
      for (const k of ['bg', 'fg', 'accent']) expect(n.palette[k]).toMatch(hex)
      expect(pool).toContain(n.fonts.display)
      expect(pool).toContain(n.fonts.body)
      expect(['light', 'dark']).toContain(n.heroVariant)
      expect(n.address && n.hours && n.tagline && n.label).toBeTruthy()
    }
    expect(NICHES.sto.heroVariant).toBe('dark')
    expect(NICHES.sto.fonts.display).toBe('Oswald')
  })
})
