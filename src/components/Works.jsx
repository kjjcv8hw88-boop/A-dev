import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { NICHES, NICHE_IDS } from '../data/niches.js'
import MiniSite from './MiniSite.jsx'
import Section from './Section.jsx'
import { useInView } from '../lib/useInView.js'
import { loadFont } from '../lib/loadFont.js'

function WorkFrame({ id }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const n = NICHES[id]
  useEffect(() => {
    if (!inView) return
    loadFont(n.fonts.display)
    loadFont(n.fonts.body)
  }, [inView, n])
  return (
    <div
      ref={ref}
      className="work__frame"
      data-testid="work-frame"
      data-niche={id}
      inert
      aria-hidden="true"
      style={{ background: n.palette.bg }}
    >
      {inView && <MiniSite nicheId={id} name={n.defaultName} animateKey={id} />}
    </div>
  )
}

export default function Works() {
  return (
    <Section num="01" title="Роботи" id="works">
      <ul className="works">
        {NICHE_IDS.map((id) => {
          const n = NICHES[id]
          return (
            <li key={id} className="work">
              <WorkFrame id={id} />
              <div className="work__meta">
                <div>
                  <h3 className="work__name">{n.defaultName}</h3>
                  <p className="label">{n.label} · демо</p>
                </div>
                <Link className="work__link" to={`/demo/${id}`}>
                  Відкрити <span className="arrow">↗</span>
                </Link>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
