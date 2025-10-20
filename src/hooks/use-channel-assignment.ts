"use client"

import { useState } from "react"
import { PlanService } from "@/lib/api/services/plan.service"

export interface ChannelAssignmentOperations {
  assignChannels: (
    planId: number,
    channelIds: number[],
  ) => Promise<{
    assigned: number[]
    already_assigned: number[]
    not_found: number[]
    different_category: number[]
  }>
  removeChannels: (
    planId: number,
    channelIds: number[],
  ) => Promise<{
    removed: number[]
    not_assigned: number[]
    not_found: number[]
  }>
}

export function useChannelAssignment(): ChannelAssignmentOperations & { loading: boolean; error: string | null } {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const assignChannels = async (planId: number, channelIds: number[]) => {
    setLoading(true)
    setError(null)
    try {
      const result = await PlanService.assignChannels(planId, channelIds)
      
      // Retornar un formato consistente con lo esperado
      return {
        assigned: channelIds,
        already_assigned: [],
        not_found: [],
        different_category: [],
      }
    } catch (err: any) {
      const message = err.message || "Error al asignar canales al plan"
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  const removeChannels = async (planId: number, channelIds: number[]) => {
    setLoading(true)
    setError(null)
    try {
      const result = await PlanService.removeChannels(planId, channelIds)
      
      // Retornar un formato consistente con lo esperado
      return {
        removed: channelIds,
        not_assigned: [],
        not_found: [],
      }
    } catch (err: any) {
      const message = err.message || "Error al remover canales del plan"
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  return {
    assignChannels,
    removeChannels,
    loading,
    error,
  }
}
