import { stackGroups, stackMain } from '../data/portfolio'
import { useReveal } from './useReveal'
import s from './Portfolio.module.css'

const ICONS = 'https://cdn.jsdelivr.net/npm/simple-icons@15.22.0/icons'

export default function PStack() {
  const root = useReveal(`.${s.tools}, .${s.more}`)

  return (
    <section ref={root} className="section section--cream" id="stack">
      <div className="wrap">
        <header className="section__head">
          <p className="label">Stack</p>
          <h2 className="h2">Com o que eu trabalho</h2>
        </header>
        <ul className={s.tools}>
          {stackMain.map((t) => (
            <li key={t.name} className={s.tool}>
              <img src={t.icon.startsWith('http') ? t.icon : `${ICONS}/${t.icon}.svg`} alt="" width={36} height={36} loading="lazy" decoding="async" />
              <span className="cond">{t.name}</span>
              {t.note && <small className={s.tool__note}>{t.note}</small>}
            </li>
          ))}
        </ul>
        <div className={s.more}>
          <p className={`${s.more__title} cond`}>Também no dia a dia</p>
          <dl className={s.more__list}>
            {stackGroups.map((g) => (
              <div key={g.title} className={s.more__row}>
                <dt className="cond">{g.title}</dt>
                <dd>
                  {g.items.map((t) => <span key={t} className={`tag cond ${s.tag__sm}`}>{t}</span>)}
                  {g.aside?.items.map((t) => (
                    <span key={t} className={`tag cond ${s.tag__sm} ${s.tag__dashed}`} title={g.aside?.note}>{t} · {g.aside?.note}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
