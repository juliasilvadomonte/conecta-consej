import { useRef } from 'react'
import { LineChart as LineChartIcon, ClipboardList, ArrowUpRight, Globe, DatabaseBackup, Upload } from 'lucide-react'
import ModuleHeader from '../components/layout/ModuleHeader'
import KpiCard from '../components/monitoramento/KpiCard'
import GraficoCarteira from '../components/monitoramento/GraficoCarteira'
import GraficoReceita from '../components/monitoramento/GraficoReceita'
import GraficoRenovacao from '../components/monitoramento/GraficoRenovacao'
import GraficoOrigemLeads from '../components/monitoramento/GraficoOrigemLeads'
import PerguntaInstitucional from '../components/monitoramento/PerguntaInstitucional'
import { kpisPrincipais, kpisSecundarios, formularioColetaUrl } from '../data/kpis'
import { useToast } from '../context/ToastContext'

function exportarBackup(mostrarToast) {
  const dados = {}
  for (let i = 0; i < localStorage.length; i++) {
    const chave = localStorage.key(i)
    if (chave && chave.startsWith('consej:')) {
      dados[chave] = JSON.parse(localStorage.getItem(chave))
    }
  }
  const conteudo = JSON.stringify({ exportadoEm: new Date().toISOString(), dados }, null, 2)
  const blob = new Blob([conteudo], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `backup-conecta-consej-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  mostrarToast('Backup exportado')
}

function importarBackup(file, mostrarToast) {
  const leitor = new FileReader()
  leitor.onload = () => {
    try {
      const json = JSON.parse(leitor.result)
      const dados = json.dados || json
      const chaves = Object.keys(dados).filter((c) => c.startsWith('consej:'))
      if (chaves.length === 0) {
        window.alert('Arquivo de backup inválido ou sem dados do Conecta CONSEJ.')
        return
      }
      if (!window.confirm(`Restaurar ${chaves.length} conjunto(s) de dados? Isso substitui os dados salvos neste navegador.`)) {
        return
      }
      chaves.forEach((chave) => localStorage.setItem(chave, JSON.stringify(dados[chave])))
      mostrarToast('Backup importado — recarregando…')
      setTimeout(() => window.location.reload(), 600)
    } catch {
      window.alert('Não foi possível ler o arquivo. Verifique se é um backup exportado pelo Conecta CONSEJ.')
    }
  }
  leitor.readAsText(file)
}

export default function Monitoramento() {
  const mostrarToast = useToast()
  const inputRef = useRef(null)

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <ModuleHeader
        eyebrow="Frente 04"
        title="Monitoramento"
        icon={LineChartIcon}
        description="O CRM deixa de ser repositório e passa a ser ferramenta de gestão orientada por dados."
      />

      <div className="bg-petrol/5 border border-petrol/20 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-2xl bg-petrol/10 flex items-center justify-center shrink-0">
            <ClipboardList size={18} className="text-petrol" />
          </span>
          <p className="text-ink-soft text-sm max-w-xl">
            <span className="font-semibold text-navy">Os números abaixo são metas do ciclo 2026</span>, definidas para orientar a
            gestão da Régua de Relacionamento — ainda não são dados coletados. Registre os resultados reais de cada
            check-in, sessão de acompanhamento e do Jantar de Parceiros no formulário de coleta.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto">
          <a
            href={formularioColetaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-petrol hover:bg-petrol-light text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
          >
            Abrir formulário de coleta
            <ArrowUpRight size={14} />
          </a>
          <a
            href="https://consej.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 bg-navy/10 hover:bg-navy/15 text-navy text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
          >
            <Globe size={14} />
            Portal CONSEJ
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpisPrincipais.map((k) => (
          <KpiCard key={k.id} {...k} destaque />
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {kpisSecundarios.map((k) => (
          <KpiCard key={k.id} {...k} />
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-2xl bg-navy/5 flex items-center justify-center shrink-0">
            <DatabaseBackup size={18} className="text-navy" />
          </span>
          <div>
            <h3 className="font-display font-semibold text-navy text-sm mb-1">Backup de dados</h3>
            <p className="text-ink-soft text-xs max-w-md">
              Todos os dados (leads, parceiros, régua) vivem só neste navegador. Exporte um
              backup regularmente e guarde em local seguro — importe para restaurar em outro
              computador ou após limpar o navegador.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => exportarBackup(mostrarToast)}
            className="inline-flex items-center justify-center gap-1.5 bg-navy hover:bg-navy-light text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
          >
            <DatabaseBackup size={14} />
            Exportar backup (JSON)
          </button>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center justify-center gap-1.5 bg-navy/10 hover:bg-navy/15 text-navy text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap"
          >
            <Upload size={14} />
            Importar backup
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) importarBackup(file, mostrarToast)
              e.target.value = ''
            }}
          />
        </div>
      </div>

      <PerguntaInstitucional />

      <div className="grid lg:grid-cols-2 gap-5">
        <GraficoCarteira />
        <GraficoReceita />
        <GraficoRenovacao />
        <GraficoOrigemLeads />
      </div>
    </div>
  )
}
