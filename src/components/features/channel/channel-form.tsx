"use client"

import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useFormValidation } from "@/hooks/use-form-validation"
import { useApiData } from "@/hooks/use-api-data"
import type { FormProps, Channel, Category } from "@/lib/types"

// Schema basado en POST /channels de la documentación
const channelSchema = z.object({
  category_id: z.number().min(1, "Categoría requerida"),
  name: z.string().min(1, "Nombre requerido"),
  url: z.string().url("URL inválida"),
  url_imagen: z.string().url("URL de imagen inválida").optional().or(z.literal("")),
  tipo_contenido: z.enum(["TV", "Pelicula", "Serie"]),
})

type ChannelFormValues = z.infer<typeof channelSchema>

export default function ChannelForm({ initialData, onSubmit, onCancel, loading = false }: FormProps<Channel>) {
  const form = useFormValidation(channelSchema, {
    category_id: initialData?.category_id ?? 0,
    name: initialData?.name ?? "",
    url: initialData?.url ?? "",
    url_imagen: initialData?.url_imagen ?? "",
    tipo_contenido: initialData?.tipo_contenido ?? "TV",
  })

  // Obtener lista de categorías reales desde la API
  const { data: categories, loading: loadingCategories } = useApiData<Category>(
    "categories",
    { status: true }
  )

  const handleSubmit = form.handleSubmit((values) => {
    // Solo enviar los campos que la API espera
    const channelData = {
      category_id: values.category_id,
      name: values.name,
      url: values.url,
      url_imagen: values.url_imagen || undefined,
      tipo_contenido: values.tipo_contenido,
    }
    onSubmit(channelData as Channel)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="category_id">Categoría</Label>
        <Select
          value={form.watch("category_id")?.toString()}
          onValueChange={(value) =>
            form.setValue("category_id", Number.parseInt(value), { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading || loadingCategories}
        >
          <SelectTrigger>
            <SelectValue placeholder={loadingCategories ? "Cargando categorías..." : "Seleccionar categoría"} />
          </SelectTrigger>
          <SelectContent>
            {categories?.length === 0 && !loadingCategories && (
              <SelectItem value="0" disabled>
                No hay categorías disponibles
              </SelectItem>
            )}
            {categories?.map((category) => (
              <SelectItem key={category.id} value={category.id!.toString()}>
                {category.name} ({category.tipo_contenido})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {form.formState.errors.category_id && (
          <p className="text-sm text-destructive">{form.formState.errors.category_id.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="name">Nombre del Canal/Contenido</Label>
        <Input id="name" placeholder="ESPN HD" {...form.register("name")} disabled={loading} />
        {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="url">URL del Stream</Label>
        <Textarea
          id="url"
          placeholder="http://servidor.com:8080/live/usuario/password/1234.m3u8"
          {...form.register("url")}
          disabled={loading}
          rows={3}
        />
        {form.formState.errors.url && <p className="text-sm text-destructive">{form.formState.errors.url.message}</p>}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="url_imagen">URL de la Imagen/Logo (Opcional)</Label>
        <Input
          id="url_imagen"
          placeholder="http://servidor.com/logos/espn.png"
          {...form.register("url_imagen")}
          disabled={loading}
        />
        {form.formState.errors.url_imagen && (
          <p className="text-sm text-destructive">{form.formState.errors.url_imagen.message}</p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="tipo_contenido">Tipo de Contenido</Label>
        <Select
          value={form.watch("tipo_contenido")}
          onValueChange={(value) =>
            form.setValue("tipo_contenido", value as "TV" | "Pelicula" | "Serie", { shouldDirty: true, shouldValidate: true })
          }
          disabled={loading}
        >
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar tipo de contenido" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="TV">TV</SelectItem>
            <SelectItem value="Pelicula">Película</SelectItem>
            <SelectItem value="Serie">Serie</SelectItem>
          </SelectContent>
        </Select>
        {form.formState.errors.tipo_contenido && (
          <p className="text-sm text-destructive">{form.formState.errors.tipo_contenido.message}</p>
        )}
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading || !form.formState.isValid}>
          {loading ? "Guardando..." : initialData ? "Actualizar" : "Crear Canal"}
        </Button>
      </div>
    </form>
  )
}
