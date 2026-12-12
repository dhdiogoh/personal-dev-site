/* ==========================================================================
   ClunkDemo — tour guiado pelo Clunk, SaaS multi-tenant de gestão de agência.
   Telas recriadas a partir do repositório (Produção, Templates, Projetos,
   Central do Cliente, Senhas, criação de cargo e permissões por módulo).
   Tudo fictício: sem backend, sem cliente real, sem senha real.
   ========================================================================== */

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { StepBar, useDemoSteps, PulseDot, type DemoController, type DemoStep, type StepAction } from '../engine'
import { Laptop, Phone } from '../Devices'
import base from '../Demo.module.css'
import s from './Clunk.module.css'
import { Ico, ClunkLogo, type IconName } from './icons'
import {
  AGENCIAS, ACESSOS, CARGOS, GERADAS, PROCESSOS, PRIORIDADE, STATUS,
  type Agencia, type Cliente, type Pessoa, type Prioridade, type Status, type Tarefa,
} from './data'

/* --------------------------------------------------------------------------
   Passos
   -------------------------------------------------------------------------- */

const steps: DemoStep[] = [
  { title: 'Produção', caption: 'As tarefas de cada processo e produto da agência num lugar só, separadas por status e prioridade. Toque em "Ver Delegadas" para ver o que você passou para o time.' },
  { title: 'Templates', caption: 'Cada processo da agência vira um template com etapas e checklist. Abra o de onboarding de cliente.' },
  { title: 'Novo projeto', caption: 'Ao criar um projeto, você escolhe o cliente e os processos. O Clunk gera as tarefas sozinho e elas já caem no kanban.' },
  { title: 'Central do Cliente', caption: 'Tudo do cliente fica numa central: dados, projetos, documentos, links, senhas, pautas e diário de bordo.' },
  { title: 'Senhas e Acessos', caption: 'Os acessos do cliente ficam na central, com a senha oculta. Toque no olho para revelar. A senha é fictícia.' },
  { title: 'Cargos e times', caption: 'Cada cargo tem permissões por módulo. Crie o cargo Social Media: libere os módulos e o que ele pode visualizar, criar, editar e excluir. Depois veja os times da agência.' },
  { title: 'Ver como o cargo', caption: 'Agora veja o sistema como um usuário Social Media: só aparecem os módulos liberados no cargo, e Financeiro, Usuários e Configurações ficam bloqueados.' },
]

type Nav = 'dashboard' | 'producao' | 'templates' | 'clientes' | 'projetos' | 'financeiro' | 'usuarios' | 'configuracoes'

