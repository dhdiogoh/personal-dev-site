/* ==========================================================================
   FilaDemo — fila de atendimento com WhatsApp (cadastro por QR Code, mensagem
   de confirmação, painel do coordenador com semáforo, chamada de vez e avaliação).
   Tudo roteirizado e fictício: sem backend, sem API, sem dado real.
   À esquerda o app; à direita "o que acontece por trás" (stack real do projeto).
   ========================================================================== */

import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Hotspot, StepBar, useDemoSteps, type DemoStep } from '../engine'
import { Laptop, Phone } from '../Devices'
import base from '../Demo.module.css'
import s from './Fila.module.css'

type Device = 'phone' | 'laptop' | 'none'

interface Scene extends DemoStep {
  device: Device
  /** Rótulo do botão principal enquanto o passo espera o clique. */
  action: string
  /** Item do painel "por trás" em destaque neste passo. */
  node: number
  note: string
}

const scenes: Scene[] = [
  { device: 'phone', action: 'Escanear QR Code', node: 0, title: 'QR Code na entrada', caption: 'A pessoa chega ao evento e aponta a câmera para o QR Code do cartaz. Toque em "Escanear QR Code".', note: 'Uma página única em React + Vite, sem instalar nada. O QR Code só abre o endereço do cadastro.' },
  { device: 'phone', action: 'Entrar na fila', node: 0, title: 'Cadastro em 30 segundos', caption: 'Nome, WhatsApp e e-mail, com validação ao digitar. O número é o canal oficial para chamar a pessoa. Toque em "Entrar na fila".', note: 'A inscrição passa por uma função no Postgres que valida os dados, limita as vagas do dia e devolve a posição.' },
  { device: 'phone', action: 'Abrir o WhatsApp', node: 1, title: 'Posição na fila', caption: 'A pessoa vê a posição e já pode salvar o ingresso. Agora é só esperar a confirmação no WhatsApp.', note: 'Cada inscrição dispara um Database Webhook do Supabase, que aciona a Edge Function de envio.' },
  { device: 'phone', action: 'Enviar confirmação', node: 2, title: 'Confirmação no WhatsApp', caption: 'A mensagem chega do número oficial do evento, com a posição e a regra dos 10 minutos. Toque para enviar.', note: 'Mensagem enviada pela WhatsApp Cloud API oficial da Meta, com template da categoria Utility aprovado.' },
  { device: 'laptop', action: 'Iniciar a fila', node: 3, title: 'Painel do coordenador', caption: 'A equipe vê os números do dia em tempo real. Ao iniciar, as primeiras pessoas da fila são chamadas pelo WhatsApp.', note: 'Login com papéis (coordenador e admin), Realtime do Supabase atualizando o painel e envio em lote respeitando o rate limit da Meta.' },
  { device: 'laptop', action: 'Passar 7 minutos', node: 3, title: 'Semáforo de tempo', caption: 'Cada pessoa chamada tem 10 minutos para chegar. O cartão fica verde de 0 a 5 min, amarelo de 5 a 10 e vermelho depois disso.', note: 'O cronômetro usa a hora do servidor, então todos os coordenadores enxergam o mesmo tempo.' },
  { device: 'laptop', action: 'Registrar chegada da Bruna', node: 4, title: 'Check-in e próxima da fila', caption: 'A Bruna chegou: check-in e ela passa a "Em atendimento". Quem passou do prazo vai para "Não compareceu" e a fila anda sozinha.', note: 'Cada ação roda em uma RPC protegida por papel. Ao liberar uma vaga, a função chama o próximo da fila automaticamente.' },
  { device: 'phone', action: 'Receber a chamada', node: 4, title: '"Sua vez chegou"', caption: 'O Diego recebe a chamada da vez no WhatsApp, com o prazo de 10 minutos para chegar ao local.', note: 'Segundo template Utility. O webhook de status da Meta registra entregue, lida ou falha, e falhas aparecem no painel.' },
  { device: 'phone', action: 'Enviar avaliação', node: 5, title: 'Avaliação depois do atendimento', caption: 'Depois do atendimento, a pessoa recebe o link da avaliação. Duas perguntas e um campo opcional. Toque em "Enviar avaliação".', note: 'Link único por pessoa, gravado em tabela própria. Os resultados alimentam o relatório do evento.' },
  { device: 'none', action: 'Ver resultados', node: 5, title: 'Resultados reais', caption: 'O sistema rodou em um evento da Link Church. Estes números são do uso real.', note: 'Construído do banco à interface com Claude Code.' },
]

