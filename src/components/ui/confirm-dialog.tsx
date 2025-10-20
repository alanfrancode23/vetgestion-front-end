"use client"
import { AlertTriangle, Trash2, Power, PowerOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { cn } from "@/lib/utils"

export type ConfirmationType = "delete" | "deactivate" | "activate" | "danger"

interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  type?: ConfirmationType
  loading?: boolean
  itemName?: string
}

const typeConfig = {
  delete: {
    icon: Trash2,
    iconColor: "text-red-500",
    confirmVariant: "destructive" as const,
    defaultConfirmText: "Eliminar",
  },
  deactivate: {
    icon: PowerOff,
    iconColor: "text-orange-500",
    confirmVariant: "destructive" as const,
    defaultConfirmText: "Desactivar",
  },
  activate: {
    icon: Power,
    iconColor: "text-green-500",
    confirmVariant: "default" as const,
    defaultConfirmText: "Activar",
  },
  danger: {
    icon: AlertTriangle,
    iconColor: "text-red-500",
    confirmVariant: "destructive" as const,
    defaultConfirmText: "Confirmar",
  },
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  cancelText = "Cancelar",
  type = "danger",
  loading = false,
  itemName,
}: ConfirmDialogProps) {
  const config = typeConfig[type]
  const Icon = config.icon

  const handleConfirm = () => {
    onConfirm()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div
            className={cn(
              "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
              type === "delete" || type === "danger"
                ? "bg-red-100 dark:bg-red-900/20"
                : type === "deactivate"
                  ? "bg-orange-100 dark:bg-orange-900/20"
                  : "bg-green-100 dark:bg-green-900/20",
            )}
          >
            <Icon className={cn("w-5 h-5", config.iconColor)} />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">
              {description}
              {itemName && (
                <>
                  {" "}
                  <span className="font-medium text-foreground">"{itemName}"</span>
                </>
              )}
            </p>
          </div>
        </div>

        {type === "delete" && confirmText && (
          <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-md p-3">
            <p className="text-sm text-red-800 dark:text-red-200">
              <strong>Advertencia:</strong> Esta acción no se puede deshacer. Todos los datos relacionados también serán
              eliminados.
            </p>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            variant="outline" 
            onClick={onClose} 
            disabled={loading} 
            className={confirmText ? "flex-1" : "w-full"} 
          >
            {cancelText}
          </Button>
          {confirmText && (
            <Button variant={config.confirmVariant} onClick={handleConfirm} disabled={loading} className="flex-1">
              {loading ? "Procesando..." : confirmText}
            </Button>
          )}
        </div>
      </div>
    </Modal>
  )
}
