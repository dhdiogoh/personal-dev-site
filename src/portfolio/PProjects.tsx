import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { caseStudies } from '../data/portfolio'
import type { CaseStudy } from '../types/site'
import { hasDemo } from './demos/registry'
import DemoCover from './DemoCover'
import { useReveal } from './useReveal'
import s from './Portfolio.module.css'

// O modal (e cada demo) só é baixado quando alguém clica em "Abrir demo".
const DemoModal = lazy(() => import('./demos/DemoModal'))

export default function PProjects() {
  const root = useReveal()
  const total = caseStudies.length
  const [open, setOpen] = useState<CaseStudy | null>(null)
  const [more, setMore] = useState<string | null>(null)
  const track = useRef<HTMLOListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const go = (dir: 1 | -1) => {
    const el = track.current
    const card = el?.querySelector<HTMLElement>(`.${s.card}`)
    if (!el || !card) return
    el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' })
  }

  return (
    <section ref={root} className="section section--mint" id="projetos">
      <div className="wrap">
        <header className={`section__head ${s.head__row}`}>
          <div>
            <p className="label">Projetos</p>
            <h2 className="h2">O que eu construí</h2>
          </div>
          <div className={s.arrows}>
            <button type="button" className={s.arrow} onClick={() => go(-1)} disabled={edge.start} aria-label="Projeto anterior">←</button>
            <button type="button" className={s.arrow} onClick={() => go(1)} disabled={edge.end} aria-label="Próximo projeto">→</button>
          </div>
        </header>
      </div>
      <ol
        ref={track}
        className={s.cards}
        onScroll={update}
        aria-label="Projetos"
        tabIndex={0}
        data-lenis-prevent
      >
        {caseStudies.map((p, i) => {
          const expanded = more === p.name
          return (
            <li key={p.name} className={`${s.card} ${expanded ? s.cardOpen : ''}`}>
              <div className={s.cover}>
                <DemoCover id={p.demo} title={p.name} />
                {hasDemo(p.demo) && (
                  <button type="button" className={`${s.cover__btn} cond`} onClick={() => setOpen(p)}>
                    <span className={s.card__demoDot} aria-hidden="true" /> Abrir demo
                  </button>
                )}
              </div>
              <div className={s.card__body}>
                <p className={`${s.card__ctx} cond`}>
                  <span>{p.context}</span>
                  <span aria-hidden="true">{`${i + 1}/${total}`}</span>
                </p>
                <h3 className={s.card__name}>{p.name}</h3>
                <p className={s.card__text}><strong>Problema.</strong> {p.problem}</p>
                <p className={s.card__text}><strong>O que construí.</strong> {p.built}</p>
                <p className={`${s.card__text} ${s.card__res}`}><strong>Resultado.</strong> {p.result}</p>
                <button type="button" className={`${s.card__more} cond`} onClick={() => setMore(expanded ? null : p.name)} aria-expanded={expanded}>
                  {expanded ? 'Ver menos' : 'Ver mais'}
                </button>
                <div className={s.tags} aria-label="Stack">
                  {p.stack.map((t) => <span key={t} className="tag cond">{t}</span>)}
                </div>
                {p.link && (
                  <a className={`${s.card__link} cond`} href={p.link.href} target="_blank" rel="noopener">
                    {p.link.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {open && hasDemo(open.demo) && (
        <Suspense fallback={null}>
          <DemoModal id={open.demo} title={open.name} onClose={() => setOpen(null)} />
        </Suspense>
      )}
    </section>
  )
}
