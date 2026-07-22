import { Megaphone } from 'lucide-react'

export default function IndicacoesBanner() {
  return (
    <section className="bg-gradient-to-r from-petrol/10 to-petrol/5 border border-petrol/20 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
      <span className="w-12 h-12 rounded-2xl bg-gold/15 flex items-center justify-center shrink-0">
        <Megaphone size={22} className="text-gold-deep" />
      </span>
      <div>
        <h3 className="font-display font-bold text-navy text-base sm:text-lg mb-1.5">
          Programa de Indicações Qualificadas
        </h3>
        <p className="text-ink-soft text-sm leading-relaxed max-w-2xl">
          Clientes atendidos, parceiros ativos e ex-membros da CONSEJ podem indicar novos leads
          institucionais. Cada indicação entra automaticamente no Radar de Mercado, com origem
          rastreada — ampliando a prospecção para além do alcance pessoal da gestão atual.
        </p>
      </div>
    </section>
  )
}
