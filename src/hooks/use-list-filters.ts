"use client"

import { useMemo, useCallback } from "react"
import { useLocalStorage } from "./use-local-storage"

export interface FilterOptions {
  search?: string
  status?: "all" | "active" | "inactive"
  type?: string
  category?: string
  server?: string
}

export interface UseListFiltersProps<T> {
  data: T[]
  storageKey?: string
  searchFields?: (keyof T)[]
  typeField?: keyof T
  statusField?: keyof T
  categoryField?: keyof T
  serverField?: keyof T
}

export function useListFilters<T extends Record<string, any>>({
  data,
  storageKey,
  searchFields = [],
  typeField,
  statusField = "status" as keyof T,
  categoryField,
  serverField,
}: UseListFiltersProps<T>) {
  const [filters, setFilters] = useLocalStorage<FilterOptions>(storageKey || "list_filters", {
    search: "",
    status: "all",
    type: "all",
    category: "all",
    server: "all",
  })

  const updateFilter = useCallback(
    (key: keyof FilterOptions, value: string) => {
      setFilters((prev) => ({ ...prev, [key]: value }))
    },
    [setFilters],
  )

  const clearFilters = useCallback(() => {
    setFilters({
      search: "",
      status: "all",
      type: "all",
      category: "all",
      server: "all",
    })
  }, [setFilters])

  const filteredData = useMemo(() => {
    let result = [...data]

    // Filtro de búsqueda
    if (filters.search && searchFields.length > 0) {
      const searchTerm = filters.search.toLowerCase()
      result = result.filter((item) =>
        searchFields.some((field) => {
          const value = item[field]
          return value && String(value).toLowerCase().includes(searchTerm)
        }),
      )
    }

    // Filtro de estado
    if (filters.status !== "all" && statusField) {
      const isActive = filters.status === "active"
      result = result.filter((item) => Boolean(item[statusField]) === isActive)
    }

    // Filtro de tipo
    if (filters.type !== "all" && typeField) {
      result = result.filter((item) => item[typeField] === filters.type)
    }

    // Filtro de categoría
    if (filters.category !== "all" && categoryField) {
      result = result.filter((item) => String(item[categoryField]) === filters.category)
    }

    // Filtro de servidor
    if (filters.server !== "all" && serverField) {
      result = result.filter((item) => String(item[serverField]) === filters.server)
    }

    return result
  }, [data, filters, searchFields, statusField, typeField, categoryField, serverField])

  const stats = useMemo(() => {
    const total = data.length
    const filtered = filteredData.length
    const active = data.filter((item) => (statusField ? Boolean(item[statusField]) : true)).length
    const inactive = total - active

    return {
      total,
      filtered,
      active,
      inactive,
      showing: filtered !== total,
    }
  }, [data, filteredData, statusField])

  return {
    filters,
    filteredData,
    stats,
    updateFilter,
    clearFilters,
  }
}
