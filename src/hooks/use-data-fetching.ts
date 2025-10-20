"use client"

import * as React from "react"

interface UseDataFetchingOptions<T> {
  fetcher: () => Promise<T>
  delayMs?: number
  onError?: (err: unknown) => void
}

/**
 * Simulación de API con setTimeout (500-1500ms aleatorio)
 */
export function useDataFetching<T>({ fetcher, delayMs }: UseDataFetchingOptions<T>) {
  const [data, setData] = React.useState<T | null>(null)
  const [loading, setLoading] = React.useState<boolean>(true)
  const [error, setError] = React.useState<string | null>(null)
  
  // Store fetcher in a ref to avoid re-running effect when function reference changes
  const fetcherRef = React.useRef(fetcher)
  fetcherRef.current = fetcher

  const load = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const ms = delayMs ?? Math.floor(500 + Math.random() * 1000)
      await new Promise((res) => setTimeout(res, ms))
      const res = await fetcherRef.current()
      setData(res)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }, [delayMs])

  React.useEffect(() => {
    load()
  }, [load])

  return { data, loading, error, refresh: load }
}
