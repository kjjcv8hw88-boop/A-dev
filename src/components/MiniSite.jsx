import { NICHES } from '../data/niches.js'

const CTA = {
  coffee: 'Забронювати столик',
  nails: 'Записатися',
  sto: 'Записатися на ремонт',
  dental: 'Записатися на огляд',
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Simplified niche site for the hero preview. `name` is already trimmed/cut. */
export default function MiniSite({ nicheId, name, animateKey }) {
  const n = NICHES[nicheId]
  const { bg, fg, accent } = n.palette
  const onAccent = [bg, fg, '#ffffff'].reduce((best, c) =>
    contrast(accent, c) > contrast(accent, best) ? c : best,
  )

  return (
    <div
      key={animateKey}
      className="mini"
      data-niche={nicheId}
      data-testid="minisite"
      style={{
        '--m-bg': bg,
        '--m-fg': fg,
        '--m-accent': accent,
        '--m-on-accent': onAccent,
        '--m-display': `'${n.fonts.display}', var(--font-body)`,
        '--m-body': `'${n.fonts.body}', var(--font-body)`,
      }}
    >
      <div className="mini__block mini__nav" style={{ '--i': 0 }}>
        <span className="mini__logo">{name}</span>
        <span className="mini__links">
          <span>Послуги</span>
          <span>Контакти</span>
        </span>
      </div>

      <div className="mini__block mini__hero" style={{ '--i': 1 }}>
        <p className="mini__eyebrow">{n.label} · Київ</p>
        <p className="mini__title">{name}</p>
        <p className="mini__tagline">{n.tagline}</p>
      </div>

      <ul className="mini__block mini__services" style={{ '--i': 2 }}>
        {n.services.map((s) => (
          <li key={s.name}>
            <span>{s.name}</span>
            <span className="mini__price">{s.price}</span>
          </li>
        ))}
      </ul>

      <div className="mini__block mini__cta" style={{ '--i': 3 }}>
        <span className="mini__button">{CTA[nicheId]}</span>
      </div>

      <div className="mini__block mini__footer" style={{ '--i': 4 }}>
        <span>{n.address}</span>
        <span>{n.hours}</span>
      </div>
    </div>
  )
}
