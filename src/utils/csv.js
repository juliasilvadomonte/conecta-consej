// Exportação simples de arrays de objetos para CSV, disparando o download
// direto no navegador — serve como rede de segurança enquanto os dados
// vivem só no localStorage (sem backend/backup automático).
export function exportarCSV(nomeArquivo, linhas, colunas) {
  if (!linhas || linhas.length === 0) return

  const cabecalho = colunas.map((c) => c.titulo).join(';')
  const corpo = linhas
    .map((linha) =>
      colunas
        .map((c) => {
          const valor = typeof c.valor === 'function' ? c.valor(linha) : linha[c.valor]
          const texto = valor === undefined || valor === null ? '' : String(valor)
          // Escapa aspas e envolve em aspas se tiver vírgula/ponto-e-vírgula/quebra de linha
          const escapado = texto.replace(/"/g, '""')
          return /[;"\n]/.test(escapado) ? `"${escapado}"` : escapado
        })
        .join(';')
    )
    .join('\n')

  const csv = `﻿${cabecalho}\n${corpo}`
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nomeArquivo
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
