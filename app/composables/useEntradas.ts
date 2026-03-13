export interface Entrada {
  id: string
  amount: number
  description: string
  date: string
  category: string | null
  source: string | null
  createdAt: string
}

export function useEntradas() {
  return useApi<Entrada[]>('/api/entradas')
}
