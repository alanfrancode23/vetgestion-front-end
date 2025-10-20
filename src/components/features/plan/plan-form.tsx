"use client"

import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useFormValidation } from "@/hooks/use-form-validation"
import type { FormProps, Plan } from "@/lib/types"

// Schema basado en POST /plans de la documentación
const planSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  description: z.string().optional(),
})

type PlanFormValues = z.infer<typeof planSchema>

export default function PlanForm({ initialData, onSubmit, onCancel, loading = false }: FormProps<Plan>) {
  const form = useFormValidation(planSchema, {
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
  })

  const handleSubmit = form.handleSubmit((values) => {
    // Solo enviar los campos que la API espera
    const planData = {
      name: values.name,
      description: values.description || undefined,
    }
    onSubmit(planData as Plan)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nombre del Plan</Label>
        <Input id="name" placeholder="Plan Premium" {...form.register("name")} disabled={loading} />
        {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">Descripción (Opcional)</Label>
        <Textarea
          id="description"
          placeholder="Plan completo con acceso a todos los canales deportivos y entretenimiento"
          {...form.register("description")}
          disabled={loading}
          rows={3}
        />
        {form.formState.errors.description && (
          <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>
        )}
      </div>

      <div className="bg-muted/50 p-3 rounded-md text-sm text-muted-foreground">
        <p className="font-medium mb-1">Nota:</p>
        <p>Después de crear el plan, podrás asignar canales específicos desde la vista de detalle del plan.</p>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || !form.formState.isValid}>
          {loading ? "Guardando..." : initialData ? "Actualizar" : "Crear Plan"}
        </Button>
      </div>
    </form>
  )
}
