import type { UseFetchOptions } from 'nuxt/app'

export function useApi<T>(path: string, options: UseFetchOptions<T> = {}) {
  const config = useRuntimeConfig()

  return useFetch<T>(path, {
    baseURL: config.public.apiBaseUrl as string,
    headers: {
      Authorization: `Bearer ${config.public.apiKey}`
    },
    ...options
  })
}

export function $api<T>(path: string, options: Parameters<typeof $fetch>[1] = {}) {
  const config = useRuntimeConfig()

  return $fetch<T>(path, {
    baseURL: config.public.apiBaseUrl as string,
    headers: {
      Authorization: `Bearer ${config.public.apiKey}`
    },
    ...options
  })
}
