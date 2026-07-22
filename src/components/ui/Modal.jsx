import { X } from 'lucide-react'
import { useEffect } from 'react'

export default function Modal({ open, onClose, children, title }) {
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-navy-deep/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-paper border border-border rounded-3xl shadow-soft w-full max-w-2xl max-h-[85vh] overflow-y-auto scrollbar-thin">
        <div className="sticky top-0 bg-paper/95 backdrop-blur flex items-center justify-between px-6 py-4 border-b border-border z-10">
          <h2 className="font-display font-bold text-navy text-lg">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-navy/5 text-ink-soft hover:text-navy transition-colors"
            aria-label="Fechar"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
