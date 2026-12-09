/* Dados fictícios da demo do Clunk. Nenhum cliente, pessoa ou senha real. */

export type Prioridade = 'urgente' | 'alta' | 'media' | 'baixa'
export type Status = 'nao_iniciado' | 'ativo' | 'feito' | 'fechado'

export interface Pessoa { nome: string; cor: string }
export interface Tarefa { nome: string; cliente: string; projeto: string; prioridade: Prioridade; vence: string; status: Status; resp: Pessoa[]; atrasada?: boolean }
export interface Cliente { nome: string; segmento: string; resp: Pessoa; projetos: number; status: 'Ativo' | 'Inativo'; iniciais: string; cor: string }
export interface Agencia { id: 'aurora' | 'norte'; nome: string; sigla: string; cor: string; usuario: Pessoa & { email: string }; clientes: Cliente[]; tarefas: Tarefa[]; delegadas: Tarefa[] }

export const STATUS: Record<Status, { nome: string; cor: string; texto: string }> = {
  nao_iniciado: { nome: 'Não iniciado', cor: '#A4ACB9', texto: '#fff' },
  ativo: { nome: 'Ativo', cor: '#3B82F6', texto: '#fff' },
  feito: { nome: 'Feito', cor: '#40C4AA', texto: '#fff' },
  fechado: { nome: 'Fechado', cor: '#36394A', texto: '#fff' },
}

export const PRIORIDADE: Record<Prioridade, string> = { urgente: 'Urgente', alta: 'Alta', media: 'Média', baixa: 'Baixa' }

const p = (nome: string, cor: string): Pessoa => ({ nome, cor })
const MARINA = p('Marina Costa', '#FE632F')
const LUCAS = p('Lucas Prado', '#6366F1')
const BIA = p('Bia Fontes', '#10B981')
const RAFA = p('Rafael Lima', '#F59E0B')
const TAIS = p('Taís Moura', '#EC4899')
const OTAVIO = p('Otávio Reis', '#0EA5E9')
const JU = p('Juliana Alves', '#8B5CF6')
const DANI = p('Daniel Sá', '#EF4444')