const steps: DemoStep[] = scenes.map(({ title, caption }) => ({ title, caption }))

const NODES = [
  { name: 'React + Vite', text: 'Cadastro, ingresso e avaliação' },
  { name: 'Supabase · Postgres + RPC', text: 'Regras de vaga, fila e permissões' },
  { name: 'Database Webhook → Edge Function', text: 'Dispara o envio a cada evento da fila' },
  { name: 'WhatsApp Cloud API (Meta)', text: 'Templates Utility e envio em lote com rate limit' },
  { name: 'Painel · Auth + Realtime', text: 'Coordenador acompanha tudo ao vivo' },
  { name: 'Avaliação', text: 'Link por pessoa e relatório final' },
]

/* ----- Ícones (traço) ----- */
const PATHS: Record<string, string> = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  users: 'M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4z',
  pin: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  ticket: 'M3 9a2 2 0 0 0 0 6v3h18v-3a2 2 0 0 1 0-6V6H3zM14 6v12',
  x: 'M6 6l12 12M18 6L6 18',
}
const Ic = ({ n, size = 18, stroke = 2 }: { n: keyof typeof PATHS; size?: number; stroke?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[n]} />
  </svg>
)

/* QR fictício: grade pseudoaleatória fixa com os três quadrados de canto. */
function FakeQr({ className = '' }: { className?: string }) {
  const d = useMemo(() => {
    const n = 25
    const out: string[] = []
    let seed = 11
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (inFinder(x, y)) continue
      if (rnd() > 0.5) out.push(`M${x} ${y}h1v1h-1z`)
    }
    const finder = (ox: number, oy: number) => `M${ox} ${oy}h7v7h-7zM${ox + 1} ${oy + 1}v5h5v-5zM${ox + 2} ${oy + 2}h3v3h-3z`
    return out.join('') + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7)
  }, [])
  return (
    <svg viewBox="0 0 25 25" className={className} role="img" aria-label="QR code de exemplo, fictício" shapeRendering="crispEdges">
      <rect width="25" height="25" fill="#fff" />
      <path d={d} fill="#0a2f39" fillRule="evenodd" />
    </svg>
  )
}

