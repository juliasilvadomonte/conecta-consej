import { HeartHandshake } from 'lucide-react'
import { perguntaInstitucional } from '../../data/kpis'

export default function PerguntaInstitucional() {
  const { pergunta, valor, escala } = perguntaInstitucional
  return (
    <div className="bg-gradient-to-r from-petrol/10 to-transparent border border-petrol/20 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
      <div className="flex items-center gap-4">
        <span className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center shrink-0">
          <HeartHandshake size={22} className="text-gold-deep" />
        </span>
        <p className="text-navy font-display font-semibold text-base sm:text-lg max-w-md">
          "{pergunta}"
        </p>
      </div>
      <div className="text-center shrink-0">
        <p className="font-display font-extrabold text-4xl text-gold-deep">
          {valor.toFixed(1)}<span className="text-lg text-ink-soft">/{escala}</span>
        </p>
        <p className="text-ink-soft text-xs uppercase tracking-wide">meta de avaliação média</p>
      </div>
    </div>
  )
}
