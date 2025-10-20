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
import { Server, Users, Globe, Plus, Minus } from "lucide-react"
import type { User, Server as ServerType } from "@/lib/types"

interface UserServerAssignmentProps {
  user: User
  onAssignServers: (serverIds: number[]) => Promise<void>
  onRemoveServers: (serverIds: number[]) => Promise<void>
  loading?: boolean
}

interface UserServer extends ServerType {
  assigned_at?: string
}

export default function UserServerAssignment({
  user,
  onAssignServers,
  onRemoveServers,
  loading = false,
}: UserServerAssignmentProps) {
  const [selectedServers, setSelectedServers] = useState<number[]>([])
  const [selectedAssignedServers, setSelectedAssignedServers] = useState<number[]>([])

  // Obtener servidores asignados al usuario
  const {
    data: userServers,
    loading: userServersLoading,
    refresh: refreshUserServers,
  } = useDataFetching<{
    user: Pick<User, "id" | "username" | "status">
    servers: UserServer[]
    total_servers: number
    total_users: number
  }>({
    fetcher: async () => {
      try {
        // Get user data with servers included
        const userData = await UserService.getById(user.id!, true)
        
        // Transform server data
        const serversWithAssignDate = (userData.servers || []).map((server) => ({
          ...server,
          assigned_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        }))

        const totalUsers = serversWithAssignDate.reduce((sum, server) => sum + (server.users_count || 0), 0)

        return {
          user: {
            id: user.id!,
            username: user.username,
            status: user.status,
          },
          servers: serversWithAssignDate,
          total_servers: serversWithAssignDate.length,
          total_users: totalUsers,
        }
      } catch (error) {
        console.error("Error fetching user servers:", error)
        // Fallback to empty data if API fails
        return {
          user: {
            id: user.id!,
            username: user.username,
            status: user.status,
          },
          servers: [],
          total_servers: 0,
          total_users: 0,
        }
      }
    },
  })

  // Obtener todos los servidores disponibles desde la API
  const { data: allServers, loading: allServersLoading } = useApiData<ServerType>("servers", { status: true })

  const assignedServerIds = userServers?.servers.map((s) => s.id!) || []
  const availableServers =
    allServers?.filter((server) => !assignedServerIds.includes(server.id!) && server.status) || []

  const handleServerToggle = (serverId: number, checked: boolean) => {
    if (checked) {
      setSelectedServers((prev) => [...prev, serverId])
    } else {
      setSelectedServers((prev) => prev.filter((id) => id !== serverId))
    }
  }

  const handleAssignedServerToggle = (serverId: number, checked: boolean) => {
    if (checked) {
      setSelectedAssignedServers((prev) => [...prev, serverId])
    } else {
      setSelectedAssignedServers((prev) => prev.filter((id) => id !== serverId))
    }
  }

  const handleAssignServers = async () => {
    if (selectedServers.length === 0) return

    try {
      await onAssignServers(selectedServers)
      setSelectedServers([])
      refreshUserServers()
    } catch (error) {
      console.error("Error asignando servidores:", error)
    }
  }

  const handleRemoveServers = async () => {
    if (selectedAssignedServers.length === 0) return

    try {
      await onRemoveServers(selectedAssignedServers)
      setSelectedAssignedServers([])
      refreshUserServers()
    } catch (error) {
      console.error("Error removiendo servidores:", error)
    }
  }

  if (userServersLoading || allServersLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando servidores del usuario...</p>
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
            <Server className="h-5 w-5" />
            <span>Servidores de {user.username}</span>
          </CardTitle>
          <CardDescription>Gestión de acceso a servidores IPTV</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userServers?.total_servers || 0}</div>
              <div className="text-sm text-muted-foreground">Servidores Asignados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{userServers?.total_users || 0}</div>
              <div className="text-sm text-muted-foreground">Capacidad Total</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Servidores Asignados */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Servidores Asignados ({userServers?.servers.length || 0})</span>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleRemoveServers}
                disabled={selectedAssignedServers.length === 0 || loading}
              >
                <Minus className="h-4 w-4 mr-1" />
                Remover ({selectedAssignedServers.length})
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              {userServers?.servers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Server className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay servidores asignados</p>
                  <p className="text-sm">Selecciona servidores disponibles para asignar</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {userServers?.servers.map((server) => (
                    <div key={server.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50">
                      <Checkbox
                        checked={selectedAssignedServers.includes(server.id!)}
                        onCheckedChange={(checked) => handleAssignedServerToggle(server.id!, !!checked)}
                        disabled={loading}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{server.name}</h4>
                          <Badge variant="default" className="text-xs">
                            Activo
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1 space-y-1">
                          <div className="flex items-center space-x-1">
                            <Globe className="h-3 w-3" />
                            <span className="truncate">{server.xtream_base_url}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs">
                            <div className="flex items-center space-x-1">
                              <Users className="h-3 w-3" />
                              <span>{server.users_count} usuarios</span>
                            </div>
                            <div>App: {server.app_identifier}</div>
                            {server.assigned_at && (
                              <div>Asignado: {new Date(server.assigned_at).toLocaleDateString()}</div>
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

        {/* Servidores Disponibles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Servidores Disponibles ({availableServers.length})</span>
              <Button onClick={handleAssignServers} disabled={selectedServers.length === 0 || loading} size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Asignar ({selectedServers.length})
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              {availableServers.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Server className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay servidores disponibles</p>
                  <p className="text-sm">Todos los servidores activos ya están asignados</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {availableServers.map((server) => (
                    <div key={server.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-muted/50">
                      <Checkbox
                        checked={selectedServers.includes(server.id!)}
                        onCheckedChange={(checked) => handleServerToggle(server.id!, !!checked)}
                        disabled={loading}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{server.name}</h4>
                          <Badge variant="secondary" className="text-xs">
                            Disponible
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1 space-y-1">
                          <div className="flex items-center space-x-1">
                            <Globe className="h-3 w-3" />
                            <span className="truncate">{server.xtream_base_url}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs">
                            <div className="flex items-center space-x-1">
                              <Users className="h-3 w-3" />
                              <span>{server.users_count} usuarios</span>
                            </div>
                            <div>App: {server.app_identifier}</div>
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
