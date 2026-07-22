import { Route } from 'lucide-react'
import ModuleHeader from '../components/layout/ModuleHeader'
import DiagramaJornada from '../components/jornada/DiagramaJornada'
import ReguaRelacionamento from '../components/jornada/ReguaRelacionamento'
import ListaParceiros from '../components/jornada/ListaParceiros'

export default function JornadaParceiro() {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <ModuleHeader
        eyebrow="Frente 02"
        title="Jornada do Parceiro"
        icon={Route}
        description="Uma régua de relacionamento viva e um CRM de gestão que garante que nenhuma parceria esfrie — e que o conhecimento sobreviva entre gestões."
      />

      <DiagramaJornada />
      <ReguaRelacionamento />
      <ListaParceiros />
    </div>
  )
}
