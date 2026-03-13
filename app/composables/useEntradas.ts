import type { Entrada } from './useApi'

export function useEntradas() {
  return useApi<Entrada[]>('/api/entradas')
}
