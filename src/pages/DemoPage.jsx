import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CTA, NICHES } from '../data/niches.js'
import { loadFont } from '../lib/loadFont.js'
import { textOn } from '../lib/contrast.js'
import { TELEGRAM } from '../data/contacts.js'
import './demo.css'

const REVIEWS = {
  coffee: [
    { text: 'Найкращий капучино в районі, і завжди є місце посидіти з ноутбуком.', who: 'Олена, гостя' },
    { text: 'Беру фільтр щоранку дорогою на роботу. Швидко і смачно.', who: 'Андрій, гість' },
  ],
  nails: [
    { text: 'Покриття тримається три тижні, майстриня дуже уважна.', who: 'Ірина, клієнтка' },
    { text: 'Зручно, що можна записатися онлайн на вечір.', who: 'Марія, клієнтка' },
  ],
  sto: [
    { text: 'Назвали ціну до ремонту і не додали нічого зверху.', who: 'Віктор, клієнт' },
    { text: 'Показали старі деталі, все пояснили. Приїду ще.', who: 'Сергій, клієнт' },
  ],
  dental: [
    { text: 'Лікувала зуб без болю, лікар усе пояснив перед початком.', who: 'Наталія, пацієнтка' },
    { text: 'Чистка швидко, ціна як на сайті.', who: 'Олег, пацієнт' },
  ],
}

/** A full demo landing for one niche. `name` is already trimmed/cut. */
export default function DemoPage({ nicheId, name, framed = false }) {
  const n = NICHES[nicheId]
  const { bg, fg, accent } = n.palette
  // Framed copies on the home page must not add h1/h2s to its outline.
  const H1 = framed ? 'p' : 'h1'
  const H2 = framed ? 'p' : 'h2'

  useEffect(() => {
    loadFont(n.fonts.display)
    loadFont(n.fonts.body)
  }, [n])

  return (
    <div
      className={`demo demo--${nicheId} demo--${n.heroVariant}`}
      data-testid="demo-page"
      style={{
        '--d-bg': bg,
        '--d-fg': fg,
        '--d-accent': accent,
        '--d-on-accent': textOn(accent, n.palette),
        '--d-display': `'${n.fonts.display}', var(--font-body)`,
        '--d-body': `'${n.fonts.body}', var(--font-body)`,
      }}
    >
      {!framed && (
        <div className="demo__banner">
          <Link to="/">← назад</Link>
          <span className="demo__banner-label">Демо від Nikita.dev</span>
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer">
            Хочу такий сайт ↗
          </a>
        </div>
      )}

      <header className="demo__nav">
        <span className="demo__logo">{name}</span>
        <nav>
          <a href="#d-services">Послуги</a>
          <a href="#d-contacts">Контакти</a>
        </nav>
      </header>

      <section className="demo__hero">
        <p className="demo__eyebrow">{n.label} · Київ</p>
        <H1 className="demo__title" data-testid="demo-title">
          {name}
        </H1>
        <p className="demo__tagline">{n.tagline}</p>
        <a className="demo__button" href="#" aria-disabled="true" onClick={(e) => e.preventDefault()}>
          {CTA[nicheId]}
        </a>
      </section>

      <section className="demo__section" id={framed ? undefined : 'd-services'}>
        <H2 className="demo__h2">Послуги та ціни</H2>
        <ul className="demo__services">
          {n.services.map((s) => (
            <li key={s.name}>
              <span>{s.name}</span>
              <span className="demo__dots" aria-hidden="true" />
              <span className="demo__price">{s.price}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="demo__section">
        <H2 className="demo__h2">Чому ми</H2>
        <ol className="demo__perks">
          {n.perks.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </section>

      <section className="demo__section">
        <H2 className="demo__h2">Відгуки</H2>
        <div className="demo__reviews">
          {REVIEWS[nicheId].map((r) => (
            <figure key={r.who}>
              <blockquote>«{r.text}»</blockquote>
              <figcaption>{r.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="demo__section demo__footer" id={framed ? undefined : 'd-contacts'}>
        <div>
          <H2 className="demo__h2">Як нас знайти</H2>
          <p>{n.address}</p>
          <p>{n.hours}</p>
        </div>
        <p className="demo__phone">+380 00 000 00 00 · контакти-заглушки</p>
      </footer>
    </div>
  )
}
