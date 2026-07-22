export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`bg-card rounded-2xl shadow-card border border-border ${
        hover ? 'transition-colors hover:bg-card-hover cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