/* Botão principal dentro da tela: alvo clicável com o ponto laranja. */
const Cta = ({ active, onClick, children, disabled }: { active: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <Hotspot active={active && !disabled} onClick={disabled ? () => {} : onClick} className={`${s.cta} ${disabled ? s.ctaDone : ''}`}>{children}</Hotspot>
)

/* =========================== Celular =========================== */

function Bubble({ children, time = '19:42' }: { children: ReactNode; time?: string }) {
  return <div className={s.bubble}>{children}<span className={s.bubble__time}>{time}</span></div>
}

function Chat({ children, ctaNode }: { children: ReactNode; ctaNode?: ReactNode }) {
  return (
    <div className={s.chat}>
      <header className={s.chat__top}>
        <span className={s.chat__av}>FA</span>
        <div><b>Fila de Atendimento</b><small>Conta comercial</small></div>
      </header>
      <div className={s.chat__list}>
        <p className={s.chat__day}>Hoje</p>
        {children}
      </div>
      {ctaNode && <div className={s.chat__bar}>{ctaNode}</div>}
    </div>
  )
}

function PhoneScreen({ index, done, act }: { index: number; done: boolean; act: () => void }) {
  switch (index) {
    case 0:
      return (
        <div className={s.cam}>
          <div className={s.cam__view}>
            <div className={s.poster}>
              <small>Noite de Atendimento</small>
              <b>Entre na fila pelo celular</b>
              <FakeQr className={s.poster__qr} />
              <span>Aponte a câmera e cadastre-se</span>
            </div>
            <span className={`${s.reticle} ${done ? s.reticleOn : ''}`} aria-hidden="true" />
          </div>
          <div className={s.cam__bottom}>
            {done
              ? <p className={s.cam__chip}><Ic n="check" size={16} stroke={3} /> fila.exemplo.com</p>
              : <Cta active onClick={act}>Escanear QR Code</Cta>}
            {done && <p className={s.cam__hint}>Link reconhecido. A página abre no navegador.</p>}
          </div>
        </div>
      )
    case 1:
      return (
        <div className={s.page}>
          <header className={s.hero}>
            <small>Noite de Atendimento · Link Church</small>
            <h2><span>fila de</span> atendimento</h2>
            <p>Entre na fila online. Quando for a sua vez, a gente te chama pelo WhatsApp.</p>
          </header>
          <div className={s.win}>
            {done ? (
              <div className={s.okBox}>
                <small className={s.eyebrow}>Você está na fila!</small>
                <p className={s.pos}>Posição <b>#14</b></p>
                <p>A confirmação chega no seu WhatsApp em instantes.</p>
                <p>Quando chegar a mensagem de <strong>"é a sua vez"</strong>, você terá <strong>10 minutos</strong> para chegar ao local.</p>
                <span className={s.ticket}><Ic n="ticket" size={16} />Salvar ingresso</span>
              </div>
            ) : (
              <form className={s.form} onSubmit={(e) => e.preventDefault()}>
                <label><span>Nome</span><p className={s.field}>Ana Souza</p></label>
                <label><span>WhatsApp</span><p className={s.field}>(91) 90000-0000</p></label>
                <label><span>E-mail</span><p className={s.field}>ana@exemplo.com</p></label>
                <p className={s.check}><i><Ic n="check" size={12} stroke={3.5} /></i>Aceito receber comunicações sobre eventos futuros.</p>
                <Cta active onClick={act}>Entrar na fila</Cta>
              </form>
            )}
          </div>
        </div>
      )
    case 2:
      return (
        <div className={s.page}>
          <header className={s.hero}>
            <small>Noite de Atendimento · Link Church</small>
            <h2><span>fila de</span> atendimento</h2>
          </header>
          <div className={s.win}>
            <div className={s.okBox}>
              <small className={s.eyebrow}>Você está na fila!</small>
              <p className={s.pos}>Posição <b>#14</b></p>
              <p>A confirmação chega no seu WhatsApp em instantes.</p>
              <Cta active={!done} onClick={act}>Abrir o WhatsApp</Cta>
            </div>
          </div>
        </div>
      )
    case 3:
      return (
        <Chat ctaNode={!done ? <Cta active onClick={act}>Enviar confirmação</Cta> : undefined}>
          {done && (
            <Bubble>
              <b>Olá, Ana! Você entrou na fila.</b><br />
              Sua posição é <b>#14</b>. Quando chegar a sua vez, avisamos por aqui e você terá 10 minutos para chegar ao local.<br />
              <i>Mensagem automática, não precisa responder.</i>
            </Bubble>
          )}
          {!done && <p className={s.chat__empty}>Nenhuma mensagem ainda.</p>}
        </Chat>
      )
    case 7:
      return (
        <Chat ctaNode={!done ? <Cta active onClick={act}>Receber a chamada</Cta> : undefined}>
          <Bubble time="19:12">Olá, Diego! Você entrou na fila. Sua posição é <b>#4</b>.</Bubble>
          {done && (
            <Bubble time="19:58">
              <b>Sua vez chegou, Diego!</b><br />
              Você tem <b>10 minutos</b> para chegar ao local de atendimento. Apresente seu ingresso na entrada.
            </Bubble>
          )}
        </Chat>
      )
    default:
      return (
        <div className={s.page}>
          <header className={s.hero}>
            <small>Noite de Atendimento · Link Church</small>
            <h2><span>conte sua</span> experiência</h2>
            <p>Leva menos de 1 minuto. Sua resposta ajuda a cuidar melhor de cada pessoa.</p>
          </header>
          <div className={s.win}>
            {done ? (
              <div className={s.okBox}>
                <small className={s.eyebrow}>Avaliação enviada</small>
                <h3>Obrigado por compartilhar!</h3>
                <p>Sua resposta já chegou para a nossa equipe.</p>
              </div>
            ) : (
              <form className={s.form} onSubmit={(e) => e.preventDefault()}>
                <fieldset className={s.choice}>
                  <legend>O formato de fila online funcionou para você?</legend>
                  <span className={s.choiceOn}><i />Sim</span>
                  <span><i />Mais ou menos</span>
                  <span><i />Não</span>
                </fieldset>
                <fieldset className={s.choice}>
                  <legend>Você esperou menos do que esperava?</legend>
                  <span className={s.choiceOn}><i />Sim</span>
                  <span><i />Não</span>
                </fieldset>
                <Cta active onClick={act}>Enviar avaliação</Cta>
              </form>
            )}
          </div>
        </div>
      )
  }
}

/* =========================== Painel (notebook) =========================== */

type Tone = 'go' | 'wait' | 'stop'
const tone = (min: number): Tone => (min <= 5 ? 'go' : min <= 10 ? 'wait' : 'stop')
const mmss = (min: number) => `${String(Math.floor(min)).padStart(2, '0')}:00`

interface Person { name: string; min: number }

function Desk({ index, done, act }: { index: number; done: boolean; act: () => void }) {
  // Estado fictício do painel em cada passo.
  const started = index > 4 || (index === 4 && done)
  const late = index > 5 || (index === 5 && done)
  const after = index === 6 && done
  const called: Person[] = !started ? [] : late
    ? after ? [{ name: 'Carla M.', min: 9 }, { name: 'Diego R.', min: 0 }] : [{ name: 'Alice T.', min: 11 }, { name: 'Bruna L.', min: 9 }, { name: 'Carla M.', min: 8 }]
    : [{ name: 'Alice T.', min: 4 }, { name: 'Bruna L.', min: 2 }, { name: 'Carla M.', min: 1 }]
  const waiting = after ? 8 : started ? 8 : 11
  const inCare = after ? 1 : 0
  const missed = after ? 1 : 0
  const doneCare = 31
  const registered = 42

  const counter = (label: string, v: number | string, cls = '') => (
    <div className={`${s.cnt} ${cls}`}><small>{label}</small><b>{v}</b></div>
  )

  return (
    <div className={s.desk}>
      <header className={s.desk__top}>
        <div><small>Noite de Atendimento · Link Church</small><h3>fila de <b>atendimento</b></h3></div>
        <div className={s.desk__ctl}>
          <span className={s.pillMuted}>coord@exemplo.com · coordenador</span>
          <span className={`${s.conn} ${s.connOn}`}><i />ao vivo</span>
        </div>
      </header>

      <section className={s.desk__bar}>
        <div className={s.desk__state}>
          <small>Fila de hoje</small>
          <b>{started ? 'Em andamento' : 'Pronta para iniciar'}</b>
          <span>3 vagas simultâneas · prazo de 10 min</span>
        </div>
        {index === 4 && (
          <Hotspot active={!started} onClick={started ? () => {} : act} className={`${s.deskBtn} ${started ? s.deskBtnDone : ''}`}>
            {started ? 'Fila iniciada' : 'Iniciar a fila'}
          </Hotspot>
        )}
        {index === 5 && <span className={s.legend}><i className={s.lgGo} />0-5 min <i className={s.lgWait} />5-10 min <i className={s.lgStop} />+10 min</span>}
        {index === 6 && <span className={s.legend}><i className={s.lgGo} />0-5 min <i className={s.lgWait} />5-10 min <i className={s.lgStop} />+10 min</span>}
      </section>

      <section className={s.cnts} aria-label="Resumo da fila">
        {counter('Aguardando', waiting)}
        {counter('Chamados', called.length, s.cWait)}
        {counter('Em atendimento', inCare, s.cTeal)}
        {counter('Concluídos', doneCare, s.cGo)}
        {counter('Não compareceram', missed)}
        {counter('Inscritos', registered)}
      </section>

      <section className={s.cols}>
        <div className={s.col}>
          <h4>Aguardando <span>{waiting}</span></h4>
          {['Diego R.', 'Elisa P.', 'Fábio N.'].slice(after ? 1 : 0).map((n, i) => (
            <div key={n} className={s.row}><span className={s.row__n}>#{(after ? 5 : 4) + i}</span><b>{n}</b><small>aguardando</small></div>
          ))}
          <p className={s.more}>e mais {Math.max(0, waiting - (after ? 2 : 3))} na fila</p>
        </div>

        <div className={s.col}>
          <h4>Chamados <span>{called.length}</span></h4>
          {called.length === 0 && <p className={s.empty}>Ninguém chamado ainda.</p>}
          {called.map((p) => {
            const t = tone(p.min)
            const showCheckin = index === 6 && !done && p.name === 'Bruna L.'
            return (
              <div key={p.name} className={`${s.call} ${s[`call_${t}`]}`}>
                <div><b>{p.name}</b><small>{t === 'go' ? 'No prazo' : t === 'wait' ? 'Atenção' : 'Prazo estourado'}</small></div>
                <span className={s.timer}><Ic n="clock" size={14} />{mmss(p.min)}</span>
                {showCheckin && (
                  <Hotspot active onClick={act} className={s.mini}>Check-in</Hotspot>
                )}
              </div>
            )
          })}
        </div>

        <div className={s.col}>
          <h4>Em atendimento <span>{inCare}</span></h4>
          {inCare === 0 && <p className={s.empty}>Ninguém em atendimento.</p>}
          {after && <div className={`${s.call} ${s.call_teal}`}><div><b>Bruna L.</b><small>Check-in feito</small></div><span className={s.timer}><Ic n="clock" size={14} />00:00</span></div>}
          <h4 className={s.h4gap}>Não compareceram <span>{missed}</span></h4>
          {after && <div className={s.row}><span className={s.row__n}><Ic n="x" size={12} stroke={3} /></span><b>Alice T.</b><small>fora do prazo</small></div>}
        </div>
      </section>
    </div>
  )
}

/* =========================== Resultados =========================== */

function Results() {
  return (
    <div className={s.results}>
      <p className={`${s.results__label} cond`}>Resultados reais · evento da Link Church</p>
      <div className={s.results__grid}>
        <div className={s.big}><b>101</b><span>inscritos em 2 dias</span></div>
        <div className={s.big}><b>85</b><span>atendidos<em>84% de comparecimento</em></span></div>
        <div className={s.big}><b>97%</b><span>de aprovação do formato</span></div>
      </div>
      <div className={s.stackBox}>
        <p>Stack</p>
        <ul>
          {['React + Vite', 'Supabase (Postgres, Auth, Realtime, Edge Functions, Database Webhooks)', 'WhatsApp Cloud API oficial da Meta', 'Templates Utility', 'Envio em lote com rate limit', 'Feito com Claude Code'].map((t) => <li key={t}>{t}</li>)}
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

function useInterTight() {
  useEffect(() => {
    const id = 'fila-inter-tight'
    if (document.getElementById(id)) return
    const link = document.createElement('link')
    link.id = id
    link.rel = 'stylesheet'
    link.href = 'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;900&display=swap'
    document.head.appendChild(link)
  }, [])
}

export default function FilaDemo() {
  useInterTight()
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
  const isResults = scene.device === 'none'
  const laptop = scene.device === 'laptop'

  return (
    <>
      <div className={base.stage}>
        {!isResults && (
          <div className={`${base.toggle} ${s.mobileOnly}`} role="group" aria-label="Visão">
            <Hotspot active={false} onClick={() => setView('app')} className={view === 'app' ? base.toggleOn : ''}>Aplicativo</Hotspot>
            <Hotspot active={false} onClick={() => setView('behind')} className={view === 'behind' ? base.toggleOn : ''}>Por trás</Hotspot>
          </div>
        )}
        {isResults ? (
          <Results />
        ) : (
          <div className={`${s.split} ${laptop ? s.splitWide : ''}`} data-view={view}>
            <div className={`${base.devices} ${s.devCol}`}>
              {laptop
                ? <Laptop width={1180} height={740}><Desk index={index} done={done} act={act} /></Laptop>
                : <Phone><PhoneScreen index={index} done={done} act={act} /></Phone>}
            </div>
            <Behind node={scene.node} note={scene.note} />
          </div>
        )}
      </div>
      <StepBar
        ctl={ctl}
        hintNext={done || isResults}
        action={!done && !isResults ? { label: scene.action, onClick: act } : undefined}
      />
    </>
  )
}
