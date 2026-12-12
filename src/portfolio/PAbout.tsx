import { about } from '../data/portfolio'
import { useReveal } from './useReveal'
import s from './Portfolio.module.css'
import FloatingLogos, { type FloatLogo } from './FloatingLogos'

const LOGOS: FloatLogo[] = [
  { icon: 'typescript', x: '3%', y: '8%', size: 58, tone: 'green', rot: -8, mobile: true },
  { icon: 'python', x: '92%', y: '14%', size: 64, tone: 'sun', rot: 10 },
  { icon: 'react', x: '90%', y: '72%', size: 52, tone: 'green', rot: 6, mobile: true },
  { icon: 'postgresql', x: '4%', y: '78%', size: 60, tone: 'ink', rot: -6 },
]

export default function PAbout() {
  const root = useReveal(`.${s.hl}`)

  return (
    <section ref={root} className="fl-host section section--cream" id="sobre">
      <FloatingLogos logos={LOGOS} />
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
