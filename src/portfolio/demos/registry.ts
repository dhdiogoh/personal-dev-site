import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { DemoId } from '../../types/site'

// Cada demo vira um chunk próprio: só é baixado quando o visitante abre o modal.
// Demo ainda não construída = sem entrada aqui = o card não mostra o botão.
export const demos: Partial<Record<DemoId, LazyExoticComponent<ComponentType>>> = {
  whatsapp: lazy(() => import('./whatsapp/WhatsappDemo')),
  profundo: lazy(() => import('./profundo/ProfundoDemo')),
  fila: lazy(() => import('./fila/FilaDemo')),
  clunk: lazy(() => import('./clunk/ClunkDemo')),
  queroextra: lazy(() => import('./queroextra/QueroExtraDemo')),
  nodepy: lazy(() => import('./nodepy/NodepyDemo')),
}

export const hasDemo = (id?: DemoId): id is DemoId => Boolean(id && demos[id])
