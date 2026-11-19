import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Header from './Header.jsx'

describe('Header', () => {
  it('logo routes home, Написати opens Telegram', () => {
    render(
      <MemoryRouter initialEntries={['/demo/sto']}>
        <Header />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Nikita.dev' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'Написати ↗' })).toHaveAttribute('href', 'https://t.me/niikita_dev')
  })
})
