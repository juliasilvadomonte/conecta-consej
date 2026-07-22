import { NavLink } from 'react-router-dom'
import { TrendingUp, Route, CalendarClock, LineChart, Home } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/expansao', label: 'Expansão', icon: TrendingUp },
  { to: '/jornada', label: 'Jornada do Parceiro', icon: Route },
  { to: '/sessoes', label: 'Sessões de Acompanhamento', icon: CalendarClock },
  { to: '/monitoramento', label: 'Monitoramento', icon: LineChart },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-petrol-light to-petrol flex items-center justify-center font-display font-bold text-sm text-white">
            CJ
          </span>
          <span className="font-display font-bold tracking-tight text-navy text-sm sm:text-base">
            Conecta <span className="text-gold-deep">CONSEJ</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-petrol text-white shadow-card'
                    : 'text-ink-soft hover:text-navy hover:bg-navy/5'
                }`
              }
            >
              <Icon size={15} className="shrink-0" />
              <span className="hidden md:inline">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}
