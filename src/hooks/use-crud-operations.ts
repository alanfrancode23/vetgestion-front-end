"use client"

import { useState } from "react"

export interface CrudOperations<T> {
  create: (data: Omit<T, "id" | "created_at" | "updated_at">) => Promise<T>
  update: (id: number, data: Partial<T>) => Promise<T>
  delete: (id: number) => Promise<void>
  toggleStatus: (id: number) => Promise<T>
}

export function useCrudOperations<T extends { id?: number; status: boolean }>(
  entityName: string,
): CrudOperations<T> & { loading: boolean; error: string | null } {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const create = async (data: Omit<T, "id" | "created_at" | "updated_at">): Promise<T> => {
    setLoading(true)
    setError(null)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const newItem = {
        ...data,
        id: Math.floor(Math.random() * 1000),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as T
      return newItem
    } catch (err) {
      const message = `Error al crear ${entityName}`
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const update = async (id: number, data: Partial<T>): Promise<T> => {
    setLoading(true)
    setError(null)
    try {
      await new Promise((resolve) => setTimeout(resolve, 800))
      const updatedItem = {
        ...data,
        id,
        updated_at: new Date().toISOString(),
      } as T
      return updatedItem
    } catch (err) {
      const message = `Error al actualizar ${entityName}`
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const deleteItem = async (id: number): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      await new Promise((resolve) => setTimeout(resolve, 600))
      // Simulación exitosa
    } catch (err) {
      const message = `Error al eliminar ${entityName}`
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const toggleStatus = async (id: number): Promise<T> => {
    setLoading(true)
    setError(null)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      const updatedItem = {
        id,
        status: !true, // Simular toggle
        updated_at: new Date().toISOString(),
      } as T
      return updatedItem
    } catch (err) {
      const message = `Error al cambiar estado de ${entityName}`
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    create,
    update,
    delete: deleteItem,
    toggleStatus,
    loading,
    error,
  }
}
