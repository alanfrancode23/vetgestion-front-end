"use client"

import { useState, useEffect, useCallback } from "react"
import {
  TenantService,
  ServerService,
  UserService,
  CategoryService,
  ChannelService,
  PlanService,
} from "@/lib/api/services"
import type { 
  Tenant, 
  Server, 
  User, 
  Category, 
  Channel, 
  Plan 
} from "@/lib/types"

export type DataType = 'tenants' | 'servers' | 'users' | 'categories' | 'channels' | 'plans'

interface DataFilters {
  status?: boolean
  search?: string
  tenant_id?: number
  server_id?: number
  category_id?: number
  withCounts?: boolean
  withServers?: boolean
  page?: number
  limit?: number
}

export function useApiData<T>(
  dataType: DataType,
  filters?: DataFilters,
  autoFetch = true
) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState<number | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    
    try {
      let result: any
      
      switch (dataType) {
        case 'tenants':
          result = await TenantService.getAll(filters)
          break
        case 'servers':
          result = await ServerService.getAll(filters)
          break
        case 'users':
          result = await UserService.getAll(filters)
          break
        case 'categories':
          result = await CategoryService.getAll(filters)
          break
        case 'channels':
          const channelResult = await ChannelService.getAll(filters)
          result = channelResult.data
          setTotalCount(channelResult.total)
          break
        case 'plans':
          const planResult = await PlanService.getAll(filters)
          result = planResult.data
          setTotalCount(planResult.total)
          break
        default:
          throw new Error(`Unknown data type: ${dataType}`)
      }
      
      setData(result || [])
    } catch (error: any) {
      setError(error.message || 'Error al cargar los datos')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [dataType, JSON.stringify(filters)])

  useEffect(() => {
    if (autoFetch) {
      fetchData()
    }
  }, [fetchData, autoFetch])

  const refresh = useCallback(() => {
    return fetchData()
  }, [fetchData])

  return {
    data,
    loading,
    error,
    totalCount,
    refresh,
    setData,
  }
}

export function useApiItem<T>(
  dataType: DataType,
  id: number | null,
  options?: { withCounts?: boolean; withServers?: boolean }
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchItem = useCallback(async () => {
    if (!id) {
      setData(null)
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      let result: any
      
      switch (dataType) {
        case 'tenants':
          result = await TenantService.getById(id, options?.withCounts)
          break
        case 'servers':
          result = await ServerService.getById(id, options?.withCounts)
          break
        case 'users':
          result = await UserService.getById(id, options?.withServers)
          break
        case 'categories':
          result = await CategoryService.getById(id)
          break
        case 'channels':
          result = await ChannelService.getById(id)
          break
        case 'plans':
          result = await PlanService.getById(id)
          break
        default:
          throw new Error(`Unknown data type: ${dataType}`)
      }
      
      setData(result)
    } catch (error: any) {
      setError(error.message || 'Error al cargar el registro')
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [dataType, id, JSON.stringify(options)])

  useEffect(() => {
    fetchItem()
  }, [fetchItem])

  return {
    data,
    loading,
    error,
    refresh: fetchItem,
  }
}