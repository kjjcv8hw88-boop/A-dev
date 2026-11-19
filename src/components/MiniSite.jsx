import { CTA, NICHES } from '../data/niches.js'
import { textOn } from '../lib/contrast.js'

/** Simplified niche site for the hero preview. `name` is already trimmed/cut. */
export default function MiniSite({ nicheId, name, animateKey }) {
  const n = NICHES[nicheId]
  const { bg, fg, accent } = n.palette
  const onAccent = textOn(accent, n.palette)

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
