import { CalendarClock, CalendarPlus, Users2 } from 'lucide-react'
import { parceiros } from '../../data/parceiros'
import Card from '../ui/Card'
import Badge from '../ui/Badge'

const roteiro = [
  'Revisão de resultados gerados desde o último encontro',
  'Levantamento de novas oportunidades de colaboração',
  'Feedback aberto sobre a experiência com a CONSEJ',
  'Definição de próximos passos e data do próximo encontro',
]

function linkAgendarSessao(parceiro) {
  const texto = encodeURIComponent(`Sessão de Acompanhamento — ${parceiro.nome}`)
  const detalhes = encodeURIComponent(
    `Sessão de acompanhamento com ${parceiro.nome} (${parceiro.categoria}). Responsável: ${parceiro.responsavel}.`
  )
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${texto}&details=${detalhes}`
}

export default function AgendaSessoes() {
  const ordenados = [...parceiros].sort(
    (a, b) => new Date(a.proximoContato) - new Date(b.proximoContato)
  )

  return (
    <div className="mb-6">
      <Card className="p-6 sm:p-7 mb-5">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-11 h-11 rounded-2xl bg-petrol/10 flex items-center justify-center shrink-0">
            <Users2 size={20} className="text-petrol" />
          </span>
          <div>
            <h3 className="font-display font-bold text-navy">Roteiro consultivo padrão</h3>
            <p className="text-ink-soft text-xs">Reuniões bimestrais/trimestrais com cada parceiro</p>
          </div>
        </div>
        <ol className="grid sm:grid-cols-2 gap-2.5">
          {roteiro.map((r, i) => (
            <li key={r} className="flex items-start gap-3 text-sm text-ink-soft">
              <span className="w-5 h-5 rounded-full bg-petrol text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              {r}
            </li>
          ))}
        </ol>
      </Card>

      <div className="flex items-center gap-2 mb-4">
        <CalendarClock size={18} className="text-petrol" />
        <h3 className="font-display font-bold text-navy">Próximas sessões por parceiro</h3>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ordenados.map((p) => (
          <Card key={p.id} className="p-5 flex flex-col gap-2.5">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-display font-semibold text-navy text-sm leading-snug">{p.nome}</h4>
              <Badge variant="petrol">{p.etapaJornada}</Badge>
            </div>
            <p className="text-ink-soft text-xs">Responsável: {p.responsavel}</p>
            <p className="text-navy text-sm font-medium">
              {new Date(p.proximoContato).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
            </p>
            <a
              href={linkAgendarSessao(p)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-1.5 bg-petrol hover:bg-petrol-light text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
            >
              <CalendarPlus size={13} />
              Agendar no Google Agenda
            </a>
          </Card>
        ))}
      </div>
    </div>
  )
}
