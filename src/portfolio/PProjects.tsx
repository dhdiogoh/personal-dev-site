import { lazy, Suspense, useState } from 'react'
import { caseStudies } from '../data/portfolio'
import type { CaseStudy } from '../types/site'
import { hasDemo } from './demos/registry'
import { useReveal } from './useReveal'
import s from './Portfolio.module.css'

// O modal (e cada demo) só é baixado quando alguém clica em "Ver demo".
const DemoModal = lazy(() => import('./demos/DemoModal'))

export default function PProjects() {
  const root = useReveal(`.${s.card}`)
  const total = caseStudies.length
  const [open, setOpen] = useState<CaseStudy | null>(null)

  return (
    <section ref={root} className="section section--ink" id="projetos">
      <div className="wrap">
        <header className="section__head">
          <p className="label">Projetos</p>
          <h2 className="h2">O que eu construí</h2>
        </header>
        <ol className={s.cards}>
          {caseStudies.map((p, i) => (
            <li key={p.name} className={s.card}>
              <div className={`${s.card__head} cond`}>
                <span>{p.context}</span>
                <span aria-hidden="true">{`${i + 1}/${total}`}</span>
              </div>
              <div className={s.card__body}>
                <h3 className={s.card__name}>{p.name}</h3>
                <dl className={s.card__facts}>
                  <div>
                    <dt>Problema</dt>
                    <dd>{p.problem}</dd>
                  </div>
                  <div>
                    <dt>O que construí</dt>
                    <dd>{p.built}</dd>
                  </div>
                </dl>
                <div className={s.tags} aria-label="Stack">
                  {p.stack.map((t) => <span key={t} className="tag cond">{t}</span>)}
                </div>
                {(hasDemo(p.demo) || p.link) && (
                  <div className={s.card__actions}>
                    {hasDemo(p.demo) && (
                      <button type="button" className={`${s.card__demo} cond`} onClick={() => setOpen(p)}>
                        <span className={s.card__demoDot} aria-hidden="true" /> Ver demo
                      </button>
                    )}
                    {p.link && (
                      <a className={`${s.card__link} cond`} href={p.link.href} target="_blank" rel="noopener">
                        {p.link.label} <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
              <div className={s.card__result}>
                <p className="label">Resultado</p>
                <p className={s.card__resultText}>{p.result}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {open && hasDemo(open.demo) && (
        <Suspense fallback={null}>
          <DemoModal id={open.demo} title={open.name} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  )
}
