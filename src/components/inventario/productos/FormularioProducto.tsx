// src/components/inventario/productos/FormularioProducto.tsx
'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Producto } from '@/lib/api/inventario/productos';
import { Loader2 } from 'lucide-react';

// Schema de validación con Zod
const formSchema = z.object({
  codigo: z.string().min(3, 'Mínimo 3 caracteres').max(50, 'Máximo 50 caracteres'),
  nombre: z.string().min(3, 'Mínimo 3 caracteres').max(200, 'Máximo 200 caracteres'),
  descripcion: z.string().max(500, 'Máximo 500 caracteres').optional().or(z.literal('')),
  categoria: z.string().min(1, 'Selecciona una categoría'),
  tipoMedicamento: z.string().optional().or(z.literal('')),
  unidadMedida: z.string().min(1, 'Selecciona una unidad'),
  requiereReceta: z.boolean(), // ✅ Sin .default()
  principioActivo: z.string().max(200).optional().or(z.literal('')),
  concentracion: z.string().max(100).optional().or(z.literal('')),
  formaFarmaceutica: z.string().optional().or(z.literal('')),
  viaAdministracion: z.string().optional().or(z.literal('')),
  stockMinimo: z.number() // ✅ Sin .coerce ni .default()
    .int('Debe ser un número entero')
    .min(0, 'No puede ser negativo'),
  stockCritico: z.number() // ✅ Sin .coerce ni .default()
    .int('Debe ser un número entero')
    .min(0, 'No puede ser negativo'),
  precioCompra: z.number() // ✅ Sin .coerce
    .positive('Debe ser mayor a 0')
    .multipleOf(0.01, 'Máximo 2 decimales'),
  precioVenta: z.number() // ✅ Sin .coerce
    .positive('Debe ser mayor a 0')
    .multipleOf(0.01, 'Máximo 2 decimales'),
  activo: z.boolean(), // ✅ Sin .default()
}).refine((data) => data.precioVenta >= data.precioCompra, {
  message: 'El precio de venta debe ser mayor o igual al de compra',
  path: ['precioVenta'],
}).refine((data) => data.stockCritico <= data.stockMinimo, {
  message: 'El stock crítico debe ser menor o igual al stock mínimo',
  path: ['stockCritico'],
});

type FormValues = z.infer<typeof formSchema>;

