import { Building2, Puzzle, Users, TrendingUp, Handshake, Clock } from 'lucide-react'

// Critérios objetivos de qualificação do Perfil Ideal de Parceiro.
export const criteriosPerfilIdeal = [
  {
    id: 'porte',
    titulo: 'Porte da Instituição',
    descricao: 'Estrutura organizacional consolidada, com capacidade de sustentar uma relação institucional de longo prazo.',
    score: 4,
    icon: Building2,
  },
  {
    id: 'complementaridade',
    titulo: 'Complementaridade de Serviços',
    descricao: 'Oferta que se soma — não compete — ao portfólio jurídico da CONSEJ, abrindo espaço para faturamento colaborativo.',
    score: 5,
    icon: Puzzle,
  },
  {
    id: 'publico',
    titulo: 'Perfil do Público Atendido',
    descricao: 'Base de clientes ou associados compatível com o público-alvo da CONSEJ (micro e pequenos empreendedores, startups, EJs).',
    score: 4,
    icon: Users,
  },
  {
    id: 'geracao_leads',
    titulo: 'Capacidade de Geração de Leads',
    descricao: 'Volume e qualidade de indicações que a instituição pode gerar para a CONSEJ ao longo do relacionamento.',
    score: 5,
    icon: TrendingUp,
  },
  {
    id: 'alinhamento',
    titulo: 'Alinhamento Institucional',
    descricao: 'Valores, propósito e forma de atuação compatíveis com a identidade e a missão da CONSEJ.',
    score: 4,
    icon: Handshake,
  },
  {
    id: 'longo_prazo',
    titulo: 'Potencial de Relacionamento de Longo Prazo',
    descricao: 'Sinais concretos de que a parceria pode se sustentar além de uma única gestão da empresa júnior.',
    score: 5,
    icon: Clock,
  },
]
