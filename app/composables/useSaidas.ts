export interface Saida {
  id: string
  amount: number
  description: string
  date: string
  category: string | null
  createdAt: string
}

export function useSaidas() {
  return useApi<Saida[]>('/api/saidas')
}
