import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function FrenteCard({ numero, icon: Icon, titulo, descricao, to, corDestaque }) {
  return (
    <Link
      to={to}
      className="group relative flex flex-col bg-card hover:bg-card-hover border border-border rounded-3xl p-7 sm:p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
    >
      <span className="absolute top-6 right-7 font-display font-extrabold text-5xl text-navy/5 group-hover:text-navy/10 transition-colors">
        {numero}
      </span>

      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: `${corDestaque}1A` }}
      >
        <Icon size={26} style={{ color: corDestaque }} />
      </div>

      <h3 className="font-display font-bold text-lg sm:text-xl mb-2 text-navy">{titulo}</h3>
      <p className="text-ink-soft text-sm leading-relaxed mb-6 flex-1">{descricao}</p>

      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep group-hover:gap-2.5 transition-all">
        Acessar módulo
        <ArrowRight size={15} />
      </span>
    </Link>
  )
}
