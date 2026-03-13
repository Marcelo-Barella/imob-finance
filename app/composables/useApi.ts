import type { UseFetchOptions } from 'nuxt/app'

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

export function useApi<T>(path: string, options?: UseFetchOptions<T>) {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBaseUrl as string
  const apiKey = config.public.apiKey as string

  return useFetch<T>(path, {
    baseURL,
    headers: {
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    ...options,
  })
}

export function $api<T>(path: string, options?: RequestInit & { baseURL?: string }) {
  const config = useRuntimeConfig()
  const baseURL = options?.baseURL || (config.public.apiBaseUrl as string)
  const apiKey = config.public.apiKey as string

  return $fetch<T>(`${baseURL}${path}`, {
    ...options,
    headers: {
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      ...options?.headers,
    },
  })
}