export const AGENCIAS: Record<Agencia['id'], Agencia> = {
  aurora: {
    id: 'aurora', nome: 'Aurora Digital', sigla: 'AD', cor: '#FE632F',
    usuario: { ...MARINA, email: 'marina@auroradigital.demo' },
    clientes: [
      { nome: 'Café Maré', segmento: 'Cafeteria', resp: MARINA, projetos: 3, status: 'Ativo', iniciais: 'CM', cor: '#0EA5E9' },
      { nome: 'Clínica Vitta', segmento: 'Saúde', resp: LUCAS, projetos: 2, status: 'Ativo', iniciais: 'CV', cor: '#10B981' },
      { nome: 'Construtora Atlas', segmento: 'Construção', resp: BIA, projetos: 1, status: 'Ativo', iniciais: 'CA', cor: '#F59E0B' },
      { nome: 'Loja Ventura', segmento: 'Moda', resp: RAFA, projetos: 2, status: 'Ativo', iniciais: 'LV', cor: '#EC4899' },
      { nome: 'Escola Horizonte', segmento: 'Educação', resp: LUCAS, projetos: 0, status: 'Inativo', iniciais: 'EH', cor: '#8B5CF6' },
    ],
    tarefas: [
      { nome: 'Calendário de posts de dezembro', cliente: 'Café Maré', projeto: 'Redes sociais', prioridade: 'urgente', vence: 'Hoje', status: 'ativo', resp: [MARINA, BIA], atrasada: true },
      { nome: 'Fotos do cardápio de verão', cliente: 'Café Maré', projeto: 'Redes sociais', prioridade: 'alta', vence: 'Amanhã', status: 'ativo', resp: [RAFA] },
      { nome: 'Aprovar arte do Reels', cliente: 'Café Maré', projeto: 'Redes sociais', prioridade: 'media', vence: '12 dez', status: 'nao_iniciado', resp: [BIA] },
      { nome: 'Relatório mensal de resultados', cliente: 'Café Maré', projeto: 'Tráfego pago', prioridade: 'baixa', vence: '05 dez', status: 'feito', resp: [LUCAS] },
      { nome: 'Página de agendamento online', cliente: 'Clínica Vitta', projeto: 'Site institucional', prioridade: 'urgente', vence: 'Hoje', status: 'ativo', resp: [LUCAS, MARINA] },
      { nome: 'Revisar textos da home', cliente: 'Clínica Vitta', projeto: 'Site institucional', prioridade: 'alta', vence: '11 dez', status: 'nao_iniciado', resp: [MARINA] },
      { nome: 'Campanha de check-up', cliente: 'Clínica Vitta', projeto: 'Tráfego pago', prioridade: 'media', vence: '15 dez', status: 'nao_iniciado', resp: [RAFA] },
    ],
    delegadas: [
      { nome: 'Fotos do cardápio de verão', cliente: 'Café Maré', projeto: 'Redes sociais', prioridade: 'alta', vence: 'Amanhã', status: 'ativo', resp: [RAFA] },
      { nome: 'Aprovar arte do Reels', cliente: 'Café Maré', projeto: 'Redes sociais', prioridade: 'media', vence: '12 dez', status: 'nao_iniciado', resp: [BIA] },
      { nome: 'Campanha de check-up', cliente: 'Clínica Vitta', projeto: 'Tráfego pago', prioridade: 'media', vence: '15 dez', status: 'nao_iniciado', resp: [RAFA] },
      { nome: 'Planta humanizada do lançamento', cliente: 'Construtora Atlas', projeto: 'Lançamento', prioridade: 'urgente', vence: 'Ontem', status: 'ativo', resp: [BIA], atrasada: true },
      { nome: 'Vídeo do decorado', cliente: 'Construtora Atlas', projeto: 'Lançamento', prioridade: 'alta', vence: '13 dez', status: 'nao_iniciado', resp: [RAFA, LUCAS] },
    ],
  },
  norte: {
    id: 'norte', nome: 'Estúdio Norte', sigla: 'EN', cor: '#0F766E',
    usuario: { ...TAIS, email: 'tais@estudionorte.demo' },
    clientes: [
      { nome: 'Padaria Trigo Bom', segmento: 'Alimentação', resp: TAIS, projetos: 2, status: 'Ativo', iniciais: 'TB', cor: '#D97706' },
      { nome: 'Studio Pilates Ritmo', segmento: 'Bem-estar', resp: OTAVIO, projetos: 1, status: 'Ativo', iniciais: 'PR', cor: '#DB2777' },
      { nome: 'Ótica Visão Clara', segmento: 'Varejo', resp: JU, projetos: 3, status: 'Ativo', iniciais: 'VC', cor: '#2563EB' },
      { nome: 'Pet Shop Patinha', segmento: 'Pet', resp: DANI, projetos: 1, status: 'Ativo', iniciais: 'PP', cor: '#16A34A' },
    ],
    tarefas: [
      { nome: 'Encarte de Natal', cliente: 'Padaria Trigo Bom', projeto: 'Campanha de fim de ano', prioridade: 'urgente', vence: 'Hoje', status: 'ativo', resp: [TAIS], atrasada: true },
      { nome: 'Cardápio digital', cliente: 'Padaria Trigo Bom', projeto: 'Site', prioridade: 'alta', vence: '14 dez', status: 'nao_iniciado', resp: [OTAVIO] },
      { nome: 'Grade de aulas em vídeo', cliente: 'Studio Pilates Ritmo', projeto: 'Redes sociais', prioridade: 'media', vence: '16 dez', status: 'ativo', resp: [JU, DANI] },
      { nome: 'Vitrine de óculos de sol', cliente: 'Ótica Visão Clara', projeto: 'E-commerce', prioridade: 'alta', vence: 'Amanhã', status: 'ativo', resp: [DANI] },
    ],
    delegadas: [],
  },
}

/** Processos internos (Templates). As etapas viram tarefas quando o projeto é criado. */
export interface Processo { nome: string; tipo: 'One Shot' | 'Recorrente'; prazo: number; etapas: { nome: string; checklist: string[] }[] }

