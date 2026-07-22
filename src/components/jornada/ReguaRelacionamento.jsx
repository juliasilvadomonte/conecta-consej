import { trilhas as trilhasIniciais, bimestres } from '../../data/reguaRelacionamento'
import { Star, Pencil, Save, RotateCcw } from 'lucide-react'
import useLocalStorageState from '../../hooks/useLocalStorageState'
import { useToast } from '../../context/ToastContext'

// Régua de Relacionamento — visualização em estilo Gantt, agrupada por trilha.
// Editável: clique em qualquer célula para ligar/desligar a ação naquele bimestre.
// As alterações salvam automaticamente no navegador (localStorage) — não somem
// ao recarregar a página, como o CRM online da CONSEJ.
export default function ReguaRelacionamento() {
  const [trilhas, setTrilhas] = useLocalStorageState('consej:regua', trilhasIniciais)
  const mostrarToast = useToast()

  function toggleCelula(trilhaId, acaoNome, bimestreIdx) {
    setTrilhas((prev) =>
      prev.map((t) => {
        if (t.id !== trilhaId) return t
        return {
          ...t,
          acoes: t.acoes.map((a) => {
            if (a.nome !== acaoNome) return a
            const ativo = a.bimestres.includes(bimestreIdx)
            return {
              ...a,
              bimestres: ativo ? a.bimestres.filter((b) => b !== bimestreIdx) : [...a.bimestres, bimestreIdx],
            }
          }),
        }
      })
    )
    mostrarToast('Régua atualizada')
  }

  return (
    <section className="mb-16">
      <div className="flex items-center flex-wrap gap-2 mb-6">
        <h2 className="font-display font-bold text-xl text-navy">Régua de Relacionamento</h2>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-petrol bg-petrol/10 rounded-full px-2.5 py-1">
          <Pencil size={11} />
          editável — clique nas células
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-soft">
          <Save size={11} />
          salva sozinha neste navegador
        </span>
        <button
          type="button"
          onClick={() => {
            setTrilhas(trilhasIniciais)
            mostrarToast('Régua restaurada ao padrão')
          }}
          className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-ink-soft hover:text-navy transition-colors"
        >
          <RotateCcw size={11} />
          restaurar padrão
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-card p-4 sm:p-6 overflow-x-auto scrollbar-thin">
        <div className="min-w-[760px]">
          {/* Cabeçalho de bimestres */}
          <div className="grid grid-cols-[220px_repeat(6,1fr)] gap-2 mb-3">
            <div />
            {bimestres.map((b) => (
              <div key={b} className="text-center text-[11px] font-semibold text-ink-soft/70 uppercase tracking-wide">
                {b}
              </div>
            ))}
          </div>

          {trilhas.map((trilha) => (
            <div key={trilha.id} className="mb-5 last:mb-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: trilha.corHex }} />
                <span className="text-xs font-bold uppercase tracking-wider text-navy">{trilha.nome}</span>
              </div>

              {trilha.acoes.map((acao) => (
                <div key={acao.nome} className="grid grid-cols-[220px_repeat(6,1fr)] gap-2 items-center mb-1.5">
                  <div className="text-xs text-ink-soft pr-2 truncate" title={acao.nome}>
                    {acao.nome}
                  </div>
                  {bimestres.map((_, i) => {
                    const ativo = acao.bimestres.includes(i)
                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => toggleCelula(trilha.id, acao.nome, i)}
                        className={`h-6 rounded-md flex items-center justify-center transition-colors cursor-pointer hover:ring-2 hover:ring-petrol/40 ${
                          ativo ? '' : 'bg-navy/[0.03]'
                        }`}
                        style={ativo ? { backgroundColor: `${trilha.corHex}cc` } : undefined}
                      >
                        {ativo && acao.destaque && <Star size={13} className="text-gold-deep fill-gold-deep" />}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legenda */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
        {trilhas.map((t) => (
          <div key={t.id} className="flex items-center gap-2 text-xs text-ink-soft">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.corHex }} />
            {t.nome}
          </div>
        ))}
        <div className="flex items-center gap-2 text-xs text-ink-soft">
          <Star size={13} className="text-gold-deep fill-gold-deep" />
          Jantar de Parceiros CONSEJ (evento anual)
        </div>
      </div>
    </section>
  )
}
