import { Link } from 'react-router-dom'
import { TELEGRAM } from '../data/contacts.js'

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link className="header__logo" to="/">
          Nikita<span>.dev</span>
        </Link>
        <nav className="header__nav" aria-label="Розділи">
          <a href="#works">Роботи</a>
          <a href="#prices">Ціни</a>
        </nav>
        <a className="button button--dark header__cta" href={TELEGRAM} target="_blank" rel="noopener noreferrer">
          Написати <span className="arrow">↗</span>
        </a>
      </div>
    </header>
  )
}
