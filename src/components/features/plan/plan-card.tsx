"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionMenu } from "@/components/ui/action-menu"
import { BadgeDollarSign, Tv, Users } from "lucide-react"
import type { CardProps, Plan } from "@/lib/types"

interface PlanCardProps extends CardProps<Plan> {
  onEdit?: (plan: Plan) => void
  onDelete?: (plan: Plan) => void
  onToggleStatus?: (plan: Plan) => void
  onManage?: (plan: Plan) => void
}

export default function PlanCard({ data, onClick, onEdit, onDelete, onToggleStatus, onManage }: PlanCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-radix-dropdown-menu-trigger]")) {
      return
    }
    onClick?.()
  }

  return (
    <Card
      onClick={handleCardClick}
      className="hover:shadow-md transition-all duration-200 cursor-pointer hover:border-primary/20 group"
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-md bg-primary/10">
            <BadgeDollarSign className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">{data.name}</CardTitle>
        </div>
        <ActionMenu
          onEdit={() => onEdit?.(data)}
          onDelete={() => onDelete?.(data)}
          onToggleStatus={() => onToggleStatus?.(data)}
          onManage={() => onManage?.(data)}
          isActive={data.status}
          canDelete={!data.users_count || data.users_count === 0}
          canManage={true}
          manageLabel="Gestionar canales"
        />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {data.description && <p className="text-xs text-muted-foreground line-clamp-2">{data.description}</p>}
          <div className="flex items-center justify-between">
            <Badge variant={data.status ? "default" : "secondary"} className="text-xs">
              {data.status ? "Activo" : "Inactivo"}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Tv className="h-3 w-3" />
              <span>{data.channels_count || 0} canales</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-3 w-3" />
              <span>{data.users_count || 0} usuarios</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
