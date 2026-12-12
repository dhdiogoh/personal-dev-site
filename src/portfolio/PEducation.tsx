import { education, languages } from '../data/portfolio'
import Logo from '../components/Logo'
import { useReveal } from './useReveal'
import a from '../components/About.module.css'
import s from './Portfolio.module.css'
import FloatingLogos, { type FloatLogo } from './FloatingLogos'

const LOGOS: FloatLogo[] = [
  { icon: 'react', x: '3%', y: '12%', size: 54, tone: 'green', rot: -6, mobile: true },
  { icon: 'python', x: '93%', y: '30%', size: 60, tone: 'sun', rot: 8 },
  { icon: 'docker', x: '4%', y: '82%', size: 52, tone: 'ink', rot: 4 },
  { icon: 'postgresql', x: '92%', y: '86%', size: 54, tone: 'green', rot: -8, mobile: true },
]

const CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']

// Nível de 1 a 6 na escala europeia (nativo = 6).
function level(text: string) {
  const i = CEFR.findIndex((c) => text.startsWith(c))
  return i >= 0 ? i + 1 : 6
}

// Cartões no estilo da "Ficha técnica" da home, lado a lado e com a mesma altura.
export default function PEducation() {
  const root = useReveal(`.${a.spec}`)

  return (
    <section ref={root} className="fl-host section section--mint" id="formacao">
      <FloatingLogos logos={LOGOS} />
      <div className="wrap">
        <header className="section__head">
          <p className="label">Base</p>
          <h2 className="h2">Formação e idiomas</h2>
        </header>
        <div className={s.edu}>
          <article className={`${a.spec} ${s.edu__card}`}>
            <div className={a.spec__head}>
              <h3 className={s.spec__title}>Formação</h3>
              <Logo />
            </div>
            <div className={s.edu__body}>
              <p className={s.edu__big}>{education.course}</p>
              <p className={`${s.edu__meta} cond`}>{education.school} · {education.period}</p>
            </div>
          </article>
          <article className={`${a.spec} ${s.edu__card}`}>
            <div className={a.spec__head}>
              <h3 className={s.spec__title}>Idiomas</h3>
              <Logo />
            </div>
            <ul className={s.langs}>
              {languages.map(([lang, desc]) => {
                const n = level(desc)
                return (
                  <li key={lang} className={s.lang}>
                    <div className={s.lang__top}>
                      <b className="cond">{lang}</b>
                      <span>{desc}</span>
                    </div>
                    <div className={s.lang__bar} role="img" aria-label={`${lang}: nível ${n} de 6`}>
                      {CEFR.map((c, i) => <span key={c} className={i < n ? s.lang__on : ''} />)}
                    </div>
                  </li>
                )
              })}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