const NAV: { group: string; items: { id: Nav; nome: string; icon: IconName }[] }[] = [
  {
    group: 'Home', items: [
      { id: 'dashboard', nome: 'Dashboard', icon: 'home' },
      { id: 'producao', nome: 'Produção', icon: 'clipboard' },
      { id: 'templates', nome: 'Templates', icon: 'file' },
      { id: 'clientes', nome: 'Clientes', icon: 'users' },
      { id: 'projetos', nome: 'Projetos', icon: 'briefcase' },
      { id: 'financeiro', nome: 'Financeiro', icon: 'wallet' },
    ],
  },
  {
    group: 'Outros', items: [
      { id: 'usuarios', nome: 'Usuários', icon: 'user' },
      { id: 'configuracoes', nome: 'Configurações', icon: 'gear' },
    ],
  },
]

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useNarrow() {
  const q = '(max-width: 760px)'
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setNarrow(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return narrow
}

/** Fonte do Clunk (Inter Tight), carregada só quando a demo abre. */
function useInterTight() {
  useEffect(() => {
    const id = 'clunk-demo-font'
    if (document.getElementById(id)) return
    const link = document.createElement('link')
    link.id = id
    link.rel = 'stylesheet'
    link.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap'
    document.head.appendChild(link)
  }, [])
}

/* --------------------------------------------------------------------------
   Peças pequenas
   -------------------------------------------------------------------------- */

/** Alvo clicável dentro do app, com o ponto laranja quando é a próxima ação. */
function Hot({ on, onClick, children, className = '', label }: { on?: boolean; onClick?: () => void; children: ReactNode; className?: string; label?: string }) {
  return (
    <button type="button" className={`${s.hot} ${className}`} onClick={onClick} aria-label={label}>
      {children}
      {on && <PulseDot />}
    </button>
  )
}

const iniciais = (nome: string) => nome.split(' ').map((n) => n[0]).slice(0, 2).join('')

function Avatar({ p, size = 26 }: { p: Pessoa; size?: number }) {
  return <span className={s.avatar} style={{ background: p.cor, width: size, height: size, fontSize: size * 0.4 }} title={p.nome}>{iniciais(p.nome)}</span>
}

function Avatars({ list }: { list: Pessoa[] }) {
  return <span className={s.avatars}>{list.map((p) => <Avatar key={p.nome} p={p} size={24} />)}</span>
}

function Prio({ p }: { p: Prioridade }) {
  return <span className={`${s.prio} ${s[`prio_${p}`]}`}><Ico name="flag" size={11} />{PRIORIDADE[p]}</span>
}

function StatusBadge({ st, count }: { st: Status; count?: number }) {
  const c = STATUS[st]
  return (
    <span className={s.statusRow}>
      <span className={s.statusBadge} style={{ background: c.cor, color: c.texto }}><i />{c.nome}</span>
      {count !== undefined && <span className={s.muted}>{count}</span>}
    </span>
  )
}

function ClientMark({ c, size = 28 }: { c: Pick<Cliente, 'iniciais' | 'cor'>; size?: number }) {
  return <span className={s.clientMark} style={{ background: c.cor, width: size, height: size, fontSize: size * 0.38 }}>{c.iniciais}</span>
}

function Toast({ children }: { children: ReactNode }) {
  return <div className={s.toast} role="status"><span className={s.toast__icon}><Ico name="check" size={14} /></span><span>{children}</span></div>
}

function Crumbs({ items, children }: { items: string[]; children?: ReactNode }) {
  return (
    <div className={s.crumbs}>
      <p className={s.crumbs__path}>
        {items.map((it, i) => (
          <span key={it} className={i === items.length - 1 ? s.crumbs__now : ''}>
            {i > 0 && <Ico name="chevronRight" size={13} />}{it}
          </span>
        ))}
      </p>
      {children && <div className={s.crumbs__actions}>{children}</div>}
    </div>
  )
}

/* --------------------------------------------------------------------------
   Casca do app: sidebar, header e navegação do celular
   -------------------------------------------------------------------------- */

interface ShellProps {
  mobile: boolean
  title: string
  nav: Nav
  agencia: Agencia
  locked?: string[]
  agencyHot?: boolean
  onAgency?: () => void
  roleChip?: { nome: string; on: boolean; onClick: () => void }
  children: ReactNode
  overlay?: ReactNode
  toast?: ReactNode
}

function Shell({ mobile, title, nav, agencia, locked = [], agencyHot, onAgency, roleChip, children, overlay, toast }: ShellProps) {
  const agencyBtn = (
    <Hot on={agencyHot} onClick={onAgency} className={s.agency} label={`Agência atual: ${agencia.nome}`}>
      <span className={s.agency__logo} style={{ background: agencia.cor }}>{agencia.sigla}</span>
      {!mobile && <span className={s.agency__name}>{agencia.nome}</span>}
      {onAgency && <Ico name="chevronDown" size={14} />}
    </Hot>
  )
  const role = roleChip && (
    <Hot on={roleChip.on} onClick={roleChip.onClick} className={s.role}>
      <Ico name="shield" size={14} />{!mobile && <span className={s.muted}>Ver como</span>}<strong>{roleChip.nome}</strong><Ico name="chevronDown" size={14} />
    </Hot>
  )

  if (mobile) {
    const tabs: { id: Nav | 'criar'; nome: string; icon: IconName }[] = [
      { id: 'dashboard', nome: 'Dashboard', icon: 'home' },
      { id: 'producao', nome: 'Produção', icon: 'clipboard' },
      { id: 'criar', nome: 'Criar', icon: 'plus' },
      { id: 'templates', nome: 'Templates', icon: 'file' },
      { id: 'clientes', nome: 'Clientes', icon: 'users' },
    ]
    return (
      <div className={`${s.app} ${s.appM}`}>
        <header className={s.mHead}>
          <ClunkLogo size={26} />
          <p className={s.mHead__title}>{title}</p>
          <div className={s.mHead__right}>{role}{agencyBtn}</div>
        </header>
        <main className={s.main}>{children}</main>
        <nav className={s.mNav}>
          {tabs.map((t) => (
            <span key={t.id} className={`${s.mNav__item} ${t.id === nav ? s.mNav__on : ''} ${t.id === 'criar' ? s.mNav__criar : ''}`}>
              <span className={s.mNav__icon}><Ico name={t.icon} size={t.id === 'criar' ? 20 : 19} /></span>
              {t.nome}
            </span>
          ))}
        </nav>
        {overlay}
        {toast}
      </div>
    )
  }

  return (
    <div className={s.app}>
      <aside className={s.side}>
        <div className={s.side__brand}><ClunkLogo /><span>Clunk</span></div>
        <div className={s.side__menu}>
          {NAV.map((g) => (
            <div key={g.group}>
              <p className={s.side__group}>{g.group}</p>
              {g.items.map((it) => {
                const isLocked = locked.includes(it.id)
                return (
                  <span key={it.id} className={`${s.side__item} ${it.id === nav ? s.side__on : ''} ${isLocked ? s.side__locked : ''}`}>
                    <Ico name={it.icon} size={19} />{it.nome}
                    {isLocked && <span className={s.side__lock}><Ico name="lock" size={13} /></span>}
                  </span>
                )
              })}
            </div>
          ))}
        </div>
      </aside>
      <header className={s.head}>
        <p className={s.head__title}>{title}</p>
        <div className={s.head__right}>
          {role}
          <span className={s.iconBtn}><Ico name="search" size={16} /></span>
          <span className={s.iconBtn}><Ico name="bell" size={16} /><i className={s.iconBtn__dot} /></span>
          <span className={s.divider} />
          {agencyBtn}
          <span className={s.profile}>
            <Avatar p={agencia.usuario} size={32} />
            <span><strong>{agencia.usuario.nome}</strong><small>{agencia.usuario.email}</small></span>
          </span>
        </div>
      </header>
      <main className={s.main}>{children}</main>
      {overlay}
      {toast}
    </div>
  )
}

/* --------------------------------------------------------------------------
   Produção
   -------------------------------------------------------------------------- */

type ProdTab = 'minha' | 'todas' | 'clientes' | 'projetos' | 'produtos' | 'kanban' | 'delegadas' | 'monitoradas'

const PROD_TABS: { id: ProdTab; nome: string; icon: IconName; cor: string }[] = [
  { id: 'minha', nome: 'Minha Produção', icon: 'listTodo', cor: '#F97316' },
  { id: 'todas', nome: 'Todas as Tarefas', icon: 'list', cor: '#3B82F6' },
  { id: 'clientes', nome: 'Clientes', icon: 'users', cor: '#8B5CF6' },
  { id: 'projetos', nome: 'Projetos', icon: 'folder', cor: '#10B981' },
  { id: 'produtos', nome: 'Produtos', icon: 'package', cor: '#F59E0B' },
  { id: 'kanban', nome: 'Kanban', icon: 'kanban', cor: '#EC4899' },
  { id: 'delegadas', nome: 'Delegadas', icon: 'send', cor: '#6366F1' },
  { id: 'monitoradas', nome: 'Monitoradas', icon: 'binoculars', cor: '#8B5CF6' },
]

const ORDEM: Status[] = ['ativo', 'nao_iniciado', 'feito', 'fechado']

function TaskGroups({ tarefas, clientes, mobile, extraCol }: { tarefas: Tarefa[]; clientes: Cliente[]; mobile: boolean; extraCol?: string }) {
  const porCliente = clientes.map((c) => ({ c, list: tarefas.filter((t) => t.cliente === c.nome) })).filter((g) => g.list.length)
  return (
    <div className={s.groups}>
      {porCliente.map(({ c, list }) => (
        <section key={c.nome} className={s.group}>
          <div className={s.group__head}>
            <Ico name="chevronRight" size={16} className={s.rot90} />
            <ClientMark c={c} size={24} />
            <strong>{c.nome}</strong>
            <span className={s.pill}>{list.length}</span>
            <span className={s.group__line} />
          </div>
          <div className={s.table}>
            {!mobile && (
              <div className={`${s.tr} ${s.th}`}>
                <span>Nome da tarefa</span><span>{extraCol ?? 'Responsáveis'}</span><span>Vencimento</span><span>Prioridade</span><span>Projeto</span>
              </div>
            )}
            {ORDEM.map((st) => {
              const rows = list.filter((t) => t.status === st)
              if (!rows.length) return null
              return (
                <div key={st} className={s.section}>
                  <div className={s.section__head}><Ico name="chevronRight" size={12} className={s.rot90} /><StatusBadge st={st} count={rows.length} /></div>
                  {rows.map((t) => mobile ? (
                    <div key={t.nome} className={s.card}>
                      <p className={s.task}><i style={{ borderColor: STATUS[t.status].cor }} />{t.nome}</p>
                      <div className={s.card__meta}><Prio p={t.prioridade} /><span className={t.atrasada ? s.late : s.muted}><Ico name="calendar" size={12} />{t.vence}</span><Avatars list={t.resp} /></div>
                    </div>
                  ) : (
                    <div key={t.nome} className={s.tr}>
                      <span className={s.task}><i style={{ borderColor: STATUS[t.status].cor }} />{t.nome}</span>
                      <span><Avatars list={t.resp} /></span>
                      <span className={t.atrasada ? s.late : ''}>{t.vence}</span>
                      <span><Prio p={t.prioridade} /></span>
                      <span className={s.muted}>{t.projeto}</span>
                    </div>
                  ))}
                </div>
              )
            })}
            <div className={s.addRow}><Ico name="plus" size={14} />Adicionar Tarefa</div>
          </div>
        </section>
      ))}
    </div>
  )
}

function Kanban({ cards, cliente, animate }: { cards: { nome: string; tag: string; prioridade: Prioridade; vence: string; resp: Pessoa; status: Status }[]; cliente?: string; animate?: boolean }) {
  return (
    <div className={s.kanban}>
      {(['nao_iniciado', 'ativo', 'feito', 'fechado'] as Status[]).map((st) => {
        const list = cards.filter((c) => c.status === st)
        return (
          <div key={st} className={s.kcol}>
            <div className={s.kcol__head}><StatusBadge st={st} count={list.length} /></div>
            <div className={s.kcol__body}>
              {list.map((c, i) => (
                <div key={c.nome} className={`${s.kcard} ${animate ? s.pop : ''}`} style={animate ? { animationDelay: `${120 + i * 90}ms` } : undefined}>
                  <div className={s.kcard__top}><Prio p={c.prioridade} /><span className={s.kcard__tag}>{c.tag}</span></div>
                  <p className={s.kcard__name}>{c.nome}</p>
                  {cliente && <p className={s.kcard__client}><Ico name="users" size={12} />{cliente}</p>}
                  <div className={s.kcard__foot}><span className={s.muted}><Ico name="calendar" size={12} />{c.vence}</span><Avatar p={c.resp} size={22} /></div>
                </div>
              ))}
              {!list.length && <p className={s.kcol__empty}>Nenhuma tarefa</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Producao({ ag, mobile, tab, setTab, hotDelegadas }: { ag: Agencia; mobile: boolean; tab: ProdTab; setTab: (t: ProdTab) => void; hotDelegadas: boolean }) {
  const tarefas = tab === 'delegadas' ? ag.delegadas : tab === 'monitoradas' ? ag.tarefas.filter((t) => t.prioridade === 'urgente') : tab === 'minha' ? ag.tarefas.filter((t) => t.resp.some((r) => r.nome === ag.usuario.nome)) : ag.tarefas
  const kanbanCards = ag.tarefas.map((t) => ({ nome: t.nome, tag: t.cliente, prioridade: t.prioridade, vence: t.vence, resp: t.resp[0], status: t.status }))
  return (
    <div className={s.page}>
      <div className={s.toolbar}>
        <span className={s.search}><Ico name="search" size={15} />Buscar tarefas...</span>
        <span className={s.btnGhost}><Ico name="layers" size={15} />Filtros</span>
        <span className={s.btnPrimary}><Ico name="plus" size={15} />Nova Tarefa</span>
      </div>
      <div className={s.tabs} role="tablist">
        {PROD_TABS.map((t) => (
          <Hot key={t.id} on={t.id === 'delegadas' && hotDelegadas} onClick={() => setTab(t.id)} className={`${s.tab} ${tab === t.id ? s.tabOn : ''}`}>
            <Ico name={t.icon} size={15} className={s.tab__icon} />
            <span className={s.tab__label}>{t.nome}</span>
          </Hot>
        ))}
      </div>
      <div key={tab} className={s.fade}>
        {tab === 'delegadas' && <p className={s.info}><Ico name="send" size={15} />Tarefas que você criou e passou para outras pessoas do time. Você acompanha sem precisar perguntar.</p>}
        {tab === 'monitoradas' && <p className={s.info}><Ico name="binoculars" size={15} />Tarefas que você escolheu acompanhar, mesmo sem ser responsável.</p>}
        {tab === 'kanban'
          ? <Kanban cards={kanbanCards} />
          : <TaskGroups tarefas={tarefas} clientes={ag.clientes} mobile={mobile} extraCol={tab === 'delegadas' ? 'Delegada para' : undefined} />}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Templates
   -------------------------------------------------------------------------- */

function Templates({ mobile, hotFirst, onOpen }: { mobile: boolean; hotFirst: boolean; onOpen: (i: number) => void }) {
  return (
    <div className={s.page}>
      <Crumbs items={['Gestão', 'Biblioteca']}>{!mobile && <span className={s.btnPrimary}><Ico name="plus" size={15} />Novo Template</span>}</Crumbs>
      <div className={s.segment}><span>Produtos</span><span className={s.segmentOn}>Processos</span></div>
      <p className={s.lead}>Processos internos da agência. Cada etapa vira uma tarefa quando o processo entra num projeto.</p>
      <div className={s.tplGrid}>
        {PROCESSOS.map((p, i) => (
          <Hot key={p.nome} on={i === 0 && hotFirst} onClick={() => onOpen(i)} className={s.tpl}>
            <span className={s.tpl__top}><span className={s.badgeGreen}>Processo</span><span className={s.tpl__logo}><ClunkLogo size={14} /></span></span>
            <strong className={s.tpl__name}>{p.nome}</strong>
            <span className={s.tpl__chips}>
              <span><Ico name="repeat" size={12} />{p.tipo}</span>
              <span><Ico name="layers" size={12} />{p.etapas.length} etapas</span>
              <span><Ico name="clock" size={12} />{p.prazo}d</span>
            </span>
            <span className={s.tpl__foot}><span>Ver processo</span><Ico name="chevronRight" size={14} /></span>
          </Hot>
        ))}
      </div>
    </div>
  )
}

function ProcessoModal({ i, onClose }: { i: number; onClose: () => void }) {
  const p = PROCESSOS[i]
  return (
    <div className={s.overlay}>
      <div className={`${s.modal} ${s.rise}`} role="dialog" aria-label={p.nome}>
        <div className={s.modal__head}>
          <div>
            <span className={s.badgeGreen}>Processo</span>
            <h3>{p.nome}</h3>
            <span className={s.tpl__chips}>
              <span><Ico name="repeat" size={12} />{p.tipo}</span><span><Ico name="layers" size={12} />{p.etapas.length} etapas</span><span><Ico name="clock" size={12} />Prazo de {p.prazo} dias</span>
            </span>
          </div>
          <Hot onClick={onClose} className={s.iconBtn} label="Fechar"><Ico name="x" size={16} /></Hot>
        </div>
        <div className={s.modal__body}>
          {p.etapas.map((e, n) => (
            <div key={e.nome} className={s.etapa}>
              <p className={s.etapa__name}><span>{n + 1}</span>{e.nome}<small>{e.checklist.length} itens</small></p>
              <ul className={s.check}>
                {e.checklist.map((c, k) => <li key={c} className={n === 0 && k === 0 ? s.checkDone : ''}><i>{n === 0 && k === 0 && <Ico name="check" size={11} />}</i>{c}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className={s.modal__foot}><span className={s.btnGhost}>Editar template</span><span className={s.btnPrimary}><Ico name="briefcase" size={15} />Usar em um projeto</span></div>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Novo projeto
   -------------------------------------------------------------------------- */

function Projetos({ ag }: { ag: Agencia }) {
  const linhas = [
    { nome: 'Redes sociais', cliente: 'Café Maré', status: 'ativo' as Status, tarefas: 12 },
    { nome: 'Tráfego pago', cliente: 'Café Maré', status: 'ativo' as Status, tarefas: 6 },
    { nome: 'Site institucional', cliente: 'Clínica Vitta', status: 'ativo' as Status, tarefas: 9 },
    { nome: 'Lançamento', cliente: 'Construtora Atlas', status: 'nao_iniciado' as Status, tarefas: 14 },
  ]
  return (
    <div className={s.page}>
      <Crumbs items={['Gestão', 'Projetos']}><span className={s.btnPrimary}><Ico name="plus" size={15} />Novo Projeto</span></Crumbs>
      <div className={s.table}>
        <div className={`${s.tr} ${s.th} ${s.tr4}`}><span>Projeto</span><span>Cliente</span><span>Status</span><span>Tarefas</span></div>
        {linhas.map((l) => {
          const c = ag.clientes.find((x) => x.nome === l.cliente)
          return (
            <div key={l.nome} className={`${s.tr} ${s.tr4}`}>
              <strong>{l.nome}</strong>
              <span className={s.inline}>{c && <ClientMark c={c} size={22} />}{l.cliente}</span>
              <span><StatusBadge st={l.status} /></span>
              <span className={s.muted}>{l.tarefas}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function NovoProjetoModal({ hot, onCreate }: { hot: boolean; onCreate: () => void }) {
  const cafe = AGENCIAS.aurora.clientes[0]
  const total = PROCESSOS[0].etapas.length + PROCESSOS[1].etapas.length
  return (
    <div className={s.overlay}>
      <div className={`${s.modal} ${s.modalForm} ${s.rise}`} role="dialog" aria-label="Novo Projeto">
        <div className={s.modal__head}><div><h3>Novo Projeto</h3><p className={s.muted}>O projeto nasce com as tarefas dos processos escolhidos.</p></div><span className={s.iconBtn}><Ico name="x" size={16} /></span></div>
        <div className={s.modal__body}>
          <div className={s.field}>
            <label><Ico name="users" size={13} />Cliente</label>
            <div className={s.select}><ClientMark c={cafe} size={24} /><strong>{cafe.nome}</strong><Ico name="chevronDown" size={15} /></div>
          </div>
          <div className={s.field}>
            <label><Ico name="briefcase" size={13} />Nome do projeto</label>
            <div className={s.input}>Lançamento do site</div>
          </div>
          <div className={s.field}>
            <label><Ico name="users" size={13} />Time responsável<small>opcional</small></label>
            <div className={s.select}><Avatars list={[AGENCIAS.aurora.usuario, { nome: 'Lucas Prado', cor: '#6366F1' }, { nome: 'Bia Fontes', cor: '#10B981' }]} /><span>Marina, Lucas e Bia</span><Ico name="chevronDown" size={15} /></div>
          </div>
          <div className={s.field}>
            <label><Ico name="file" size={13} />Processos do projeto</label>
            <div className={s.procs}>
              {PROCESSOS.slice(0, 2).map((p) => (
                <span key={p.nome} className={s.proc}><Ico name="check" size={13} />{p.nome}<small>{p.etapas.length} etapas</small></span>
              ))}
              <span className={s.procAdd}><Ico name="plus" size={13} />Processo</span>
            </div>
            <p className={s.hint}><Ico name="layers" size={13} />{total} tarefas serão criadas com responsável e prazo de cada etapa.</p>
          </div>
        </div>
        <div className={s.modal__foot}><span className={s.btnGhost}>Cancelar</span><Hot on={hot} onClick={onCreate} className={s.btnPrimary}><Ico name="check" size={15} />Criar Projeto</Hot></div>
      </div>
    </div>
  )
}

function ProjetoCriado() {
  return (
    <div className={s.page}>
      <Crumbs items={['Projetos', 'Café Maré', 'Lançamento do site']} />
      <div className={s.projHead}>
        <ClientMark c={AGENCIAS.aurora.clientes[0]} size={36} />
        <div><h3>Lançamento do site</h3><p className={s.muted}>Onboarding de cliente + Landing page · {GERADAS.length} tarefas geradas</p></div>
        <span className={s.badgeBlue}>Novo</span>
      </div>
      <Kanban animate cliente="Café Maré" cards={GERADAS.map((g) => ({ nome: g.nome, tag: g.processo, prioridade: g.prioridade, vence: g.vence, resp: g.resp, status: g.status }))} />
    </div>
  )
}

/* --------------------------------------------------------------------------
   Central do Cliente
   -------------------------------------------------------------------------- */

type CTab = 'dados' | 'projetos' | 'documentos' | 'links' | 'senhas' | 'pautas' | 'diario'
const C_TABS: { id: CTab; nome: string }[] = [
  { id: 'dados', nome: 'Dados' }, { id: 'projetos', nome: 'Projetos' }, { id: 'documentos', nome: 'Documentos' },
  { id: 'links', nome: 'Links Úteis' }, { id: 'senhas', nome: 'Senhas' }, { id: 'pautas', nome: 'Pautas' }, { id: 'diario', nome: 'Diário de Bordo' },
]

function Central({ tab, setTab, hotTab, children }: { tab: CTab; setTab: (t: CTab) => void; hotTab?: CTab; children?: ReactNode }) {
  const c = AGENCIAS.aurora.clientes[0]
  return (
    <div className={s.page}>
      <Crumbs items={['Gestão de Clientes', `Central do Cliente - ${c.nome}`]} />
      <div className={s.clientHead}>
        <ClientMark c={c} size={48} />
        <div>
          <h3>{c.nome}</h3>
          <p className={s.muted}>{c.segmento} · cliente desde mar/2025</p>
        </div>
        <span className={s.badgeGreen}>Ativo</span>
        <span className={s.clientHead__resp}><small>Responsável</small><span className={s.inline}><Avatar p={c.resp} size={24} />{c.resp.nome}</span></span>
      </div>
      <div className={s.ctabs} role="tablist">
        {C_TABS.map((t) => (
          <Hot key={t.id} on={hotTab === t.id} onClick={() => setTab(t.id)} className={`${s.ctab} ${tab === t.id ? s.ctabOn : ''}`}>{t.nome}</Hot>
        ))}
      </div>
      <div key={tab} className={s.fade}>{children ?? <CentralTab tab={tab} />}</div>
    </div>
  )
}

function CentralTab({ tab }: { tab: CTab }) {
  if (tab === 'dados') return (
    <div className={s.dados}>
      {[
        { t: 'Dados cadastrais', rows: [['Razão social', 'Café Maré Ltda'], ['CNPJ', '00.000.000/0001-00'], ['Segmento', 'Cafeteria']] },
        { t: 'Contato', rows: [['E-mail', 'contato@cafemare.demo'], ['WhatsApp', '(00) 00000-0000'], ['Melhor horário', 'Manhã']] },
        { t: 'Contrato', rows: [['Plano', 'Redes sociais + Tráfego'], ['Início', 'Março de 2025'], ['Renovação', 'Mensal']] },
      ].map((b) => (
        <div key={b.t} className={s.box}>
          <p className={s.box__title}>{b.t}</p>
          {b.rows.map(([k, v]) => <p key={k} className={s.kv}><small>{k}</small><span>{v}</span></p>)}
        </div>
      ))}
    </div>
  )
  if (tab === 'projetos') return (
    <div className={s.cards3}>
      {[['Redes sociais', 'Gestão de redes sociais', 'ativo', 12], ['Tráfego pago', 'Campanha de tráfego pago', 'ativo', 6], ['Lançamento do site', 'Onboarding + Landing page', 'nao_iniciado', 10]].map(([n, p, st, t]) => (
        <div key={n as string} className={s.box}>
          <p className={s.box__title}><Ico name="briefcase" size={15} />{n}</p>
          <p className={s.muted}>{p}</p>
          <p className={s.spread}><StatusBadge st={st as Status} /><span className={s.muted}>{t} tarefas</span></p>
        </div>
      ))}
    </div>
  )
  if (tab === 'documentos') return (
    <div className={s.list}>
      {[['Contrato de prestação de serviço.pdf', '2,1 MB'], ['Briefing de marca.pdf', '840 KB'], ['Manual da marca.pdf', '6,4 MB']].map(([n, t]) => (
        <p key={n} className={s.listRow}><span className={s.fileIcon}><Ico name="file" size={16} /></span><strong>{n}</strong><span className={s.muted}>{t}</span></p>
      ))}
    </div>
  )
  if (tab === 'links') return (
    <div className={s.list}>
      {[['Pasta de fotos do cardápio', 'Drive'], ['Artes aprovadas', 'Drive'], ['Site do cliente', 'Site']].map(([n, t]) => (
        <p key={n} className={s.listRow}><span className={s.fileIcon}><Ico name="link" size={16} /></span><strong>{n}</strong><span className={s.muted}>{t}</span></p>
      ))}
    </div>
  )
  if (tab === 'pautas') return (
    <div className={s.list}>
      {[['Reunião mensal de dezembro', '16 dez', ['Calendário de janeiro', 'Fotos do cardápio de verão']], ['Alinhamento de tráfego', '20 dez', ['Verba de janeiro', 'Públicos novos']]].map(([n, d, itens]) => (
        <div key={n as string} className={s.box}>
          <p className={s.box__title}><Ico name="message" size={15} />{n}<small className={s.muted}>{d}</small></p>
          <ul className={s.check}>{(itens as string[]).map((i) => <li key={i}><i />{i}</li>)}</ul>
        </div>
      ))}
    </div>
  )
  if (tab === 'diario') return (
    <div className={s.timeline}>
      {[
        ['09 dez', 'Marina Costa', 'Cliente aprovou o calendário de dezembro por WhatsApp.'],
        ['05 dez', 'Lucas Prado', 'Relatório de novembro enviado. Cliente pediu foco em delivery.'],
        ['02 dez', 'Bia Fontes', 'Sessão de fotos do cardápio de verão marcada para sexta.'],
      ].map(([d, who, txt]) => (
        <div key={d} className={s.tl}>
          <span className={s.tl__dot} />
          <p className={s.tl__meta}><strong>{who}</strong><span className={s.muted}>{d}</span></p>
          <p>{txt}</p>
        </div>
      ))}
    </div>
  )
  return null
}

function Senhas({ shown, toggle, hot, onCopy }: { shown: boolean[]; toggle: (i: number) => void; hot: boolean; onCopy: () => void }) {
  return (
    <div>
      <div className={s.spread}>
        <div><h4 className={s.h4}>Senhas e Acessos</h4><p className={s.muted}>Gerencie os acessos do cliente</p></div>
        <span className={s.btnPrimary}><Ico name="plus" size={15} />Novo Acesso</span>
      </div>
      <div className={s.creds}>
        {ACESSOS.map((a, i) => (
          <div key={a.nome} className={s.cred}>
            <div className={s.spread}><span className={s.cred__icon}><Ico name="key" size={18} /></span><Ico name="more" size={16} className={s.muted} /></div>
            <p className={s.cred__name}>{a.nome}</p>
            <div className={s.cred__box}>
              <p className={s.cred__row}><span><Ico name="user" size={12} />{a.login}</span><Hot onClick={onCopy} className={s.mini} label="Copiar login"><Ico name="copy" size={12} /></Hot></p>
              <p className={s.cred__row}>
                <span className={s.mono}><Ico name="key" size={12} />{shown[i] ? <span className={s.reveal}>{a.senha}</span> : '••••••••'}</span>
                <span className={s.inline}>
                  <Hot on={i === 0 && hot} onClick={() => toggle(i)} className={s.mini} label={shown[i] ? 'Ocultar senha' : 'Revelar senha'}><Ico name={shown[i] ? 'eyeOff' : 'eye'} size={13} /></Hot>
                  <Hot onClick={onCopy} className={s.mini} label="Copiar senha"><Ico name="copy" size={12} /></Hot>
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Novo cargo (permissões por módulo) e Financeiro (ver como o cargo)
   -------------------------------------------------------------------------- */

const PERMS: { mod: string; nav: Nav; ver: string; criar: string; editar: string; excluir: string }[] = [
  { mod: 'Produção', nav: 'producao', ver: 'Todos', criar: 'Todos', editar: 'Apenas Próprio', excluir: 'Apenas Próprio' },
  { mod: 'Clientes', nav: 'clientes', ver: 'Todos', criar: 'Nenhum', editar: 'Nenhum', excluir: 'Nenhum' },
  { mod: 'Projetos', nav: 'projetos', ver: 'Todos', criar: 'Nenhum', editar: 'Apenas Próprio', excluir: 'Nenhum' },
  { mod: 'Templates', nav: 'templates', ver: 'Todos', criar: 'Nenhum', editar: 'Nenhum', excluir: 'Nenhum' },
  { mod: 'Financeiro', nav: 'financeiro', ver: 'Nenhum', criar: 'Nenhum', editar: 'Nenhum', excluir: 'Nenhum' },
  { mod: 'Usuários', nav: 'usuarios', ver: 'Nenhum', criar: 'Nenhum', editar: 'Nenhum', excluir: 'Nenhum' },
  { mod: 'Configurações', nav: 'configuracoes', ver: 'Nenhum', criar: 'Nenhum', editar: 'Nenhum', excluir: 'Nenhum' },
]

const LIBERAR = PERMS.filter((p) => p.ver !== 'Nenhum').map((p) => p.mod)

const TIMES: { nome: string; foco: string; membros: Pessoa[] }[] = [
  { nome: 'Equipe Conteúdo', foco: 'Posts, reels e calendário editorial', membros: [{ nome: 'Bia Fontes', cor: '#10B981' }, { nome: 'Lucas Prado', cor: '#6366F1' }] },
  { nome: 'Equipe Performance', foco: 'Tráfego pago e relatórios', membros: [{ nome: 'Rafael Lima', cor: '#F59E0B' }, { nome: 'Marina Costa', cor: '#FE632F' }] },
  { nome: 'Equipe Atendimento', foco: 'Onboarding e contato com o cliente', membros: [{ nome: 'Marina Costa', cor: '#FE632F' }, { nome: 'Bia Fontes', cor: '#10B981' }, { nome: 'Rafael Lima', cor: '#F59E0B' }] },
]

function Times({ mobile }: { mobile: boolean }) {
  return (
    <div className={s.fade}>
      <div className={s.roleForm}>
        <label><small className={s.muted}>Novo time</small><span className={`${s.input} ${s.muted}`}>Nome do Time (ex: Equipe Alpha)</span></label>
        {!mobile && <label><small className={s.muted}>Membros</small><span className={`${s.input} ${s.muted}`}>Selecionar usuários</span></label>}
      </div>
      <p className={s.box__title}>Times Cadastrados<small className={s.muted}>{TIMES.length} times</small></p>
      <div className={s.timeGrid}>
        {TIMES.map((t) => (
          <div key={t.nome} className={s.box}>
            <strong>{t.nome}</strong>
            <small className={s.muted}>{t.foco}</small>
            <span className={s.inline}><Avatars list={t.membros} /><small className={s.muted}>{t.membros.length} membros</small></span>
          </div>
        ))}
      </div>
    </div>
  )
}

function NovoCargo({ on, toggle, mobile, hot, tab, setTab, hotTimes }: { on: string[]; toggle: (mod: string) => void; mobile: boolean; hot?: string; tab: 'cargos' | 'times'; setTab: (t: 'cargos' | 'times') => void; hotTimes: boolean }) {
  return (
    <div className={s.page}>
      <Crumbs items={['Usuários', 'Gestão de Cargos']} />
      <div className={s.pgTabs}>
        <Hot onClick={() => setTab('cargos')} className={tab === 'cargos' ? s.pgTabOn : ''}><Ico name="shield" size={14} />Cargos</Hot>
        <Hot on={hotTimes} onClick={() => setTab('times')} className={tab === 'times' ? s.pgTabOn : ''}><Ico name="users" size={14} />Times</Hot>
      </div>
      {tab === 'times' ? <Times mobile={mobile} /> : <>
      <div className={s.roleForm}>
        <label><small className={s.muted}>Nome do cargo</small><span className={s.input}>Social Media</span></label>
        {!mobile && <label><small className={s.muted}>Descrição</small><span className={s.input}>Conteúdo e redes dos clientes</span></label>}
      </div>
      <div className={s.table}>
        <div className={`${s.tr} ${s.th} ${mobile ? s.tr2 : s.tr5}`}>
          <span>Módulo</span><span>Acessar</span>{!mobile && <><span>Visualizar</span><span>Criar</span><span>Editar</span><span>Excluir</span></>}
        </div>
        {PERMS.map((p) => {
          const ligado = on.includes(p.mod)
          const vals = [p.ver, p.criar, p.editar, p.excluir]
          const cls = (v: string) => (!ligado || v === 'Nenhum' ? s.muted : v === 'Todos' ? s.permAll : s.permOwn)
          return (
            <div key={p.mod} className={`${s.tr} ${mobile ? s.tr2 : s.tr5} ${ligado ? '' : s.rowOff}`}>
              <span>
                <strong>{p.mod}</strong>
                {mobile && <small className={s.sub}>{ligado ? `Visualizar: ${p.ver} · Criar: ${p.criar} · Editar: ${p.editar}` : 'Sem acesso'}</small>}
              </span>
              <Hot on={hot === p.mod} onClick={() => toggle(p.mod)} className={`${s.sw} ${ligado ? s.swOn : ''}`} label={`Acesso ao módulo ${p.mod}`}><i /></Hot>
              {!mobile && vals.map((v, i) => <span key={i} className={cls(v)}>{ligado ? v : '—'}</span>)}
            </div>
          )
        })}
      </div>
      </>}
    </div>
  )
}

function Financeiro({ social }: { social: boolean }) {
  if (!social) return (
    <div className={s.page}>
      <Crumbs items={['Gestão', 'Financeiro']} />
      <div className={s.table}>
        <div className={`${s.tr} ${s.th} ${s.tr4}`}><span>Tarefa financeira</span><span>Cliente</span><span>Vencimento</span><span>Status</span></div>
        {[['Emitir nota fiscal de dezembro', 'Café Maré', '10 dez', 'ativo'], ['Enviar boleto do contrato', 'Clínica Vitta', '12 dez', 'nao_iniciado'], ['Conferir pagamento', 'Construtora Atlas', '05 dez', 'feito']].map(([n, c, d, st]) => (
          <div key={n} className={`${s.tr} ${s.tr4}`}><strong>{n}</strong><span className={s.muted}>{c}</span><span>{d}</span><span><StatusBadge st={st as Status} /></span></div>
        ))}
      </div>
      <p className={s.info}><Ico name="shield" size={15} />Você está como Administrador: todos os módulos liberados.</p>
    </div>
  )
  return (
    <div className={`${s.page} ${s.fade}`}>
      <div className={s.denied}>
        <span className={s.denied__icon}><Ico name="lock" size={26} /></span>
        <div><h3>Acesso restrito</h3><p className={s.muted}>O cargo Social Media não tem acesso ao módulo Financeiro. Fale com um administrador da agência.</p></div>
      </div>
      <p className={s.box__title}>Permissões por Módulo · cargo Social Media</p>
      <div className={s.table}>
        <div className={`${s.tr} ${s.th} ${s.trP}`}><span>Módulo</span><span>Visualizar</span><span>Criar</span><span>Editar</span><span>Excluir</span></div>
        {PERMS.map((p) => {
          const off = p.ver === 'Nenhum'
          return (
            <div key={p.mod} className={`${s.tr} ${s.trP} ${off ? s.rowOff : ''}`}>
              <span className={s.inline}>{off ? <Ico name="lock" size={14} /> : <Ico name="check" size={14} className={s.ok} />}<strong>{p.mod}</strong></span>
              {[p.ver, p.criar, p.editar, p.excluir].map((v, i) => <span key={i} className={v === 'Nenhum' ? s.muted : v === 'Todos' ? s.permAll : s.permOwn}>{v}</span>)}
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   Cenas: cada passo tem estado próprio (key = índice) e diz qual é a ação
   -------------------------------------------------------------------------- */

function Scene({ ctl, mobile }: { ctl: DemoController; mobile: boolean }) {
  const { index } = ctl
  const [done, setDone] = useState(false)
  const [prodTab, setProdTab] = useState<ProdTab>('clientes')
  const [proc, setProc] = useState<number | null>(null)
  const [cTab, setCTab] = useState<CTab>(index === 4 ? 'senhas' : 'dados')
  const [shown, setShown] = useState<boolean[]>(() => ACESSOS.map(() => false))
  const [mods, setMods] = useState<string[]>([])
  const [saved, setSaved] = useState(false)
  const [ptab, setPtab] = useState<'cargos' | 'times'>('cargos')
  const [social, setSocial] = useState(false)
  const [toast, setToast] = useState<ReactNode>(null)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, reduced() ? 0 : ms)) }
  const notify = (msg: ReactNode) => { setToast(msg); later(() => setToast(null), 3600) }

  const ag = AGENCIAS.aurora
  let title = 'Produção'
  let nav: Nav = 'producao'
  let content: ReactNode = null
  let overlay: ReactNode = null
  let action: StepAction | undefined
  let roleChip: ShellProps['roleChip']

  switch (index) {
    case 0: {
      const go = () => { setProdTab('delegadas'); setDone(true) }
      content = <Producao ag={ag} mobile={mobile} tab={prodTab} setTab={(t) => { setProdTab(t); if (t === 'delegadas') setDone(true) }} hotDelegadas={!done} />
      if (!done) action = { label: 'Ver Delegadas', onClick: go }
      break
    }
    case 1: {
      title = 'Biblioteca de Templates'; nav = 'templates'
      const open = (i: number) => { setProc(i); setDone(true) }
      content = <Templates mobile={mobile} hotFirst={!done} onOpen={open} />
      if (proc !== null) overlay = <ProcessoModal i={proc} onClose={() => setProc(null)} />
      if (!done) action = { label: 'Abrir processo', onClick: () => open(0) }
      break
    }
    case 2: {
      const create = () => {
        if (done) return
        setDone(true)
        notify(<>Projeto criado. <strong>{GERADAS.length} tarefas</strong> geradas a partir de 2 processos.</>)
      }
      title = done ? 'Projeto' : 'Projetos'; nav = 'projetos'
      content = done ? <ProjetoCriado /> : <Projetos ag={ag} />
      if (!done) {
        overlay = <NovoProjetoModal hot onCreate={create} />
        action = { label: 'Criar projeto', onClick: create }
      }
      break
    }
    case 3: {
      title = 'Central do Cliente'; nav = 'clientes'
      const target: CTab | undefined = done ? undefined : cTab === 'dados' ? 'projetos' : 'diario'
      const pick = (t: CTab) => { setCTab(t); if (t === 'diario') setDone(true) }
      content = <Central tab={cTab} setTab={pick} hotTab={target} />
      if (target) action = { label: target === 'projetos' ? 'Ver Projetos' : 'Ver Diário de Bordo', onClick: () => pick(target) }
      break
    }
    case 4: {
      title = 'Central do Cliente'; nav = 'clientes'
      const toggle = (i: number) => { setShown((v) => v.map((x, k) => (k === i ? !x : x))); if (i === 0) setDone(true) }
      content = (
        <Central tab={cTab} setTab={setCTab}>
          {cTab === 'senhas'
            ? <Senhas shown={shown} toggle={toggle} hot={!done} onCopy={() => notify('Copiado (dado fictício).')} />
            : <CentralTab tab={cTab} />}
        </Central>
      )
      if (!done) action = { label: 'Revelar senha', onClick: () => { setCTab('senhas'); toggle(0) } }
      break
    }
    case 5: {
      title = 'Gestão de Cargos'; nav = 'usuarios'
      const toggle = (mod: string) => setMods((m) => (m.includes(mod) ? m.filter((x) => x !== mod) : [...m, mod]))
      const falta = LIBERAR.filter((m) => !mods.includes(m))
      const save = () => {
        setSaved(true)
        notify(<>Cargo <strong>Social Media</strong> criado com {mods.length} módulos liberados.</>)
      }
      const pick = (t: 'cargos' | 'times') => { setPtab(t); if (t === 'times' && saved) setDone(true) }
      const liberar = () => falta.forEach((m, i) => later(() => setMods((x) => (x.includes(m) ? x : [...x, m])), i * 260))
      content = <NovoCargo on={mods} toggle={toggle} mobile={mobile} hot={saved || ptab === 'times' ? undefined : falta[0]} tab={ptab} setTab={pick} hotTimes={saved && !done} />
      if (!done) action = !saved ? (falta.length ? { label: 'Liberar módulos', onClick: () => { setPtab('cargos'); liberar() } } : { label: 'Salvar cargo', onClick: () => { setPtab('cargos'); save() } }) : { label: 'Ver Times', onClick: () => pick('times') }
      break
    }
    case 6: {
      title = 'Financeiro'; nav = 'financeiro'
      const flip = () => { setSocial((v) => !v); setDone(true) }
      roleChip = { nome: social ? CARGOS.social.nome : CARGOS.admin.nome, on: !done, onClick: flip }
      content = <Financeiro social={social} />
      if (!done) action = { label: 'Ver como Social Media', onClick: flip }
      break
    }
  }

  return (
    <>
      <div className={base.stage}>
        <div className={base.devices}>
          {mobile ? (
            <Phone>
              <Shell mobile title={title} nav={nav} agencia={ag} roleChip={roleChip}
                locked={social ? CARGOS.social.bloqueados : []} overlay={overlay} toast={toast && <Toast>{toast}</Toast>}>{content}</Shell>
            </Phone>
          ) : (
            <Laptop width={1280} height={800}>
              <Shell mobile={false} title={title} nav={nav} agencia={ag} roleChip={roleChip}
                locked={social ? CARGOS.social.bloqueados : []} overlay={overlay} toast={toast && <Toast>{toast}</Toast>}>{content}</Shell>
            </Laptop>
          )}
        </div>
      </div>
      <StepBar ctl={ctl} action={action} hintNext={done && !action} />
    </>
  )
}

export default function ClunkDemo() {
  const ctl = useDemoSteps(steps)
  const mobile = useNarrow()
  useInterTight()
  return <Scene key={ctl.index} ctl={ctl} mobile={mobile} />
}
