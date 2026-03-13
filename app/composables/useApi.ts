export function useApi<T>(path: string, options: Record<string, unknown> = {}) {
  const config = useRuntimeConfig()

  return useFetch<T>(path, {
    baseURL: config.public.apiBaseUrl as string,
    headers: {
      Authorization: `Bearer ${config.public.apiKey}`
    },
    ...options
  } as any)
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
