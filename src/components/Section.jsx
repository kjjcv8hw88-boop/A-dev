export default function Section({ num, title, id, children }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="section__inner">
        <h2 className="section__head" id={`${id}-title`}>
          <span className="label">{num} —</span> {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
