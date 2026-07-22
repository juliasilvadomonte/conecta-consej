import { TrendingUp, Route, CalendarClock, LineChart } from 'lucide-react'
import FrenteCard from './FrenteCard'

const frentes = [
  {
    numero: '01',
    icon: TrendingUp,
    titulo: 'Expansão',
    descricao:
      'Prospecção estruturada e permanente, com perfil ideal de parceiro e um banco de leads (lista ou Kanban) que vai além da rede pessoal da gestão.',
    to: '/expansao',
    corDestaque: '#4FA3D1',
  },
  {
    numero: '02',
    icon: Route,
    titulo: 'Jornada do Parceiro',
    descricao:
      'Uma régua de relacionamento viva, com etapas claras e um CRM de gestão que garante continuidade do vínculo entre gestões.',
    to: '/jornada',
    corDestaque: '#8B7FD6',
  },
  {
    numero: '03',
    icon: CalendarClock,
    titulo: 'Sessões de Acompanhamento',
    descricao:
      'Agenda por parceiro com link direto pro Google Agenda, Manual do Parceiro e o Jantar de Parceiros — valor real para além do que foi contratado.',
    to: '/sessoes',
    corDestaque: '#F2C94C',
  },
  {
    numero: '04',
    icon: LineChart,
    titulo: 'Monitoramento',
    descricao:
      'Um dashboard de indicadores que transforma o CRM em ferramenta de gestão orientada por dados, não em repositório esquecido.',
    to: '/monitoramento',
    corDestaque: '#3FC1A6',
  },
]

export default function FrentesGrid() {
  return (
    <section id="frentes" className="px-4 lg:px-8 pb-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
            Quatro frentes estratégicas
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy mb-3">
            Tudo o que hoje está disperso, reunido em um só produto
          </h2>
          <p className="text-ink-soft max-w-xl mx-auto text-sm sm:text-base">
            Cada frente resolve uma parte da mesma dor: parcerias que esfriam, conhecimento
            que se perde e prospecção que depende de sorte.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {frentes.map((f) => (
            <FrenteCard key={f.numero} {...f} />
          ))}
        </div>
      </div>
    </section>
  )
}
