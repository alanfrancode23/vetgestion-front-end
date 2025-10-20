"use client"

import { useState } from "react"
import { UserService } from "@/lib/api/services/user.service"

export interface ServerAssignmentOperations {
  assignServers: (
    userId: number,
    serverIds: number[],
  ) => Promise<{
    assigned: number[]
    already_assigned: number[]
    not_found: number[]
    different_tenant: number[]
  }>
  removeServers: (
    userId: number,
    serverIds: number[],
  ) => Promise<{
    unassigned: number[]
    not_assigned: number[]
    not_found: number[]
  }>
}

export function useServerAssignment(): ServerAssignmentOperations & { loading: boolean; error: string | null } {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const assignServers = async (userId: number, serverIds: number[]) => {
    setLoading(true)
    setError(null)
    try {
      // Use the real API endpoint
      const response = await UserService.assignServers(userId, serverIds)
      return response
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al asignar servidores"
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const removeServers = async (userId: number, serverIds: number[]) => {
    setLoading(true)
    setError(null)
    try {
      // Use the real API endpoint
      const response = await UserService.unassignServers(userId, serverIds)
      return response
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error al remover servidores"
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    assignServers,
    removeServers,
    loading,
    error,
  }
}
