import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { origemLeads } from '../../data/kpis'
import Card from '../ui/Card'

const CORES = ['#1B6B93', '#3FC1A6', '#F2C94C', '#8B7FD6']

export default function GraficoOrigemLeads() {
  return (
    <Card className="p-5 sm:p-6">
      <h3 className="font-display font-semibold text-navy text-sm mb-1">Origem-meta dos leads</h3>
      <p className="text-ink-soft text-[11px] mb-3">Distribuição de referência — a validar com dados reais coletados</p>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={origemLeads}
            dataKey="valor"
            nameKey="origem"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
          >
            {origemLeads.map((_, i) => (
              <Cell key={i} fill={CORES[i % CORES.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#FFFFFF', border: '1px solid #E3E9EF', borderRadius: 12, fontSize: 12 }}
            formatter={(v, n) => [`${v}%`, n]}
          />
          <Legend wrapperStyle={{ fontSize: 12, color: '#5B7186' }} />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