interface FormularioProductoProps {
  productoInicial?: Producto | null;
  onSubmit: (values: FormValues) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

export function FormularioProducto({
  productoInicial,
  onSubmit,
  onCancel,
  loading = false,
}: FormularioProductoProps) {
  const esEdicion = !!productoInicial;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      codigo: '',
      nombre: '',
      descripcion: '',
      categoria: '',
      tipoMedicamento: '',
      unidadMedida: '',
      requiereReceta: false,
      principioActivo: '',
      concentracion: '',
      formaFarmaceutica: '',
      viaAdministracion: '',
      stockMinimo: 10,
      stockCritico: 5,
      precioCompra: 0,
      precioVenta: 0,
      activo: true,
    },
  });

  // Cargar datos si es edición
  useEffect(() => {
    if (productoInicial) {
      form.reset({
        codigo: productoInicial.codigo,
        nombre: productoInicial.nombre,
        descripcion: productoInicial.descripcion || '',
        categoria: productoInicial.categoria,
        tipoMedicamento: productoInicial.tipoMedicamento || '',
        unidadMedida: productoInicial.unidadMedida,
        requiereReceta: productoInicial.requiereReceta,
        principioActivo: productoInicial.principioActivo || '',
        concentracion: productoInicial.concentracion || '',
        formaFarmaceutica: productoInicial.formaFarmaceutica || '',
        viaAdministracion: productoInicial.viaAdministracion || '',
        stockMinimo: productoInicial.stockMinimo,
        stockCritico: productoInicial.stockCritico,
        precioCompra: productoInicial.precioCompra,
        precioVenta: productoInicial.precioVenta,
        activo: productoInicial.activo,
      });
    }
  }, [productoInicial, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Información Básica */}
        <Card>
          <CardHeader>
            <CardTitle>Información Básica</CardTitle>
            <CardDescription>Datos principales del producto</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Código */}
              <FormField
                control={form.control}
                name="codigo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Código SKU *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="MED-AMX-500"
                        {...field}
                        disabled={esEdicion || loading}
                      />
                    </FormControl>
                    <FormDescription>
                      Código único del producto (no se puede editar después)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Nombre */}
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre *</FormLabel>
                    <FormControl>
                      <Input placeholder="Amoxicilina 500mg" {...field} disabled={loading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Descripción */}
            <FormField
              control={form.control}
              name="descripcion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Descripción detallada del producto..."
                      className="resize-none"
                      rows={3}
                      {...field}
                      disabled={loading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Categoría */}
              <FormField
                control={form.control}
                name="categoria"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoría *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={loading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="medicamento">Medicamento</SelectItem>
                        <SelectItem value="vacuna">Vacuna</SelectItem>
                        <SelectItem value="antiparasitario">Antiparasitario</SelectItem>
                        <SelectItem value="suplemento">Suplemento</SelectItem>
                        <SelectItem value="material_quirurgico">
                          Material Quirúrgico
                        </SelectItem>
                        <SelectItem value="material_curacion">Material de Curación</SelectItem>
                        <SelectItem value="equipo_diagnostico">
                          Equipo de Diagnóstico
                        </SelectItem>
                        <SelectItem value="alimento">Alimento</SelectItem>
                        <SelectItem value="higiene">Higiene y Cuidado</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Unidad de Medida */}
              <FormField
                control={form.control}
                name="unidadMedida"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Unidad de Medida *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={loading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="unidad">Unidad</SelectItem>
                        <SelectItem value="caja">Caja</SelectItem>
                        <SelectItem value="frasco">Frasco</SelectItem>
                        <SelectItem value="ampolla">Ampolla</SelectItem>
                        <SelectItem value="comprimido">Comprimido</SelectItem>
                        <SelectItem value="capsula">Cápsula</SelectItem>
                        <SelectItem value="ml">Mililitro (ml)</SelectItem>
                        <SelectItem value="gr">Gramo (gr)</SelectItem>
                        <SelectItem value="kg">Kilogramo (kg)</SelectItem>
                        <SelectItem value="sobre">Sobre</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Requiere Receta */}
              <FormField
                control={form.control}
                name="requiereReceta"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={loading}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Requiere Receta</FormLabel>
                      <FormDescription>Medicamento controlado</FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Información Farmacológica (solo si es medicamento) */}
        {form.watch('categoria') === 'medicamento' && (
          <Card>
            <CardHeader>
              <CardTitle>Información Farmacológica</CardTitle>
              <CardDescription>Datos específicos del medicamento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tipo de Medicamento */}
                <FormField
                  control={form.control}
                  name="tipoMedicamento"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo de Medicamento</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={loading}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="antibiotico">Antibiótico</SelectItem>
                          <SelectItem value="antiinflamatorio">Antiinflamatorio</SelectItem>
                          <SelectItem value="analgesico">Analgésico</SelectItem>
                          <SelectItem value="antipiretico">Antipirético</SelectItem>
                          <SelectItem value="corticoide">Corticoide</SelectItem>
                          <SelectItem value="antihistaminico">Antihistamínico</SelectItem>
                          <SelectItem value="anestesico">Anestésico</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Principio Activo */}
                <FormField
                  control={form.control}
                  name="principioActivo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Principio Activo</FormLabel>
                      <FormControl>
                        <Input placeholder="Amoxicilina" {...field} disabled={loading} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Concentración */}
                <FormField
                  control={form.control}
                  name="concentracion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Concentración</FormLabel>
                      <FormControl>
                        <Input placeholder="500mg" {...field} disabled={loading} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Forma Farmacéutica */}
                <FormField
                  control={form.control}
                  name="formaFarmaceutica"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Forma Farmacéutica</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={loading}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="comprimido">Comprimido</SelectItem>
                          <SelectItem value="capsula">Cápsula</SelectItem>
                          <SelectItem value="jarabe">Jarabe</SelectItem>
                          <SelectItem value="suspension">Suspensión</SelectItem>
                          <SelectItem value="solucion_inyectable">
                            Solución Inyectable
                          </SelectItem>
                          <SelectItem value="crema">Crema</SelectItem>
                          <SelectItem value="pomada">Pomada</SelectItem>
                          <SelectItem value="gel">Gel</SelectItem>
                          <SelectItem value="gotas">Gotas</SelectItem>
                          <SelectItem value="aerosol">Aerosol</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Vía de Administración */}
                <FormField
                  control={form.control}
                  name="viaAdministracion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Vía de Administración</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={loading}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="oral">Oral</SelectItem>
                          <SelectItem value="inyectable_im">Inyectable IM</SelectItem>
                          <SelectItem value="inyectable_iv">Inyectable IV</SelectItem>
                          <SelectItem value="inyectable_sc">Inyectable SC</SelectItem>
                          <SelectItem value="topica">Tópica</SelectItem>
                          <SelectItem value="oftalmica">Oftálmica</SelectItem>
                          <SelectItem value="otica">Ótica</SelectItem>
                          <SelectItem value="nasal">Nasal</SelectItem>
                          <SelectItem value="rectal">Rectal</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Inventario y Stock */}
        <Card>
          <CardHeader>
            <CardTitle>Control de Inventario</CardTitle>
            <CardDescription>Configuración de alertas de stock</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Stock Mínimo */}
              <FormField
                control={form.control}
                name="stockMinimo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock Mínimo *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        placeholder="10"
                        {...field}
                        disabled={loading}
                      />
                    </FormControl>
                    <FormDescription>
                      Se genera alerta cuando el stock llegue a este nivel
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Stock Crítico */}
              <FormField
                control={form.control}
                name="stockCritico"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock Crítico *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        placeholder="5"
                        {...field}
                        disabled={loading}
                      />
                    </FormControl>
                    <FormDescription>
                      Alerta crítica de reabastecimiento urgente
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Precios */}
        <Card>
          <CardHeader>
            <CardTitle>Precios</CardTitle>
            <CardDescription>Configuración de precios de compra y venta</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Precio de Compra */}
              <FormField
                control={form.control}
                name="precioCompra"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Precio de Compra *</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          className="pl-7"
                          {...field}
                          disabled={loading}
                        />
                      </div>
                    </FormControl>
                    <FormDescription>Precio al que se compra al proveedor</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Precio de Venta */}
              <FormField
                control={form.control}
                name="precioVenta"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Precio de Venta *</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          className="pl-7"
                          {...field}
                          disabled={loading}
                        />
                      </div>
                    </FormControl>
                    <FormDescription>Precio al público o consulta</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Margen de ganancia calculado */}
            {form.watch('precioCompra') > 0 && form.watch('precioVenta') > 0 && (
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Margen de Ganancia:</span>
                  <span className="text-lg font-bold text-green-600">
                    {(
                      ((form.watch('precioVenta') - form.watch('precioCompra')) /
                        form.watch('precioCompra')) *
                      100
                    ).toFixed(2)}
                    %
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-muted-foreground">Ganancia por unidad:</span>
                  <span className="text-sm font-medium">
                    ${(form.watch('precioVenta') - form.watch('precioCompra')).toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Estado (solo en edición) */}
        {esEdicion && (
          <Card>
            <CardHeader>
              <CardTitle>Estado del Producto</CardTitle>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="activo"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        disabled={loading}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Producto Activo</FormLabel>
                      <FormDescription>
                        Si está desactivado, no aparecerá en búsquedas ni se podrá usar en
                        atenciones
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        <Separator />

        {/* Botones */}
        <div className="flex justify-end gap-4">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
              Cancelar
            </Button>
          )}
          <Button type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {esEdicion ? 'Actualizar Producto' : 'Crear Producto'}
          </Button>
        </div>
      </form>
    </Form>
  );
}