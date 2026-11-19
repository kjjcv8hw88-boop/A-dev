import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../App.jsx'
import { NICHES, NICHE_IDS } from '../data/niches.js'
import { contrast } from '../lib/contrast.js'

const at = (url) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  )

const title = () => screen.getByTestId('demo-title')

describe('/demo/:id', () => {
  it('shows the default business with the demo banner and a back link', () => {
    at('/demo/sto')
    expect(title()).toHaveTextContent('Гараж 17')
    expect(screen.getByText(/Демо від Nikita\.dev/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /← назад/ })).toHaveAttribute('href', '/')
  })

  it('renders ?name= as text, never as HTML', () => {
    const { container } = at('/demo/sto?name=%3Cb%3Ex%3C%2Fb%3E')
    expect(title()).toHaveTextContent('<b>x</b>')
    expect(container.querySelector('[data-testid="demo-page"] b')).toBeNull()
  })

  it('cuts a 200-char name to 32 and falls back on empty', () => {
    at(`/demo/coffee?name=${'a'.repeat(200)}`)
    expect(title().textContent).toHaveLength(32)
  })

  it('empty ?name= uses the default name', () => {
    at('/demo/coffee?name=')
    expect(title()).toHaveTextContent('Зерно')
  })

  it('unknown id renders the home page', () => {
    at('/demo/unknown')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Сайт для')
    expect(screen.queryByText(/Демо від Nikita\.dev/)).toBeNull()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it.each(NICHE_IDS)('%s: 3 services with prices, 3 perks, address and hours', (id) => {
    at(`/demo/${id}`)
    const n = NICHES[id]
    n.services.forEach((s) => {
      expect(screen.getByText(s.name)).toBeInTheDocument()
      expect(screen.getAllByText(s.price, { normalizer: (t) => t.trim() }).length).toBeGreaterThan(0)
    })
    n.perks.forEach((p) => expect(screen.getByText(p)).toBeInTheDocument())
    expect(screen.getAllByText(n.address).length).toBeGreaterThan(0)
    expect(screen.getAllByText(n.hours).length).toBeGreaterThan(0)
  })

  it.each(NICHE_IDS)('%s: CTA text colour reaches 4.5:1 on the accent', (id) => {
    at(`/demo/${id}`)
    const page = screen.getByTestId('demo-page')
    const on = page.style.getPropertyValue('--d-on-accent')
    expect(on).toMatch(/^#[0-9a-f]{6}$/i)
    expect(contrast(NICHES[id].palette.accent, on)).toBeGreaterThanOrEqual(4.5)
  })
})
