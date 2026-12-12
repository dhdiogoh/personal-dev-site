import { experience } from '../data/portfolio'
import { useReveal } from './useReveal'
import s from './Portfolio.module.css'
import FloatingLogos, { type FloatLogo } from './FloatingLogos'

const LOGOS: FloatLogo[] = [
  { icon: 'docker', x: '93%', y: '12%', size: 56, tone: 'green', rot: 8, mobile: true },
  { icon: 'nextdotjs', x: '2.5%', y: '55%', size: 54, tone: 'ink', rot: -4 },
  { icon: 'nodedotjs', x: '91%', y: '80%', size: 58, tone: 'sun', rot: -10 },
]

export default function PExperience() {
  const root = useReveal(`.${s.tl}`)

  return (
    <section ref={root} className="fl-host section section--cream section--tight" id="experiencia">
      <FloatingLogos logos={LOGOS} />
      <div className="wrap">
        <header className="section__head">
          <p className="label">Experiência</p>
          <h2 className="h2">Minha jornada</h2>
        </header>
        <ol className={s.timeline}>
          {experience.map((e) => (
            <li key={e.company} className={s.tl}>
              <p className={`${s.tl__period} cond`}>{e.period}</p>
              <div className={s.tl__body}>
                <h3 className={s.tl__role}>{e.role}</h3>
                <p className={s.tl__company}>{e.company}</p>
                <ul className={s.tl__list}>
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <div className={s.tags}>
                  {e.tags.map((t) => <span key={t} className="tag cond">{t}</span>)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
