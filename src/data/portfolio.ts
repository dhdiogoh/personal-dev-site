/* ==========================================================================
   portfolio.ts — conteúdo da página /portfolio.
   Fonte única: public/Diogo_Henrique_Silva_CV.pdf. Ao atualizar o currículo, atualize aqui.
   ========================================================================== */

import type { CaseStudy, Experience, StackGroup, StackTool } from '../types/site'

export const cvUrl = '/Diogo_Henrique_Silva_CV.pdf'

export const person = {
  name: 'Diogo Henrique Silva',
  role: 'Engenheiro de IA e Desenvolvedor Full Stack',
  location: 'Belém, Pará, Brasil',
  pitch:
    'Construo agentes de IA e aplicações full stack que rodam em produção, com testes e CI/CD desde o primeiro dia.',
}

export const about = {
  lead:
    'Sou desenvolvedor full stack e trabalho com IA aplicada a produto. Há cerca de 2 anos pego problemas reais de negócio e transformo em software que as pessoas usam todo dia.',
  highlights: [
    {
      title: 'IA em produção',
      text: '5 agentes com RAG e guardrails atendendo leads no WhatsApp, integrados ao CRM do cliente.',
    },
    {
      title: 'Produtos completos',
      text: 'Um marketplace com Pix, split e custódia e um SaaS multi-tenant que substituiu o ClickUp de uma agência.',
    },
    {
      title: 'IA no meu código',
      text: 'Desenvolvo com Claude Code, reviso tudo o que é gerado e mantenho testes, code review e CI/CD.',
    },
  ],
}

export const experience: Experience[] = [
  {
    company: 'Freelancer',
    role: 'Desenvolvedor Full Stack',
    period: 'Jul 2026 – Atual',
    bullets: [
      'Desenvolvi para a Link Church um sistema de fila com WhatsApp para atendimentos em evento: cadastro por QR Code, painel em tempo real para o coordenador e avisos automáticos pela WhatsApp Cloud API oficial.',
      'Resultado: em 2 dias, 101 inscritos, 84% de comparecimento e 97% de aprovação do formato.',
      'Construí o Simplou, SaaS de gestão financeira com assinatura: lucro real por produto, cobrança via Stripe, RLS no PostgreSQL e login com OTP. Em produção com usuários pagantes.',
      'Entreguei o e-commerce da Nutriamazon na Nuvemshop.',
    ],
    tags: ['React', 'TypeScript', 'Supabase', 'Stripe', 'WhatsApp Cloud API', 'Nuvemshop'],
  },
  {
    company: 'Bermax',
    role: 'Desenvolvedor Full Stack',
    period: 'Jul 2024 – Jul 2026',
    bullets: [
      'Construí produtos digitais e soluções com IA em produção para clientes de diferentes segmentos, da concepção ao deploy: agentes com LLMs e RAG, plataformas SaaS, marketplaces e integrações via API.',
      'Levantei requisitos direto com os clientes e participei das decisões técnicas e de priorização.',
      'Mantive a qualidade com testes automatizados, code review e CI/CD.',
      'Conduzi dailies e refinamentos em Scrum.',
    ],
    tags: ['Python', 'Node.js', 'TypeScript', 'React', 'Next.js'],
  },
  {
    company: 'Venda ERP',
    role: 'Estagiário de Engenharia de Software',
    period: 'Jul 2025 – Set 2025 · 3 meses',
    bullets: [
      'Desenvolvi o NodePY, plataforma em nuvem de automação de workflows usada pelos parceiros da Venda ERP para automatizar processos nos próprios ERPs.',
      'Evolução da arquitetura de monolito para Angular e Flask com microsserviços em Docker.',
    ],
    tags: ['Python', 'Flask', 'MongoDB', 'Angular', 'Docker'],
  },
]

