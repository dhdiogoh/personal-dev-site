/* ==========================================================================
   QueroExtraDemo — vaga, candidatura, Pix em custódia, check-in e saque.
   Tudo roteirizado e fictício: sem backend, sem API, sem dado real.
   À esquerda o app (visual real do QueroExtra); à direita a linha do tempo do dinheiro.
   Valores seguem a regra real do produto: empresa paga o turno + taxa fixa de R$ 10,
   e o freelancer recebe o valor cheio do turno.
   ========================================================================== */

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Hotspot, StepBar, useDemoSteps, type DemoStep } from '../engine'
import { Phone } from '../Devices'
import base from '../Demo.module.css'
import s from './QueroExtra.module.css'

type Role = 'empresa' | 'freelancer'
type Phase = 'draft' | 'done'

interface Scene extends DemoStep {
  role: Role
  /** Rótulo do botão principal enquanto o passo espera o clique. */
  action: string
  /** Etapa da linha do tempo em destaque neste passo. */
  focus: number
}

const scenes: Scene[] = [
  { role: 'empresa', action: 'Publicar vaga', focus: 0, title: 'A empresa publica a vaga', caption: 'Uma casa de eventos precisa de um garçom. Ela define o valor do turno e publica. Toque em "Publicar vaga".' },
  { role: 'freelancer', action: 'Quero Extra', focus: 1, title: 'O freelancer se candidata', caption: 'Agora o app muda para o lado do freelancer. A vaga aparece no feed e um toque em "Quero Extra" envia a candidatura.' },
  { role: 'empresa', action: 'Aprovar candidato', focus: 2, title: 'A empresa aprova e gera o Pix', caption: 'De volta à empresa: ela vê quem se candidatou e aprova. O app gera um Pix com o valor do turno mais a taxa fixa.' },
  { role: 'empresa', action: 'Simular pagamento', focus: 3, title: 'Pix pago, dinheiro em custódia', caption: 'Na vida real a empresa paga no app do banco. Aqui, toque para simular. O valor do freelancer fica retido pela plataforma.' },
  { role: 'empresa', action: 'Gerar código', focus: 4, title: 'No dia: código de check-in', caption: 'No evento, a empresa gera um código de 6 dígitos e informa ao freelancer pessoalmente.' },
  { role: 'freelancer', action: 'Confirmar check-in', focus: 4, title: 'O freelancer faz o check-in', caption: 'O freelancer digita o código no app. Isso confirma que ele chegou. O dinheiro continua em custódia.' },
  { role: 'freelancer', action: 'Confirmar check-out', focus: 5, title: 'Check-out libera o dinheiro', caption: 'No fim do turno a empresa gera um novo código e o freelancer confirma. O valor passa de retido para liberado.' },
  { role: 'freelancer', action: 'Sacar R$ 150,00', focus: 6, title: 'Saque na carteira', caption: 'O saldo liberado aparece na carteira. Um toque pede o saque via Pix para a chave cadastrada.' },
]

const steps: DemoStep[] = scenes.map(({ title, caption }) => ({ title, caption }))

/* Linha do tempo do dinheiro: cada marco acende no passo indicado (ao concluir a ação). */
interface Mark { at: number; name: string; text: string; tag?: string; tone?: 'wait' | 'hold' | 'free' }
const MARKS: Mark[] = [
  { at: 0, name: 'Vaga publicada', text: 'Turno de R$ 150,00 definido pela empresa.' },
  { at: 1, name: 'Candidatura enviada', text: 'Nenhum dinheiro se move ainda.' },
  { at: 2, name: 'Pix gerado', text: 'A empresa paga R$ 160,00: turno de R$ 150,00 mais taxa fixa de R$ 10,00.', tag: 'pendente', tone: 'wait' },
  { at: 3, name: 'Pix pago', text: 'R$ 150,00 do freelancer ficam em custódia até o turno acontecer.', tag: 'retido', tone: 'hold' },
  { at: 5, name: 'Check-in confirmado', text: 'O código prova que o freelancer chegou. O valor segue retido.', tag: 'retido', tone: 'hold' },
  { at: 6, name: 'Check-out confirmado', text: 'Turno encerrado. O valor cheio vai para a carteira.', tag: 'liberado', tone: 'free' },
  { at: 7, name: 'Saque via Pix', text: 'Pedido de saque para a chave do freelancer.', tag: 'em saque', tone: 'free' },
]

