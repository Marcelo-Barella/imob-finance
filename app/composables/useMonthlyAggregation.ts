import type { Ref } from 'vue'

interface DateAmountItem {
  amount: number
  date: string
}

export interface MonthlyDataPoint {
  key: string
  label: string
  name: string
  income: number
  expense: number
}

const MONTH_NAMES: readonly string[] = [
  'Janeiro', 'Fevereiro', 'Marco', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

const MONTH_SHORT: readonly string[] = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
]

export function useMonthlyAggregation<
  I extends DateAmountItem,
  E extends DateAmountItem
>(
  incomeItems: Ref<I[] | null>,
  expenseItems: Ref<E[] | null>
) {
  const monthlyData = computed<MonthlyDataPoint[]>(() => {
    const map = new Map<string, { income: number; expense: number }>()

    for (const item of incomeItems.value ?? []) {
      const d = new Date(item.date)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const existing = map.get(key) ?? { income: 0, expense: 0 }
      existing.income += item.amount
      map.set(key, existing)
    }

    for (const item of expenseItems.value ?? []) {
      const d = new Date(item.date)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const existing = map.get(key) ?? { income: 0, expense: 0 }
      existing.expense += item.amount
      map.set(key, existing)
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, data]) => {
        const monthIndex = parseInt(key.split('-')[1]) - 1
        return {
          key,
          label: MONTH_SHORT[monthIndex],
          name: MONTH_NAMES[monthIndex],
          income: data.income,
          expense: data.expense
        }
      })
  })

  return { monthlyData }
}
