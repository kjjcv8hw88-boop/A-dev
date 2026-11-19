import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { NICHE_IDS } from '../data/niches.js'
import MiniSite from './MiniSite.jsx'

function contrast(a, b) {
  const lum = (css) => {
    const [r, g, b] = css.startsWith('#')
      ? [1, 3, 5].map((i) => parseInt(css.slice(i, i + 2), 16))
      : css.match(/\d+/g).map(Number)
    const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  }
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('MiniSite', () => {
  it.each(NICHE_IDS)('%s button text reaches 4.5:1 on its accent', (id) => {
    render(<MiniSite nicheId={id} name="Тест" animateKey={0} />)
    const style = screen.getByTestId('minisite').style
    const ratio = contrast(style.getPropertyValue('--m-accent'), style.getPropertyValue('--m-on-accent'))
    expect(ratio).toBeGreaterThanOrEqual(4.5)
  })
})
