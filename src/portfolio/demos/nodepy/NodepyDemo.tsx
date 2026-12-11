/* ==========================================================================
   NodepyDemo — IDE de automações em Python (estilo NodePY), em fluxo guiado.
   Tudo roteirizado e fictício: sem backend, sem API, sem dado real.
   À esquerda o app (visual escuro, índigo e azul); à direita "o que acontece por trás".
   ========================================================================== */

import { useEffect, useState, type ReactNode } from 'react'
import { Hotspot, StepBar, useDemoSteps, type DemoStep } from '../engine'
import { Laptop } from '../Devices'
import base from '../Demo.module.css'
import s from './Nodepy.module.css'

interface Scene extends DemoStep {
  /** Rótulo do botão principal enquanto o passo espera o clique (sem ele, o foco é o Próximo). */
  action?: string
  /** Item do painel "por trás" em destaque neste passo. */
  node: number
  note: string
  /** Cena sem moldura de notebook (comparação final). */
  plain?: boolean
}

const scenes: Scene[] = [
  { action: 'Novo fluxo', node: 0, title: 'Painel de automações', caption: 'Os fluxos da conta, quantas execuções rodaram e a taxa de sucesso. Toque em "Novo fluxo" para criar uma automação.', note: 'Interface em React e TypeScript com shadcn/ui. Os números vêm da API e atualizam a cada execução.' },
  { action: 'Executar', node: 1, title: 'Python direto no navegador', caption: 'Um fluxo que recebe um pedido e classifica o cliente antes de mandar para o CRM. O código é Python comum. Toque em "Executar".', note: 'Editor Monaco com realce de sintaxe, o mesmo motor do VS Code, dentro da página.' },
  { action: 'Pedir ajuda à IA', node: 2, title: 'A execução falhou', caption: 'O pedido chegou com o e-mail em outro lugar e o código quebrou. O erro aparece com a linha exata. Toque em "Pedir ajuda à IA".', note: 'O código roda num sandbox Python restrito (RestrictedPython), no backend Flask, com limite de tempo e sem acesso ao servidor.' },
  { action: 'Aplicar correção', node: 3, title: 'Assistente de IA na IDE', caption: 'O assistente lê o código e o erro, explica a causa e propõe a correção em formato de diferença. Toque em "Aplicar correção".', note: 'O assistente recebe o código aberto e o log da última execução, então responde sobre o fluxo real e não de forma genérica.' },
  { action: 'Executar de novo', node: 2, title: 'Correção aplicada', caption: 'A linha com problema foi trocada. Agora o fluxo lê o e-mail com segurança. Toque em "Executar de novo".', note: 'Cada execução gera um registro com status, duração e log completo, para voltar e conferir depois.' },
  { node: 4, title: 'Execução concluída', caption: 'O log mostra cada etapa, o lead enviado ao CRM e o tempo total. Siga para o histórico.', note: 'Logs gravados no MongoDB, ligados ao fluxo e ao usuário que executou, com autenticação JWT.' },
  { action: 'Ver cobrança por execução', node: 4, title: 'Histórico de execuções', caption: 'A falha e a execução corrigida ficam lado a lado, com filtro por status e duração. Toque em "Ver cobrança por execução".', note: 'Lista paginada na API Flask, filtrável por status. O mesmo registro alimenta o painel do início.' },
  { node: 4, plain: true, title: 'Cobrança por execução', caption: 'A ideia do produto: pagar pela execução inteira e não por cada passo do fluxo. Exemplo ilustrativo, sem preços.', note: 'Estrutura da plataforma: do front ao sandbox, tudo isolado por usuário.' },
]

const steps: DemoStep[] = scenes.map(({ title, caption }) => ({ title, caption }))

