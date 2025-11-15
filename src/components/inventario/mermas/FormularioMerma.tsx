// src/components/inventario/mermas/FormularioMerma.tsx
'use client';

import { useState } from 'react';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, Loader2, Package, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { BuscadorProductos } from '../shared/BuscadorProductos';
import type { Producto } from '@/lib/api/inventario/productos';

const formSchema = z.object({
  productoId: z.string().uuid('Selecciona un producto'),
  cantidad: z.number()
    .int('Debe ser un número entero')
    .positive('Debe ser mayor a 0'),
  tipo: z.enum(['vencimiento', 'dano_fisico', 'robo', 'extravio', 'contaminacion', 'error_humano', 'otro']),
  origen: z.enum(['bodega', 'consulta']),
  lote: z.string().max(100, 'Máximo 100 caracteres').optional().or(z.literal('')),
  fechaVencimiento: z.date().optional(),
  descripcion: z.string().min(10, 'Mínimo 10 caracteres').max(500, 'Máximo 500 caracteres'),
  accionesCorrectivas: z.string().max(500, 'Máximo 500 caracteres').optional().or(z.literal('')),
});

type FormValues = z.infer<typeof formSchema>;

interface FormularioMermaProps {
  onSubmit: (values: FormValues) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

export function FormularioMerma({
  onSubmit,
  onCancel,
  loading = false,
}: FormularioMermaProps) {
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productoId: '',
      cantidad: 1,
      tipo: undefined,
      origen: 'bodega',
      lote: '',
      fechaVencimiento: undefined,
      descripcion: '',
      accionesCorrectivas: '',
    },
  });

  const handleProductoSeleccionado = (producto: Producto) => {
    setProductoSeleccionado(producto);
    form.setValue('productoId', producto.id);
  };

  const tipoMermaOpciones = [
    { value: 'vencimiento', label: 'Vencimiento', description: 'Producto vencido o próximo a vencer' },
    { value: 'dano_fisico', label: 'Daño Físico', description: 'Envase roto, producto dañado' },
    { value: 'robo', label: 'Robo', description: 'Producto sustraído' },
    { value: 'extravio', label: 'Extravío', description: 'Producto perdido o no ubicado' },
    { value: 'contaminacion', label: 'Contaminación', description: 'Producto contaminado' },
    { value: 'error_humano', label: 'Error Humano', description: 'Error en el manejo o aplicación' },
    { value: 'otro', label: 'Otro', description: 'Otra causa de merma' },
  ];

  const calcularCostoEstimado = (): number => {
    if (!productoSeleccionado || !form.watch('cantidad')) return 0;
    return productoSeleccionado.precioCompra * form.watch('cantidad');
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Alerta */}
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-orange-900">Registro de Merma</h3>
              <p className="text-sm text-orange-800 mt-1">
                La merma quedará pendiente de aprobación por el bodeguero o administrador. Una vez aprobada, se descontará automáticamente del inventario.
              </p>
            </div>
          </div>
        </div>

        {/* Producto */}
        <Card>
          <CardHeader>
            <CardTitle>Producto</CardTitle>
            <CardDescription>Selecciona el producto afectado por la merma</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Buscador */}
            <FormField
              control={form.control}
              name="productoId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Buscar Producto *</FormLabel>
                  <FormControl>
                    <BuscadorProductos
                      onSelect={handleProductoSeleccionado}
                      placeholder="Buscar por código o nombre..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Info del producto seleccionado */}
            {productoSeleccionado && (
              <div className="rounded-lg border bg-blue-50 dark:bg-blue-950 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-medium">{productoSeleccionado.nombre}</p>
                      <p className="text-sm text-muted-foreground">
                        {productoSeleccionado.codigo} • {productoSeleccionado.categoria}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge>{productoSeleccionado.unidadMedida}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      Precio: ${productoSeleccionado.precioCompra.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Detalles de la Merma */}
        <Card>
          <CardHeader>
            <CardTitle>Detalles de la Merma</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Cantidad */}
              <FormField
                control={form.control}
                name="cantidad"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cantidad Afectada *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        placeholder="0"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                        disabled={loading || !productoSeleccionado}
                      />
                    </FormControl>
                    <FormDescription>
                      {productoSeleccionado && (
                        <>Unidad: {productoSeleccionado.unidadMedida}</>
                      )}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Tipo de Merma */}
              <FormField
                control={form.control}
                name="tipo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Merma *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={loading || !productoSeleccionado}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {tipoMermaOpciones.map((opcion) => (
                          <SelectItem key={opcion.value} value={opcion.value}>
                            <div>
                              <p className="font-medium">{opcion.label}</p>
                              <p className="text-xs text-muted-foreground">
                                {opcion.description}
                              </p>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Origen */}
              <FormField
                control={form.control}
                name="origen"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Origen de la Merma *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={loading || !productoSeleccionado}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="bodega">Bodega Principal</SelectItem>
                        <SelectItem value="consulta">Consulta / Clínica</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>¿Dónde ocurrió la merma?</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Lote */}
              <FormField
                control={form.control}
                name="lote"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lote</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="L2024-001"
                        {...field}
                        disabled={loading || !productoSeleccionado}
                      />
                    </FormControl>
                    <FormDescription>Opcional</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Fecha de Vencimiento (solo si tipo es vencimiento) */}
            {form.watch('tipo') === 'vencimiento' && (
              <FormField
                control={form.control}
                name="fechaVencimiento"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Fecha de Vencimiento</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground',
                            )}
                            disabled={loading || !productoSeleccionado}
                          >
                            {field.value ? (
                              format(field.value, 'PPP', { locale: es })
                            ) : (
                              <span>Seleccionar fecha</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                          locale={es}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormDescription>Fecha de vencimiento del producto</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Descripción */}
            <FormField
              control={form.control}
              name="descripcion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción de la Merma *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe detalladamente qué ocurrió, cómo se detectó la merma, condiciones del producto..."
                      className="resize-none"
                      rows={4}
                      {...field}
                      disabled={loading || !productoSeleccionado}
                    />
                  </FormControl>
                  <FormDescription>Mínimo 10 caracteres</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Acciones Correctivas */}
            <FormField
              control={form.control}
              name="accionesCorrectivas"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Acciones Correctivas (opcional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Medidas tomadas o sugeridas para evitar que vuelva a ocurrir..."
                      className="resize-none"
                      rows={3}
                      {...field}
                      disabled={loading || !productoSeleccionado}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Resumen del Costo */}
        {productoSeleccionado && form.watch('cantidad') > 0 && (
          <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Costo estimado de la merma:</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">
                    ${calcularCostoEstimado().toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {form.watch('cantidad')} {productoSeleccionado.unidadMedida} × $
                    {productoSeleccionado.precioCompra.toLocaleString()}
                  </p>
                </div>
                <AlertTriangle className="w-10 h-10 text-red-600 opacity-50" />
              </div>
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
          <Button
            type="submit"
            variant="destructive"
            disabled={loading || !productoSeleccionado || form.watch('cantidad') === 0}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Registrar Merma
          </Button>
        </div>
      </form>
    </Form>
  );
}