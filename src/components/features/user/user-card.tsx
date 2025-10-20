"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionMenu } from "@/components/ui/action-menu"
import { User, Server, BadgeDollarSign } from "lucide-react"
import type { CardProps, User as UserType } from "@/lib/types"

interface UserCardProps extends CardProps<UserType> {
  onEdit?: (user: UserType) => void
  onDelete?: (user: UserType) => void
  onToggleStatus?: (user: UserType) => void
  onManagePlans?: (user: UserType) => void
  onManageServers?: (user: UserType) => void
  plansCount?: number
}

export default function UserCard({
  data,
  onClick,
  onEdit,
  onDelete,
  onToggleStatus,
  onManagePlans,
  onManageServers,
  plansCount = 0,
}: UserCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-radix-dropdown-menu-trigger]")) {
      return
    }
    onClick?.()
  }

  // NUEVO: robustecer el conteo de servidores asignados
  // 1) Preferimos data.servers_count si viene del backend
  // 2) Si no, usamos la longitud de server_ids[]
  // 3) Si no, la longitud de servers[]
  const serversAssigned =
    typeof (data as any).servers_count === "number"
      ? (data as any).servers_count
      : Array.isArray((data as any).server_ids)
        ? (data as any).server_ids.length
        : Array.isArray((data as any).servers)
          ? (data as any).servers.length
          : 0 // fallback

  return (
    <Card
      onClick={handleCardClick}
      className="hover:shadow-md transition-all duration-200 cursor-pointer hover:border-primary/20 group"
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-md bg-primary/10">
            <User className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">
            {data.username}
          </CardTitle>
        </div>
        <ActionMenu
          onEdit={() => onEdit?.(data)}
          onDelete={() => onDelete?.(data)}
          onToggleStatus={() => onToggleStatus?.(data)}
          onView={() => onManagePlans?.(data)}
          onManage={() => onManageServers?.(data)}
          isActive={data.status}
          canView={true}
          canManage={true}
          viewLabel="Gestionar planes"
          manageLabel="Gestionar servidores"
        />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant={data.status ? "default" : "secondary"} className="text-xs">
              {data.status ? "Activo" : "Inactivo"}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Server className="h-3 w-3" />
              {/* CAMBIO mínimo: usar serversAssigned calculado arriba */}
              <span>{serversAssigned} servidores</span>
            </div>
            <div className="flex items-center space-x-1">
              <BadgeDollarSign className="h-3 w-3" />
              <span>{plansCount} planes</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
