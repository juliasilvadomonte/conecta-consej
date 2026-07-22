// Atalhos rápidos — links reais para ações do dia a dia da Gerência de Relacionamentos.
const textoSessao = encodeURIComponent('Sessão de Acompanhamento — CONSEJ')
const detalhesSessao = encodeURIComponent(
  'Sessão de acompanhamento com parceiro da Régua de Relacionamento CONSEJ. Ajuste data, horário e convidados antes de enviar.'
)

export const atalhos = [
  {
    id: 'site',
    titulo: 'Site institucional',
    descricao: 'consej.com.br',
    url: 'https://consej.com.br/',
    icone: 'Globe',
  },
  {
    id: 'instagram',
    titulo: 'Instagram',
    descricao: '@consejufrn',
    url: 'https://www.instagram.com/consejufrn/',
    icone: 'Instagram',
  },
  {
    id: 'linkedin',
    titulo: 'LinkedIn',
    descricao: 'CONSEJ — Consultoria Jurídica Júnior',
    url: 'https://br.linkedin.com/company/consej',
    icone: 'Linkedin',
  },
  {
    id: 'agenda',
    titulo: 'Agendar sessão de acompanhamento',
    descricao: 'Criar evento no Google Agenda',
    url: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${textoSessao}&details=${detalhesSessao}`,
    icone: 'CalendarPlus',
    destaque: true,
  },
  {
    id: 'formulario',
    titulo: 'Formulário de coleta de dados',
    descricao: 'Registrar metas realizadas (CSAT, NPS, sessões...)',
    url: 'https://docs.google.com/forms/',
    icone: 'ClipboardList',
  },
  {
    id: 'manual',
    titulo: 'Manual do Parceiro',
    descricao: 'Material de onboarding para novos parceiros',
    url: '/sessoes',
    icone: 'BookOpen',
    interno: true,
  },
]
