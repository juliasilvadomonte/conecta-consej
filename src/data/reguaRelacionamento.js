// Régua de Relacionamento — linha do tempo de 12 meses, agrupada em 4 trilhas.
// bimestres: array de índices (0 a 5) representando Mês 1-2, 3-4, 5-6, 7-8, 9-10, 11-12.
export const bimestres = ['Mês 1-2', 'Mês 3-4', 'Mês 5-6', 'Mês 7-8', 'Mês 9-10', 'Mês 11-12']

export const trilhas = [
  {
    id: 'relacionamento',
    nome: 'Relacionamento',
    cor: 'trilha-relacionamento',
    corHex: '#8B7FD6',
    acoes: [
      { nome: 'Onboarding do parceiro', bimestres: [0] },
      { nome: 'Entrega do Manual do Parceiro', bimestres: [0] },
      { nome: 'Check-in via WhatsApp', bimestres: [0, 1, 2, 3, 4, 5] },
      { nome: 'Sessão de acompanhamento (reunião)', bimestres: [1, 3, 5] },
    ],
  },
  {
    id: 'valor',
    nome: 'Geração de Valor',
    cor: 'trilha-valor',
    corHex: '#4FA3D1',
    acoes: [
      { nome: 'Compartilhamento de conteúdos da parceria', bimestres: [1, 2, 3, 4, 5] },
      { nome: 'Compartilhamento de cases da CONSEJ', bimestres: [2, 4] },
      { nome: 'Apresentação de oportunidades colaborativas', bimestres: [2, 3, 4, 5] },
    ],
  },
  {
    id: 'monitoramento',
    nome: 'Monitoramento',
    cor: 'trilha-monitoramento',
    corHex: '#6E8CA0',
    acoes: [
      { nome: 'Pesquisa de satisfação (CSAT)', bimestres: [2, 5] },
      { nome: 'Atualização do CRM', bimestres: [0, 1, 2, 3, 4, 5] },
    ],
  },
  {
    id: 'engajamento',
    nome: 'Engajamento',
    cor: 'trilha-engajamento',
    corHex: '#3FC1A6',
    acoes: [
      { nome: 'Convite para eventos da CONSEJ', bimestres: [1, 3] },
      { nome: 'Jantar de Parceiros CONSEJ', bimestres: [5], destaque: true },
    ],
  },
]
