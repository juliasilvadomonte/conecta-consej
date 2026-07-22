import { useMemo, useState } from 'react'
import {
  Plus, Mail, MessageCircle, BookOpen, X, LayoutGrid, Columns3, GripVertical,
  Newspaper, Search, Download, Inbox,
} from 'lucide-react'
import { leads as leadsIniciais, ORIGENS, COLUNAS_ESTAGIO } from '../../data/leads'
import useLocalStorageState from '../../hooks/useLocalStorageState'
import { useToast } from '../../context/ToastContext'
import { exportarCSV } from '../../utils/csv'
import Badge from '../ui/Badge'
import Card from '../ui/Card'

const origemCor = {
  Radar: 'petrol',
  Indicação: 'alto',
  Bench: 'médio',
  Evento: 'neutro',
}

const CAMPOS_VAZIOS = {
  nome: '',
  segmento: '',
  origem: 'Radar',
  potencial: 'médio',
  estagio: 'Identificado',
  responsavel: '',
  email: '',
  telefone: '',
  proximoPasso: '',
}

// Fontes reais e específicas do ecossistema de Natal/RN — G1 e Sebrae já
// validados pelo usuário; Tribuna do Norte e FIERN substituem links
// anteriores que não abriam o conteúdo esperado (Agência UFRN de Notícias,
// Distrito — genérico nacional, sem recorte de RN).
const fontesNovidades = [
  {
    titulo: 'G1 Pequenas Empresas & Grandes Negócios',
    descricao: 'Notícias diárias sobre novos negócios, PMEs e empreendedorismo',
    url: 'https://g1.globo.com/economia/pme/',
    icone: Newspaper,
  },
  {
    titulo: 'Agência Sebrae de Notícias — RN',
    descricao: 'Empreendedorismo, inovação e novos negócios com recorte específico do RN',
    url: 'https://rn.agenciasebrae.com.br/',
    icone: Newspaper,
  },
  {
    titulo: 'Tribuna do Norte — Economia',
    descricao: 'Editoria de economia do maior jornal do RN, com negócios e empresas locais',
    url: 'https://tribunadonorte.com.br/economia/',
    icone: Newspaper,
  },
  {
    titulo: 'FIERN — Notícias',
    descricao: 'Indústria, inovação e desenvolvimento econômico do Rio Grande do Norte',
    url: 'https://www.fiern.org.br/noticias/',
    icone: Newspaper,
  },
]

// Mensagens automáticas variam conforme a fase (estágio) do lead no funil —
// abordagem inicial é diferente de follow-up, que é diferente de proposta
// em aberto ou de boas-vindas após o fechamento.
const MENSAGENS_WHATSAPP = {
  Identificado: (nome) =>
    `Olá! Aqui é da CONSEJ — Consultoria Jurídica Júnior da UFRN. Encontramos a ${nome} no nosso radar de mercado e gostaríamos de apresentar uma proposta de parceria institucional. Podemos marcar uma conversa rápida?`,
  'Em contato': (nome) =>
    `Olá! Aqui é da CONSEJ novamente. Só passando para saber se conseguiu ver nossa mensagem anterior sobre a parceria com a ${nome} — fico à disposição para tirar dúvidas ou já agendarmos uma call.`,
  Qualificado: (nome) =>
    `Olá! Já entendemos melhor o perfil da ${nome} e ela se encaixa muito bem no que buscamos numa parceria institucional. Podemos marcar uma reunião para formalizar uma proposta?`,
  Proposta: (nome) =>
    `Olá! Passando para saber se a proposta de parceria que enviamos para a ${nome} já foi avaliada pela diretoria. Ficamos à disposição para ajustar qualquer ponto.`,
  Fechado: (nome) =>
    `Olá! Que ótimo ter a ${nome} como parceira da CONSEJ! Em breve enviamos o Manual do Parceiro e já vamos agendar a primeira sessão de acompanhamento. Seja bem-vindo(a)!`,
}

