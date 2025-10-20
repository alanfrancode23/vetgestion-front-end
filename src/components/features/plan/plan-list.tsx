"use client"

import PlanCard from "./plan-card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import type { ListProps, Plan } from "@/lib/types"

export default function PlanList({
  data = [],
  loading = false,
  error = null,
  onItemClick,
  onRefresh,
}: ListProps<Plan>) {
  if (loading) {
    return (
      <div className="grid gap-3">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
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
        {"No hay planes aún."}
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
        <PlanCard key={item.id ?? item.name} data={item} onClick={() => onItemClick?.(item)} />
      ))}
    </div>
  )
}