export const PROCESSOS: Processo[] = [
  {
    nome: 'Onboarding de cliente', tipo: 'One Shot', prazo: 7, etapas: [
      { nome: 'Reunião de kickoff', checklist: ['Enviar convite com pauta', 'Apresentar o time', 'Registrar combinados no diário'] },
      { nome: 'Coletar acessos', checklist: ['Redes sociais', 'Painel do site', 'Conta de anúncios'] },
      { nome: 'Briefing de marca', checklist: ['Público e tom de voz', 'Referências visuais', 'Concorrentes'] },
      { nome: 'Alinhar cronograma', checklist: ['Datas de entrega', 'Aprovação do cliente'] },
    ],
  },
  {
    nome: 'Landing page', tipo: 'One Shot', prazo: 21, etapas: [
      { nome: 'Wireframe', checklist: ['Estrutura das seções', 'Aprovação do cliente'] },
      { nome: 'Copy', checklist: ['Título e chamada', 'Prova social'] },
      { nome: 'Layout', checklist: ['Desktop', 'Celular'] },
      { nome: 'Desenvolvimento', checklist: ['Formulário', 'Pixel de conversão'] },
      { nome: 'Testes', checklist: ['Navegadores', 'Velocidade'] },
      { nome: 'Publicação', checklist: ['Domínio', 'Avisar o cliente'] },
    ],
  },
  { nome: 'Gestão de redes sociais', tipo: 'Recorrente', prazo: 30, etapas: Array.from({ length: 5 }, (_, i) => ({ nome: `Etapa ${i + 1}`, checklist: [] })) },
  { nome: 'Campanha de tráfego pago', tipo: 'Recorrente', prazo: 30, etapas: Array.from({ length: 4 }, (_, i) => ({ nome: `Etapa ${i + 1}`, checklist: [] })) },
  { nome: 'Identidade visual', tipo: 'One Shot', prazo: 15, etapas: Array.from({ length: 5 }, (_, i) => ({ nome: `Etapa ${i + 1}`, checklist: [] })) },
  { nome: 'Relatório mensal', tipo: 'Recorrente', prazo: 5, etapas: Array.from({ length: 3 }, (_, i) => ({ nome: `Etapa ${i + 1}`, checklist: [] })) },
  { nome: 'Cobertura de evento', tipo: 'One Shot', prazo: 3, etapas: Array.from({ length: 4 }, (_, i) => ({ nome: `Etapa ${i + 1}`, checklist: [] })) },
  { nome: 'Lançamento de produto', tipo: 'One Shot', prazo: 30, etapas: Array.from({ length: 7 }, (_, i) => ({ nome: `Etapa ${i + 1}`, checklist: [] })) },
]

/** Tarefas geradas pelo novo projeto (Onboarding + Landing page = 10 etapas). */
export const GERADAS: { nome: string; processo: string; prioridade: Prioridade; vence: string; resp: Pessoa; status: Status }[] = [
  ...PROCESSOS[0].etapas.map((e, i) => ({ nome: e.nome, processo: 'Onboarding', prioridade: (i === 0 ? 'alta' : 'media') as Prioridade, vence: `${10 + i} dez`, resp: [MARINA, LUCAS, BIA, MARINA][i], status: (i === 0 ? 'ativo' : 'nao_iniciado') as Status })),
  ...PROCESSOS[1].etapas.map((e, i) => ({ nome: e.nome, processo: 'Landing page', prioridade: 'media' as Prioridade, vence: `${15 + i * 3} dez`, resp: [BIA, RAFA, BIA, LUCAS, LUCAS, MARINA][i], status: 'nao_iniciado' as Status })),
]

export const ACESSOS = [
  { nome: 'Instagram da marca', login: '@cafemare.demo', senha: 'Mare#Verao26' },
  { nome: 'Painel do site', login: 'admin@cafemare.demo', senha: 'Cafe!Demo-482' },
  { nome: 'Conta de anúncios', login: 'midia@cafemare.demo', senha: 'Anuncio$Demo9' },
  { nome: 'Google Meu Negócio', login: 'contato@cafemare.demo', senha: 'Gmn*Demo2026' },
]

export const CARGOS = {
  admin: { nome: 'Administrador', bloqueados: [] as string[] },
  social: { nome: 'Social Media', bloqueados: ['financeiro', 'usuarios', 'configuracoes'] },
}