const MENSAGENS_EMAIL = {
  Identificado: (nome) => ({
    assunto: `CONSEJ × ${nome} — Proposta de parceria institucional`,
    corpo: `Olá!\n\nSomos a CONSEJ, Consultoria Jurídica Júnior da UFRN, e identificamos a ${nome} como uma possível parceira institucional dentro do nosso radar de mercado.\n\nGostaríamos de agendar uma conversa para apresentar nossa proposta.\n\nAtenciosamente,\nEquipe CONSEJ`,
  }),
  'Em contato': (nome) => ({
    assunto: `CONSEJ × ${nome} — Retomando contato`,
    corpo: `Olá!\n\nEstamos retomando o contato para saber se há interesse em avançar na conversa sobre uma parceria institucional entre a CONSEJ e a ${nome}.\n\nFicamos à disposição para agendar uma reunião.\n\nAtenciosamente,\nEquipe CONSEJ`,
  }),
  Qualificado: (nome) => ({
    assunto: `CONSEJ × ${nome} — Vamos formalizar a parceria?`,
    corpo: `Olá!\n\nApós nossas conversas iniciais, acreditamos que a ${nome} tem grande potencial como parceira institucional da CONSEJ.\n\nGostaríamos de agendar uma reunião para apresentar uma proposta formal.\n\nAtenciosamente,\nEquipe CONSEJ`,
  }),
  Proposta: (nome) => ({
    assunto: `CONSEJ × ${nome} — Acompanhamento da proposta enviada`,
    corpo: `Olá!\n\nEscrevemos para saber se a proposta de parceria institucional enviada à ${nome} já foi avaliada.\n\nEstamos à disposição para esclarecer dúvidas ou ajustar condições.\n\nAtenciosamente,\nEquipe CONSEJ`,
  }),
  Fechado: (nome) => ({
    assunto: `Bem-vindo(a) à parceria com a CONSEJ, ${nome}!`,
    corpo: `Olá!\n\nÉ um prazer confirmar a parceria institucional entre a CONSEJ e a ${nome}!\n\nNos próximos dias enviaremos o Manual do Parceiro e faremos contato para agendar a primeira sessão de acompanhamento.\n\nAtenciosamente,\nEquipe CONSEJ`,
  }),
}

function linkWhatsapp(telefone, nome, estagio) {
  const numero = (telefone || '').replace(/\D/g, '')
  const gerar = MENSAGENS_WHATSAPP[estagio] || MENSAGENS_WHATSAPP.Identificado
  return `https://wa.me/${numero}?text=${encodeURIComponent(gerar(nome))}`
}

function linkEmailPorFase(email, nome, estagio) {
  const gerar = MENSAGENS_EMAIL[estagio] || MENSAGENS_EMAIL.Identificado
  const { assunto, corpo } = gerar(nome)
  return `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`
}

function linkEnviarManual(email, nome) {
  const assunto = encodeURIComponent('Manual do Parceiro — CONSEJ')
  const corpo = encodeURIComponent(
    `Olá!\n\nSegue nosso Manual do Parceiro, com os principais fluxos, serviços e boas práticas da parceria com a CONSEJ.\n\n(Anexar o Manual do Parceiro antes de enviar)\n\nAbraço,\nEquipe CONSEJ — ${nome}`
  )
  return `mailto:${email}?subject=${assunto}&body=${corpo}`
}

