// Regression tests for the final whole-branch review findings.
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'
import Hero from './components/Hero.jsx'
import DemoPage from './pages/DemoPage.jsx'
import { NICHES, NICHE_IDS } from './data/niches.js'
import { loadFont } from './lib/loadFont.js'
import { TELEGRAM } from './data/contacts.js'

const at = (url) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  )

const allStrings = (v) =>
  typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(allStrings) : []

describe('final review fixes', () => {
  it('I2: loadFont skips families index.html already loads', () => {
    const before = document.head.querySelectorAll('link').length
    loadFont('Literata')
    loadFont('Golos Text')
    expect(document.head.querySelectorAll('link').length).toBe(before)
  })

  it.each(['/foo', '/demo', '/index.html'])('I3: unknown URL %s shows the home page', (url) => {
    at(url)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Сайт для')
  })

  it('I4: niche separators trail the button, so no row starts with «/»', () => {
    const { container } = render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>,
    )
    const items = [...container.querySelectorAll('.niches__item')]
    items.forEach((item) => expect(item.firstElementChild.tagName).toBe('BUTTON'))
    expect(items.at(-1).querySelector('.niches__sep')).toBeNull()
  })

  it('M1/M2: niche copy uses a typographic apostrophe and no Russianisms', () => {
    const text = allStrings(NICHES).join('\n')
    expect(text).not.toMatch(/[А-Яа-яІіЇїЄєҐґ]'[А-Яа-яІіЇїЄєҐґ]/)
    expect(text).not.toMatch(/локальних/)
  })

  it('M11: prices never break between digits or before «грн»', () => {
    NICHE_IDS.forEach((id) =>
      NICHES[id].services.forEach((s) => expect(s.price).not.toMatch(/\d \d|\d грн| \d/)),
    )
  })

  it('M3: framed demos carry no ids', () => {
    const { container } = render(
      <MemoryRouter>
        <DemoPage nicheId="sto" name="Гараж 17" framed />
      </MemoryRouter>,
    )
    expect(container.querySelectorAll('[id]')).toHaveLength(0)
  })

  it('M5: demo pages link to Nikita’s Telegram', () => {
    at('/demo/dental')
    expect(screen.getByRole('link', { name: /Хочу такий сайт/ })).toHaveAttribute('href', TELEGRAM)
  })

  it('M7: demo pages set their own document title', () => {
    at('/demo/sto?name=Мотор')
    expect(document.title).toBe('Мотор — демо · Nikita.dev')
  })

  it('M8: Works links have distinct accessible names', () => {
    at('/')
    const names = screen.getAllByRole('link', { name: /Відкрити демо/ }).map((a) => a.textContent + a.getAttribute('aria-label'))
    expect(new Set(names).size).toBe(names.length)
    expect(names.length).toBeGreaterThanOrEqual(4)
  })

  it('M7: home restores its title after a demo', () => {
    at('/')
    expect(document.title).toBe('Nikita.dev — сайти для малого бізнесу в Києві')
  })
})
