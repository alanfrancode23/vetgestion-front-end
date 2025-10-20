"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ActionMenu } from "@/components/ui/action-menu"
import { FolderTree, Tv } from "lucide-react"
import type { CardProps, Category } from "@/lib/types"

interface CategoryCardProps extends CardProps<Category> {
  onEdit?: (category: Category) => void
  onDelete?: (category: Category) => void
  onToggleStatus?: (category: Category) => void
}

export default function CategoryCard({ data, onClick, onEdit, onDelete, onToggleStatus }: CategoryCardProps) {
  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-radix-dropdown-menu-trigger]")) {
      return
    }
    onClick?.()
  }

  const getTypeColor = (tipo: string) => {
    switch (tipo) {
      case "TV":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case "Pelicula":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
      case "Serie":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  return (
    <Card
      onClick={handleCardClick}
      className="hover:shadow-md transition-all duration-200 cursor-pointer hover:border-primary/20 group"
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-md bg-primary/10">
            <FolderTree className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">{data.name}</CardTitle>
        </div>
        <ActionMenu
          onEdit={() => onEdit?.(data)}
          onDelete={() => onDelete?.(data)}
          onToggleStatus={() => onToggleStatus?.(data)}
          isActive={data.status}
          canDelete={!data.channels_count || data.channels_count === 0}
        />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge className={getTypeColor(data.tipo_contenido)}>{data.tipo_contenido}</Badge>
            <Badge variant={data.status ? "default" : "secondary"} className="text-xs">
              {data.status ? "Activa" : "Inactiva"}
            </Badge>
          </div>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Tv className="h-3 w-3" />
            <span>{data.channels_count || 0} canales</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
