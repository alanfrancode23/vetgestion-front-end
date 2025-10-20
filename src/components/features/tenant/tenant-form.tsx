"use client"

import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useFormValidation } from "@/hooks/use-form-validation"
import type { FormProps, Tenant } from "@/lib/types"

// Schema basado en POST /tenants de la documentación [^3]
const tenantSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  admin_email: z.string().email("Email inválido"),
  admin_password: z.string().min(6, "Mínimo 6 caracteres").optional(),
  xtream_base_url: z.string().url("URL inválida").optional().or(z.literal("")),
  vpn_url: z.string().url("URL inválida").optional().or(z.literal("")),
  status: z.boolean(),
})

type TenantFormValues = z.infer<typeof tenantSchema>

export default function TenantForm({ initialData, onSubmit, onCancel, loading = false }: FormProps<Tenant>) {
  const isEditing = !!initialData

  const form = useFormValidation(tenantSchema, {
    name: initialData?.name ?? "",
    admin_email: initialData?.admin_email ?? "",
    admin_password: "",
    xtream_base_url: initialData?.xtream_base_url ?? "",
    vpn_url: initialData?.vpn_url ?? "",
    status: initialData?.status ?? true,
  })

  const handleSubmit = form.handleSubmit((values) => {
    // Si estamos editando y no se proporciona password, no lo incluimos
    const submitData = { ...values }
    if (isEditing && !values.admin_password) {
      delete submitData.admin_password
    }
    onSubmit(submitData as Tenant)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nombre de la Empresa</Label>
        <Input id="name" placeholder="Mi Empresa IPTV" {...form.register("name")} disabled={loading} />
        {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="admin_email">Email del Administrador</Label>
        <Input
          id="admin_email"
          type="email"
          placeholder="admin@miempresa.com"
          {...form.register("admin_email")}
          disabled={loading}
        />
        {form.formState.errors.admin_email && (
          <p className="text-sm text-destructive">{form.formState.errors.admin_email.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="admin_password">
          {isEditing ? "Nueva Contraseña (opcional)" : "Contraseña del Administrador"}
        </Label>
        <Input
          id="admin_password"
          type="password"
          placeholder="••••••••"
          {...form.register("admin_password")}
          disabled={loading}
        />
        {form.formState.errors.admin_password && (
          <p className="text-sm text-destructive">{form.formState.errors.admin_password.message}</p>
        )}
        {isEditing && (
          <p className="text-xs text-muted-foreground">Deja en blanco para mantener la contraseña actual</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="xtream_base_url">URL Base Xtream (Opcional)</Label>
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

      <div className="grid gap-2">
        <Label htmlFor="vpn_url">URL VPN (Opcional)</Label>
        <Input id="vpn_url" placeholder="http://vpn.miempresa.com" {...form.register("vpn_url")} disabled={loading} />
        {form.formState.errors.vpn_url && (
          <p className="text-sm text-destructive">{form.formState.errors.vpn_url.message}</p>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="status"
          checked={form.watch("status")}
          onCheckedChange={(checked) => form.setValue("status", !!checked)}
          disabled={loading}
        />
        <Label htmlFor="status">Tenant activo</Label>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || !form.formState.isValid}>
          {loading ? "Guardando..." : initialData ? "Actualizar" : "Crear Tenant"}
        </Button>
      </div>
    </form>
  )
}
