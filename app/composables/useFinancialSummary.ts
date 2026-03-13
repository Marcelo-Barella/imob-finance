export interface FinancialSummary {
  totalEntradas: number
  totalSaidas: number
  balance: number
}

export function useFinancialSummary() {
  return useApi<FinancialSummary>('/api/financial/summary')
}
