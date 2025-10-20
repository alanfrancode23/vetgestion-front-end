"use client"

import { useState, useCallback } from "react"
import { useToast } from "./use-toast"
import {
  TenantService,
  ServerService,
  UserService,
  CategoryService,
  ChannelService,
  PlanService,
} from "@/lib/api/services"
import type { UserCreateData } from "@/lib/api/services"

export type EntityType = 'tenant' | 'server' | 'user' | 'category' | 'channel' | 'plan'

interface ApiCrudOperations<T> {
  create: (data: any) => Promise<T>
  update: (id: number, data: Partial<T>) => Promise<T>
  delete: (id: number) => Promise<void>
  toggleStatus?: (id: number) => Promise<T>
}

function getService<T>(entityType: EntityType): ApiCrudOperations<T> {
  switch (entityType) {
    case 'tenant':
      return TenantService as any
    case 'server':
      return ServerService as any
    case 'user':
      return UserService as any
    case 'category':
      return CategoryService as any
    case 'channel':
      return ChannelService as any
    case 'plan':
      return PlanService as any
    default:
      throw new Error(`Unknown entity type: ${entityType}`)
  }
}

export function useApiCrud<T extends { id?: number; status?: boolean }>(
  entityType: EntityType
) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()
  const service = getService<T>(entityType)

  const handleError = (error: any, operation: string) => {
    console.error(`Error en ${operation}:`, error)
    
    // Extraer mensaje de error de diferentes formatos posibles
    let message = `Error al ${operation}`
    
    // Verificar si el error está vacío
    if (!error || (typeof error === 'object' && Object.keys(error).length === 0)) {
      message = `Error al ${operation}. Por favor, verifica tu conexión con el servidor.`
    } else if (error?.message) {
      message = error.message
    } else if (error?.response?.data?.message) {
      message = error.response.data.message
    } else if (error?.details?.message) {
      message = error.details.message
    } else if (typeof error === 'string') {
      message = error
    } else if (error?.details) {
      // Si hay detalles, intentar extraer el mensaje de ahí
      if (typeof error.details === 'string') {
        message = error.details
      } else if (error.details.error) {
        message = error.details.error
      }
    }
    
    // Si el error es por un 404, dar un mensaje más específico
    if (error?.status === 404) {
      message = `No se encontró el recurso para ${operation}`
    } else if (error?.status === 500) {
      message = `Error del servidor al ${operation}`
    } else if (error?.status === 403) {
      message = `No tienes permisos para ${operation}`
    }
    
    setError(message)
    toast({
      title: "Error",
      description: message,
      variant: "destructive",
    })
    
    // Retornar el error con el mensaje procesado
    return Promise.reject({ ...error, message })
  }

  const create = useCallback(
    async (data: Omit<T, "id" | "created_at" | "updated_at">): Promise<T> => {
      setLoading(true)
      setError(null)
      try {
        const result = await service.create(data)
        toast({
          title: "Éxito",
          description: "Registro creado correctamente",
        })
        return result as T
      } catch (error) {
        throw await handleError(error, "crear el registro")
      } finally {
        setLoading(false)
      }
    },
    [service, toast]
  )

  const update = useCallback(
    async (id: number, data: Partial<T>): Promise<T> => {
      setLoading(true)
      setError(null)
      try {
        const result = await service.update(id, data)
        toast({
          title: "Éxito",
          description: "Registro actualizado correctamente",
        })
        return result as T
      } catch (error) {
        throw await handleError(error, "actualizar el registro")
      } finally {
        setLoading(false)
      }
    },
    [service, toast]
  )

  const deleteItem = useCallback(
    async (id: number): Promise<void> => {
      setLoading(true)
      setError(null)
      try {
        await service.delete(id)
        toast({
          title: "Éxito",
          description: "Registro eliminado correctamente",
        })
      } catch (error) {
        await handleError(error, "eliminar el registro")
      } finally {
        setLoading(false)
      }
    },
    [service, toast]
  )

  const toggleStatus = useCallback(
    async (id: number): Promise<T | null> => {
      if (!service.toggleStatus) {
        console.warn(`Toggle status not supported for ${entityType}`)
        return null
      }
      
      setLoading(true)
      setError(null)
      try {
        const result = await service.toggleStatus(id)
        toast({
          title: "Éxito",
          description: "Estado actualizado correctamente",
        })
        return result as T
      } catch (error) {
        throw await handleError(error, "cambiar el estado")
      } finally {
        setLoading(false)
      }
    },
    [service, entityType, toast]
  )

  return {
    create,
    update,
    delete: deleteItem,
    toggleStatus,
    loading,
    error,
  }
}