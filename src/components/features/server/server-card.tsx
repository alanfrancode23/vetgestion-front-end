"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionMenu } from "@/components/ui/action-menu"
import { Server, Users } from "lucide-react"
import type { CardProps, Server as ServerType } from "@/lib/types"

interface ServerCardProps extends CardProps<ServerType> {
  onEdit?: (server: ServerType) => void
  onDelete?: (server: ServerType) => void
  onToggleStatus?: (server: ServerType) => void
}

export default function ServerCard({
  data,
  variant = "default",
  size = "md",
  onClick,
  onEdit,
  onDelete,
  onToggleStatus,
}: ServerCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    // Evitar que el click del card se active cuando se hace click en el menú
    if ((e.target as HTMLElement).closest("[data-radix-dropdown-menu-trigger]")) {
      return
    }
    onClick?.()
  }

  return (
    <Card
      onClick={handleCardClick}
      className="hover:shadow-md transition-all duration-200 cursor-pointer hover:border-primary/20 group relative"
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-md bg-primary/10">
            <Server className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">{data.name}</CardTitle>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={data.status ? "default" : "secondary"} className="text-xs">
            {data.status ? "Activo" : "Inactivo"}
          </Badge>
          <ActionMenu
            onEdit={() => onEdit?.(data)}
            onDelete={() => onDelete?.(data)}
            onToggleStatus={() => onToggleStatus?.(data)}
            isActive={data.status}
            canDelete={!data.users_count || data.users_count === 0}
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground truncate">
            <strong>URL:</strong> {data.xtream_base_url}
          </div>

          {/* ✅ Nuevo: mostramos VPN si el backend lo devuelve (si es null mostramos "") */}
          {typeof data.vpn_url !== "undefined" && (
            <div className="text-xs text-muted-foreground truncate">
              <strong>VPN:</strong> {data.vpn_url || ""}
            </div>
          )}

          {data.app_identifier && (
            <div className="text-xs text-muted-foreground">
              <strong>App:</strong> {data.app_identifier}
            </div>
          )}
          <div className="flex items-center text-xs">
            <Users className="h-3 w-3" />
            <span className="ml-1">{data.users_count || 0} usuarios</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
