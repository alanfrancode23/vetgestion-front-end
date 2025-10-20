"use client"
import { MoreHorizontal, Edit, Trash2, Power, PowerOff, Eye, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ActionMenuProps {
  onEdit?: () => void
  onView?: () => void
  onDelete?: () => void
  onToggleStatus?: () => void
  onManage?: () => void
  isActive?: boolean
  canDelete?: boolean
  canEdit?: boolean
  canView?: boolean
  canToggleStatus?: boolean
  canManage?: boolean
  viewLabel?: string
  manageLabel?: string
}

export function ActionMenu({
  onEdit,
  onView,
  onDelete,
  onToggleStatus,
  onManage,
  isActive = true,
  canDelete = true,
  canEdit = true,
  canView = false,
  canToggleStatus = true,
  canManage = false,
  viewLabel = "Ver detalles",
  manageLabel = "Gestionar",
}: ActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Abrir menú</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {canView && onView && (
          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onView(); }}>
            <Eye className="mr-2 h-4 w-4" />
            {viewLabel}
          </DropdownMenuItem>
        )}

        {canManage && onManage && (
          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onManage(); }}>
            <Settings className="mr-2 h-4 w-4" />
            {manageLabel}
          </DropdownMenuItem>
        )}

        {canEdit && onEdit && (
          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit(); }}>
            <Edit className="mr-2 h-4 w-4" />
            Editar
          </DropdownMenuItem>
        )}

        {canToggleStatus && onToggleStatus && (
          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onToggleStatus(); }}>
            {isActive ? (
              <>
                <PowerOff className="mr-2 h-4 w-4" />
                Desactivar
              </>
            ) : (
              <>
                <Power className="mr-2 h-4 w-4" />
                Activar
              </>
            )}
          </DropdownMenuItem>
        )}

        {(canEdit || canToggleStatus || canView || canManage) && canDelete && <DropdownMenuSeparator />}

        {canDelete && onDelete && (
          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(); }} className="text-red-600 dark:text-red-400">
            <Trash2 className="mr-2 h-4 w-4" />
            Eliminar
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
