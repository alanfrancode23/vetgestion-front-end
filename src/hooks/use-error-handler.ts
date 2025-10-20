"use client"

import { useCallback } from "react"
import { useToast } from "./use-toast"
import { useRouter } from "next/navigation"

export interface ApiError {
  message: string
  status?: number
  code?: string
  details?: any
}

export function useErrorHandler() {
  const { toast } = useToast()
  const router = useRouter()

  const handleError = useCallback(
    (error: ApiError | Error | any) => {
      let message = "Ha ocurrido un error inesperado"
      let title = "Error"
      
      if (error?.status === 401) {
        message = "Tu sesión ha expirado. Por favor, inicia sesión nuevamente."
        title = "Sesión expirada"
        router.push("/login")
      } else if (error?.status === 403) {
        message = "No tienes permisos para realizar esta acción"
        title = "Acceso denegado"
      } else if (error?.status === 404) {
        message = "El recurso solicitado no fue encontrado"
        title = "No encontrado"
      } else if (error?.status === 409) {
        message = error.message || "Existe un conflicto con los datos enviados"
        title = "Conflicto"
      } else if (error?.status === 400) {
        message = error.message || "Los datos enviados no son válidos"
        title = "Datos inválidos"
      } else if (error?.status >= 500) {
        message = "Error del servidor. Por favor, intenta más tarde."
        title = "Error del servidor"
      } else if (error?.message) {
        message = error.message
      }

      toast({
        title,
        description: message,
        variant: "destructive",
      })

      return { title, message }
    },
    [toast, router]
  )

  const handleSuccess = useCallback(
    (message: string, title = "Éxito") => {
      toast({
        title,
        description: message,
      })
    },
    [toast]
  )

  const handleWarning = useCallback(
    (message: string, title = "Advertencia") => {
      toast({
        title,
        description: message,
        variant: "destructive",
      })
    },
    [toast]
  )

  const handleInfo = useCallback(
    (message: string, title = "Información") => {
      toast({
        title,
        description: message,
      })
    },
    [toast]
  )

  return {
    handleError,
    handleSuccess,
    handleWarning,
    handleInfo,
  }
}