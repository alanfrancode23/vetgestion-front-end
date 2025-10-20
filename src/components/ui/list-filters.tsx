"use client"

import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import type { FilterOptions } from "@/hooks/use-list-filters"

interface FilterOption {
  value: string
  label: string
  count?: number
}

interface ListFiltersProps {
  filters: FilterOptions
  onFilterChange: (key: keyof FilterOptions, value: string) => void
  onClearFilters: () => void
  stats: {
    total: number
    filtered: number
    active: number
    inactive: number
    showing: boolean
  }
  searchPlaceholder?: string
  showTypeFilter?: boolean
  typeOptions?: FilterOption[]
  showCategoryFilter?: boolean
  categoryOptions?: FilterOption[]
  showServerFilter?: boolean
  serverOptions?: FilterOption[]
  className?: string
}

export function ListFilters({
  filters,
  onFilterChange,
  onClearFilters,
  stats,
  searchPlaceholder = "Buscar...",
  showTypeFilter = false,
  typeOptions = [],
  showCategoryFilter = false,
  categoryOptions = [],
  showServerFilter = false,
  serverOptions = [],
  className,
}: ListFiltersProps) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.type !== "all" ||
    filters.category !== "all" ||
    filters.server !== "all"

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="space-y-4">
          {/* Barra de búsqueda y botón limpiar */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={searchPlaceholder}
                value={filters.search || ""}
                onChange={(e) => onFilterChange("search", e.target.value)}
                className="pl-10"
              />
            </div>
            {hasActiveFilters && (
              <Button variant="outline" size="sm" onClick={onClearFilters}>
                <X className="h-4 w-4 mr-1" />
                Limpiar
              </Button>
            )}
          </div>

          {/* Filtros en línea */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Filtro de estado */}
            <Select value={filters.status || "all"} onValueChange={(value) => onFilterChange("status", value)}>
              <SelectTrigger className="w-[140px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos ({stats.total})</SelectItem>
                <SelectItem value="active">Activos ({stats.active})</SelectItem>
                <SelectItem value="inactive">Inactivos ({stats.inactive})</SelectItem>
              </SelectContent>
            </Select>

            {/* Filtro de tipo */}
            {showTypeFilter && typeOptions.length > 0 && (
              <Select value={filters.type || "all"} onValueChange={(value) => onFilterChange("type", value)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  {typeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label} {option.count !== undefined && `(${option.count})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {/* Filtro de categoría */}
            {showCategoryFilter && categoryOptions.length > 0 && (
              <Select value={filters.category || "all"} onValueChange={(value) => onFilterChange("category", value)}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las categorías</SelectItem>
                  {categoryOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label} {option.count !== undefined && `(${option.count})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {/* Filtro de servidor */}
            {showServerFilter && serverOptions.length > 0 && (
              <Select value={filters.server || "all"} onValueChange={(value) => onFilterChange("server", value)}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Servidor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los servidores</SelectItem>
                  {serverOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label} {option.count !== undefined && `(${option.count})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Estadísticas y filtros activos */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>
                {stats.showing ? (
                  <>
                    Mostrando {stats.filtered} de {stats.total} elementos
                  </>
                ) : (
                  <>Total: {stats.total} elementos</>
                )}
              </span>
            </div>

            {hasActiveFilters && (
              <div className="flex items-center gap-2">
                <span className="text-xs">Filtros activos:</span>
                <div className="flex gap-1">
                  {filters.search && (
                    <Badge variant="secondary" className="text-xs">
                      Búsqueda: "{filters.search}"
                    </Badge>
                  )}
                  {filters.status !== "all" && (
                    <Badge variant="secondary" className="text-xs">
                      Estado: {filters.status === "active" ? "Activos" : "Inactivos"}
                    </Badge>
                  )}
                  {filters.type !== "all" && (
                    <Badge variant="secondary" className="text-xs">
                      Tipo: {filters.type}
                    </Badge>
                  )}
                  {filters.category !== "all" && (
                    <Badge variant="secondary" className="text-xs">
                      Categoría: {categoryOptions.find((c) => c.value === filters.category)?.label || filters.category}
                    </Badge>
                  )}
                  {filters.server !== "all" && (
                    <Badge variant="secondary" className="text-xs">
                      Servidor: {serverOptions.find((s) => s.value === filters.server)?.label || filters.server}
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
