import { Link } from 'react-router-dom'
import { CalendarClock, ArrowRight } from 'lucide-react'
import { parceiros } from '../../data/parceiros'
import { kpisPrincipais, formularioColetaUrl } from '../../data/kpis'
import Card from '../ui/Card'
import KpiCard from '../monitoramento/KpiCard'

const SAUDE_CONFIG = {
  verde: { label: 'Saudáveis', dot: 'bg-health-green', texto: 'text-health-greenDeep' },
  amarelo: { label: 'Em atenção', dot: 'bg-health-yellow', texto: 'text-health-yellowDeep' },
  vermelho: { label: 'Em risco', dot: 'bg-health-red', texto: 'text-health-redDeep' },
}

export default function ResumoHome() {
  const contagemSaude = parceiros.reduce(
    (acc, p) => ({ ...acc, [p.saude]: (acc[p.saude] ?? 0) + 1 }),
    { verde: 0, amarelo: 0, vermelho: 0 }
  )

  const proximosContatos = [...parceiros]
    .sort((a, b) => a.proximoContato.localeCompare(b.proximoContato))
    .slice(0, 4)

  return (
    <section className="px-4 lg:px-8 pb-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.3fr_1fr] gap-5">
        {/* Metas principais do ciclo */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-navy">
              Metas do ciclo 2026 em relance
            </h2>
            <a href={formularioColetaUrl} target="_blank" rel="noopener noreferrer" className="text-petrol text-xs font-semibold hover:underline shrink-0">
              registrar dados reais
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {kpisPrincipais.map((k) => (
              <KpiCard key={k.id} {...k} />
            ))}
          </div>
        </div>

        {/* Saúde da carteira + próximos contatos */}
        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <h3 className="font-display font-semibold text-navy text-sm mb-3">Saúde da carteira de parceiros</h3>
            <div className="flex items-center justify-between gap-2">
              {Object.entries(SAUDE_CONFIG).map(([key, cfg]) => (
                <div key={key} className="flex-1 text-center">
                  <span className={`inline-block w-2.5 h-2.5 rounded-full ${cfg.dot} mb-1.5`} />
                  <p className={`font-display font-extrabold text-2xl ${cfg.texto}`}>{contagemSaude[key]}</p>
                  <p className="text-ink-soft text-[11px]">{cfg.label}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 flex-1">
            <div className="flex items-center gap-2 mb-3">
              <CalendarClock size={16} className="text-petrol" />
              <h3 className="font-display font-semibold text-navy text-sm">Próximos contatos agendados</h3>
            </div>
            <ul className="space-y-2.5">
              {proximosContatos.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-navy font-medium truncate">{p.nome}</span>
                  <span className="text-ink-soft shrink-0">
                    {new Date(p.proximoContato + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/jornada" className="inline-flex items-center gap-1 text-petrol text-xs font-semibold mt-3 hover:underline">
              Ver Régua de Relacionamento completa
              <ArrowRight size={12} />
            </Link>
          </Card>
        </div>
      </div>
    </section>
  )
}
