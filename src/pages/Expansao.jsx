import { TrendingUp } from 'lucide-react'
import ModuleHeader from '../components/layout/ModuleHeader'
import PerfilIdealSection from '../components/comercial/PerfilIdealSection'
import BancoDeLeads from '../components/comercial/BancoDeLeads'
import IndicacoesBanner from '../components/comercial/IndicacoesBanner'

export default function Expansao() {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <ModuleHeader
        eyebrow="Frente 01"
        title="Expansão"
        icon={TrendingUp}
        description="Prospecção estruturada e permanente — para que novas parcerias deixem de depender da sorte ou da rede pessoal da gestão."
      />

      <PerfilIdealSection />
      <BancoDeLeads />
      <IndicacoesBanner />
    </div>
  )
}
