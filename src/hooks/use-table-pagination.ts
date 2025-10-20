"use client"

import * as React from "react"

export type SortDirection = "asc" | "desc" | null
export interface TableState {
  page: number
  perPage: number
  search: string
  sortBy: string | null
  sortDir: SortDirection
  total?: number
}

export function useTablePagination(initial?: Partial<TableState>) {
  const [state, setState] = React.useState<TableState>({
    page: initial?.page ?? 1,
    perPage: initial?.perPage ?? 10,
    search: initial?.search ?? "",
    sortBy: initial?.sortBy ?? null,
    sortDir: initial?.sortDir ?? null,
    total: initial?.total ?? 0,
  })

  function setPage(page: number) {
    setState((s) => ({ ...s, page }))
  }
  function setPerPage(perPage: number) {
    setState((s) => ({ ...s, perPage, page: 1 }))
  }
  function setSearch(search: string) {
    setState((s) => ({ ...s, search, page: 1 }))
  }
  function setSort(sortBy: string | null, sortDir: SortDirection) {
    setState((s) => ({ ...s, sortBy, sortDir }))
  }

  function paginate<T>(items: T[]) {
    const start = (state.page - 1) * state.perPage
    const end = start + state.perPage
    const total = items.length
    return { pageItems: items.slice(start, end), total }
  }

  return { state, setPage, setPerPage, setSearch, setSort, paginate }
}
