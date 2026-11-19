import Section from './Section.jsx'

const STEPS = [
  { title: 'Розмова', when: 'день 1', text: 'Дізнаюсь про ваш бізнес, клієнтів і що сайт має робити.' },
  { title: 'Дизайн', when: 'дні 2–3', text: 'Показую макет головного екрана, вносимо правки.' },
  { title: 'Розробка', when: 'дні 3–6', text: 'Верстаю сайт, перевіряю на телефонах і комп’ютерах.' },
  { title: 'Запуск', when: 'день 7', text: 'Публікую сайт на домені й показую, як ним користуватись.' },
]

export default function Process() {
  return (
    <Section num="02" title="Як працюю" id="process">
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step">
            <p className="label">
              {String(i + 1).padStart(2, '0')} · {s.when}
            </p>
            <h3 className="step__title">{s.title}</h3>
            <p className="step__text">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
