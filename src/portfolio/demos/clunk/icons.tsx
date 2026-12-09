/* Ícones de traço no estilo do Clunk (lucide), desenhados inline para não puxar dependência. */

const P: Record<string, string> = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  clipboard: 'M9 3h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4',
  file: 'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  briefcase: 'M3 7h18v13H3zM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M3 13h18',
  wallet: 'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h16v13H5a2 2 0 0 1-2-2V5M16 14h.01',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0-1.2-2.9H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 2.9-1.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  eyeOff: 'M9.9 4.2A9.1 9.1 0 0 1 12 4c6.4 0 10 8 10 8a17 17 0 0 1-2.2 3.2M6.6 6.6A16 16 0 0 0 2 12s3.6 8 10 8a9.7 9.7 0 0 0 5.4-1.6M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20',
  key: 'M15.5 7.5 19 4M21 2l-9.6 9.6M15.5 7.5l3 3L22 7l-3-3M7.5 21a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z',
  copy: 'M9 9h12v12H9zM5 15H3V3h12v2',
  plus: 'M12 5v14M5 12h14',
  chevronDown: 'M6 9l6 6 6-6',
  chevronRight: 'M9 6l6 6-6 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  layers: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  repeat: 'M17 2l4 4-4 4M3 11V10a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3',
  check: 'M20 6 9 17l-5-5',
  folder: 'M4 4h5l2 3h9v13H4z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  listTodo: 'M3 5h6v6H3zM3 17l2 2 4-4M13 6h8M13 12h8M13 18h8',
  kanban: 'M6 5v11M12 5v6M18 5v14',
  send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z',
  binoculars: 'M10 10h4M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3M20 21a2 2 0 0 0 2-2v-3.9a8 8 0 0 0-2-5.3V7h-6v3.8a8 8 0 0 0-2 5.3V19a2 2 0 0 0 2 2zM4 21a2 2 0 0 1-2-2v-3.9a8 8 0 0 1 2-5.3V7h6v3.8a8 8 0 0 1 2 5.3V19a2 2 0 0 1-2 2zM9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3',
  package: 'M16.5 9.4 7.5 4.2M21 16V8l-9-5-9 5v8l9 5zM3.3 7 12 12l8.7-5M12 22V12',
  calendar: 'M3 4h18v18H3zM16 2v4M8 2v4M3 10h18',
  link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5',
  message: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  x: 'M18 6 6 18M6 6l12 12',
  flag: 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
}

export type IconName = keyof typeof P

export function Ico({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name]} />
    </svg>
  )
}

/** Logo do Clunk (mesmo desenho do repositório, sem os gradientes). */
export function ClunkLogo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 412 412" aria-hidden="true">
      <rect width="412" height="412" rx="82" fill="#FE632F" />
      <path fill="#fff" d="M227 194v89h-42.6V129h40.7v27.2h1.8c3.4-9 9.1-16 17.1-21.3 8-5.3 17.7-7.9 29.1-7.9 10.7 0 20 2.3 27.9 7 7.9 4.7 14.1 11.4 18.5 20 4.4 8.6 6.6 18.9 6.6 30.9v98h-42.6v-90.4c.1-9.4-2.3-16.8-7.2-22-4.9-5.4-11.6-8-20.1-8-5.7 0-10.8 1.2-15.2 3.7-4.3 2.5-7.7 6.1-10.2 10.8-2.4 4.7-3.6 10.3-3.7 17z" />
      <path fill="#fff" d="M184.4 217.4V129v154h1.7v-28h-1.6c-3.5 9-9.2 16.3-17.3 21.8-8 5.5-17.8 8.2-29.3 8.2-10.3 0-19.3-2.3-27.1-7-7.8-4.7-13.9-11.3-18.3-20-4.3-8.6-6.5-18.9-6.6-31V129h42.6v90.4c.1 9.1 2.5 16.3 7.3 21.6 4.8 5.3 11.2 7.9 19.3 7.9 5.1 0 9.9-1.2 14.4-3.5 4.5-2.4 8-6 10.8-10.6 2.8-4.7 4.2-10.5 4.1-17.4z" />
    </svg>
  )
}
