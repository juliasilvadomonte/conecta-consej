import { useEffect, useState } from 'react'

// Estado "on-line" simples: persiste no localStorage do navegador, então
// edições feitas na sessão (régua, leads, fichas de parceiro) não somem
// ao navegar entre abas ou recarregar a página — como um CRM de verdade.
export default function useLocalStorageState(chave, valorInicial) {
  const [estado, setEstado] = useState(() => {
    try {
      const salvo = window.localStorage.getItem(chave)
      return salvo ? JSON.parse(salvo) : valorInicial
    } catch {
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(chave, JSON.stringify(estado))
    } catch {
      // localStorage indisponível (modo privado, etc.) — segue sem persistir.
    }
  }, [chave, estado])

  return [estado, setEstado]
}
