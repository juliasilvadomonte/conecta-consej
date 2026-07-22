import { CalendarClock } from 'lucide-react'
import ModuleHeader from '../components/layout/ModuleHeader'
import AgendaSessoes from '../components/valor/AgendaSessoes'
import ManualParceiroCard from '../components/valor/ManualParceiroCard'
import JantarParceiros from '../components/valor/JantarParceiros'

export default function SessoesAcompanhamentoPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <ModuleHeader
        eyebrow="Frente 03"
        title="Sessões de Acompanhamento"
        icon={CalendarClock}
        description="Agende e conduza o relacionamento contínuo com cada parceiro — roteiro consultivo, agenda por parceiro com link direto para o Google Agenda, Manual do Parceiro e o Jantar de Parceiros CONSEJ."
      />

      <AgendaSessoes />
      <ManualParceiroCard />
      <JantarParceiros />
    </div>
  )
}