const NODES = [
  { name: 'React + TypeScript', text: 'Painel, fluxos e histórico (shadcn/ui, Tailwind)' },
  { name: 'Editor Monaco', text: 'Python com realce e abas dentro do navegador' },
  { name: 'Flask + RestrictedPython', text: 'API e sandbox para executar o código' },
  { name: 'Assistente de IA', text: 'Lê código e log, explica e propõe correção' },
  { name: 'MongoDB + JWT', text: 'Fluxos, execuções e login por usuário' },
]

/* ----- Ícones (traço) ----- */
const PATHS: Record<string, string> = {
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  flow: 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 8v4a4 4 0 0 0 4 4h6',
  pulse: 'M3 12h4l3-8 4 16 3-8h4',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
  play: 'M7 5l12 7-12 7z',
  plus: 'M12 5v14M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
}
const Ic = ({ n, size = 18, stroke = 2 }: { n: keyof typeof PATHS; size?: number; stroke?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[n]} />
  </svg>
)

/* Botão principal dentro do app: alvo clicável com o ponto laranja. */
const Cta = ({ active, onClick, children, className = '' }: { active: boolean; onClick: () => void; children: ReactNode; className?: string }) => (
  <Hotspot active={active} onClick={onClick} className={`${s.cta} ${className}`}>{children}</Hotspot>
)

/* =========================== Código =========================== */

const k = (t: string) => <span className={s.k}>{t}</span>
const st = (t: string) => <span className={s.str}>{t}</span>
const cm = (t: string) => <span className={s.cm}>{t}</span>

const EMAIL_BAD = <>  email = order[{st('"customer_email"')}]</>
const EMAIL_OK = <>  email = order.get({st('"customer"')}, {'{}'}).get({st('"email"')})</>

function codeLines(fixed: boolean): ReactNode[] {
  return [
    <>{k('import')} requests</>,
    <></>,
    <>CRM_URL = {st('"https://crm.exemplo.com/api/leads"')}</>,
    <></>,
    <>{k('def')} run(event):</>,
    <>  order = event[{st('"body"')}]</>,
    fixed ? EMAIL_OK : EMAIL_BAD,
    <>  total = float(order[{st('"total"')}])</>,
    <>  tier = {st('"vip"')} {k('if')} total &gt;= 500 {k('else')} {st('"padrão"')}</>,
    <>  {cm('# envia o lead já classificado')}</>,
    <>  requests.post(CRM_URL, json={'{'}{st('"email"')}: email, {st('"tier"')}: tier{'}'})</>,
    <>  {k('return')} {'{'}{st('"ok"')}: {k('True')}, {st('"tier"')}: tier{'}'}</>,
  ]
}

function Code({ fixed, errorLine }: { fixed: boolean; errorLine?: number }) {
  return (
    <ol className={s.code} aria-label="Código Python do fluxo">
      {codeLines(fixed).map((line, i) => (
        <li key={i} className={`${s.code__line} ${errorLine === i + 1 ? s.lineErr : ''} ${fixed && i === 6 ? s.lineOk : ''}`}>
          <span className={s.code__n}>{i + 1}</span>
          <code>{line}</code>
        </li>
      ))}
    </ol>
  )
}

/* =========================== App (visual NodePY) =========================== */

function Sidebar({ active }: { active: 'dash' | 'flows' | 'exec' }) {
  const items: { id: 'dash' | 'flows' | 'exec'; label: string; icon: keyof typeof PATHS }[] = [
    { id: 'dash', label: 'Painel', icon: 'grid' },
    { id: 'flows', label: 'Fluxos', icon: 'flow' },
    { id: 'exec', label: 'Execuções', icon: 'pulse' },
  ]
  return (
    <aside className={s.side}>
      <p className={s.logo}><span className={s.logo__mark}>N</span> NodePY</p>
      <nav className={s.nav} aria-label="Menu do app">
        {items.map((it) => (
          <span key={it.id} className={`${s.nav__i} ${it.id === active ? s.nav__on : ''}`}><Ic n={it.icon} size={17} /> {it.label}</span>
        ))}
        <span className={s.nav__i}><Ic n="book" size={17} /> Documentação</span>
      </nav>
      <p className={s.side__user}><b>DS</b> Conta de exemplo</p>
    </aside>
  )
}

