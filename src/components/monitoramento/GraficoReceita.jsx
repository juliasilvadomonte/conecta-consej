import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { receitaColaborativaMensal } from '../../data/kpis'
import Card from '../ui/Card'

export default function GraficoReceita() {
  return (
    <Card className="p-5 sm:p-6">
      <h3 className="font-display font-semibold text-navy text-sm mb-1">
        Projeção-meta da receita colaborativa (R$ mil)
      </h3>
      <p className="text-ink-soft text-[11px] mb-3">Referência para o ciclo — a validar com dados reais coletados</p>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={receitaColaborativaMensal} margin={{ top: 4, right: 8, left: -16, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,37,64,0.08)" vertical={false} />
          <XAxis dataKey="mes" tick={{ fill: '#5B7186', fontSize: 11 }} axisLine={{ stroke: 'rgba(10,37,64,0.15)' }} tickLine={false} />
          <YAxis tick={{ fill: '#5B7186', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: '#FFFFFF', border: '1px solid #E3E9EF', borderRadius: 12, fontSize: 12 }}
            labelStyle={{ color: '#0A2540' }}
            formatter={(v) => [`R$ ${v} mil`, 'Receita']}
          />
          <Line type="monotone" dataKey="receita" stroke="#F2C94C" strokeWidth={3} dot={{ r: 4, fill: '#F2C94C' }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
