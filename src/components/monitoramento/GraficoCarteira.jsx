import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { carteiraPorSegmento } from '../../data/kpis'
import Card from '../ui/Card'

export default function GraficoCarteira() {
  return (
    <Card className="p-5 sm:p-6">
      <h3 className="font-display font-semibold text-navy text-sm mb-4">
        Diversificação da carteira por segmento
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={carteiraPorSegmento} margin={{ top: 4, right: 8, left: -16, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(10,37,64,0.08)" vertical={false} />
          <XAxis
            dataKey="segmento"
            tick={{ fill: '#5B7186', fontSize: 11 }}
            axisLine={{ stroke: 'rgba(10,37,64,0.15)' }}
            tickLine={false}
            interval={0}
            angle={-20}
            textAnchor="end"
            height={60}
          />
          <YAxis tick={{ fill: '#5B7186', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: '#FFFFFF', border: '1px solid #E3E9EF', borderRadius: 12, fontSize: 12 }}
            labelStyle={{ color: '#0A2540' }}
            cursor={{ fill: 'rgba(10,37,64,0.04)' }}
          />
          <Bar dataKey="parcerias" fill="#1B6B93" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
