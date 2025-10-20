"use client"

import ServerCard from "./server-card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import type { ListProps, Server } from "@/lib/types"

export default function ServerList({
  data = [],
  loading = false,
  error = null,
  onItemClick,
  onRefresh,
}: ListProps<Server>) {
  if (loading) {
    return (
      <div className="grid gap-3">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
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
        {"No hay servidores aún."}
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
        <ServerCard key={item.id ?? item.name} data={item} onClick={() => onItemClick?.(item)} />
      ))}
    </div>
  )
}
