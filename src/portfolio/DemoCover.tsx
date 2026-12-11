import type { DemoId } from '../types/site'

// Capas estáticas das demos: ilustrações em SVG feitas só com formas, sem dados reais.
const G = '#12875a'
const GD = '#0c5f3f'
const O = '#ff8a3d'
const C = '#f5f1e8'
const I = '#0b0b0f'

function Chat({ bg, title }: { bg: string; title: string }) {
  return (
    <>
      <rect width="400" height="240" fill={bg} />
      <rect x="120" y="14" width="160" height="212" rx="20" fill={I} />
      <rect x="127" y="22" width="146" height="196" rx="14" fill={C} />
      <rect x="127" y="22" width="146" height="26" rx="14" fill={G} />
      <circle cx="143" cy="35" r="7" fill={C} />
      <rect x="156" y="31" width="52" height="8" rx="4" fill={C} opacity="0.85" />
      <rect x="137" y="58" width="82" height="22" rx="9" fill="#fff" stroke={I} strokeWidth="1.5" />
      <rect x="181" y="88" width="82" height="22" rx="9" fill="#cdeede" stroke={I} strokeWidth="1.5" />
      <rect x="137" y="118" width="96" height="22" rx="9" fill="#fff" stroke={I} strokeWidth="1.5" />
      <rect x="171" y="148" width="92" height="22" rx="9" fill="#cdeede" stroke={I} strokeWidth="1.5" />
      <rect x="137" y="184" width="104" height="22" rx="11" fill="#fff" stroke={I} strokeWidth="1.5" />
      <circle cx="254" cy="195" r="9" fill={O} />
      <text x="40" y="132" fill={I} fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="15" letterSpacing="1">{title}</text>
    </>
  )
}

function Dash() {
  return (
    <>
      <rect width="400" height="240" fill="#e8f3ec" />
      <rect x="40" y="26" width="320" height="188" rx="12" fill="#fff" stroke={I} strokeWidth="2" />
      <rect x="40" y="26" width="64" height="188" rx="12" fill={I} />
      {[52, 78, 104, 130].map((y, i) => (
        <rect key={y} x="54" y={y} width="36" height="10" rx="5" fill={i === 1 ? O : C} opacity={i === 1 ? 1 : 0.55} />
      ))}
      <rect x="120" y="42" width="110" height="12" rx="6" fill={I} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={120 + i * 76} y="70" width="68" height="46" rx="8" fill={i === 0 ? G : i === 1 ? C : '#cdeede'} stroke={I} strokeWidth="1.5" />
          <rect x={128 + i * 76} y="80" width="30" height="7" rx="3" fill={i === 0 ? C : I} opacity="0.8" />
          <rect x={128 + i * 76} y="94" width="46" height="12" rx="4" fill={i === 0 ? C : I} />
        </g>
      ))}
      <rect x="120" y="132" width="224" height="68" rx="8" fill={C} stroke={I} strokeWidth="1.5" />
      <polyline points="132,186 166,166 198,176 236,150 274,160 330,140" fill="none" stroke={G} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
    </>
  )
}

function Market() {
  return (
    <>
      <rect width="400" height="240" fill="#fff0e4" />
      <rect x="130" y="14" width="140" height="212" rx="20" fill={I} />
      <rect x="137" y="22" width="126" height="196" rx="14" fill="#fff" />
      <rect x="147" y="34" width="70" height="10" rx="5" fill={I} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="147" y={56 + i * 46} width="106" height="38" rx="8" fill={i === 0 ? '#e8f3ec' : C} stroke={I} strokeWidth="1.5" />
          <rect x="155" y={65 + i * 46} width="48" height="7" rx="3" fill={I} opacity="0.8" />
          <rect x="155" y={78 + i * 46} width="30" height="6" rx="3" fill={I} opacity="0.35" />
          <rect x="217" y={66 + i * 46} width="28" height="16" rx="8" fill={i === 0 ? G : O} />
        </g>
      ))}
      <rect x="147" y="196" width="106" height="14" rx="7" fill={O} />
      <text x="40" y="132" fill={I} fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="15" letterSpacing="1">PIX · CUSTÓDIA</text>
    </>
  )
}

function Site() {
  return (
    <>
      <rect width="400" height="240" fill="#102a3a" />
      <path d="M0 150 C60 120 120 180 200 150 S340 120 400 150 V240 H0Z" fill="#17475e" />
      <path d="M0 185 C70 160 130 210 210 185 S340 165 400 185 V240 H0Z" fill="#0d3347" />
      <rect x="44" y="30" width="312" height="180" rx="12" fill="none" stroke={C} strokeOpacity="0.5" strokeWidth="2" />
      <rect x="44" y="30" width="312" height="22" rx="12" fill={C} fillOpacity="0.14" />
      {[60, 72, 84].map((x) => <circle key={x} cx={x} cy="41" r="3.5" fill={C} opacity="0.6" />)}
      <rect x="110" y="86" width="180" height="12" rx="6" fill={C} />
      <rect x="140" y="108" width="120" height="8" rx="4" fill={C} opacity="0.55" />
      <circle cx="200" cy="158" r="14" fill={O} />
    </>
  )
}

function Nodes() {
  return (
    <>
      <rect width="400" height="240" fill={I} />
      <g stroke={C} strokeOpacity="0.35" strokeWidth="2" fill="none">
        <path d="M110 120 C150 120 150 70 190 70" />
        <path d="M110 120 C150 120 150 170 190 170" />
        <path d="M250 70 C290 70 290 120 320 120" />
        <path d="M250 170 C290 170 290 120 320 120" />
      </g>
      {[[60, 120, G], [190, 70, C], [190, 170, C], [320, 120, O]].map(([x, y, f]) => (
        <g key={`${x}-${y}`}>
          <rect x={Number(x) - 50} y={Number(y) - 22} width="100" height="44" rx="10" fill={String(f)} stroke={C} strokeWidth="1.5" />
          <rect x={Number(x) - 36} y={Number(y) - 9} width="42" height="7" rx="3" fill={I} opacity="0.75" />
          <rect x={Number(x) - 36} y={Number(y) + 4} width="28" height="6" rx="3" fill={I} opacity="0.4" />
        </g>
      ))}
      <text x="24" y="30" fill={C} fillOpacity="0.55" fontFamily="monospace" fontSize="12">def run(workflow):</text>
    </>
  )
}

export default function DemoCover({ id, title }: { id?: DemoId; title: string }) {
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={`Capa da demo ${title}`} preserveAspectRatio="xMidYMid slice">
      {id === 'whatsapp' && <Chat bg="#d6efe2" title="AGENTES + RAG" />}
      {id === 'fila' && <Chat bg="#ffe6d2" title="SUA VEZ" />}
      {id === 'clunk' && <Dash />}
      {id === 'queroextra' && <Market />}
      {id === 'profundo' && <Site />}
      {id === 'nodepy' && <Nodes />}
      {!id && <rect width="400" height="240" fill={GD} />}
    </svg>
  )
}
