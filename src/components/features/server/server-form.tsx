"use client"

import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useFormValidation } from "@/hooks/use-form-validation"
import { useAuth } from "@/hooks/use-auth"
import type { FormProps, Server } from "@/lib/types"

// Schema basado en POST /servers de la documentación
const serverSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  xtream_base_url: z.string().url("URL inválida"),
  // NUEVO: campo opcional; si viene vacío (''), se convierte a undefined para no validar URL
  vpn_url: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().url("URL VPN inválida").optional()
  ),
  app_identifier: z.string().optional(),
  status: z.boolean(),
})

type ServerFormValues = z.infer<typeof serverSchema>

export default function ServerForm({ initialData, onSubmit, onCancel, loading = false }: FormProps<Server>) {
  const { tenant } = useAuth()
  const form = useFormValidation(serverSchema, {
    name: initialData?.name ?? "",
    xtream_base_url: initialData?.xtream_base_url ?? "",
    // NUEVO: default vacío si no existe
    vpn_url: initialData?.vpn_url ?? "",
    app_identifier: initialData?.app_identifier ?? "app_mobile_v1",
    status: initialData?.status ?? true,
  })

  const handleSubmit = form.handleSubmit((values) => {
    onSubmit({
      ...values,
      tenant_id: tenant?.id || 0, // Usa el tenant_id del contexto
    } as Server)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nombre del Servidor</Label>
        <Input id="name" placeholder="Servidor Madrid-01" {...form.register("name")} disabled={loading} />
        {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="xtream_base_url">URL Base Xtream</Label>
        <Input
          id="xtream_base_url"
          placeholder="http://servidor.com:8080"
          {...form.register("xtream_base_url")}
          disabled={loading}
        />
        {form.formState.errors.xtream_base_url && (
          <p className="text-sm text-destructive">{form.formState.errors.xtream_base_url.message}</p>
        )}
      </div>

      {/* NUEVO: campo URL VPN opcional */}
      <div className="grid gap-2">
        <Label htmlFor="vpn_url">URL VPN (Opcional)</Label>
        <Input
          id="vpn_url"
          placeholder="https://vpn.miempresa.com"
          {...form.register("vpn_url")}
          disabled={loading}
        />
        {form.formState.errors.vpn_url && (
          <p className="text-sm text-destructive">{form.formState.errors.vpn_url.message as string}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="app_identifier">Identificador de App</Label>
        <Select
          value={form.watch("app_identifier")}
          onValueChange={(value) =>
            form.setValue("app_identifier", value, { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading}
        >
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar identificador" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="app_mobile_v1">app_mobile_v1</SelectItem>
            <SelectItem value="app_web_v1">app_web_v1</SelectItem>
            <SelectItem value="app_tv_v1">app_tv_v1</SelectItem>
          </SelectContent>
        </Select>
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
        <Label htmlFor="status">Servidor activo</Label>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || !form.formState.isValid}>
          {loading ? "Guardando..." : initialData ? "Actualizar" : "Crear Servidor"}
        </Button>
      </div>
    </form>
  )
}
