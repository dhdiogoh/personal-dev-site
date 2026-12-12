import { useRef, type CSSProperties } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import s from './FloatingLogos.module.css'

const ICONS = 'https://cdn.jsdelivr.net/npm/simple-icons@15.22.0/icons'

export type FloatLogo = {
  /** slug do simple-icons */
  icon: string
  /** posição dentro da seção, em % (ou qualquer unidade CSS) */
  x: string
  y: string
  /** tamanho em px */
  size?: number
  /** tom: verde, laranja ou tinta */
  tone?: 'green' | 'sun' | 'ink' | 'light'
  /** leve inclinação em graus */
  rot?: number
  /** aparece também no celular */
  mobile?: boolean
}

/**
 * Logos soltas e espalhadas pela seção: cada uma flutua devagar e anda um pouco mais ou menos
 * que o scroll (parallax leve). Decorativas: sem clique, sem leitor de tela, abaixo do conteúdo.
 * Precisa estar dentro de um elemento `position: relative` com a classe `fl-host`.
 */
export default function FloatingLogos({ logos }: { logos: FloatLogo[] }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const host = root.current?.parentElement
      gsap.utils.toArray<HTMLElement>(`.${s.logo}`).forEach((el, i) => {
        const inner = el.querySelector<HTMLElement>(`.${s.float}`)
        if (inner) {
          gsap.to(inner, {
            y: i % 2 ? 16 : -16,
            x: i % 3 ? 7 : -7,
            rotation: i % 2 ? 4 : -4,
            duration: 5 + (i % 4) * 1.3,
            delay: -i * 1.7,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        }
        if (host) {
          gsap.fromTo(
            el,
            { yPercent: i % 2 ? -22 : 22 },
            { yPercent: i % 2 ? 22 : -22, ease: 'none', scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 1.2 } },
          )
        }
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className={s.layer} aria-hidden="true">
      {logos.map((l) => (
        <span
          key={`${l.icon}-${l.x}-${l.y}`}
          className={`${s.logo} ${s[`tone_${l.tone ?? 'green'}`]} ${l.mobile ? s.mobile : ''}`}
          style={{ left: l.x, top: l.y, width: l.size ?? 56, height: l.size ?? 56, rotate: `${l.rot ?? 0}deg` } as CSSProperties}
        >
          <span className={s.float} style={{ WebkitMaskImage: `url(${ICONS}/${l.icon}.svg)`, maskImage: `url(${ICONS}/${l.icon}.svg)` }} />
        </span>
      ))}
    </div>
  )
}
