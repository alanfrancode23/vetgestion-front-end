"use client"

import type React from "react"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionMenu } from "@/components/ui/action-menu"
import type { CardProps, Channel } from "@/lib/types"

interface ChannelCardProps extends CardProps<Channel> {
  onEdit?: (channel: Channel) => void
  onDelete?: (channel: Channel) => void
  onToggleStatus?: (channel: Channel) => void
}

export default function ChannelCard({ data, onClick, onEdit, onDelete, onToggleStatus }: ChannelCardProps) {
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
        <div className="flex items-center space-x-3">
          <div className="relative w-10 h-10 border rounded bg-white overflow-hidden flex-shrink-0">
            <Image
              src={data.url_imagen || "/placeholder.svg?height=40&width=40&query=channel-logo"}
              alt={data.name}
              width={40}
              height={40}
              className="object-contain"
            />
          </div>
          <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">{data.name}</CardTitle>
        </div>
        <ActionMenu
          onEdit={() => onEdit?.(data)}
          onDelete={() => onDelete?.(data)}
          onToggleStatus={() => onToggleStatus?.(data)}
          isActive={data.status}
        />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground">
            <div className="truncate">
              <strong>URL:</strong> {data.url}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Badge variant={data.status ? "default" : "secondary"} className="text-xs">
              {data.status ? "Activo" : "Inactivo"}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
