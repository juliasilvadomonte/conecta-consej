import { criteriosPerfilIdeal } from '../../data/perfilIdeal'
import Card from '../ui/Card'

function ScoreDots({ score, max = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={`w-2 h-2 rounded-full ${i < score ? 'bg-gold' : 'bg-navy/10'}`}
        />
      ))}
    </div>
  )
}

export default function PerfilIdealSection() {
  return (
    <section className="mb-16">
      <h2 className="font-display font-bold text-xl text-navy mb-1.5">Perfil Ideal de Parceiro</h2>
      <p className="text-ink-soft text-sm mb-6 max-w-2xl">
        Critérios objetivos usados para qualificar novas oportunidades — do primeiro contato
        à decisão de investir tempo institucional na relação.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {criteriosPerfilIdeal.map(({ id, titulo, descricao, score, icon: Icon }) => (
          <Card key={id} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <span className="w-10 h-10 rounded-xl bg-petrol/10 flex items-center justify-center">
                <Icon size={19} className="text-petrol" />
              </span>
              <ScoreDots score={score} />
            </div>
            <h3 className="font-display font-semibold text-navy text-sm mb-1.5">{titulo}</h3>
            <p className="text-ink-soft text-xs leading-relaxed">{descricao}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
