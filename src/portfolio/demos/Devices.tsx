import { useEffect, useRef, useState, type ReactNode } from 'react'
import s from './Demo.module.css'

/**
 * Renderiza o conteúdo numa largura "real" (ex.: 1440px) e escala para caber
 * na moldura, para o site aparecer com o layout de desktop ou de celular de verdade.
 */
function Scaled({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])

  return (
    <div ref={box} className={s.scaled} style={{ aspectRatio: `${width} / ${height}` }}>
      {scale > 0 && (
        <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: '0 0' }}>{children}</div>
      )}
    </div>
  )
}

export function Laptop({ children, width = 1440, height = 900 }: { children: ReactNode; width?: number; height?: number }) {
  return (
    <div className={s.laptop}>
      <div className={s.laptop__screen}>
        <Scaled width={width} height={height}>{children}</Scaled>
      </div>
      <div className={s.laptop__base} aria-hidden="true" />
    </div>
  )
}

export function Phone({ children, width = 390, height = 844 }: { children: ReactNode; width?: number; height?: number }) {
  return (
    <div className={s.phone}>
      <div className={s.phone__screen}>
        <Scaled width={width} height={height}>{children}</Scaled>
      </div>
    </div>
  )
}
