// src/components/inventario/productos/FormularioProducto.tsx
'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  CATEGORIAS_PRODUCTOS,
  UNIDADES_MEDIDA,
  TIPOS_MEDICAMENTO,
  FORMAS_FARMACEUTICAS,
  VIAS_ADMINISTRACION,
} from "@/constants/inventario";
import type { Producto, CrearProductoDto } from "@/lib/api/inventario/productos";

const productoSchema = z
  .object({
    codigo: z.string().min(1, "El código es obligatorio"),
    nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    descripcion: z.string().optional().or(z.literal("")),
    categoria: z.string().min(1, "La categoría es obligatoria"),
    unidadMedida: z.string().min(1, "La unidad de medida es obligatoria"),
    precioCompra: z.number().min(0, "El precio debe ser mayor o igual a 0"),
    precioVenta: z.number().min(0, "El precio debe ser mayor o igual a 0"),
    stockMinimo: z.number().int().min(0, "El stock mínimo debe ser mayor o igual a 0"),
    stockCritico: z.number().int().min(0, "El stock crítico debe ser mayor o igual a 0"),
    tipoMedicamento: z.string().optional().or(z.literal("")),
    requiereReceta: z.boolean(),
    principioActivo: z.string().optional().or(z.literal("")),
    concentracion: z.string().optional().or(z.literal("")),
    formaFarmaceutica: z.string().optional().or(z.literal("")),
    viaAdministracion: z.string().optional().or(z.literal("")),
    activo: z.boolean(),
  })
  .refine((data) => data.precioVenta >= data.precioCompra, {
    message: "El precio de venta debe ser mayor o igual al precio de compra",
    path: ["precioVenta"],
  })
  .refine((data) => data.stockCritico <= data.stockMinimo, {
    message: "El stock crítico debe ser menor o igual al stock mínimo",
    path: ["stockCritico"],
  });

type FormValues = z.infer<typeof productoSchema>;

interface FormularioProductoProps {
  producto?: Producto;
  onSubmit: (data: CrearProductoDto) => void;
  onCancel: () => void;
  loading?: boolean;
}

