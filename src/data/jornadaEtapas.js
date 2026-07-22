import { UserPlus, Radio, Gift, RefreshCw } from 'lucide-react'

export const etapasJornada = [
  {
    id: 'onboarding',
    titulo: 'Onboarding',
    icon: UserPlus,
    resumo: 'Boas-vindas estruturadas e alinhamento de expectativas.',
    detalhes: [
      'Reunião de boas-vindas com apresentação institucional da CONSEJ.',
      'Entrega do Manual do Parceiro, com serviços, fluxos e boas práticas.',
      'Definição de pontos focais em ambas as instituições.',
      'Registro completo da parceria no CRM — segmento, potencial e histórico inicial.',
    ],
  },
  {
    id: 'acompanhamento',
    titulo: 'Acompanhamento',
    icon: Radio,
    resumo: 'Cadência viva de contatos para manter o relacionamento aquecido.',
    detalhes: [
      'Check-ins periódicos via WhatsApp para manter proximidade.',
      'Sessões de acompanhamento bimestrais/trimestrais com roteiro consultivo.',
      'Monitoramento da saúde da parceria (indicador verde/amarelo/vermelho).',
      'Atualização contínua do CRM como ferramenta de gestão — não apenas registro.',
    ],
  },
  {
    id: 'geracao_valor',
    titulo: 'Geração de Valor',
    icon: Gift,
    resumo: 'Entrega contínua de valor para além do contrato assinado.',
    detalhes: [
      'Compartilhamento de conteúdos personalizados por segmento do parceiro.',
      'Divulgação de cases de sucesso da CONSEJ relevantes ao parceiro.',
      'Apresentação de oportunidades de faturamento colaborativo.',
      'Convites para eventos institucionais e o Jantar de Parceiros CONSEJ.',
    ],
  },
  {
    id: 'renovacao',
    titulo: 'Renovação',
    icon: RefreshCw,
    resumo: 'Fechamento de ciclo com decisão informada por dados e histórico.',
    detalhes: [
      'Revisão do histórico completo da parceria — resultados gerados e indicadores.',
      'Pesquisa de satisfação final do ciclo (CSAT/NPS) para embasar a decisão.',
      'Proposta de renovação com escopo ajustado, quando cabível.',
      'Transição documentada entre gestões, garantindo continuidade do relacionamento.',
    ],
  },
]
