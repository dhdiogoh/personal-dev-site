import { about } from '../data/portfolio'
import { useReveal } from './useReveal'
import s from './Portfolio.module.css'

export default function PAbout() {
  const root = useReveal(`.${s.hl}`)

  return (
    <section ref={root} className="section section--cream" id="sobre">
      <div className="wrap">
        <header className="section__head">
          <p className="label">Sobre</p>
          <h2 className="h2">Construo o que roda em produção.</h2>
          <p className={`section__lead ${s.lead}`}>{about.lead}</p>
        </header>
        <ul className={s.hls}>
          {about.highlights.map((h, i) => (
            <li key={h.title} className={s.hl}>
              <span className={`${s.hl__n} cond`} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={`${s.hl__title} cond`}>{h.title}</h3>
              <p className={s.hl__text}>{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
