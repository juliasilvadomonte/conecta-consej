# Conecta CONSEJ — Protótipo Navegável

Protótipo front-end estático e interativo da plataforma **Conecta CONSEJ**, construído como
anexo complementar de uma Demonstração de Interesse para a Gerência de Relacionamentos da
CONSEJ (Consultoria Jurídica Júnior, UFRN).

> Todos os dados exibidos (parceiros, leads, indicadores) são **fictícios**, criados apenas
> para ilustrar visualmente como a plataforma funcionaria.

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`. Não há backend, banco de dados ou autenticação — tudo roda
em memória (estado React), sem `localStorage`.

## Stack

- **React + Vite**
- **Tailwind CSS** (tema customizado com a identidade visual da CONSEJ)
- **react-router-dom** (SPA com 5 rotas: Home + 4 módulos)
- **lucide-react** (ícones)
- **recharts** (gráficos do dashboard)

## Estrutura de pastas

```
src/
├── data/                   # Dados fictícios (parceiros, leads, pipeline, KPIs, régua...)
├── components/
│   ├── layout/             # Navbar, Footer, cabeçalho padrão de módulo
│   ├── ui/                 # Card, Badge, Modal — componentes genéricos
│   ├── home/                # Hero, grid das 4 frentes, banner de propósito
│   ├── comercial/           # Perfil Ideal, Radar de Mercado, Kanban de pipeline
│   ├── jornada/              # Diagrama da jornada, Régua de Relacionamento, Ficha do Parceiro
│   ├── valor/                # Manual do Parceiro, conteúdos, sessões, Jantar de Parceiros
│   └── monitoramento/        # KPIs e gráficos do dashboard
└── pages/                   # Uma página por módulo (Home + 4 frentes), montadas no App.jsx
```

## Módulos

1. **Home** — apresentação institucional e acesso às 4 frentes estratégicas.
2. **Inteligência Comercial** (`/comercial`) — Perfil Ideal de Parceiro, Radar Permanente de
   Mercado (tabela de leads) e Banco Institucional de Leads (kanban arrastável).
3. **Jornada do Parceiro** (`/jornada`) — diagrama de etapas, Régua de Relacionamento (linha
   do tempo de 12 meses em 4 trilhas) e Ficha do Parceiro em modal, com histórico e saúde da
   parceria.
4. **Geração Contínua de Valor** (`/valor`) — Manual do Parceiro, conteúdos personalizados,
   sessões de acompanhamento e o Jantar de Parceiros CONSEJ com o selo Parceiro Destaque.
5. **Monitoramento** (`/monitoramento`) — dashboard de KPIs (CSAT, NPS, renovação, LTV) e
   gráficos de carteira, receita colaborativa, taxa de renovação e origem dos leads.

## Build de produção

```bash
npm run build
npm run preview
```
