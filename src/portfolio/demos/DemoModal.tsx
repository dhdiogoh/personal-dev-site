import { Suspense, useEffect, useRef } from 'react'
import { setPageScrollLocked } from '../../lib/scroll'
import type { DemoId } from '../../types/site'
import { demos } from './registry'
import s from './Demo.module.css'

/**
 * Modal escuro das demos. Usa <dialog> nativo: foco preso dentro, Esc fecha,
 * fundo inerte. Ao fechar, o foco volta para o botão que abriu.
 */
export default function DemoModal({ id, title, onClose }: { id: DemoId; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const Demo = demos[id]

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    setPageScrollLocked(true)
    return () => {
      setPageScrollLocked(false)
      opener?.focus()
    }
  }, [])

  if (!Demo) return null

  return (
    <dialog
      ref={ref}
      className={s.modal}
      aria-labelledby="demo-title"
      data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={s.shell}>
        <header className={s.head}>
          <p className={`${s.head__label} cond`}>Demo interativa</p>
          <h2 id="demo-title" className={s.head__title}>{title}</h2>
          <button type="button" className={s.close} onClick={onClose} aria-label="Fechar demo">
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <Suspense fallback={<div className={s.loading} role="status">Carregando demo…</div>}>
          <Demo />
        </Suspense>
      </div>
    </dialog>
  )
}