function Dashboard({ done, act }: { done: boolean; act: () => void }) {
  const stats = [
    { l: 'Fluxos', v: '12' },
    { l: 'Ativos', v: '9' },
    { l: 'Execuções no mês', v: '1.284' },
    { l: 'Taxa de sucesso', v: '97,2%' },
  ]
  const flows = [
    { n: 'Lead do site para o CRM', t: 'Webhook', ok: true },
    { n: 'Resumo diário de pedidos', t: 'Agendado', ok: true },
    { n: 'Alerta de estoque baixo', t: 'Webhook', ok: true },
  ]
  return (
    <div className={s.app}>
      <Sidebar active="dash" />
      <main className={s.main}>
        <header className={s.top}>
          <div><h2>Painel</h2><p>Visão geral das suas automações</p></div>
          <Cta active={!done} onClick={act}><Ic n="plus" size={17} stroke={2.4} /> Novo fluxo</Cta>
        </header>
        <div className={s.stats}>
          {stats.map((x) => <div key={x.l} className={s.stat}><span>{x.l}</span><b>{x.v}</b></div>)}
        </div>
        <section className={s.card}>
          <h3>Fluxos recentes</h3>
          <ul className={s.list}>
            {flows.map((f) => (
              <li key={f.n}><span className={s.dotOk} /> <b>{f.n}</b> <em>{f.t}</em><span className={s.badgeOk}>Ativo</span></li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

function Terminal({ lines }: { lines: { t: string; kind?: 'ok' | 'err' }[] }) {
  return (
    <div className={s.term} role="log" aria-label="Log da execução">
      <p className={s.term__bar}>Terminal</p>
      {lines.map((l, i) => (
        <p key={i} className={`${s.term__line} ${l.kind === 'err' ? s.tErr : l.kind === 'ok' ? s.tOk : ''}`} style={{ animationDelay: `${i * 0.28}s` }}>{l.t}</p>
      ))}
    </div>
  )
}

const LOG_ERR = [
  { t: '14:02:11  Execução #1285 iniciada' },
  { t: '14:02:11  Sandbox Python pronto' },
  { t: '14:02:11  Evento recebido: pedido #4821' },
  { t: "14:02:12  KeyError: 'customer_email' (linha 7)", kind: 'err' as const },
  { t: '14:02:12  Execução falhou em 0,8 s', kind: 'err' as const },
]
const LOG_RUN = LOG_ERR.slice(0, 3)
const LOG_OK = [
  { t: '14:03:40  Execução #1286 iniciada' },
  { t: '14:03:40  Sandbox Python pronto' },
  { t: '14:03:40  Evento recebido: pedido #4821' },
  { t: '14:03:41  Lead enviado ao CRM (tier: vip)', kind: 'ok' as const },
  { t: '14:03:41  Concluída com sucesso em 0,9 s', kind: 'ok' as const },
]

function FileTabs() {
  return (
    <div className={s.tabs}>
      <span className={s.tab__on}>lead_para_crm.py</span>
      <span className={s.tab}>utils.py</span>
    </div>
  )
}

function Ide({ index, done, act }: { index: number; done: boolean; act: () => void }) {
  const fixed = index >= 4 || (index === 3 && done)
  const showAI = index === 3
  const running = (index === 1 || index === 4) && done
  const log = running ? LOG_RUN : index === 2 ? LOG_ERR : index === 5 ? LOG_OK : null
  const status = running ? 'Executando' : index === 2 ? 'Falhou' : index === 5 ? 'Sucesso' : 'Pronto'
  const statusCls = status === 'Falhou' ? s.statusErr : status === 'Sucesso' ? s.statusOk : status === 'Executando' ? s.statusRun : ''
  const errorLine = index === 2 || (index === 3 && !done) ? 7 : undefined
  return (
    <div className={s.app}>
      <Sidebar active="flows" />
      <main className={`${s.main} ${s.mainIde}`}>
        <header className={s.top}>
          <div><h2>Lead do site para o CRM</h2><p>Gatilho: webhook · Python 3</p></div>
          <div className={s.top__right}>
            <span className={`${s.status} ${statusCls}`}>{status}</span>
            {(index === 1 || index === 4) && !done
              ? <Cta active onClick={act}><Ic n="play" size={15} /> {index === 4 ? 'Executar de novo' : 'Executar'}</Cta>
              : <span className={s.btnGhost}><Ic n="play" size={15} /> Executar</span>}
          </div>
        </header>
        <div className={`${s.ide} ${showAI ? s.ideAI : ''}`}>
          <section className={s.editor}>
            <FileTabs />
            <Code fixed={fixed} errorLine={errorLine} />
          </section>
          {showAI && <AiPanel done={done} act={act} />}
          {log && (
            <div className={s.below}>
              <Terminal lines={log} />
              {index === 2 && (done
                ? <p className={s.applied}><Ic n="spark" size={15} /> Abrindo o assistente…</p>
                : <Cta active onClick={act} className={s.cta__ai}><Ic n="spark" size={15} /> Pedir ajuda à IA</Cta>)}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function AiPanel({ done, act }: { done: boolean; act: () => void }) {
  return (
    <aside className={s.ai} aria-label="Assistente de IA">
      <p className={s.ai__head}><Ic n="spark" size={16} /> Assistente de IA</p>
      <div className={s.msgMe}>Por que o fluxo quebrou?</div>
      <div className={s.msgAi}>
        <p>O pedido chegou com o e-mail dentro de <code>customer</code>, e não em <code>customer_email</code>. Por isso a chave não existe e o Python lança <code>KeyError</code>.</p>
        <p className={s.ai__sub}>Correção sugerida, linha 7:</p>
        <div className={s.diff}>
          <p className={s.diff__del}>- email = order["customer_email"]</p>
          <p className={s.diff__add}>+ email = order.get("customer", {'{}'}).get("email")</p>
        </div>
        {done
          ? <p className={s.applied}><Ic n="check" size={15} stroke={3} /> Correção aplicada ao código</p>
          : <Cta active onClick={act} className={s.cta__sm}>Aplicar correção</Cta>}
      </div>
    </aside>
  )
}

function Executions({ done, act }: { done: boolean; act: () => void }) {
  const rows = [
    { id: '#1286', f: 'Lead do site para o CRM', ok: true, d: '0,9 s', t: '14:03' },
    { id: '#1285', f: 'Lead do site para o CRM', ok: false, d: '0,8 s', t: '14:02' },
    { id: '#1284', f: 'Resumo diário de pedidos', ok: true, d: '2,1 s', t: '09:00' },
    { id: '#1283', f: 'Alerta de estoque baixo', ok: true, d: '0,6 s', t: '08:41' },
    { id: '#1282', f: 'Lead do site para o CRM', ok: true, d: '0,9 s', t: '08:15' },
  ]
  return (
    <div className={s.app}>
      <Sidebar active="exec" />
      <main className={s.main}>
        <header className={s.top}>
          <div><h2>Execuções</h2><p>Histórico com status, duração e log</p></div>
          <div className={s.filters}><span className={s.chip__on}>Todas</span><span className={s.chip}>Sucesso</span><span className={s.chip}>Falha</span></div>
        </header>
        <section className={s.card}>
          <table className={s.table}>
            <thead><tr><th>ID</th><th>Fluxo</th><th>Status</th><th>Duração</th><th>Hora</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={r.id === '#1285' ? s.rowErr : r.id === '#1286' ? s.rowOk : ''}>
                  <td>{r.id}</td><td>{r.f}</td>
                  <td><span className={r.ok ? s.badgeOk : s.badgeErr}>{r.ok ? 'Sucesso' : 'Falha'}</span></td>
                  <td>{r.d}</td><td>{r.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        {!done && <div className={s.floatCta}><Cta active onClick={act}>Ver cobrança por execução</Cta></div>}
      </main>
    </div>
  )
}

/* =========================== Preço (ilustrativo) =========================== */

function Pricing() {
    return (
    <div className={s.price}>
      <p className={`${s.price__label} cond`}>Exemplo ilustrativo · fluxo de 8 passos, 1.000 execuções</p>
      <div className={s.price__grid}>
        <div className={s.pBox}>
          <h3>Cobrança por passo</h3>
          <div className={s.pBlocks} aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>
          <b>8.000</b><span>unidades cobradas</span>
        </div>
        <div className={`${s.pBox} ${s.pBoxOn}`}>
          <h3>Cobrança por execução</h3>
          <div className={s.pBlocks} aria-hidden="true">{Array.from({ length: 3 }, (_, i) => <i key={i} />)}</div>
          <b>1.000</b><span>unidades cobradas</span>
        </div>
      </div>
      <div className={s.stackBox}>
        <p>Stack</p>
        <ul>
          {['React + TypeScript', 'shadcn/ui + Tailwind', 'Monaco Editor', 'Flask', 'RestrictedPython', 'MongoDB', 'JWT', 'Docker'].map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </div>
  )
}

/* =========================== Painel "por trás" =========================== */

function Behind({ node, note }: { node: number; note: string }) {
  return (
    <aside className={s.panel} aria-live="polite">
      <p className={`${s.panel__label} cond`}>Por trás · <span>da tela</span></p>
      <div className={s.note} key={note}>{note}</div>
      <ol className={s.nodes}>
        {NODES.map((n, i) => (
          <li key={n.name} className={`${s.node} ${i === node ? s.nodeOn : ''}`}>
            <span className={s.node__dot} aria-hidden="true">{i + 1}</span>
            <span><b>{n.name}</b><small>{n.text}</small></span>
          </li>
        ))}
      </ol>
    </aside>
  )
}

/* =========================== Demo =========================== */

export default function NodepyDemo() {
  const ctl = useDemoSteps(steps)
  const { index } = ctl
  const scene = scenes[index]
  const [done, setDone] = useState(false)
  const [view, setView] = useState<'app' | 'behind'>('app')

  useEffect(() => {
    setDone(false)
    setView('app')
  }, [index])

  const act = () => setDone(true)
  const plain = Boolean(scene.plain)
  const screen = index === 0
    ? <Dashboard done={done} act={act} />
    : index === 6
      ? <Executions done={done} act={act} />
      : <Ide index={index} done={done} act={act} />

  return (
    <>
      <div className={base.stage}>
        {!plain && (
          <div className={`${base.toggle} ${s.mobileOnly}`} role="group" aria-label="Visão">
            <Hotspot active={false} onClick={() => setView('app')} className={view === 'app' ? base.toggleOn : ''}>Aplicativo</Hotspot>
            <Hotspot active={false} onClick={() => setView('behind')} className={view === 'behind' ? base.toggleOn : ''}>Por trás</Hotspot>
          </div>
        )}
        {plain ? (
          <Pricing />
        ) : (
          <div className={s.split} data-view={view}>
            <div className={`${base.devices} ${s.devCol}`}>
              <Laptop width={1100} height={700}>{screen}</Laptop>
            </div>
            <Behind node={scene.node} note={scene.note} />
          </div>
        )}
      </div>
      <StepBar
        ctl={ctl}
        hintNext={done || plain || !scene.action}
        action={!done && scene.action ? { label: scene.action, onClick: act } : undefined}
      />
    </>
  )
}
