import Section from './Section.jsx'
import { INSTAGRAM, TELEGRAM } from '../data/contacts.js'

export default function Contact() {
  return (
    <Section num="04" title="Контакт" id="contact">
      <p className="contact__line">Напишіть — відповім сьогодні.</p>
      <div className="contact__links">
        <a className="button button--primary contact__big" href={TELEGRAM} target="_blank" rel="noopener noreferrer">
          Telegram @niikita_dev <span className="arrow">↗</span>
        </a>
        <a className="contact__big contact__ig" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram nikita.dev.kyiv <span className="arrow">↗</span>
        </a>
      </div>
    </Section>
  )
}
