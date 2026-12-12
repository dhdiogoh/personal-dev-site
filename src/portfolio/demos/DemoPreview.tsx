import { Suspense, useEffect, useRef, useState } from 'react'
import type { DemoId } from '../../types/site'
import { demos } from './registry'
import s from './Demo.module.css'

// Tamanho "real" em que a demo é desenhada antes de ser reduzida para caber na capa.
const W = 800
const H = 500

// Fila global: uma capa monta por vez, cada uma no seu tempo, para nenhuma tarefa longa cair no meio do scroll.
let queueTail = 0
const GAP = 450
function enqueue(run: () => void) {
  const now = performance.now()
  queueTail = Math.max(queueTail, now) + GAP
  return window.setTimeout(run, queueTail - GAP - now)
}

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
      const mount = () => {
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(() => setVisible(true), { timeout: 800 })
        else setVisible(true)
      }
      idle = enqueue(mount)
    }, { rootMargin: '1600px 0px' })
    io.observe(el)
    return () => {
      ro.disconnect(); io.disconnect()
      if (idle) window.clearTimeout(idle)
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
