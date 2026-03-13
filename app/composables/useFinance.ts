export function useFinance() {
  const formatCurrency = (value: number) => {
    const n = Number(value)
    const safe = Number.isFinite(n) ? n : 0
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(safe)
  }

  return { formatCurrency }
}
