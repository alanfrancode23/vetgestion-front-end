"use client"

import TenantCard from "./tenant-card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import type { ListProps, Tenant } from "@/lib/types"

interface TenantListProps extends ListProps<Tenant> {
  onEdit?: (tenant: Tenant) => void
  onDelete?: (tenant: Tenant) => void
  onToggleStatus?: (tenant: Tenant) => void
  onView?: (tenant: Tenant) => void
}

export default function TenantList({
  data = [],
  loading = false,
  error = null,
  onItemClick,
  onRefresh,
  onEdit,
  onDelete,
  onToggleStatus,
  onView,
}: TenantListProps) {
  if (loading) {
    return (
      <div className="grid gap-3">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>{"Error"}</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <div className="mt-2">
          <Button variant="outline" onClick={onRefresh}>
            {"Reintentar"}
          </Button>
        </div>
      </Alert>
    )
  }

  if (!data.length) {
    return (
      <div className="text-sm text-muted-foreground border border-dashed rounded-md p-8 text-center">
        {"No hay tenants registrados aún."}
        <div className="mt-3">
          <Button variant="outline" onClick={onRefresh}>
            {"Actualizar"}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {data.map((item) => (
        <TenantCard
          key={item.id ?? item.admin_email}
          data={item}
          onClick={() => onItemClick?.(item)}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
          onView={onView}
        />
      ))}
    </div>
  )
}
