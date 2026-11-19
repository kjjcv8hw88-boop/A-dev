import Section from './Section.jsx'
import { TELEGRAM } from '../data/contacts.js'

// draft: «що входить» — уточнити у власника (домен і хостинг на рік — так чи ні)
const PLANS = [
  {
    name: 'Лендинг',
    price: 'від 3 500 грн',
    term: 'від 5 днів',
    items: [
      'Одна сторінка під ваш бізнес',
      'Дизайн під вашу нішу, не шаблон',
      'Адаптив під телефон і комп’ютер',
      'Кнопки дзвінка, Telegram, Instagram',
      'Підключення домену й публікація',
    ],
  },
  {
    name: 'Сайт до 5 сторінок',
    price: 'від 7 000 грн',
    term: 'від 10 днів',
    items: [
      'До 5 сторінок: послуги, ціни, про вас',
      'Дизайн під вашу нішу, не шаблон',
      'Адаптив під телефон і комп’ютер',
      'Базове SEO: заголовки, опис, карта сайту',
      'Підключення домену й публікація',
    ],
  },
]

export default function Prices() {
  return (
    <Section num="03" title="Ціни" id="prices">
      <div className="plans">
        {PLANS.map((p) => (
          <article key={p.name} className="plan">
            <h3 className="plan__name">{p.name}</h3>
            <p className="plan__price">{p.price}</p>
            <p className="label">{p.term}</p>
            <ul className="plan__items">
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <a className="button button--dark" href={TELEGRAM} target="_blank" rel="noopener noreferrer">
              Обговорити <span className="arrow">↗</span>
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}
