// Cabeçalho padrão de módulo: título em "pílula" petróleo + subtítulo
export default function ModuleHeader({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <span className="text-gold-deep text-xs font-semibold tracking-[0.2em] uppercase mb-3 block">
          {eyebrow}
        </span>
      )}
      <div className="inline-flex items-center gap-3 bg-petrol rounded-full pl-4 pr-6 py-3 shadow-card mb-4">
        {Icon && (
          <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
            <Icon size={16} className="text-white" />
          </span>
        )}
        <h1 className="text-white font-display font-bold uppercase tracking-wide text-sm sm:text-lg">
          {title}
        </h1>
      </div>
      {description && (
        <p className="text-ink-soft max-w-2xl text-sm sm:text-base leading-relaxed">{description}</p>
      )}
    </div>
  )
}
