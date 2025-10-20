"use client"

import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useFormValidation } from "@/hooks/use-form-validation"
import { useApiData } from "@/hooks/use-api-data"
import { useAuth } from "@/hooks/use-auth"
import type { FormProps, User, Server } from "@/lib/types"
// NUEVO: para hidratar server_ids cuando solo viene servers[]
import { useEffect } from "react" // NUEVO

// Schema basado en POST /users de la documentación [^1]
const userSchema = z.object({
  username: z.string().min(3, "Mínimo 3 caracteres").max(50, "Máximo 50 caracteres"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
  server_ids: z.array(z.number()).min(1, "Debe seleccionar al menos un servidor"),
  status: z.boolean(),
})

// NUEVO: esquema para EDICIÓN (password opcional y SIN validar server_ids)
const userEditSchema = z.object({
  username: z.string().min(3, "Mínimo 3 caracteres").max(50, "Máximo 50 caracteres"),
  // En edición: password vacía = no cambia
  password: z.string().min(6, "Mínimo 6 caracteres").optional().or(z.literal("")),
  status: z.boolean(),
})

type UserFormValues = z.infer<typeof userSchema>

export default function UserForm({ initialData, onSubmit, onCancel, loading = false }: FormProps<User>) {
  const { tenant } = useAuth()

  // NUEVO: flag para saber si estamos editando
  const isEditing = !!initialData?.id

  // CAMBIO: usar el schema según el modo (crear vs editar)
  const form = useFormValidation(isEditing ? userEditSchema : userSchema, {
    username: initialData?.username ?? "",
    password: "", // NUEVO: en edición dejamos password "" para que sea opcional
    server_ids: initialData?.server_ids ?? [],
    status: initialData?.status ?? true,
  })

  // Obtener lista de servidores reales desde la API
  const { data: servers, loading: loadingServers } = useApiData<Server>(
    "servers",
    { status: true, tenant_id: tenant?.id }
  )

  // NUEVO: IDs ya asignados en edición (server_ids o fallback a servers[])
  const assignedFromInitial =
    isEditing
      ? (initialData?.server_ids
          ?? (Array.isArray((initialData as any)?.servers)
                ? (initialData as any).servers.map((s: any) => s.id).filter(Boolean)
                : []))
      : []

  // NUEVO: si editas y no viene server_ids pero sí servers[], sincronizamos el form
  useEffect(() => {
    if (
      isEditing &&
      (!initialData?.server_ids || initialData.server_ids.length === 0) &&
      Array.isArray((initialData as any)?.servers)
    ) {
      form.setValue("server_ids", assignedFromInitial, { shouldDirty: false, shouldValidate: false })
    }
  }, [isEditing, initialData, form, assignedFromInitial]) // NUEVO

  const handleServerToggle = (serverId: number, checked: boolean) => {
    // NUEVO: en EDICIÓN no permitimos modificar desde este modal
    if (isEditing) return

    const currentIds = form.watch("server_ids")
    if (checked) {
      // CAMBIO: revalida y marca dirty al agregar server_id
      form.setValue("server_ids", [...currentIds, serverId], { shouldDirty: true, shouldValidate: true })
    } else {
      // CAMBIO: revalida y marca dirty al quitar server_id
      form.setValue(
        "server_ids",
        currentIds.filter((id) => id !== serverId),
        { shouldDirty: true, shouldValidate: true }
      )
    }
  }

  // CAMBIO: construir payload “a prueba de balas”
  const handleSubmit = form.handleSubmit((values) => {
    // Siempre incluir tenant del contexto
    const base = { tenant_id: tenant?.id || 0 }

    if (isEditing) {
      // NUEVO: en edición NO enviamos server_ids
      const payload: any = {
        ...base,
        username: values.username?.trim(),
        status: values.status,
      }
      // NUEVO: PATCH no acepta tenant_id (lo removemos explícitamente)
      if ("tenant_id" in payload) delete payload.tenant_id
      // NUEVO: defensivo (no lo agregamos arriba, pero por si acaso)
      if ("server_ids" in payload) delete payload.server_ids

      // password solo si el usuario la escribió (>=6)
      if (values.password && String(values.password).length >= 6) {
        payload.password = values.password
      }
      onSubmit(payload as User)
    } else {
      // Crear usuario (comportamiento original)
      onSubmit({
        ...values,
        ...base, // Usa el tenant_id del contexto
      } as User)
    }
  })

  // NUEVO: fuente para mostrar asignados en edición
  const currentServerIds = isEditing ? assignedFromInitial : form.watch("server_ids") // NUEVO

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="username">Nombre de Usuario</Label>
        <Input id="username" placeholder="usuario_premium_001" {...form.register("username")} disabled={loading} />
        {form.formState.errors.username && (
          <p className="text-sm text-destructive">{form.formState.errors.username.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">
          Contraseña {isEditing && <span className="text-xs text-muted-foreground">(deja en blanco para no cambiar)</span>}
        </Label>
        <Input id="password" type="password" placeholder="••••••••" {...form.register("password")} disabled={loading} />
        {form.formState.errors.password && (
          <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label>Servidores Asignados</Label>

        {/* CAMBIO: en EDICIÓN mostramos SOLO NOMBRES (sin checkboxes); en CREACIÓN se mantiene tu UI original */}
        {isEditing ? (
          <div className="space-y-2 border rounded-md p-3 max-h-32 overflow-y-auto opacity-90"> {/* NUEVO */}
            {loadingServers ? (
              <p className="text-sm text-muted-foreground">Cargando servidores...</p>
            ) : (servers || []).filter(s => currentServerIds.includes(s.id!)).length === 0 ? (
              <p className="text-sm text-muted-foreground">Sin servidores asignados</p>
            ) : (
              <div className="flex flex-wrap gap-2"> {/* NUEVO: “chips” simples sin agregar librerías */}
                {(servers || [])
                  .filter(s => currentServerIds.includes(s.id!))
                  .map((s) => (
                    <span
                      key={s.id}
                      className="inline-flex items-center rounded-md border px-2 py-1 text-xs leading-none"
                    >
                      {s.name}
                    </span>
                  ))
                }
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              {/* NUEVO: aclaración UX */}
              Para cambiar los servidores usa <strong>Gestionar servidores</strong>.
            </p>
          </div>
        ) : (
          // ========== MODO CREACIÓN (interactivo como siempre) ==========
          <div className="space-y-2 border rounded-md p-3 max-h-32 overflow-y-auto">
            {loadingServers ? (
              <p className="text-sm text-muted-foreground">Cargando servidores...</p>
            ) : servers?.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay servidores disponibles</p>
            ) : (
              servers?.map((server) => (
                <div key={server.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`server-${server.id}`}
                    checked={form.watch("server_ids").includes(server.id!)}
                    onCheckedChange={(checked) => handleServerToggle(server.id!, !!checked)}
                    disabled={loading || !server.status}
                  />
                  <Label htmlFor={`server-${server.id}`} className="text-sm">
                    {server.name} {!server.status && "(Inactivo)"}
                  </Label>
                </div>
              ))
            )}
          </div>
        )}

        {/* CAMBIO: el error de server_ids solo aplica al crear; en edición ya no es requerido */}
        {!isEditing && form.formState.errors.server_ids && (
          <p className="text-sm text-destructive">{form.formState.errors.server_ids.message}</p>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="status"
          checked={form.watch("status")}
          onCheckedChange={(checked) =>
            // CAMBIO: revalida inmediatamente al cambiar estado
            form.setValue("status", !!checked, { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading}
        />
        <Label htmlFor="status">Usuario activo</Label>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || !form.formState.isValid}>
          {loading ? "Guardando..." : initialData ? "Actualizar" : "Crear Usuario"}
        </Button>
      </div>
    </form>
  )
}
