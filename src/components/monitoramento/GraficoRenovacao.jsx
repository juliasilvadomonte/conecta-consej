import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { taxaRenovacaoGauge } from '../../data/kpis'
import Card from '../ui/Card'

export default function GraficoRenovacao() {
  const data = [{ name: 'Renovação', valor: taxaRenovacaoGauge.valor, fill: '#3FC1A6' }]

  return (
    <Card className="p-5 sm:p-6 flex flex-col">
      <h3 className="font-display font-semibold text-navy text-sm mb-2">Meta de taxa de renovação de parcerias</h3>
      <div className="relative flex-1 flex items-center justify-center">
        <ResponsiveContainer width="100%" height={220}>
          <RadialBarChart
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar background={{ fill: 'rgba(10,37,64,0.08)' }} dataKey="valor" cornerRadius={20} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-extrabold text-3xl text-navy">{taxaRenovacaoGauge.valor}%</span>
          <span className="text-ink-soft text-xs">meta de parcerias renovadas</span>
        </div>
      </div>
    </Card>
  )
}
