/* ==========================================================================
   engine.tsx — motor de passos reutilizável pelas demos.
   Cada demo declara uma lista de passos; o motor controla índice, legenda,
   voltar/avançar/reiniciar e o ponto laranja que indica onde clicar.
   ========================================================================== */

import { useCallback, useState, type ReactNode } from 'react'
import s from './Demo.module.css'

export interface DemoStep {
  /** Título curto do passo (aparece como "2/4 · Título"). */
  title: string
  /** Legenda de uma ou duas frases explicando o que está na tela. */
  caption: string
}

export function useDemoSteps(steps: DemoStep[]) {
  const [index, setIndex] = useState(0)
  const last = steps.length - 1
  const next = useCallback(() => setIndex((i) => Math.min(i + 1, last)), [last])
  const back = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), [])
  const restart = useCallback(() => setIndex(0), [])
  return { index, step: steps[index], total: steps.length, isFirst: index === 0, isLast: index === last, next, back, restart, goTo: setIndex }
}

export type DemoController = ReturnType<typeof useDemoSteps>

/** Ponto laranja pulsando. Posicione dentro de um elemento com position: relative. */
export function PulseDot({ className = '' }: { className?: string }) {
  return <span className={`${s.pulse} ${className}`} aria-hidden="true" />
}

/** Alvo clicável com o ponto laranja quando `active`. */
export function Hotspot({ active, onClick, children, label, className = '' }: {
  active: boolean
  onClick: () => void
  children: ReactNode
  label?: string
  className?: string
}) {
  return (
    <button type="button" className={`${s.hotspot} ${className}`} onClick={onClick} aria-label={label}>
      {children}
      {active && <PulseDot />}
    </button>
  )
}

/** Barra inferior: passo atual, legenda e controles. */
export function StepBar({ ctl, extra }: { ctl: DemoController; extra?: ReactNode }) {
  const { index, step, total, isFirst, isLast, next, back, restart } = ctl
  return (
    <div className={s.bar}>
      <div className={s.bar__text} aria-live="polite">
        <p className={`${s.bar__count} cond`}>
          <span>{`${index + 1}/${total}`}</span> {step.title}
        </p>
        <p className={s.bar__caption}>{step.caption}</p>
      </div>
      <div className={s.bar__dots} aria-hidden="true">
        {Array.from({ length: total }, (_, i) => <span key={i} className={i === index ? s.dotOn : s.dot} />)}
      </div>
      <div className={s.bar__actions}>
        {extra}
        <button type="button" className={`${s.ctl} cond`} onClick={back} disabled={isFirst}>Voltar</button>
        {isLast
          ? <button type="button" className={`${s.ctl} ${s.ctlMain} cond`} onClick={restart}>Reiniciar</button>
          : <button type="button" className={`${s.ctl} ${s.ctlMain} cond`} onClick={next}>Próximo</button>}
      </div>
    </div>
  )
}
