// Metas e séries de referência para o Dashboard de Monitoramento.
// IMPORTANTE: os valores abaixo são METAS/projeções para o ciclo 2026, definidas para orientar
// a gestão da Régua de Relacionamento — NÃO representam dados já coletados/medidos. A coleta
// real acontece por meio do formulário indicado em `formularioColetaUrl`, aplicado nos check-ins,
// sessões de acompanhamento e no Jantar de Parceiros.
export const formularioColetaUrl = 'https://docs.google.com/forms/'

export const kpisPrincipais = [
  { id: 'csat', label: 'CSAT', valor: '4,8', sufixo: '/5', descricao: 'Meta de satisfação média dos parceiros', meta: true },
  { id: 'nps', label: 'NPS', valor: '4,7', sufixo: '/5', descricao: 'Meta de recomendação da parceria', meta: true },
  { id: 'renovacao', label: 'Taxa de Renovação', valor: '80', sufixo: '%', descricao: 'Meta de parcerias renovadas ao fim do ciclo', meta: true },
  { id: 'ltv', label: 'LTV', valor: '18', sufixo: ' meses', descricao: 'Meta de tempo médio de relacionamento ativo', meta: true },
]

export const kpisSecundarios = [
  { id: 'fora_ej', label: 'Novas parcerias fora do ecossistema de EJs', valor: '5', descricao: 'Meta para o ciclo atual', meta: true },
  { id: 'leads_parcerias', label: 'Leads provenientes de parcerias', valor: '20', descricao: 'Meta anual', meta: true },
  { id: 'conversao_indicados', label: 'Conversão de leads indicados', valor: '35%', descricao: 'Meta de taxa de fechamento', meta: true },
  { id: 'receita_colab', label: 'Receita de faturamento colaborativo', valor: '+15%', descricao: 'Meta vs. ciclo anterior', meta: true },
  { id: 'sessoes', label: 'Sessões de acompanhamento realizadas', valor: '80%', descricao: 'Meta do planejado', meta: true },
  { id: 'jantar', label: 'Participação no Jantar de Parceiros', valor: '80%', descricao: 'Meta dos parceiros convidados', meta: true },
]

export const perguntaInstitucional = {
  pergunta: 'O quanto a CONSEJ contribui para um RN mais empreendedor?',
  valor: 4.8,
  escala: 5,
  meta: true,
}

// Diversificação da carteira por segmento (gráfico de barras) — reflete a composição
// atual da carteira de parceiros cadastrada em `parceiros.js`, não é uma meta.
export const carteiraPorSegmento = [
  { segmento: 'EJs', parcerias: 6 },
  { segmento: 'Empresas Sênior', parcerias: 1 },
  { segmento: 'Escritórios', parcerias: 1 },
  { segmento: 'Legaltechs', parcerias: 2 },
  { segmento: 'Instituições de Apoio', parcerias: 1 },
  { segmento: 'Associações', parcerias: 1 },
]

// Projeção de evolução da receita colaborativa (gráfico de linha) — valores em R$ mil,
// meta mensal de referência para o ciclo, a ser confrontada com os dados reais coletados.
export const receitaColaborativaMensal = [
  { mes: 'Jan', receita: 8.2 },
  { mes: 'Fev', receita: 8.6 },
  { mes: 'Mar', receita: 9.4 },
  { mes: 'Abr', receita: 9.1 },
  { mes: 'Mai', receita: 10.3 },
  { mes: 'Jun', receita: 11.0 },
  { mes: 'Jul', receita: 11.8 },
]

// Origem projetada dos leads (gráfico de pizza) — distribuição-meta a ser validada com dados reais.
export const origemLeads = [
  { origem: 'Radar', valor: 35 },
  { origem: 'Indicação', valor: 30 },
  { origem: 'Bench', valor: 20 },
  { origem: 'Evento', valor: 15 },
]

export const taxaRenovacaoGauge = { valor: 80, meta: 100 }
