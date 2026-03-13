export interface Entrada {
  id: string
  amount: number
  description: string
  date: string
  category: string | null
  source: string | null
  createdAt: string
}

export interface Saida {
  id: string
  amount: number
  description: string
  date: string
  category: string | null
  createdAt: string
}

export interface FinancialSummary {
  totalEntradas: number
  totalSaidas: number
  balance: number
}

export interface CategoryTotal {
  category: string
  total: number
}