const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/* ----- Ícones simples (traço) ----- */
const PATHS: Record<string, string> = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l2-3h12M16 14h2',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  pin: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  users: 'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
}
const Ic = ({ n, size = 18, stroke = 2 }: { n: keyof typeof PATHS; size?: number; stroke?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[n]} />
  </svg>
)

const Zap = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <defs>
      <linearGradient id="qe-zap" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FF8C00" /><stop offset="100%" stopColor="#FF2200" />
      </linearGradient>
    </defs>
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="url(#qe-zap)" stroke="url(#qe-zap)" strokeWidth="0.5" strokeLinejoin="round" />
  </svg>
)

/* QR fictício: grade pseudoaleatória fixa com os três quadrados de canto. */
function FakeQr() {
  const cells = useMemo(() => {
    const n = 25
    const out: string[] = []
    let seed = 7
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (inFinder(x, y)) continue
      if (rnd() > 0.52) out.push(`M${x} ${y}h1v1h-1z`)
    }
    const finder = (ox: number, oy: number) => `M${ox} ${oy}h7v7h-7zM${ox + 1} ${oy + 1}v5h5v-5zM${ox + 2} ${oy + 2}h3v3h-3z`
    return out.join('') + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7)
  }, [])
  return (
    <svg viewBox="0 0 25 25" className={s.qr} role="img" aria-label="QR code de exemplo, fictício" shapeRendering="crispEdges">
      <rect width="25" height="25" fill="#fff" />
      <path d={cells} fill="#111" fillRule="evenodd" />
    </svg>
  )
}

/* ----- Estrutura do app ----- */
function Shell({ role, nav, children, sheet }: { role: Role; nav: 0 | 1 | 2; children: ReactNode; sheet?: ReactNode }) {
  const items = role === 'empresa'
    ? [{ i: 'home', l: 'Início' }, { i: 'list', l: 'Vagas' }, { i: 'wallet', l: 'Carteira' }]
    : [{ i: 'search', l: 'Explorar' }, { i: 'list', l: 'Meus extras' }, { i: 'wallet', l: 'Carteira' }]
  return (
    <div className={s.app}>
      <header className={s.top}>
        <span className={s.logo}>Quero<b>Extra</b><Zap size={15} /></span>
        <span className={s.roleTag}>{role === 'empresa' ? 'Empresa' : 'Freelancer'}</span>
      </header>
      <main className={s.main}>{children}</main>
      <nav className={s.nav} aria-hidden="true">
        {items.map((it, i) => (
          <span key={it.l} className={i === nav ? s.navOn : ''}><Ic n={it.i as keyof typeof PATHS} size={22} />{it.l}</span>
        ))}
      </nav>
      {sheet && <div className={s.dim}>{sheet}</div>}
    </div>
  )
}

const Badge = ({ tone, children }: { tone: 'ok' | 'wait' | 'warn' | 'urgent' | 'info'; children: ReactNode }) => (
  <span className={`${s.badge} ${s[`badge_${tone}`]}`}>{children}</span>
)

function JobCard({ children, job = 'garcom' }: { children?: ReactNode; job?: 'garcom' | 'bartender' }) {
  const g = job === 'garcom'
  return (
    <article className={s.job}>
      <div className={s.job__row}>
        <div className={s.job__cat}>
          <span>{g ? 'GARÇOM / GARÇONETE' : 'BARTENDER'}</span>
          {g && <Badge tone="urgent">Urgente</Badge>}
        </div>
        <div className={s.job__price}><strong>{g ? 'R$ 150' : 'R$ 180'}</strong><small>/turno</small></div>
      </div>
      <h3 className={s.job__title}>{g ? 'Garçom para evento corporativo' : 'Bartender para casamento'}</h3>
      <p className={s.job__company}>{g ? 'Casa de Eventos Modelo' : 'Buffet Exemplo'}</p>
      <ul className={s.job__meta}>
        <li><Ic n="pin" size={14} />{g ? 'Belém · 2,4 km' : 'Belém · 5,1 km'}</li>
        <li><Ic n="cal" size={14} />{g ? 'Sábado' : 'Domingo'}</li>
        <li><Ic n="clock" size={14} />{g ? '19h às 01h' : '18h às 00h'}</li>
      </ul>
      {children}
    </article>
  )
}