export default function BancoDeLeads() {
  // Chave versionada (v2): a lista de leads foi corrigida para instituições
  // reais de Natal/RN — usamos uma nova chave para que navegadores com o
  // banco de leads fictício antigo em cache recebam os dados reais em vez
  // de continuar presos ao valor salvo anteriormente.
  const [leads, setLeads] = useLocalStorageState('consej:leads:v2', leadsIniciais)
  const [visao, setVisao] = useState('lista')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [novo, setNovo] = useState(CAMPOS_VAZIOS)
  const [dragId, setDragId] = useState(null)
  const [overCol, setOverCol] = useState(null)
  const [busca, setBusca] = useState('')
  const [filtroOrigem, setFiltroOrigem] = useState('todas')
  const [filtroPotencial, setFiltroPotencial] = useState('todos')
  const mostrarToast = useToast()

  function handleSubmit(e) {
    e.preventDefault()
    if (!novo.nome.trim()) return
    setLeads((prev) => [{ ...novo, id: `l-${Date.now()}` }, ...prev])
    setNovo(CAMPOS_VAZIOS)
    setMostrarForm(false)
    mostrarToast(`Lead "${novo.nome}" adicionado`)
  }

  function fecharForm() {
    const temDadosNaoSalvos = Object.keys(novo).some((k) => novo[k] !== CAMPOS_VAZIOS[k])
    if (temDadosNaoSalvos && !window.confirm('Descartar os dados preenchidos para este lead?')) {
      return
    }
    setNovo(CAMPOS_VAZIOS)
    setMostrarForm(false)
  }

  function moverParaColuna(estagioId) {
    if (!dragId) return
    const lead = leads.find((l) => l.id === dragId)
    setLeads((prev) => prev.map((l) => (l.id === dragId ? { ...l, estagio: estagioId } : l)))
    setDragId(null)
    setOverCol(null)
    if (lead && lead.estagio !== estagioId) {
      mostrarToast(`"${lead.nome}" movido para ${estagioId}`)
    }
  }

  const leadsFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return leads.filter((l) => {
      const bateBusca =
        !termo ||
        l.nome.toLowerCase().includes(termo) ||
        l.segmento.toLowerCase().includes(termo) ||
        (l.responsavel || '').toLowerCase().includes(termo)
      const bateOrigem = filtroOrigem === 'todas' || l.origem === filtroOrigem
      const batePotencial = filtroPotencial === 'todos' || l.potencial === filtroPotencial
      return bateBusca && bateOrigem && batePotencial
    })
  }, [leads, busca, filtroOrigem, filtroPotencial])

  function exportar() {
    exportarCSV(
      'banco-de-leads-consej.csv',
      leads,
      [
        { titulo: 'Nome', valor: 'nome' },
        { titulo: 'Segmento', valor: 'segmento' },
        { titulo: 'Origem', valor: 'origem' },
        { titulo: 'Potencial', valor: 'potencial' },
        { titulo: 'Estágio', valor: 'estagio' },
        { titulo: 'Responsável', valor: 'responsavel' },
        { titulo: 'E-mail', valor: 'email' },
        { titulo: 'Telefone', valor: 'telefone' },
        { titulo: 'Próximo passo', valor: 'proximoPasso' },
      ]
    )
    mostrarToast('CSV exportado')
  }

  return (
    <section className="mb-16">
      <div className="flex items-start sm:items-center justify-between gap-3 mb-4 flex-col sm:flex-row">
        <div>
          <h2 className="font-display font-bold text-xl text-navy mb-1.5">Banco de Leads &amp; Radar de Mercado</h2>
          <p className="text-ink-soft text-sm max-w-2xl">
            Um único banco de leads, sempre atualizado — cadastre contatos, acompanhe o funil em Kanban
            e use os atalhos de cada card para agir na hora: WhatsApp, e-mail (com mensagem adaptada à
            fase do lead) ou envio do Manual do Parceiro.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end">
          <div className="flex items-center bg-navy/[0.05] rounded-xl p-1">
            <button
              type="button"
              onClick={() => setVisao('lista')}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                visao === 'lista' ? 'bg-white shadow-card text-navy' : 'text-ink-soft'
              }`}
            >
              <LayoutGrid size={13} />
              Lista
            </button>
            <button
              type="button"
              onClick={() => setVisao('kanban')}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                visao === 'kanban' ? 'bg-white shadow-card text-navy' : 'text-ink-soft'
              }`}
            >
              <Columns3 size={13} />
              Kanban
            </button>
          </div>
          <button
            onClick={exportar}
            title="Exportar leads em CSV"
            className="inline-flex items-center gap-1.5 bg-navy/10 hover:bg-navy/15 text-navy text-xs font-semibold px-3 py-2.5 rounded-xl transition-colors shrink-0"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Exportar CSV</span>
          </button>
          <button
            onClick={() => setMostrarForm((v) => !v)}
            className="inline-flex items-center gap-1.5 bg-petrol hover:bg-petrol-light text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0 whitespace-nowrap"
          >
            <Plus size={14} />
            Adicionar lead
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 mb-6">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, segmento ou responsável…"
            className="w-full border border-border rounded-xl pl-9 pr-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30"
          />
        </div>
        <select
          value={filtroOrigem}
          onChange={(e) => setFiltroOrigem(e.target.value)}
          className="border border-border rounded-xl px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-petrol/30"
        >
          <option value="todas">Todas as origens</option>
          {ORIGENS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <select
          value={filtroPotencial}
          onChange={(e) => setFiltroPotencial(e.target.value)}
          className="border border-border rounded-xl px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-petrol/30"
        >
          <option value="todos">Todos os potenciais</option>
          <option value="alto">Potencial alto</option>
          <option value="médio">Potencial médio</option>
          <option value="baixo">Potencial baixo</option>
        </select>
      </div>

      {mostrarForm && (
        <Card className="p-5 mb-6">
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <input
              required
              placeholder="Nome da organização *"
              value={novo.nome}
              onChange={(e) => setNovo({ ...novo, nome: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30"
            />
            <input
              placeholder="Segmento"
              value={novo.segmento}
              onChange={(e) => setNovo({ ...novo, segmento: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30"
            />
            <input
              placeholder="Responsável"
              value={novo.responsavel}
              onChange={(e) => setNovo({ ...novo, responsavel: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30"
            />
            <input
              type="email"
              placeholder="E-mail de contato"
              value={novo.email}
              onChange={(e) => setNovo({ ...novo, email: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30"
            />
            <input
              placeholder="WhatsApp (com DDI+DDD, só números)"
              value={novo.telefone}
              onChange={(e) => setNovo({ ...novo, telefone: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30"
            />
            <select
              value={novo.origem}
              onChange={(e) => setNovo({ ...novo, origem: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-petrol/30"
            >
              {ORIGENS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <select
              value={novo.potencial}
              onChange={(e) => setNovo({ ...novo, potencial: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-petrol/30"
            >
              <option value="alto">Potencial alto</option>
              <option value="médio">Potencial médio</option>
              <option value="baixo">Potencial baixo</option>
            </select>
            <select
              value={novo.estagio}
              onChange={(e) => setNovo({ ...novo, estagio: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-petrol/30"
            >
              {COLUNAS_ESTAGIO.map((c) => (
                <option key={c.id} value={c.id}>{c.titulo}</option>
              ))}
            </select>
            <input
              placeholder="Próximo passo"
              value={novo.proximoPasso}
              onChange={(e) => setNovo({ ...novo, proximoPasso: e.target.value })}
              className="border border-border rounded-xl px-3 py-2 text-sm text-navy placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-petrol/30 sm:col-span-2 lg:col-span-1"
            />
            <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
              <button type="submit" className="flex-1 bg-gold hover:bg-gold-light text-navy-deep font-semibold text-sm px-4 py-2 rounded-xl transition-colors">
                Salvar lead
              </button>
              <button
                type="button"
                onClick={fecharForm}
                className="px-3 rounded-xl border border-border text-ink-soft hover:bg-navy/[0.03] transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </form>
          <p className="text-ink-faint text-[11px] mt-3">
            * Salvo neste navegador (localStorage) — use "Exportar CSV" regularmente como backup.
          </p>
        </Card>
      )}

      {leadsFiltrados.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-14 border border-dashed border-border rounded-2xl">
          <span className="w-11 h-11 rounded-2xl bg-navy/5 flex items-center justify-center mb-3">
            <Inbox size={20} className="text-ink-faint" />
          </span>
          <p className="text-navy font-semibold text-sm mb-1">
            {leads.length === 0 ? 'Nenhum lead cadastrado ainda' : 'Nenhum lead encontrado'}
          </p>
          <p className="text-ink-soft text-xs max-w-xs">
            {leads.length === 0
              ? 'Clique em "Adicionar lead" para começar a povoar seu radar de mercado.'
              : 'Tente ajustar a busca ou os filtros acima.'}
          </p>
        </div>
      ) : visao === 'lista' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {leadsFiltrados.map((lead) => (
            <Card key={lead.id} className="p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-semibold text-navy text-sm leading-snug">{lead.nome}</h3>
                  <p className="text-ink-soft text-xs mt-0.5">{lead.segmento}</p>
                </div>
                <Badge variant={origemCor[lead.origem] || 'neutro'}>{lead.origem}</Badge>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant={lead.potencial}>{lead.potencial}</Badge>
                <span className="text-ink-soft text-[11px]">{lead.estagio}</span>
              </div>

              <p className="text-ink-faint text-[11px]">Responsável: {lead.responsavel || '—'}</p>
              {lead.proximoPasso && (
                <p className="text-ink-soft text-xs italic">→ {lead.proximoPasso}</p>
              )}

              <div className="flex items-center gap-2 pt-2 border-t border-border mt-1">
                {lead.telefone && (
                  <a
                    href={linkWhatsapp(lead.telefone, lead.nome, lead.estagio)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Chamar no WhatsApp (mensagem da fase "${lead.estagio}")`}
                    className="w-8 h-8 rounded-lg bg-health-green/10 text-health-greenDeep flex items-center justify-center hover:bg-health-green/20 transition-colors"
                  >
                    <MessageCircle size={15} />
                  </a>
                )}
                {lead.email && (
                  <a
                    href={linkEmailPorFase(lead.email, lead.nome, lead.estagio)}
                    title={`Enviar e-mail (mensagem da fase "${lead.estagio}")`}
                    className="w-8 h-8 rounded-lg bg-petrol/10 text-petrol flex items-center justify-center hover:bg-petrol/20 transition-colors"
                  >
                    <Mail size={15} />
                  </a>
                )}
                {lead.email && (
                  <a
                    href={linkEnviarManual(lead.email, lead.nome)}
                    title="Enviar Manual do Parceiro"
                    className="w-8 h-8 rounded-lg bg-gold/15 text-gold-deep flex items-center justify-center hover:bg-gold/25 transition-colors"
                  >
                    <BookOpen size={15} />
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-2">
          {COLUNAS_ESTAGIO.map((coluna) => {
            const itens = leadsFiltrados.filter((l) => l.estagio === coluna.id)
            return (
              <div
                key={coluna.id}
                onDragOver={(e) => {
                  e.preventDefault()
                  setOverCol(coluna.id)
                }}
                onDragLeave={() => setOverCol(null)}
                onDrop={() => moverParaColuna(coluna.id)}
                className={`w-64 shrink-0 rounded-2xl p-3 border transition-colors ${
                  overCol === coluna.id ? 'bg-petrol/10 border-petrol/40' : 'bg-navy/[0.03] border-border'
                }`}
              >
                <div className="flex items-center justify-between px-2 py-1.5 mb-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                    {coluna.titulo}
                  </h3>
                  <span className="text-[11px] bg-navy/10 text-ink-soft px-2 py-0.5 rounded-full">
                    {itens.length}
                  </span>
                </div>

                <div className="flex flex-col gap-2 min-h-[60px]">
                  {itens.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => setDragId(lead.id)}
                      className={`bg-card border border-border rounded-xl p-3 cursor-grab active:cursor-grabbing shadow-card hover:bg-card-hover transition-colors ${
                        dragId === lead.id ? 'opacity-40' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="font-semibold text-navy text-sm leading-snug">{lead.nome}</span>
                        <GripVertical size={14} className="text-ink-soft/40 shrink-0 mt-0.5" />
                      </div>
                      <p className="text-ink-soft text-xs mb-2">{lead.segmento}</p>
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant={lead.potencial}>{lead.potencial}</Badge>
                      </div>
                      {lead.proximoPasso && (
                        <p className="text-[11px] text-ink-soft/60 mt-2 italic">→ {lead.proximoPasso}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-3">
          Fontes de novidades — novas empresas e startups (RN)
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {fontesNovidades.map(({ titulo, descricao, url, icone: Icon }) => (
            <a
              key={titulo}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card hover:bg-card-hover border border-border rounded-xl p-4 flex flex-col gap-2 transition-colors"
            >
              <span className="w-9 h-9 rounded-lg bg-petrol/10 flex items-center justify-center">
                <Icon size={16} className="text-petrol" />
              </span>
              <span className="font-display font-semibold text-navy text-xs leading-snug">{titulo}</span>
              <span className="text-ink-soft text-[11px] leading-relaxed">{descricao}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
