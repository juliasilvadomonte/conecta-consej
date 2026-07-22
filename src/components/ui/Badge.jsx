const variants = {
  alto: 'bg-health-green/10 text-health-greenDeep border-health-green/30',
  médio: 'bg-gold/10 text-gold-deep border-gold/30',
  baixo: 'bg-health-red/10 text-health-redDeep border-health-red/30',
  neutro: 'bg-ink/5 text-ink-soft border-ink/10',
  petrol: 'bg-petrol/10 text-petrol border-petrol/25',
}

export default function Badge({ children, variant = 'neutro', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border uppercase tracking-wide ${variants[variant] || variants.neutro} ${className}`}
    >
      {children}
    </span>
  )
}
