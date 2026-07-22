import Card from '../ui/Card'

export default function KpiCard({ label, valor, sufixo, descricao, destaque = false, meta = false }) {
  return (
    <Card className={`p-5 ${destaque ? 'border-gold/30' : ''}`}>
      <div className="flex items-center justify-between gap-2 mb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">{label}</p>
        {meta && (
          <span className="text-[9px] font-bold uppercase tracking-wide text-petrol bg-petrol/10 rounded-full px-2 py-0.5 shrink-0">
            Meta
          </span>
        )}
      </div>
      <p className="font-display font-extrabold text-navy text-3xl sm:text-4xl mb-1">
        {valor}
        {sufixo && <span className="text-lg text-ink-soft font-semibold">{sufixo}</span>}
      </p>
      <p className="text-ink-soft text-xs">{descricao}</p>
    </Card>
  )
}
