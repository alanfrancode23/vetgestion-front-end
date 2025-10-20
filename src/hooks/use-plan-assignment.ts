"use client"

import { useState } from "react"
import { UserService } from "@/lib/api/services/user.service"

export interface PlanAssignmentOperations {
  assignPlans: (
    userId: number,
    planIds: number[],
  ) => Promise<{
    assigned: number[]
    already_assigned: number[]
    not_found: number[]
    different_tenant: number[]
  }>
  removePlans: (
    userId: number,
    planIds: number[],
  ) => Promise<{
    unassigned: number[]
    not_assigned: number[]
    not_found: number[]
  }>
}

export function usePlanAssignment(): PlanAssignmentOperations & { loading: boolean; error: string | null } {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const assignPlans = async (userId: number, planIds: number[]) => {
    setLoading(true)
    setError(null)
    try {
      const result = await UserService.assignPlans(userId, planIds)
      
      // Retornar un formato consistente con lo esperado
      return {
        assigned: result.assigned || planIds,
        already_assigned: result.already_assigned || [],
        not_found: result.not_found || [],
        different_tenant: result.different_tenant || [],
      }
    } catch (err: any) {
      const message = err.message || "Error al asignar planes"
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const removePlans = async (userId: number, planIds: number[]) => {
    setLoading(true)
    setError(null)
    try {
      const result = await UserService.removePlans(userId, planIds)
      
      // Retornar un formato consistente con lo esperado
      return {
        unassigned: result.unassigned || planIds,
        not_assigned: result.not_assigned || [],
        not_found: result.not_found || [],
      }
    } catch (err: any) {
      const message = err.message || "Error al remover planes"
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    assignPlans,
    removePlans,
    loading,
    error,
  }
}
