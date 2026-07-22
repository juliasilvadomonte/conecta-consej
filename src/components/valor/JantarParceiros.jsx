import { Award, PartyPopper, TrendingUp, Handshake, Percent, Star } from 'lucide-react'

const beneficios = [
  { icon: TrendingUp, texto: 'Maior geração de leads institucionais' },
  { icon: Handshake, texto: 'Prioridade em colaborações e projetos conjuntos' },
  { icon: Percent, texto: 'Desconto em serviços contratados com a CONSEJ' },
  { icon: Star, texto: 'Reconhecimento público como referência de parceria' },
]

export default function JantarParceiros() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gold/15 via-navy-light to-navy-light border border-gold/30 rounded-3xl p-7 sm:p-9">
      <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

      <div className="flex items-center gap-3 mb-5">
        <span className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center">
          <PartyPopper size={24} className="text-gold-light" />
        </span>
        <div>
          <span className="text-gold-light text-[11px] font-semibold tracking-[0.2em] uppercase">Evento anual</span>
          <h3 className="font-display font-bold text-white text-lg sm:text-xl">Jantar de Parceiros CONSEJ</h3>
        </div>
      </div>

      <p className="text-skyfaint text-sm sm:text-base max-w-xl mb-6 leading-relaxed">
        O encontro que celebra um ciclo inteiro de relacionamento — reunindo parceiros, diretoria
        e membros da CONSEJ para reconhecer resultados e fortalecer vínculos institucionais.
      </p>

      <div className="inline-flex items-center gap-3 bg-navy-deep/60 border border-gold/40 rounded-2xl px-5 py-4 mb-7">
        <span className="w-11 h-11 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shrink-0 shadow-gold">
          <Award size={22} className="text-navy-deep" />
        </span>
        <div>
          <p className="font-display font-bold text-white text-sm">Selo Parceiro Destaque CONSEJ</p>
          <p className="text-skyfaint text-xs">Concedido anualmente ao parceiro com maior geração de valor mútuo</p>
        </div>
      </div>

      <p className="text-xs font-semibold uppercase tracking-wide text-skyfaint mb-3">
        Benefícios do parceiro premiado
      </p>
      <div className="grid sm:grid-cols-2 gap-3">
        {beneficios.map(({ icon: Icon, texto }) => (
          <div key={texto} className="flex items-center gap-2.5 bg-white/[0.04] rounded-xl px-4 py-3">
            <Icon size={16} className="text-gold-light shrink-0" />
            <span className="text-sm text-white">{texto}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
