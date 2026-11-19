import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NICHES, NICHE_IDS, previewName, toDomain } from '../data/niches.js'
import { loadFont } from '../lib/loadFont.js'
import { TELEGRAM } from '../data/contacts.js'
import MiniSite from './MiniSite.jsx'

// Already loaded by index.html.
const SITE_FONTS = new Set(['Literata', 'Golos Text'])

export default function Hero() {
  const [nicheId, setNicheId] = useState('coffee')
  const [input, setInput] = useState('')
  const [assembly, setAssembly] = useState(0)

  const niche = NICHES[nicheId]
  const name = previewName(input, nicheId)

  // Called on hover/focus (head start) and again on click, before the state change,
  // so the font request is in flight before the MiniSite starts assembling.
  function warmFonts(id) {
    const { display, body } = NICHES[id].fonts
    for (const family of new Set([display, body])) {
      if (!SITE_FONTS.has(family)) loadFont(family)
    }
  }

  function pickNiche(id) {
    warmFonts(id)
    if (id === nicheId) return
    setNicheId(id)
    setAssembly((k) => k + 1)
  }

  const fieldLength = Array.from(input || niche.defaultName).length

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__text">
          <p className="label hero__kicker">Веб-розробник · Київ</p>
          <h1 id="hero-title" className="hero__title">
            Сайт для{' '}
            <span className="hero__slot">
              «
              <input
                className="hero__field"
                type="text"
                aria-label="Назва вашого бізнесу"
                placeholder={niche.defaultName}
                value={input}
                maxLength={60}
                size={Math.max(5, fieldLength)}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="done"
                onChange={(e) => setInput(e.target.value)}
              />
              »,
            </span>{' '}
            який приводить клієнтів.
          </h1>
        </div>

        <div className="hero__niches">
          <p className="label" id="niche-label">
            Впишіть назву й оберіть нішу
          </p>
          <div className="niches" role="group" aria-labelledby="niche-label">
            {NICHE_IDS.map((id, i) => (
              <span key={id} className="niches__item">
                {i > 0 && (
                  <span className="niches__sep" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  className="niches__button"
                  aria-pressed={id === nicheId}
                  onClick={() => pickNiche(id)}
                  onPointerEnter={() => warmFonts(id)}
                  onFocus={() => warmFonts(id)}
                >
                  {NICHES[id].label}
                </button>
              </span>
            ))}
          </div>
        </div>

        <figure className="frame hero__preview" aria-label={`Приклад сайту: ${name}`}>
          <div className="frame__bar">
            <span className="frame__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="frame__url">{toDomain(name)}</span>
          </div>
          <MiniSite nicheId={nicheId} name={name} animateKey={assembly} />
        </figure>

        <div className="hero__actions">
          <a className="button button--primary" href={TELEGRAM} target="_blank" rel="noopener noreferrer">
            Хочу такий сайт <span className="arrow">↗</span>
          </a>
          {input.trim() && (
            <Link className="work__link" to={`/demo/${nicheId}?name=${encodeURIComponent(name)}`}>
              Відкрити демо <span className="arrow">↗</span>
            </Link>
          )}
          <p className="label hero__note">Лендинг від 3 500 грн · від 5 днів</p>
        </div>
      </div>
    </section>
  )
}
