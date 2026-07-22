import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import Badge from '../ui/Badge'
import { CalendarClock, ArrowRight, CalendarPlus, Save, Pencil, Plus } from 'lucide-react'
import { useToast } from '../../context/ToastContext'
import { statusPrazo, prazoCor } from '../../utils/prazos'

const saudeConfig = {
  verde: { label: 'Saudável', cor: 'bg-health-green', texto: 'text-health-greenDeep' },
  amarelo: { label: 'Atenção', cor: 'bg-health-yellow', texto: 'text-health-yellowDeep' },
  vermelho: { label: 'Risco', cor: 'bg-health-red', texto: 'text-health-redDeep' },
}

function linkAgendarSessao(parceiro) {
  const texto = encodeURIComponent(`Sessão de Acompanhamento — ${parceiro.nome}`)
  const detalhes = encodeURIComponent(
    `Sessão de acompanhamento com ${parceiro.nome} (${parceiro.categoria}). Responsável: ${parceiro.responsavel}.`
  )
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${texto}&details=${detalhes}`
}

export default function FichaParceiro({ parceiro, onClose, onUpdate }) {
  const [novoContato, setNovoContato] = useState('')
  const mostrarToast = useToast()

  useEffect(() => {
    setNovoContato('')
  }, [parceiro?.id])

  if (!parceiro) return null
  const saude = saudeConfig[parceiro.saude]
  const prazo = statusPrazo(parceiro.proximoContato)

  function registrarContato() {
    if (!novoContato.trim()) return
    const entrada = {
      data: new Date().toISOString().slice(0, 10),
      tipo: 'Check-in',
      descricao: novoContato.trim(),
    }
    onUpdate({ historico: [...parceiro.historico, entrada] })
    setNovoContato('')
    mostrarToast('Contato registrado')
  }

  function alterarSaude(novaSaude) {
    onUpdate({ saude: novaSaude })
    mostrarToast('Saúde da parceria atualizada')
  }

  return (
    <Modal open={!!parceiro} onClose={onClose} title="Ficha do Parceiro">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
        <div>
          <h3 className="font-display font-bold text-navy text-xl mb-1">{parceiro.nome}</h3>
          <p className="text-ink-soft text-sm">{parceiro.categoria} · {parceiro.segmento}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {parceiro.tags.map((t) => (
              <Badge key={t} variant="petrol">{t}</Badge>
            ))}
          </div>
        </div>
        <select
          value={parceiro.saude}
          onChange={(e) => alterarSaude(e.target.value)}
          className={`text-xs font-semibold ${saude.texto} bg-navy/5 rounded-full pl-3 pr-2 py-1.5 border-none outline-none cursor-pointer`}
        >
          <option value="verde">🟢 Saudável</option>
          <option value="amarelo">🟡 Atenção</option>
          <option value="vermelho">🔴 Risco</option>
        </select>
      </div>

      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-soft mb-6">
        <Save size={11} />
        editável — salva sozinha neste navegador
      </span>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
        <div className="bg-navy/[0.04] rounded-xl p-3 text-center">
          <p className="text-[11px] text-ink-soft uppercase tracking-wide mb-1">Etapa atual</p>
          <p className="font-display font-bold text-navy text-sm">{parceiro.etapaJornada}</p>
        </div>
        <div className="bg-navy/[0.04] rounded-xl p-3 text-center">
          <p className="text-[11px] text-ink-soft uppercase tracking-wide mb-1">NPS</p>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={parceiro.nps}
            onChange={(e) => onUpdate({ nps: parseFloat(e.target.value) || 0 })}
            className="w-full bg-transparent text-center font-display font-bold text-navy text-sm outline-none"
          />
        </div>
        <div className="bg-navy/[0.04] rounded-xl p-3 text-center">
          <p className="text-[11px] text-ink-soft uppercase tracking-wide mb-1">CSAT</p>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={parceiro.csat}
            onChange={(e) => onUpdate({ csat: parseFloat(e.target.value) || 0 })}
            className="w-full bg-transparent text-center font-display font-bold text-navy text-sm outline-none"
          />
        </div>
        <div className="bg-navy/[0.04] rounded-xl p-3 text-center">
          <p className="text-[11px] text-ink-soft uppercase tracking-wide mb-1">Responsável</p>
          <p className="font-display font-bold text-navy text-sm truncate">{parceiro.responsavel}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Histórico de contatos</h4>
      </div>
      <div className="relative pl-5 mb-4 border-l border-border">
        {parceiro.historico.map((h, i) => (
          <div key={i} className="relative mb-4 last:mb-0">
            <span className="absolute -left-[25px] top-1 w-2.5 h-2.5 rounded-full bg-petrol" />
            <p className="text-[11px] text-ink-soft/60">{new Date(h.data).toLocaleDateString('pt-BR')} · {h.tipo}</p>
            <p className="text-sm text-navy">{h.descricao}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mb-7">
        <input
          type="text"
          value={novoContato}
          onChange={(e) => setNovoContato(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && registrarContato()}
          placeholder="Registrar novo contato…"
          className="flex-1 text-sm bg-navy/[0.04] rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-petrol"
        />
        <button
          type="button"
          onClick={registrarContato}
          className="inline-flex items-center gap-1 bg-petrol hover:bg-petrol-light text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors shrink-0"
        >
          <Plus size={13} />
          Adicionar
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="bg-gold/10 border border-gold/25 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <ArrowRight size={14} className="text-gold-deep" />
            <h4 className="text-xs font-semibold uppercase tracking-wide text-gold-deep">Próximos encaminhamentos</h4>
            <Pencil size={11} className="text-gold-deep/60 ml-auto" />
          </div>
          <textarea
            value={parceiro.proximosEncaminhamentos}
            onChange={(e) => onUpdate({ proximosEncaminhamentos: e.target.value })}
            rows={3}
            className="w-full text-sm text-navy leading-relaxed bg-transparent outline-none resize-none"
          />
        </div>
        <div className="bg-navy/[0.04] rounded-xl p-4 flex flex-col justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <CalendarClock size={14} className="text-petrol" />
              <h4 className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Próximo contato</h4>
              {prazo && prazo.label && (
                <span className={`ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full border ${prazoCor[prazo.nivel]}`}>
                  {prazo.label}
                </span>
              )}
            </div>
            <input
              type="date"
              value={parceiro.proximoContato}
              onChange={(e) => {
                onUpdate({ proximoContato: e.target.value })
                mostrarToast('Próximo contato atualizado')
              }}
              className="text-sm text-navy font-medium bg-transparent outline-none"
            />
          </div>
          <a
            href={linkAgendarSessao(parceiro)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-petrol hover:bg-petrol-light text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
          >
            <CalendarPlus size={13} />
            Agendar no Google Agenda
          </a>
        </div>
      </div>
    </Modal>
  )
}
