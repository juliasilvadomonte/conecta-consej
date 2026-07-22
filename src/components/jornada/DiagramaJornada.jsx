import { useState } from 'react'
import { etapasJornada } from '../../data/jornadaEtapas'
import { ChevronRight, Check } from 'lucide-react'

export default function DiagramaJornada() {
  const [ativa, setAtiva] = useState(etapasJornada[0].id)
  const etapa = etapasJornada.find((e) => e.id === ativa)

  return (
    <section className="mb-16">
      <h2 className="font-display font-bold text-xl text-navy mb-1.5">Diagrama da Jornada</h2>
      <p className="text-ink-soft text-sm mb-6 max-w-2xl">
        Clique em cada etapa para ver o que acontece nela, do primeiro contato à decisão de renovação.
      </p>

      <div className="flex items-center gap-1 sm:gap-2 mb-8 overflow-x-auto scrollbar-thin pb-2">
        {etapasJornada.map((e, i) => {
          const Icon = e.icon
          const isActive = e.id === ativa
          return (
            <div key={e.id} className="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                onClick={() => setAtiva(e.id)}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl border transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-petrol border-petrol shadow-card'
                    : 'bg-navy/[0.03] border-border hover:bg-navy/[0.06]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/20' : 'bg-navy/5'
                  }`}
                >
                  <Icon size={15} className={isActive ? 'text-white' : 'text-ink-soft'} />
                </span>
                <span className={`font-display font-semibold text-sm ${isActive ? 'text-white' : 'text-ink-soft'}`}>
                  {e.titulo}
                </span>
              </button>
              {i < etapasJornada.length - 1 && (
                <ChevronRight size={16} className="text-ink-soft/30 shrink-0" />
              )}
            </div>
          )
        })}
      </div>

      {etapa && (
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-7 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-10 rounded-xl bg-petrol/10 flex items-center justify-center">
              <etapa.icon size={19} className="text-petrol" />
            </span>
            <div>
              <h3 className="font-display font-bold text-navy">{etapa.titulo}</h3>
              <p className="text-ink-soft text-xs">{etapa.resumo}</p>
            </div>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {etapa.detalhes.map((d, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <Check size={15} className="text-trilha-engajamento shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
