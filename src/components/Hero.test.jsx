import { beforeEach, describe, it, expect } from 'vitest'
import { render, screen, fireEvent, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Hero from './Hero.jsx'

const field = () => screen.getByRole('textbox', { name: 'Назва вашого бізнесу' })
const mini = () => screen.getByTestId('minisite')
const niche = (label) => screen.getByRole('button', { name: label })

describe('Hero', () => {
  beforeEach(() => {
    document.head.querySelectorAll('link[id^="font-"]').forEach((l) => l.remove())
  })

  it('mirrors the typed name into the field, the MiniSite and the domain', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    fireEvent.change(field(), { target: { value: 'Кава Тут' } })
    expect(field()).toHaveValue('Кава Тут')
    expect(within(mini()).getAllByText('Кава Тут').length).toBeGreaterThan(0)
    expect(screen.getByText('kavatut.kyiv.ua')).toBeInTheDocument()
  })

  it('starts on coffee with an empty field and the default name as placeholder', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    expect(field()).toHaveValue('')
    expect(field()).toHaveAttribute('placeholder', 'Зерно')
    expect(niche('Кав’ярня')).toHaveAttribute('aria-pressed', 'true')
    expect(within(mini()).getAllByText('Зерно').length).toBeGreaterThan(0)
    expect(screen.getByText('zerno.kyiv.ua')).toBeInTheDocument()
  })

  it('renders HTML in the name as plain text', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    fireEvent.change(field(), { target: { value: '<b>x</b>' } })
    expect(mini().querySelector('b')).toBeNull()
    expect(within(mini()).getAllByText('<b>x</b>').length).toBeGreaterThan(0)
  })

  it('switches niche: only the clicked one is pressed, default name shown', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    fireEvent.click(niche('СТО'))
    for (const label of ['Кав’ярня', 'Манікюр', 'СТО', 'Стоматологія']) {
      expect(niche(label)).toHaveAttribute('aria-pressed', label === 'СТО' ? 'true' : 'false')
    }
    expect(field()).toHaveValue('')
    expect(field()).toHaveAttribute('placeholder', 'Гараж 17')
    expect(within(mini()).getAllByText('Гараж 17').length).toBeGreaterThan(0)
  })

  it('remounts the MiniSite on every niche change so the assembly replays', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    const first = mini()
    fireEvent.click(niche('СТО'))
    const second = mini()
    fireEvent.click(niche('Манікюр'))
    const third = mini()
    expect(second).not.toBe(first)
    expect(third).not.toBe(second)
    expect(within(third).getAllByText('Лак & Шовк').length).toBeGreaterThan(0)
  })

  it('does not replay the assembly while typing', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    const before = mini()
    fireEvent.change(field(), { target: { value: 'Кава' } })
    expect(mini()).toBe(before)
  })

  it('loads the niche fonts on niche change', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    expect(document.getElementById('font-oswald')).toBeNull()
    fireEvent.click(niche('СТО'))
    expect(document.getElementById('font-oswald')).not.toBeNull()
  })

  it('starts loading a niche font on focus, before the switch', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    fireEvent.focus(niche('Манікюр'))
    expect(document.getElementById('font-tenor-sans')).not.toBeNull()
    expect(niche('Манікюр')).toHaveAttribute('aria-pressed', 'false')
  })

  it('tab order: field → 4 niches → CTA to Telegram', () => {
    const { container } = render(<MemoryRouter><Hero /></MemoryRouter>)
    const focusable = [
      ...container.querySelectorAll('a[href], button, input, select, textarea, [tabindex]'),
    ].filter((el) => !el.disabled && el.getAttribute('tabindex') !== '-1')
    expect(focusable.some((el) => Number(el.getAttribute('tabindex')) > 0)).toBe(false)
    expect(focusable.slice(0, 6).map((el) => el.getAttribute('aria-label') || el.textContent)).toEqual([
      'Назва вашого бізнесу',
      'Кав’ярня',
      'Манікюр',
      'СТО',
      'Стоматологія',
      'Хочу такий сайт ↗',
    ])
    expect(focusable[5]).toHaveAttribute('href', 'https://t.me/niikita_dev')
  })

  it('offers «Відкрити демо» only after a name is typed, with the name in the URL', () => {
    render(<MemoryRouter><Hero /></MemoryRouter>)
    expect(screen.queryByRole('link', { name: /Відкрити демо/ })).toBeNull()
    fireEvent.change(screen.getByLabelText('Назва вашого бізнесу'), { target: { value: 'Кава & Ко' } })
    expect(screen.getByRole('link', { name: /Відкрити демо/ })).toHaveAttribute(
      'href',
      `/demo/coffee?name=${encodeURIComponent('Кава & Ко')}`,
    )
  })
})
