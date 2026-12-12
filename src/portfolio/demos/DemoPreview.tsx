import { Suspense, useEffect, useRef, useState } from 'react'
import type { DemoId } from '../../types/site'
import { demos } from './registry'
import s from './Demo.module.css'

// Tamanho "real" em que a demo é desenhada antes de ser reduzida para caber na capa.
const W = 800
const H = 500

/**
 * Capa do card: a própria demo, parada na primeira tela, em miniatura e sem interação.
 * Só é montada quando o card chega perto da tela.
 */
export default function DemoPreview({ id }: { id: DemoId }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [visible, setVisible] = useState(false)
  const Demo = demos[id]

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / W))
    ro.observe(el)
    // Monta cedo (bem antes de a seção aparecer) e fora do caminho do scroll, para não travar na chegada.
    let idle = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const mount = () => setVisible(true)
      idle = typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(mount, { timeout: 1500 }) : window.setTimeout(mount, 300)
    }, { rootMargin: '1600px 0px' })
    io.observe(el)
    return () => {
      ro.disconnect(); io.disconnect()
      if (idle) {
        if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle)
        window.clearTimeout(idle)
      }
    }
  }, [])

  useEffect(() => {
    if (box.current) box.current.inert = true
  }, [])

  return (
    <div ref={box} className={s.preview} aria-hidden="true">
      {visible && scale > 0 && Demo && (
        <div className={s.preview__inner} style={{ width: W, height: H, transform: `scale(${scale})` }}>
          <Suspense fallback={null}>
            <Demo />
          </Suspense>
        </div>
      )}
    </div>
  )
}
