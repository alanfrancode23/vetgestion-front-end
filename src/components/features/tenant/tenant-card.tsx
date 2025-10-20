"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionMenu } from "@/components/ui/action-menu"
import { Building2, Server, Users } from "lucide-react"
import type { CardProps, Tenant } from "@/lib/types"

interface TenantCardProps extends CardProps<Tenant> {
  onEdit?: (tenant: Tenant) => void
  onDelete?: (tenant: Tenant) => void
  onToggleStatus?: (tenant: Tenant) => void
  onView?: (tenant: Tenant) => void
}

export default function TenantCard({ data, onClick, onEdit, onDelete, onToggleStatus, onView }: TenantCardProps) {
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
            <Building2 className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">{data.name}</CardTitle>
        </div>
        <ActionMenu
          onEdit={() => onEdit?.(data)}
          onDelete={() => onDelete?.(data)}
          onToggleStatus={() => onToggleStatus?.(data)}
          onView={() => onView?.(data)}
          isActive={data.status}
          canView={true}
          canDelete={(!data.servers_count || data.servers_count === 0) && (!data.users_count || data.users_count === 0)}
          viewLabel="Ver detalles"
        />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground truncate">
            <strong>Admin:</strong> {data.admin_email}
          </div>
          {data.xtream_base_url && (
            <div className="text-xs text-muted-foreground truncate">
              <strong>URL:</strong> {data.xtream_base_url}
            </div>
          )}
          <div className="flex items-center justify-between">
            <Badge variant={data.status ? "default" : "secondary"} className="text-xs">
              {data.status ? "Activo" : "Inactivo"}
            </Badge>
            {data.vpn_url && (
              <Badge variant="outline" className="text-xs">
                VPN
              </Badge>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Server className="h-3 w-3" />
              <span>{data.servers_count || 0} servidores</span>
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
