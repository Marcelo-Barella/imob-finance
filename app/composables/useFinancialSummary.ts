import type { FinancialSummary } from './useApi'

export function useFinancialSummary() {
  return useApi<FinancialSummary>('/api/financial/summary')
}
