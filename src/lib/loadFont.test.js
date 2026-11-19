import { describe, it, expect, beforeEach } from 'vitest'
import { loadFont } from './loadFont.js'

describe('loadFont', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
  })

  it('adds one stylesheet link with weights and display=swap', () => {
    loadFont('Golos Text')
    const links = document.head.querySelectorAll('link[rel="stylesheet"]')
    expect(links).toHaveLength(1)
    expect(links[0].href).toContain('family=Golos+Text')
    expect(links[0].href).toContain('wght@400;500')
    expect(links[0].href).toContain('display=swap')
  })

  it('is idempotent per family', () => {
    loadFont('Oswald')
    loadFont('Oswald')
    expect(document.head.querySelectorAll('link')).toHaveLength(1)
    loadFont('Literata')
    expect(document.head.querySelectorAll('link')).toHaveLength(2)
  })
})
