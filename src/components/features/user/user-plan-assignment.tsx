"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useDataFetching } from "@/hooks/use-data-fetching"
import { useApiData } from "@/hooks/use-api-data"
import { UserService } from "@/lib/api/services/user.service"
import { BadgeDollarSign, Users, Tv, Plus, Minus } from "lucide-react"
import type { User, Plan } from "@/lib/types"

interface UserPlanAssignmentProps {
  user: User
  onAssignPlans: (planIds: number[]) => Promise<void>
  onRemovePlans: (planIds: number[]) => Promise<void>
  loading?: boolean
}

interface UserPlan extends Plan {
  assigned_at?: string
}

export default function UserPlanAssignment({
  user,
  onAssignPlans,
  onRemovePlans,
  loading = false,
}: UserPlanAssignmentProps) {
  const [selectedPlans, setSelectedPlans] = useState<number[]>([])
  const [selectedAssignedPlans, setSelectedAssignedPlans] = useState<number[]>([])

  // Obtener planes asignados al usuario desde la API
  const {
    data: userPlansData,
    loading: userPlansDataLoading,
    refresh: refreshUserPlansData,
  } = useDataFetching<{
    user: Pick<User, "id" | "username" | "status">
    plans: UserPlan[]
    total_plans: number
    total_channels: number
  }>({
    fetcher: async () => {
      try {
        const result = await UserService.getPlans(user.id!)
        return result
      } catch (error) {
        console.error("Error fetching user plans:", error)
        // Fallback to empty data if API fails
        return {
          user: {
            id: user.id!,
            username: user.username,
            status: user.status,
          },
          plans: [],
          total_plans: 0,
          total_channels: 0,
        }
      }
    },
  })

  // Obtener todos los planes disponibles desde la API
  const { data: allPlans, loading: allPlansLoading } = useApiData<Plan>("plans", { status: true })

  const assignedPlanIds = userPlansData?.plans.map((p) => p.id!) || []
  const availablePlans = allPlans?.filter((plan) => !assignedPlanIds.includes(plan.id!) && plan.status) || []

  const handlePlanToggle = (planId: number, checked: boolean) => {
    if (checked) {
      setSelectedPlans((prev) => [...prev, planId])
    } else {
      setSelectedPlans((prev) => prev.filter((id) => id !== planId))
    }
  }

  const handleAssignedPlanToggle = (planId: number, checked: boolean) => {
    if (checked) {
      setSelectedAssignedPlans((prev) => [...prev, planId])
    } else {
      setSelectedAssignedPlans((prev) => prev.filter((id) => id !== planId))
    }
  }

  const handleAssignPlans = async () => {
    if (selectedPlans.length === 0) return

    try {
      await onAssignPlans(selectedPlans)
      setSelectedPlans([])
      refreshUserPlansData()
    } catch (error) {
      console.error("Error asignando planes:", error)
    }
  }

  const handleRemovePlans = async () => {
    if (selectedAssignedPlans.length === 0) return

    try {
      await onRemovePlans(selectedAssignedPlans)
      setSelectedAssignedPlans([])
      refreshUserPlansData()
    } catch (error) {
      console.error("Error removiendo planes:", error)
    }
  }

  if (userPlansDataLoading || allPlansLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando planes del usuario...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Resumen del usuario */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Resumen de {user.username}</span>
          </CardTitle>
          <CardDescription>Planes asignados y acceso a canales</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userPlansData?.total_plans || 0}</div>
              <div className="text-sm text-muted-foreground">Planes Asignados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userPlansData?.total_channels || 0}</div>
              <div className="text-sm text-muted-foreground">Canales Disponibles</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Planes Asignados */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Planes Asignados ({userPlansData?.plans.length || 0})</span>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleRemovePlans}
                disabled={selectedAssignedPlans.length === 0 || loading}
              >
                <Minus className="h-4 w-4 mr-1" />
                Remover ({selectedAssignedPlans.length})
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              {userPlansData?.plans.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Tv className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay planes asignados</p>
                  <p className="text-sm">Selecciona planes disponibles para asignar</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userPlansData?.plans.map((plan) => (
                    <div key={plan.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50">
                      <Checkbox
                        checked={selectedAssignedPlans.includes(plan.id!)}
                        onCheckedChange={(checked) => handleAssignedPlanToggle(plan.id!, !!checked)}
                        disabled={loading}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{plan.name}</h4>
                          <Badge variant="default" className="text-xs">
                            Activo
                          </Badge>
                        </div>
                        {plan.description && <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>}
                        <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Tv className="h-3 w-3" />
                            <span>{plan.channels_count} canales</span>
                          </div>
                          {plan.assigned_at && <div>Asignado: {new Date(plan.assigned_at).toLocaleDateString()}</div>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Planes Disponibles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Planes Disponibles ({availablePlans.length})</span>
              <Button onClick={handleAssignPlans} disabled={selectedPlans.length === 0 || loading} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Asignar ({selectedPlans.length})
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              {availablePlans.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <BadgeDollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay planes disponibles</p>
                  <p className="text-sm">Todos los planes activos ya están asignados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {availablePlans.map((plan) => (
                    <div key={plan.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50">
                      <Checkbox
                        checked={selectedPlans.includes(plan.id!)}
                        onCheckedChange={(checked) => handlePlanToggle(plan.id!, !!checked)}
                        disabled={loading}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{plan.name}</h4>
                          <div className="flex items-center space-x-1">
                            <BadgeDollarSign className="h-3 w-3 text-muted-foreground" />
                          </div>
                        </div>
                        {plan.description && <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>}
                        <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Tv className="h-3 w-3" />
                            <span>{plan.channels_count} canales</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-3 w-3" />
                            <span>{plan.users_count} usuarios</span>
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
      </div>
    </div>
  )
}
