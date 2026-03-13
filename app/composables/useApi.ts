import type { UseFetchOptions } from 'nuxt/app'

export function useApi() {
  const config = useRuntimeConfig()

  const defaultOptions = computed(() => ({
    baseURL: config.public.apiBase as string,
    headers: {
      ...(config.public.apiKey ? { Authorization: `Bearer ${config.public.apiKey}` } : {})
    }
  }))

  function useApiFetch<T>(url: string | (() => string), opts?: UseFetchOptions<T>) {
    return useFetch<T>(url, {
      ...defaultOptions.value,
      ...opts,
      headers: { ...defaultOptions.value.headers, ...opts?.headers }
    } as UseFetchOptions<T>)
  }

  async function apiFetch<T>(url: string, opts?: Record<string, any>): Promise<T> {
    return $fetch<T>(url, {
      ...defaultOptions.value,
      ...opts,
      headers: { ...defaultOptions.value.headers, ...opts?.headers }
    })
  }

  return { useApiFetch, apiFetch }
}
