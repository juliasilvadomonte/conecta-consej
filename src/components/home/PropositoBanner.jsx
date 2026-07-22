import { Quote } from 'lucide-react'

export default function PropositoBanner() {
  return (
    <section className="px-4 lg:px-8 pb-20">
      <div className="max-w-4xl mx-auto bg-petrol/10 border border-petrol/20 rounded-3xl px-6 sm:px-10 py-8 sm:py-10 text-center relative">
        <Quote className="mx-auto text-gold-deep mb-4" size={28} />
        <p className="font-display font-semibold text-lg sm:text-2xl leading-snug text-navy">
          Fechar uma parceria é o começo — não o fim — do trabalho de relacionamento.
        </p>
        <p className="text-ink-soft text-sm sm:text-base mt-3 max-w-2xl mx-auto">
          O Conecta CONSEJ existe para que nenhum parceiro esfrie por falta de estrutura,
          e para que cada gestão herde relacionamentos vivos — não contatos perdidos.
        </p>
      </div>
    </section>
  )
}
