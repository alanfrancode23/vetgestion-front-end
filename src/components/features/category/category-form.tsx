"use client"

import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useFormValidation } from "@/hooks/use-form-validation"
import { useApiData } from "@/hooks/use-api-data"
import type { FormProps, Category, Server, TipoContenido } from "@/lib/types"

// Schema basado en POST /categories de la documentación [^1]
const categorySchema = z.object({
  server_id: z.number().min(1, "Servidor requerido"),
  name: z.string().min(1, "Nombre requerido"),
  tipo_contenido: z.enum(["TV", "Pelicula", "Serie"]),
  status: z.boolean(),
})

type CategoryFormValues = z.infer<typeof categorySchema>

export default function CategoryForm({ initialData, onSubmit, onCancel, loading = false }: FormProps<Category>) {
  const form = useFormValidation(categorySchema, {
    server_id: initialData?.server_id ?? 0,
    name: initialData?.name ?? "",
    tipo_contenido: initialData?.tipo_contenido ?? "TV",
    status: initialData?.status ?? true,
  })

  // Obtener lista de servidores reales desde la API
  const { data: servers, loading: loadingServers } = useApiData<Server>("servers")

  const handleSubmit = form.handleSubmit((values) => {
    onSubmit(values as Category)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="server_id">Servidor</Label>
        <Select
          value={form.watch("server_id")?.toString()}
          onValueChange={(value) =>
            form.setValue("server_id", Number.parseInt(value), { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading || loadingServers}
        >
          <SelectTrigger>
            <SelectValue placeholder={loadingServers ? "Cargando servidores..." : "Seleccionar servidor"} />
          </SelectTrigger>
          <SelectContent>
            {loadingServers ? (
              <SelectItem value="0" disabled>
                Cargando servidores...
              </SelectItem>
            ) : servers && servers.length > 0 ? (
              servers
                .filter((server) => server.status) // Solo mostrar servidores activos
                .map((server) => (
                  <SelectItem key={server.id} value={server.id!.toString()}>
                    {server.name}
                  </SelectItem>
                ))
            ) : (
              <SelectItem value="0" disabled>
                No hay servidores disponibles
              </SelectItem>
            )}
          </SelectContent>
        </Select>
        {form.formState.errors.server_id && (
          <p className="text-sm text-destructive">{form.formState.errors.server_id.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="name">Nombre de la Categoría</Label>
        <Input id="name" placeholder="Deportes" {...form.register("name")} disabled={loading} />
        {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="tipo_contenido">Tipo de Contenido</Label>
        <Select
          value={form.watch("tipo_contenido")}
          onValueChange={(value) =>
            form.setValue("tipo_contenido", value as TipoContenido, { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading}
        >
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TV">TV (Canales en vivo)</SelectItem>
            <SelectItem value="Pelicula">Películas</SelectItem>
            <SelectItem value="Serie">Series</SelectItem>
          </SelectContent>
        </Select>
        {form.formState.errors.tipo_contenido && (
          <p className="text-sm text-destructive">{form.formState.errors.tipo_contenido.message}</p>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="status"
          checked={form.watch("status")}
          onCheckedChange={(checked) =>
            form.setValue("status", !!checked, { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading}
        />
        <Label htmlFor="status">Categoría activa</Label>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || !form.formState.isValid}>
          {loading ? "Guardando..." : initialData ? "Actualizar" : "Crear Categoría"}
        </Button>
      </div>
    </form>
  )
}
