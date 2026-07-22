import { ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32 text-center">
      {/* Glow decorativo de fundo */}
      <div className="absolute inset-0 -z-10 opacity-60" aria-hidden="true">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-petrol/10 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[10%] w-[400px] h-[400px] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6">
        Conecta{' '}
        <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
          CONSEJ
        </span>
      </h1>

      <p className="max-w-2xl mx-auto text-ink-soft text-base sm:text-xl leading-relaxed mb-10">
        A jornada completa do parceiro, do primeiro contato à fidelização
        <span className="text-navy font-medium"> — em um só lugar.</span>
      </p>

      <a
        href="#frentes"
        className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy-deep font-display font-bold px-6 py-3.5 rounded-full shadow-gold transition-colors text-sm sm:text-base"
      >
        Explorar a plataforma
        <ArrowDown size={16} />
      </a>
    </section>
  )
}