export const caseStudies: CaseStudy[] = [
  {
    name: 'Agentes de IA no WhatsApp',
    context: 'Grupo Sinop · feito na Bermax',
    problem: 'Imobiliária com vários empreendimentos e leads chegando ao comercial sem triagem nem resposta rápida.',
    built:
      '5 agentes no WhatsApp, um por empreendimento, com RAG própria: tiram dúvidas, qualificam e passam o lead ao corretor no CRM.',
    stack: ['Python', 'LangChain', 'APIs de LLM', 'RAG', 'Redis', 'CRM Kommo API', 'Docker'],
    result: 'Corretores pararam de receber lead frio, a resposta ficou mais rápida e as vendas subiram.',
    demo: 'whatsapp',
  },
  {
    name: 'Fila de atendimento com WhatsApp',
    context: 'Evento da Link Church · Freelancer',
    problem:
      'Evento lotado: era preciso organizar a ordem sem fila física e avisar cada pessoa na hora certa.',
    built:
      'Cadastro por QR Code, chamada de vez pelo WhatsApp oficial e painel em tempo real para o coordenador, com Supabase.',
    stack: ['React', 'Vite', 'TypeScript', 'Supabase (PostgreSQL)', 'Edge Functions', 'WhatsApp Cloud API', 'Claude Code'],
    result: '101 inscritos em 2 dias, 85 atendidos (84% de comparecimento) e 97% de aprovação do formato.',
    demo: 'fila',
  },
  {
    name: 'QueroExtra',
    context: 'Marketplace de freelancers · Bermax',
    problem:
      'Freelancers de foodservice sem garantia de receber e empresas sem um jeito confiável de contratar.',
    built:
      'Marketplace em que empresas publicam vagas para eventos e freelancers se candidatam, com pagamento via Pix em custódia.',
    stack: ['React', 'Node.js', 'TypeScript', 'Supabase (PostgreSQL)', 'OAuth2/JWT', 'Pix', 'Playwright', 'Claude Code'],
    result: 'Pagamento garantido para freelancers e empresas, com saque no mesmo dia do evento.',
    demo: 'queroextra',
  },
  {
    name: 'Clunk',
    context: 'Plataforma SaaS multi-tenant · Bermax',
    problem:
      'A agência gerenciava tudo no ClickUp, sem permissão por módulo nem isolamento entre clientes.',
    built:
      'Plataforma SaaS para a agência gerenciar projetos e clientes, com permissão por módulo e os dados de cada cliente isolados.',
    stack: ['Next.js', 'React', 'TypeScript', 'React Query', 'shadcn/ui', 'PostgreSQL', 'Supabase', 'Stripe', 'Jest', 'Playwright'],
    result: 'Substituiu o ClickUp na gestão interna e de clientes da agência.',
    demo: 'clunk',
  },
  {
    name: 'Profundo',
    context: 'Site institucional · Sushi Ruy Barbosa',
    problem:
      'O restaurante queria levar para o digital a mesma identidade que o cliente encontra na casa.',
    built:
      'Landing page em que o scroll é um mergulho: vídeo em loop, animações e cardápio ao vivo em modal.',
    stack: ['React', 'Vite', 'GSAP', 'Lenis', 'Three.js', 'Tailwind CSS', 'Vercel'],
    result: 'Landing page funcional no ar, que leva a identidade da casa para o digital e destaca o espaço do restaurante.',
    demo: 'profundo',
  },
  {
    name: 'NodePY',
    context: 'Automação de workflows · Venda ERP',
    problem: 'Os parceiros da Venda ERP precisavam automatizar processos dentro dos próprios ERPs.',
    built:
      'Plataforma em nuvem de workflows em Python, migrada de monolito para Angular e Flask com microsserviços.',
    stack: ['Python', 'Flask', 'MongoDB', 'Angular', 'Docker'],
    result: 'Usado pelos parceiros da Venda ERP para automatizar processos nos próprios ERPs.',
    demo: 'nodepy',
  },
]

// Ferramentas principais, com logo. Ícones do simple-icons (CDN, versão fixa).
export const stackMain: StackTool[] = [
  { name: 'Python', icon: 'python' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'NestJS', icon: 'nestjs', note: 'em estudo' },
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Flask', icon: 'flask' },
  { name: 'LangChain', icon: 'langchain' },
  { name: 'OpenAI', icon: 'openai' },
  { name: 'Claude Code', icon: 'claude' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Redis', icon: 'redis' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Google Cloud', icon: 'googlecloud' },
  { name: 'GitHub Actions', icon: 'githubactions' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Jira', icon: 'jira' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg', note: 'acadêmico' },
]

// O resto do dia a dia, em menos destaque.
export const stackGroups: StackGroup[] = [
  {
    title: 'IA e LLMs',
    items: ['Agentes com ferramentas', 'RAG', 'Embeddings', 'Pinecone', 'pgvector', 'Engenharia de prompt', 'Guardrails', 'Mascaramento de PII', 'LLM como juiz', 'MCP'],
  },
  {
    title: 'Back-end',
    items: ['APIs REST', 'Swagger/OpenAPI', 'Postman', 'Webhooks com idempotência', 'OAuth2/JWT', 'Microsserviços', 'Filas com Redis'],
  },
  {
    title: 'Front-end',
    items: ['React Query', 'Context API', 'shadcn/ui', 'Design system'],
  },
  {
    title: 'Qualidade',
    items: ['Jest', 'Playwright', 'Code review', 'Clean Code', 'SOLID', 'Git'],
  },
  {
    title: 'Métodos',
    items: ['Scrum', 'n8n'],
  },
]

export const education = {
  course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
  school: 'UNAMA',
  period: 'Ago 2024 – Dez 2026 (previsão de conclusão)',
}

export const languages: [string, string][] = [
  ['Português', 'Nativo'],
  ['Inglês', 'B1 (leitura avançada, conversação em desenvolvimento)'],
]
