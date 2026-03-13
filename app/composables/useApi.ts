export function useApi<T>(path: string, options: Record<string, unknown> = {}) {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBaseUrl as string
  const apiKey = config.public.apiKey as string

  return useFetch<T>(path, {
    baseURL,
    headers: {
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    ...options,
  } as never)
}

export function $api<T>(path: string, options: Record<string, unknown> = {}): Promise<T> {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBaseUrl as string
  const apiKey = config.public.apiKey as string

  return $fetch<T>(path, {
    baseURL,
    headers: {
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    ...options,
  })
}