const Cta = ({ active, onClick, children, disabled }: { active: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <Hotspot active={active && !disabled} onClick={disabled ? () => {} : onClick} className={`${s.cta} ${disabled ? s.ctaDone : ''}`}>{children}</Hotspot>
)

/* ----- Telas por passo ----- */
function Screen({ index, phase, act }: { index: number; phase: Phase; act: () => void }) {
  const draft = phase === 'draft'
  switch (index) {
    case 0:
      return draft ? (
        <Shell role="empresa" nav={1}>
          <h2 className={s.h}>Nova vaga</h2>
          <div className={s.form}>
            <label><span>Função</span><p className={s.field}>Garçom / Garçonete</p></label>
            <label><span>Título</span><p className={s.field}>Garçom para evento corporativo</p></label>
            <div className={s.two}>
              <label><span>Data</span><p className={s.field}>Sábado</p></label>
              <label><span>Horário</span><p className={s.field}>19h às 01h</p></label>
            </div>
            <div className={s.two}>
              <label><span>Valor do turno</span><p className={`${s.field} ${s.fieldHi}`}>R$ 150,00</p></label>
              <label><span>Vagas</span><p className={s.field}>1</p></label>
            </div>
            <div className={s.chips}><i className={s.chipOn}>Início imediato</i><i>Turno da noite</i><i>Fim de semana</i></div>
          </div>
          <div className={s.stick}><Cta active onClick={act}>Publicar vaga</Cta></div>
        </Shell>
      ) : (
        <Shell role="empresa" nav={1}>
          <div className={s.okBox}><span className={s.okIcon}><Ic n="check" size={30} stroke={3} /></span><h2>Vaga publicada</h2><p>Freelancers perto da casa já conseguem ver a vaga.</p></div>
          <JobCard><div className={s.pending}><Badge tone="ok">Aberta</Badge><span>0 candidatos</span></div></JobCard>
        </Shell>
      )
    case 1:
      return (
        <Shell role="freelancer" nav={0}>
          <h2 className={s.h}>Vagas perto de você</h2>
          <div className={s.chips}><i className={s.chipOn}>Todas</i><i>Garçom</i><i>Bartender</i></div>
          <JobCard>
            <Cta active={draft} onClick={act} disabled={!draft}>
              {draft ? <>QUERO EXTRA <Zap /></> : <><Ic n="check" size={18} stroke={3} /> Candidatura enviada</>}
            </Cta>
            {!draft && <p className={s.hint}>Aguardando a empresa responder.</p>}
          </JobCard>
          <JobCard job="bartender" />
        </Shell>
      )
    case 2: {
      const sheet = !draft ? (
        <div className={s.sheet}>
          <span className={s.grab} />
          <h3>Contratar Marina S.</h3>
          <div className={s.sum}>
            <p><span>Valor do turno</span><b>R$ 150,00</b></p>
            <p><span>Taxa fixa QueroExtra</span><b>R$ 10,00</b></p>
            <p className={s.sumTotal}><span>Total do Pix</span><b>R$ 160,00</b></p>
          </div>
          <div className={s.qrBox}><FakeQr /><span>QR de exemplo, fictício</span></div>
          <p className={s.lockNote}><Ic n="lock" size={14} />O contato da Marina é liberado depois do pagamento.</p>
        </div>
      ) : undefined
      return (
        <Shell role="empresa" nav={1} sheet={sheet}>
          <h2 className={s.h}>Candidatos</h2>
          <p className={s.sub}>Garçom para evento corporativo · 1 vaga</p>
          <div className={s.cand}>
            <span className={s.av}>MS</span>
            <div><b>Marina S.</b><small>Garçonete · 2,4 km</small></div>
            <Badge tone="wait">Pendente</Badge>
            <Cta active={draft} onClick={act}>Aprovar</Cta>
          </div>
          <div className={s.cand}>
            <span className={s.av}>RP</span>
            <div><b>Rafael P.</b><small>Garçom · 3,0 km</small></div>
            <Badge tone="wait">Pendente</Badge>
            <span className={s.ghost}>Aprovar</span>
          </div>
        </Shell>
      )
    }
    case 3:
      return (
        <Shell role="empresa" nav={1} sheet={
          draft ? (
            <div className={s.sheet}>
              <span className={s.grab} />
              <h3>Pague o Pix para contratar</h3>
              <div className={s.qrBox}><FakeQr /><span>QR de exemplo, fictício</span></div>
              <p className={s.total}>Total do Pix <b>R$ 160,00</b></p>
              <Cta active onClick={act}>Simular pagamento do Pix</Cta>
              <p className={s.hint}>Na vida real o pagamento é feito no app do banco.</p>
            </div>
          ) : (
            <div className={s.sheet}>
              <span className={s.grab} />
              <div className={s.okBox}>
                <span className={s.okIcon}><Ic n="check" size={30} stroke={3} /></span>
                <h2>Pix confirmado</h2>
                <p>R$ 150,00 em custódia para a Marina. O contato dela foi liberado.</p>
              </div>
              <div className={s.cust}><Ic n="lock" size={16} />Valor retido até o check-out</div>
            </div>
          )
        }>
          <h2 className={s.h}>Candidatos</h2>
          <div className={s.cand}>
            <span className={s.av}>MS</span>
            <div><b>Marina S.</b><small>Garçonete · 2,4 km</small></div>
            <Badge tone={draft ? 'info' : 'ok'}>{draft ? 'Aprovada' : 'Contratada'}</Badge>
          </div>
        </Shell>
      )
    case 4:
      return (
        <Shell role="empresa" nav={0}>
          <h2 className={s.h}>Check-in</h2>
          <div className={s.card}>
            <div className={s.cand0}><span className={s.av}>MS</span><div><b>Marina S.</b><small>Garçom para evento corporativo</small></div></div>
            <div className={s.tabs}><span className={s.tabOn}>Check-in</span><span>Check-out</span></div>
            {draft ? (
              <>
                <p className={s.sub}>Gere o código e informe à Marina no local.</p>
                <Cta active onClick={act}>Gerar código de check-in</Cta>
              </>
            ) : (
              <>
                <p className={s.codeLabel}>Código de check-in</p>
                <p className={s.code}>482 913</p>
                <p className={s.sub}>Informe este código à Marina para validar o início do trabalho.</p>
                <span className={s.copy}><Ic n="copy" size={16} />Copiar código</span>
              </>
            )}
          </div>
        </Shell>
      )
    case 5:
    case 6: {
      const out = index === 6
      const code = out ? '705316' : '482913'
      return (
        <Shell role="freelancer" nav={1}>
          {draft ? (
            <>
              <h2 className={s.h}>{out ? 'Check-out' : 'Check-in'}</h2>
              <p className={s.sub}>Digite o código de 6 dígitos que a empresa informou.</p>
              <div className={s.otp}>{code.split('').map((d, i) => <i key={i}>{d}</i>)}</div>
              <div className={s.stick}><Cta active onClick={act}>{out ? 'Confirmar check-out' : 'Confirmar check-in'}</Cta></div>
            </>
          ) : (
            <div className={s.okBox}>
              <span className={s.okIcon}><Ic n="check" size={30} stroke={3} /></span>
              <h2>{out ? 'Turno encerrado' : 'Check-in confirmado'}</h2>
              <p>{out ? 'R$ 150,00 liberados na sua carteira.' : 'Bom turno! O pagamento segue em custódia até o check-out.'}</p>
              <Badge tone={out ? 'ok' : 'info'}>{out ? 'Liberado' : 'Em andamento'}</Badge>
            </div>
          )}
        </Shell>
      )
    }
    default:
      return (
        <Shell role="freelancer" nav={2}>
          <h2 className={s.h}>Carteira</h2>
          <div className={s.balance}>
            <small>Disponível para saque</small>
            <strong>{draft ? 'R$ 150,00' : 'R$ 0,00'}</strong>
            <span>Retido: R$ 0,00</span>
          </div>
          <div className={s.pix}><small>Chave Pix</small><b>marina@exemplo.com</b></div>
          {draft
            ? <Cta active onClick={act}>Sacar R$ 150,00</Cta>
            : <p className={s.toast}><Ic n="check" size={16} stroke={3} />Saque solicitado</p>}
          <h3 className={s.h3}>Movimentações</h3>
          {!draft && <div className={s.tx}><div><b>Saque via Pix</b><small>R$ 150,00</small></div><Badge tone="warn">Em saque</Badge></div>}
          <div className={s.tx}><div><b>Garçom · evento corporativo</b><small>R$ 150,00</small></div><Badge tone="ok">Liberado</Badge></div>
        </Shell>
      )
  }
}

/* ----- Painel: linha do tempo do dinheiro ----- */
function Money({ index, phase, focus }: { index: number; phase: Phase; focus: number }) {
  const done = phase === 'done'
  const reached = (at: number) => index > at || (index === at && done)
  // Onde o dinheiro está agora.
  const where =
    reached(7) ? { t: 'Saindo para a conta', d: 'Saque pedido para a chave Pix.' }
    : reached(6) ? { t: 'Na carteira do freelancer', d: 'Liberado e pronto para sacar.' }
    : reached(3) ? { t: 'Em custódia na plataforma', d: 'Retido até o check-out.' }
    : reached(2) ? { t: 'Aguardando o Pix da empresa', d: 'Cobrança gerada, ainda não paga.' }
    : { t: 'Ainda com a empresa', d: 'Nenhum valor se moveu.' }
  const custody = reached(3) && !reached(6) ? 150 : 0
  const fee = reached(3) ? 10 : 0
  const wallet = reached(6) && !reached(7) ? 150 : 0
  const out = reached(7) ? 150 : 0
  const cell = (label: string, v: number, on: boolean) => (
    <div className={`${s.cell} ${on ? s.cellOn : ''}`}><small>{label}</small><b>{brl(v)}</b></div>
  )
  return (
    <aside className={s.panel} aria-live="polite">
      <p className={`${s.panel__label} cond`}>Linha do tempo · <span>do dinheiro</span></p>
      <div className={s.where} key={where.t}>
        <small>Onde está o dinheiro agora</small>
        <b>{where.t}</b>
        <span>{where.d}</span>
      </div>
      <div className={s.cells}>
        {cell('Em custódia', custody, custody > 0)}
        {cell('Taxa fixa', fee, fee > 0)}
        {cell('Carteira do freelancer', wallet, wallet > 0)}
        {cell('Sacado', out, out > 0)}
      </div>
      <ol className={s.line}>
        {MARKS.map((m, i) => {
          const on = reached(m.at)
          const isFocus = i === focus
          return (
            <li key={m.name} className={`${s.mark} ${on ? s.markOn : ''} ${isFocus && !on ? s.markNext : ''}`}>
              <span className={s.mark__dot} aria-hidden="true">{on ? <Ic n="check" size={12} stroke={3.5} /> : i + 1}</span>
              <span className={s.mark__body}>
                <span className={s.mark__name}>{m.name}{on && m.tag && <em className={`${s.tag} ${s[`tag_${m.tone}`]}`}>{m.tag}</em>}</span>
                {on && <span className={s.mark__text}>{m.text}</span>}
              </span>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}

function useDmSans() {
  useEffect(() => {
    if (document.getElementById('qe-dm-sans')) return
    const link = document.createElement('link')
    link.id = 'qe-dm-sans'
    link.rel = 'stylesheet'
    link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap'
    document.head.appendChild(link)
  }, [])
}

export default function QueroExtraDemo() {
  useDmSans()
  const ctl = useDemoSteps(steps)
  const { index } = ctl
  const scene = scenes[index]
  const [phase, setPhase] = useState<Phase>('draft')
  const [view, setView] = useState<'app' | 'money'>('app')

  useEffect(() => {
    setPhase('draft')
    setView('app')
  }, [index])

  const act = () => setPhase('done')

  return (
    <>
      <div className={base.stage}>
        <div className={`${base.toggle} ${s.mobileOnly}`} role="group" aria-label="Visão">
          <Hotspot active={false} onClick={() => setView('app')} className={view === 'app' ? base.toggleOn : ''}>Aplicativo</Hotspot>
          <Hotspot active={phase === 'done' && view === 'app'} onClick={() => setView('money')} className={view === 'money' ? base.toggleOn : ''}>Dinheiro</Hotspot>
        </div>
        <div className={s.split} data-view={view}>
          <div className={`${base.devices} ${s.phoneCol}`}>
            <div className={s.phoneWrap}>
              <p className={s.roles} aria-label={`Visão atual: ${scene.role === 'empresa' ? 'empresa' : 'freelancer'}`}>
                <span className={scene.role === 'empresa' ? s.roleOn : ''}>Empresa</span>
                <span className={scene.role === 'freelancer' ? s.roleOn : ''}>Freelancer</span>
              </p>
              <div className={s.phoneBox}>
                <Phone>
                  <Screen index={index} phase={phase} act={act} />
                </Phone>
              </div>
            </div>
          </div>
          <Money index={index} phase={phase} focus={scene.focus} />
        </div>
      </div>
      <StepBar
        ctl={ctl}
        hintNext={phase === 'done'}
        action={phase === 'draft' ? { label: scene.action, onClick: act } : undefined}
      />
    </>
  )
}