export function FormularioProducto({
  producto,
  onSubmit,
  onCancel,
  loading = false,
}: FormularioProductoProps) {
  const esEdicion = !!producto;

  const form = useForm<FormValues>({
    resolver: zodResolver(productoSchema),
    defaultValues: {
      codigo: producto?.codigo || "",
      nombre: producto?.nombre || "",
      descripcion: producto?.descripcion || "",
      categoria: producto?.categoria || "",
      unidadMedida: producto?.unidadMedida || "",
      precioCompra: producto?.precioCompra || 0,
      precioVenta: producto?.precioVenta || 0,
      stockMinimo: producto?.stockMinimo || 10,
      stockCritico: producto?.stockCritico || 5,
      tipoMedicamento: producto?.tipoMedicamento || "",
      requiereReceta: producto?.requiereReceta || false,
      principioActivo: producto?.principioActivo || "",
      concentracion: producto?.concentracion || "",
      formaFarmaceutica: producto?.formaFarmaceutica || "",
      viaAdministracion: producto?.viaAdministracion || "",
      activo: producto?.activo ?? true,
    },
  });

  const categoriaSeleccionada = form.watch("categoria");
  const esMedicamento = categoriaSeleccionada === "medicamento";

  const handleSubmit = (data: FormValues) => {
    onSubmit(data as CrearProductoDto);
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      {/* Información Básica */}
      <Card>
        <CardHeader>
          <CardTitle>Información Básica</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="codigo">Código / SKU *</Label>
              <Input
                id="codigo"
                {...form.register("codigo")}
                placeholder="PRD-001"
                disabled={loading}
              />
              {form.formState.errors.codigo && (
                <p className="text-sm text-red-500">{form.formState.errors.codigo.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre del Producto *</Label>
              <Input
                id="nombre"
                {...form.register("nombre")}
                placeholder="Amoxicilina 500mg"
                disabled={loading}
              />
              {form.formState.errors.nombre && (
                <p className="text-sm text-red-500">{form.formState.errors.nombre.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              {...form.register("descripcion")}
              placeholder="Descripción detallada del producto..."
              rows={3}
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="categoria">Categoría *</Label>
              <Select
                value={form.watch("categoria")}
                onValueChange={(value) => form.setValue("categoria", value)}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar categoría" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIAS_PRODUCTOS.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.categoria && (
                <p className="text-sm text-red-500">{form.formState.errors.categoria.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="unidadMedida">Unidad de Medida *</Label>
              <Select
                value={form.watch("unidadMedida")}
                onValueChange={(value) => form.setValue("unidadMedida", value)}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar unidad" />
                </SelectTrigger>
                <SelectContent>
                  {UNIDADES_MEDIDA.map((unidad) => (
                    <SelectItem key={unidad.value} value={unidad.value}>
                      {unidad.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.unidadMedida && (
                <p className="text-sm text-red-500">{form.formState.errors.unidadMedida.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Precios */}
      <Card>
        <CardHeader>
          <CardTitle>Precios</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="precioCompra">Precio de Compra *</Label>
              <Input
                id="precioCompra"
                type="number"
                step="0.01"
                {...form.register("precioCompra", { valueAsNumber: true })}
                placeholder="0.00"
                disabled={loading}
              />
              {form.formState.errors.precioCompra && (
                <p className="text-sm text-red-500">{form.formState.errors.precioCompra.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="precioVenta">Precio de Venta *</Label>
              <Input
                id="precioVenta"
                type="number"
                step="0.01"
                {...form.register("precioVenta", { valueAsNumber: true })}
                placeholder="0.00"
                disabled={loading}
              />
              {form.formState.errors.precioVenta && (
                <p className="text-sm text-red-500">{form.formState.errors.precioVenta.message}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Control de Stock */}
      <Card>
        <CardHeader>
          <CardTitle>Control de Stock</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stockMinimo">Stock Mínimo *</Label>
              <Input
                id="stockMinimo"
                type="number"
                {...form.register("stockMinimo", { valueAsNumber: true })}
                placeholder="10"
                disabled={loading}
              />
              {form.formState.errors.stockMinimo && (
                <p className="text-sm text-red-500">{form.formState.errors.stockMinimo.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Se mostrará alerta amarilla cuando el stock esté por debajo
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stockCritico">Stock Crítico *</Label>
              <Input
                id="stockCritico"
                type="number"
                {...form.register("stockCritico", { valueAsNumber: true })}
                placeholder="5"
                disabled={loading}
              />
              {form.formState.errors.stockCritico && (
                <p className="text-sm text-red-500">{form.formState.errors.stockCritico.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Se mostrará alerta roja cuando el stock esté por debajo
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Información de Medicamento (Condicional) */}
      {esMedicamento && (
        <Card>
          <CardHeader>
            <CardTitle>Información de Medicamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tipoMedicamento">Tipo de Medicamento</Label>
                <Select
                  value={form.watch("tipoMedicamento")}
                  onValueChange={(value) => form.setValue("tipoMedicamento", value)}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIPOS_MEDICAMENTO.map((tipo) => (
                      <SelectItem key={tipo.value} value={tipo.value}>
                        {tipo.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="principioActivo">Principio Activo</Label>
                <Input
                  id="principioActivo"
                  {...form.register("principioActivo")}
                  placeholder="Amoxicilina"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="concentracion">Concentración</Label>
                <Input
                  id="concentracion"
                  {...form.register("concentracion")}
                  placeholder="500mg"
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="formaFarmaceutica">Forma Farmacéutica</Label>
                <Select
                  value={form.watch("formaFarmaceutica")}
                  onValueChange={(value) => form.setValue("formaFarmaceutica", value)}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar forma" />
                  </SelectTrigger>
                  <SelectContent>
                    {FORMAS_FARMACEUTICAS.map((forma) => (
                      <SelectItem key={forma.value} value={forma.value}>
                        {forma.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="viaAdministracion">Vía de Administración</Label>
              <Select
                value={form.watch("viaAdministracion")}
                onValueChange={(value) => form.setValue("viaAdministracion", value)}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar vía" />
                </SelectTrigger>
                <SelectContent>
                  {VIAS_ADMINISTRACION.map((via) => (
                    <SelectItem key={via.value} value={via.value}>
                      {via.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="requiereReceta"
                checked={form.watch("requiereReceta")}
                onCheckedChange={(checked) => form.setValue("requiereReceta", checked as boolean)}
                disabled={loading}
              />
              <Label htmlFor="requiereReceta" className="cursor-pointer">
                Requiere receta médica
              </Label>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Botones */}
      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Guardando..." : esEdicion ? "Actualizar Producto" : "Crear Producto"}
        </Button>
      </div>
    </form>
  );
}