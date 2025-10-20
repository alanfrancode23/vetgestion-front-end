"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDataFetching } from "@/hooks/use-data-fetching"
import { useApiData } from "@/hooks/use-api-data"
import { PlanService } from "@/lib/api/services/plan.service"
import { Tv, Film, Monitor, Plus, Minus, Filter } from "lucide-react"
import type { Plan, Channel, Category, TipoContenido } from "@/lib/types"

interface PlanChannelAssignmentProps {
  plan: Plan
  onAssignChannels: (channelIds: number[]) => Promise<void>
  onRemoveChannels: (channelIds: number[]) => Promise<void>
  loading?: boolean
}

interface PlanChannel extends Channel {
  category_name?: string
  assigned_at?: string
}

export default function PlanChannelAssignment({
  plan,
  onAssignChannels,
  onRemoveChannels,
  loading = false,
}: PlanChannelAssignmentProps) {
  const [selectedChannels, setSelectedChannels] = useState<number[]>([])
  const [selectedAssignedChannels, setSelectedAssignedChannels] = useState<number[]>([])
  const [typeFilter, setTypeFilter] = useState<TipoContenido | "all">("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")

  // Obtener canales asignados al plan desde la API
  const {
    data: planChannels,
    loading: planChannelsLoading,
    refresh: refreshPlanChannels,
  } = useDataFetching<{
    plan: Pick<Plan, "id" | "name" | "status">
    channels: PlanChannel[]
    total_channels: number
    by_type: Record<TipoContenido, number>
  }>({
    fetcher: async () => {
      try {
        const planWithChannels = await PlanService.getChannels(plan.id!)
        
        // Agregar fecha de asignación simulada para UI
        const channelsWithDetails = (planWithChannels.channels || []).map((channel) => ({
          ...channel,
          assigned_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        }))

        // Contar por tipo
        const byType = channelsWithDetails.reduce(
          (acc, channel) => {
            acc[channel.tipo_contenido] = (acc[channel.tipo_contenido] || 0) + 1
            return acc
          },
          {} as Record<TipoContenido, number>,
        )

        return {
          plan: {
            id: plan.id!,
            name: plan.name,
            status: plan.status,
          },
          channels: channelsWithDetails,
          total_channels: channelsWithDetails.length,
          by_type: byType,
        }
      } catch (error) {
        console.error("Error fetching plan channels:", error)
        // Fallback to empty data if API fails
        return {
          plan: {
            id: plan.id!,
            name: plan.name,
            status: plan.status,
          },
          channels: [],
          total_channels: 0,
          by_type: {} as Record<TipoContenido, number>,
        }
      }
    },
  })

  // Obtener todos los canales disponibles desde la API
  const { data: allChannels, loading: allChannelsLoading } = useApiData<Channel>("channels", { status: true })

  // Obtener categorías para el filtro desde la API
  const { data: categories, loading: categoriesLoading } = useApiData<Category>("categories", { status: true })

  const assignedChannelIds = planChannels?.channels.map((c) => c.id!) || []

  // Filtrar canales disponibles
  let availableChannels = allChannels?.filter((channel) => !assignedChannelIds.includes(channel.id!)) || []

  // Aplicar filtros
  if (typeFilter !== "all") {
    availableChannels = availableChannels.filter((channel) => channel.tipo_contenido === typeFilter)
  }

  if (categoryFilter !== "all") {
    availableChannels = availableChannels.filter((channel) => channel.category_id?.toString() === categoryFilter)
  }

  // Agregar información de categoría a canales disponibles
  const availableChannelsWithCategory = availableChannels.map((channel) => {
    const category = categories?.find((cat) => cat.id === channel.category_id)
    return {
      ...channel,
      category_name: category?.name || "Sin categoría",
    }
  })

  const handleChannelToggle = (channelId: number, checked: boolean) => {
    if (checked) {
      setSelectedChannels((prev) => [...prev, channelId])
    } else {
      setSelectedChannels((prev) => prev.filter((id) => id !== channelId))
    }
  }

  const handleAssignedChannelToggle = (channelId: number, checked: boolean) => {
    if (checked) {
      setSelectedAssignedChannels((prev) => [...prev, channelId])
    } else {
      setSelectedAssignedChannels((prev) => prev.filter((id) => id !== channelId))
    }
  }

  const handleAssignChannels = async () => {
    if (selectedChannels.length === 0) return

    try {
      await onAssignChannels(selectedChannels)
      setSelectedChannels([])
      refreshPlanChannels()
    } catch (error) {
      console.error("Error asignando canales:", error)
    }
  }

  const handleRemoveChannels = async () => {
    if (selectedAssignedChannels.length === 0) return

    try {
      await onRemoveChannels(selectedAssignedChannels)
      setSelectedAssignedChannels([])
      refreshPlanChannels()
    } catch (error) {
      console.error("Error removiendo canales:", error)
    }
  }

  const getTypeIcon = (type: TipoContenido) => {
    switch (type) {
      case "TV":
        return <Tv className="h-3 w-3" />
      case "Pelicula":
        return <Film className="h-3 w-3" />
      case "Serie":
        return <Monitor className="h-3 w-3" />
      default:
        return <Tv className="h-3 w-3" />
    }
  }

  const getTypeColor = (type: TipoContenido) => {
    switch (type) {
      case "TV":
        return "bg-blue-100 text-blue-800"
      case "Pelicula":
        return "bg-green-100 text-green-800"
      case "Serie":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (planChannelsLoading || allChannelsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando canales del plan...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Resumen del plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Tv className="h-5 w-5" />
            <span>Canales de {plan.name}</span>
          </CardTitle>
          <CardDescription>Gestión de contenido multimedia del plan</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{planChannels?.total_channels || 0}</div>
              <div className="text-sm text-muted-foreground">Total Canales</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{planChannels?.by_type.TV || 0}</div>
              <div className="text-sm text-muted-foreground">TV</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{planChannels?.by_type.Pelicula || 0}</div>
              <div className="text-sm text-muted-foreground">Películas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{planChannels?.by_type.Serie || 0}</div>
              <div className="text-sm text-muted-foreground">Series</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Canales Asignados */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Canales Asignados ({planChannels?.channels.length || 0})</span>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleRemoveChannels}
                disabled={selectedAssignedChannels.length === 0 || loading}
              >
                <Minus className="h-4 w-4 mr-1" />
                Remover ({selectedAssignedChannels.length})
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              {planChannels?.channels.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Tv className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay canales asignados</p>
                  <p className="text-sm">Selecciona canales disponibles para asignar</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {planChannels?.channels.map((channel) => (
                    <div
                      key={channel.id}
                      className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50"
                    >
                      <Checkbox
                        checked={selectedAssignedChannels.includes(channel.id!)}
                        onCheckedChange={(checked) => handleAssignedChannelToggle(channel.id!, !!checked)}
                        disabled={loading}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{channel.name}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge className={`text-xs ${getTypeColor(channel.tipo_contenido)}`}>
                              <span className="flex items-center space-x-1">
                                {getTypeIcon(channel.tipo_contenido)}
                                <span>{channel.tipo_contenido}</span>
                              </span>
                            </Badge>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          <div>Categoría: {channel.category_name}</div>
                          <div className="flex items-center space-x-4 mt-1 text-xs">
                            {channel.assigned_at && (
                              <div>Asignado: {new Date(channel.assigned_at).toLocaleDateString()}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Canales Disponibles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Canales Disponibles ({availableChannelsWithCategory.length})</span>
              <Button onClick={handleAssignChannels} disabled={selectedChannels.length === 0 || loading} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Asignar ({selectedChannels.length})
              </Button>
            </CardTitle>
            <CardDescription>
              <div className="flex items-center space-x-2 mt-2">
                <Filter className="h-4 w-4" />
                <span>Filtros:</span>
              </div>
              <div className="flex space-x-2 mt-2">
                <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as TipoContenido | "all")}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="TV">TV</SelectItem>
                    <SelectItem value="Pelicula">Películas</SelectItem>
                    <SelectItem value="Serie">Series</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {categories?.map((category) => (
                      <SelectItem key={category.id} value={category.id!.toString()}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              {availableChannelsWithCategory.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Tv className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay canales disponibles</p>
                  <p className="text-sm">Ajusta los filtros o todos los canales ya están asignados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {availableChannelsWithCategory.map((channel) => (
                    <div
                      key={channel.id}
                      className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50"
                    >
                      <Checkbox
                        checked={selectedChannels.includes(channel.id!)}
                        onCheckedChange={(checked) => handleChannelToggle(channel.id!, !!checked)}
                        disabled={loading}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{channel.name}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge className={`text-xs ${getTypeColor(channel.tipo_contenido)}`}>
                              <span className="flex items-center space-x-1">
                                {getTypeIcon(channel.tipo_contenido)}
                                <span>{channel.tipo_contenido}</span>
                              </span>
                            </Badge>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          <div>Categoría: {channel.category_name}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
