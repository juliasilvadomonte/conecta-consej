// Calcula o status de prazo de um contato futuro (próximo contato / próximo
// passo) em relação a hoje, para exibir alertas de "atrasado" / "esta semana"
// e evitar que parcerias esfriem por esquecimento.
export function statusPrazo(dataISO) {
  if (!dataISO) return null
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  const data = new Date(`${dataISO}T00:00:00`)
  if (Number.isNaN(data.getTime())) return null

  const diffDias = Math.round((data - hoje) / (1000 * 60 * 60 * 24))

  if (diffDias < 0) return { nivel: 'atrasado', label: 'Atrasado', dias: diffDias }
  if (diffDias <= 7) return { nivel: 'proximo', label: diffDias === 0 ? 'Hoje' : 'Esta semana', dias: diffDias }
  return { nivel: 'ok', label: null, dias: diffDias }
}

export const prazoCor = {
  atrasado: 'bg-health-red/10 text-health-redDeep border-health-red/30',
  proximo: 'bg-gold/10 text-gold-deep border-gold/30',
}
