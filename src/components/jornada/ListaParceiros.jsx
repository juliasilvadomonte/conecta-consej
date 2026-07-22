import { useMemo, useState } from 'react'
import { parceiros as parceirosIniciais } from '../../data/parceiros'
import FichaParceiro from './FichaParceiro'
import Badge from '../ui/Badge'
import useLocalStorageState from '../../hooks/useLocalStorageState'
import { useToast } from '../../context/ToastContext'
import { exportarCSV } from '../../utils/csv'
import { statusPrazo, prazoCor } from '../../utils/prazos'
import { Search, Download, Inbox } from 'lucide-react'

const saudeCor = { verde: 'bg-health-green', amarelo: 'bg-health-yellow', vermelho: 'bg-health-red' }
const saudeLabel = { verde: 'Saudável', amarelo: 'Atenção', vermelho: 'Risco' }

export default function ListaParceiros() {
  const [parceiros, setParceiros] = useLocalStorageState('consej:parceiros', parceirosIniciais)
  const [selecionadoId, setSelecionadoId] = useState(null)
  const [busca, setBusca] = useState('')
  const [filtroSaude, setFiltroSaude] = useState('')
  const mostrarToast = useToast()

  const selecionado = parceiros.find((p) => p.id === selecionadoId) || null

  function atualizarParceiro(id, campos) {
    setParceiros((prev) => prev.map((p) => (p.id === id ? { ...p, ...campos } : p)))
  }

  const parceirosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase()
    return parceiros.filter((p) => {
      const bateBusca =
        !termo ||
        p.nome.toLowerCase().includes(termo) ||
        p.segmento.toLowerCase().includes(termo) ||
        p.responsavel.toLowerCase().includes(termo)
      const bateSaude = !filtroSaude || p.saude === filtroSaude
      return bateBusca && bateSaude
    })
  }, [parceiros, busca, filtroSaude])

  function exportar() {
    exportarCSV('carteira-de-parceiros-consej.csv', parceiros, [
      { titulo: 'Nome', valor: 'nome' },
      { titulo: 'Categoria', valor: 'categoria' },
      { titulo: 'Segmento', valor: 'segmento' },
      { titulo: 'Etapa da Jornada', valor: 'etapaJornada' },
      { titulo: 'Saúde', valor: (p) => saudeLabel[p.saude] || p.saude },
      { titulo: 'NPS', valor: 'nps' },
      { titulo: 'CSAT', valor: 'csat' },
      { titulo: 'Responsável', valor: 'responsavel' },
      { titulo: 'Próximo contato', valor: 'proximoContato' },
      { titulo: 'Próximos encaminhamentos', valor: 'proximosEncaminhamentos' },
    ])
    mostrarToast('CSV exportado')
  }

  return (
    <section className="mb-16">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-1.5">
        <h2 className="font-display font-bold text-xl text-navy">Carteira de Parceiros</h2>
        <button
          type="button"
          onClick={exportar}
          className="inline-flex items-center gap-1.5 bg-navy/5 hover:bg-navy/10 text-navy text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
        >
          <Download size={13} />
          Exportar CSV
        </button>
      </div>
      <p className="text-ink-soft text-sm mb-6 max-w-2xl">
        Clique em um parceiro para abrir a ficha de gestão do relacionamento — histórico,
        saúde da parceria e próximos passos, preservados entre gestões.
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft/60" />
          <input
            type="text"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome, segmento ou responsável…"
            className="w-full text-sm bg-card border border-border rounded-lg pl-9 pr-3 py-2 outline-none focus:ring-1 focus:ring-petrol"
          />
        </div>
        <select
          value={filtroSaude}
          onChange={(e) => setFiltroSaude(e.target.value)}
          className="text-sm bg-card border border-border rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-petrol"
        >
          <option value="">Toda saúde</option>
          <option value="verde">🟢 Saudável</option>
          <option value="amarelo">🟡 Atenção</option>
          <option value="vermelho">🔴 Risco</option>
        </select>
      </div>

      {parceirosFiltrados.length === 0 ? (
        <div className="border border-dashed border-border rounded-2xl p-10 flex flex-col items-center text-center gap-2">
          <Inbox size={28} className="text-ink-soft/40" />
          <p className="text-sm text-ink-soft">
            {parceiros.length === 0
              ? 'Nenhum parceiro cadastrado ainda.'
              : 'Nenhum parceiro encontrado com esses filtros.'}
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {parceirosFiltrados.map((p) => {
            const prazo = statusPrazo(p.proximoContato)
            return (
              <button
                key={p.id}
                onClick={() => setSelecionadoId(p.id)}
                className="text-left bg-card hover:bg-card-hover border border-border rounded-2xl p-5 shadow-card transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-semibold text-navy text-sm leading-snug">{p.nome}</h3>
                  <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${saudeCor[p.saude]}`} />
                </div>
                <p className="text-ink-soft text-xs mb-3">{p.categoria} · {p.segmento}</p>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="petrol">{p.etapaJornada}</Badge>
                  <span className="text-xs text-ink-soft">NPS {p.nps.toFixed(1)}</span>
                </div>
                {prazo && prazo.label && (
                  <span
                    className={`inline-block text-[11px] font-semibold px-2 py-1 rounded-full border ${prazoCor[prazo.nivel]}`}
                  >
                    {prazo.label} · próximo contato
                  </span>
                )}
              </button>
            )
          })}
        </div>
      )}

      <FichaParceiro
        parceiro={selecionado}
        onClose={() => setSelecionadoId(null)}
        onUpdate={(campos) => atualizarParceiro(selecionadoId, campos)}
      />
    </section>
  )
}
