import { Suspense, useEffect, useRef, useState } from 'react'
import type { DemoId } from '../../types/site'
import { demos } from './registry'
import s from './Demo.module.css'

// Tamanho "real" em que a demo é desenhada antes de ser reduzida para caber na capa.
const W = 960
const H = 600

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
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect() }
    }, { rootMargin: '200px' })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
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
