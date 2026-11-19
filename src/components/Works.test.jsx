import { act, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import Works from './Works.jsx'
import { NICHES, NICHE_IDS } from '../data/niches.js'

let observers = []
class FakeIO {
  constructor(cb) {
    this.cb = cb
    observers.push(this)
  }
  observe(el) {
    this.el = el
  }
  disconnect() {}
  fire() {
    this.cb([{ isIntersecting: true, target: this.el }])
  }
}

beforeEach(() => {
  observers = []
  globalThis.IntersectionObserver = FakeIO
})
afterEach(() => {
  delete globalThis.IntersectionObserver
})

const renderWorks = () =>
  render(
    <MemoryRouter>
      <Works />
    </MemoryRouter>,
  )

describe('Works', () => {
  it('renders 4 frames in NICHE_IDS order with links to /demo/<id>', () => {
    renderWorks()
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(4)
    items.forEach((item, i) => {
      const id = NICHE_IDS[i]
      expect(within(item).getByText(NICHES[id].defaultName, { selector: 'h3' })).toBeInTheDocument()
      expect(within(item).getByRole('link', { name: /Відкрити/ })).toHaveAttribute('href', `/demo/${id}`)
    })
  })

  it('keeps frames empty (palette plane only) until in view, inert and aria-hidden', () => {
    const { container } = renderWorks()
    const frames = container.querySelectorAll('[data-testid="work-frame"]')
    expect(frames).toHaveLength(4)
    frames.forEach((f, i) => {
      expect(f).toHaveAttribute('inert')
      expect(f).toHaveAttribute('aria-hidden', 'true')
      expect(f.style.background).not.toBe('')
      expect(f.querySelector('[data-testid="demo-page"]')).toBeNull()
      expect(f.dataset.niche).toBe(NICHE_IDS[i])
    })
  })

  it('renders the demo inside a frame once it comes into view', () => {
    const { container } = renderWorks()
    act(() => observers[0].fire())
    const first = container.querySelectorAll('[data-testid="work-frame"]')[0]
    expect(first.querySelector('[data-testid="demo-page"]')).not.toBeNull()
  })
})
