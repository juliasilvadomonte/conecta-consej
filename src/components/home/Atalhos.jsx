import { Globe, AtSign, Briefcase, CalendarPlus, ClipboardList, BookOpen, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { atalhos } from '../../data/atalhos'
import Card from '../ui/Card'

const ICONES = { Globe, Instagram: AtSign, Linkedin: Briefcase, CalendarPlus, ClipboardList, BookOpen }

export default function Atalhos() {
  return (
    <section className="px-4 lg:px-8 pb-16 -mt-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-5">
          <span className="text-petrol text-xs font-semibold tracking-[0.2em] uppercase mb-2 block">
            Atalhos rápidos
          </span>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-navy">
            O que a gestão precisa fazer hoje
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {atalhos.map((a) => {
            const Icon = ICONES[a.icone] ?? Globe
            const conteudo = (
              <Card
                hover
                className={`p-5 h-full flex items-center gap-4 ${a.destaque ? 'border-gold/40' : ''}`}
              >
                <span
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    a.destaque ? 'bg-gold/15' : 'bg-petrol/10'
                  }`}
                >
                  <Icon size={20} className={a.destaque ? 'text-gold-deep' : 'text-petrol'} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-display font-semibold text-navy text-sm">{a.titulo}</span>
                  <span className="block text-ink-soft text-xs truncate">{a.descricao}</span>
                </span>
                <ArrowUpRight size={16} className="text-ink-faint shrink-0" />
              </Card>
            )

            return a.interno ? (
              <Link key={a.id} to={a.url}>
                {conteudo}
              </Link>
            ) : (
              <a key={a.id} href={a.url} target="_blank" rel="noopener noreferrer">
                {conteudo}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
