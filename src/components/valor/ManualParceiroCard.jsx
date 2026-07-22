import { BookOpen, Check } from 'lucide-react'
import Card from '../ui/Card'

const conteudos = [
  'Serviços da CONSEJ e como apresentá-los ao parceiro',
  'Perfis de cliente ideais para encaminhamento cruzado',
  'Como identificar oportunidades de faturamento colaborativo',
  'Fluxo de encaminhamento de leads entre as instituições',
  'Boas práticas de divulgação conjunta da parceria',
  'Cases de sucesso de parcerias anteriores',
]

export default function ManualParceiroCard() {
  return (
    <Card className="p-6 sm:p-7 mb-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-11 h-11 rounded-2xl bg-petrol/10 flex items-center justify-center shrink-0">
          <BookOpen size={20} className="text-petrol" />
        </span>
        <div>
          <h3 className="font-display font-bold text-navy">Manual do Parceiro</h3>
          <p className="text-ink-soft text-xs">Entregue no onboarding de toda nova parceria</p>
        </div>
      </div>
      <ul className="grid sm:grid-cols-2 gap-2.5">
        {conteudos.map((c) => (
          <li key={c} className="flex items-start gap-2 text-sm text-ink-soft">
            <Check size={14} className="text-trilha-engajamento shrink-0 mt-0.5" />
            {c}
          </li>
        ))}
      </ul>
    </Card>
  )
}
