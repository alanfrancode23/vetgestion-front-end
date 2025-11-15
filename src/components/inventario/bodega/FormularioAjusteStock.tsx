// src/components/inventario/bodega/FormularioAjusteStock.tsx
'use client';

import { useEffect, useState } from 'react';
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, Plus, Minus, Loader2, Package } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import type { InventarioBodega } from '@/lib/api/inventario/inventario-bodega';
import { BuscadorProductos } from '../shared/BuscadorProductos';
import type { Producto } from '@/lib/api/inventario/productos';

const formSchema = z.object({
  productoId: z.string().uuid('Selecciona un producto'),
  cantidad: z.number()
    .int('Debe ser un número entero')
    .refine((val) => val !== 0, { message: 'La cantidad no puede ser 0' }),
  lote: z.string().max(100, 'Máximo 100 caracteres').optional().or(z.literal('')),
  fechaVencimiento: z.date().optional(),
  ubicacion: z.string().max(100, 'Máximo 100 caracteres').optional().or(z.literal('')),
  observaciones: z.string().max(500, 'Máximo 500 caracteres').optional().or(z.literal('')),
});

type FormValues = z.infer<typeof formSchema>;

interface FormularioAjusteStockProps {
  inventarioInicial?: InventarioBodega | null;
  onSubmit: (values: FormValues) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

export function FormularioAjusteStock({
  inventarioInicial,
  onSubmit,
  onCancel,
  loading = false,
}: FormularioAjusteStockProps) {
  const [tipoAjuste, setTipoAjuste] = useState<'entrada' | 'salida'>('entrada');
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(
    inventarioInicial?.producto || null,
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productoId: inventarioInicial?.productoId || '',
      cantidad: 0,
      lote: inventarioInicial?.lote || '',
      fechaVencimiento: inventarioInicial?.fechaVencimiento
        ? new Date(inventarioInicial.fechaVencimiento)
        : undefined,
      ubicacion: inventarioInicial?.ubicacion || '',
      observaciones: '',
    },
  });

  const handleProductoSeleccionado = (producto: Producto) => {
    setProductoSeleccionado(producto);
    form.setValue('productoId', producto.id);
  };

  const handleSubmit = (values: FormValues) => {
    // Convertir cantidad según tipo de ajuste
    const cantidadFinal = tipoAjuste === 'entrada' ? values.cantidad : -values.cantidad;
    
    return onSubmit({
      ...values,
      cantidad: cantidadFinal,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        {/* Tipo de Ajuste */}
        <Card>
          <CardHeader>
            <CardTitle>Tipo de Ajuste</CardTitle>
            <CardDescription>Selecciona si es entrada o salida de stock</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={tipoAjuste}
              onValueChange={(value) => setTipoAjuste(value as 'entrada' | 'salida')}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="entrada"
                  id="entrada"
                  className="peer sr-only"
                  disabled={loading}
                />
                <Label
                  htmlFor="entrada"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <Plus className="mb-3 h-6 w-6 text-green-600" />
                  <span className="text-sm font-medium">Entrada</span>
                  <span className="text-xs text-muted-foreground text-center">
                    Agregar stock a bodega
                  </span>
                </Label>
              </div>
              <div>
                <RadioGroupItem
                  value="salida"
                  id="salida"
                  className="peer sr-only"
                  disabled={loading}
                />
                <Label
                  htmlFor="salida"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <Minus className="mb-3 h-6 w-6 text-red-600" />
                  <span className="text-sm font-medium">Salida</span>
                  <span className="text-xs text-muted-foreground text-center">
                    Reducir stock de bodega
                  </span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Producto */}
        <Card>
          <CardHeader>
            <CardTitle>Producto</CardTitle>
            <CardDescription>Selecciona el producto a ajustar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Buscador o Producto Fijo */}
            {!inventarioInicial ? (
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
            ) : (
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex items-center gap-3">
                  <Package className="w-8 h-8 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{inventarioInicial.producto.nombre}</p>
                    <p className="text-sm text-muted-foreground">
                      {inventarioInicial.producto.codigo}
                    </p>
                    <Badge variant="outline" className="mt-1">
                      Stock actual: {inventarioInicial.cantidad}{' '}
                      {inventarioInicial.producto.unidadMedida}
                    </Badge>
                  </div>
                </div>
              </div>
            )}

            {/* Info del producto seleccionado */}
            {productoSeleccionado && !inventarioInicial && (
              <div className="rounded-lg border bg-blue-50 dark:bg-blue-950 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{productoSeleccionado.nombre}</p>
                    <p className="text-sm text-muted-foreground">
                      {productoSeleccionado.codigo} • {productoSeleccionado.categoria}
                    </p>
                  </div>
                  <Badge>{productoSeleccionado.unidadMedida}</Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Cantidad y Detalles */}
        <Card>
          <CardHeader>
            <CardTitle>Detalles del Ajuste</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Cantidad */}
            <FormField
              control={form.control}
              name="cantidad"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Cantidad a {tipoAjuste === 'entrada' ? 'Agregar' : 'Reducir'} *
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      {tipoAjuste === 'entrada' ? (
                        <Plus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600 w-5 h-5" />
                      ) : (
                        <Minus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-red-600 w-5 h-5" />
                      )}
                      <Input
                        type="number"
                        min="1"
                        placeholder="0"
                        className="pl-10 text-lg font-semibold"
                        {...field}
                        disabled={loading || !productoSeleccionado}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>
                    {productoSeleccionado && (
                      <>
                        Unidad: {productoSeleccionado.unidadMedida}
                        {inventarioInicial && (
                          <> • Stock actual: {inventarioInicial.cantidad}</>
                        )}
                      </>
                    )}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <FormDescription>Número de lote del proveedor</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Fecha de Vencimiento */}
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
                          disabled={(date) => date < new Date()}
                          initialFocus
                          locale={es}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormDescription>Solo si aplica</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Ubicación */}
            <FormField
              control={form.control}
              name="ubicacion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ubicación en Bodega</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ej: Estante A-3, Refrigerador 2"
                      {...field}
                      disabled={loading || !productoSeleccionado}
                    />
                  </FormControl>
                  <FormDescription>
                    Ubicación física dentro de la bodega
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Observaciones */}
            <FormField
              control={form.control}
              name="observaciones"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observaciones</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Motivo del ajuste, proveedor, orden de compra, etc..."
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

        {/* Resumen */}
        {productoSeleccionado && form.watch('cantidad') > 0 && (
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resumen del ajuste:</p>
                  <p className="text-lg font-semibold mt-1">
                    {tipoAjuste === 'entrada' ? '+' : '-'}{form.watch('cantidad')}{' '}
                    {productoSeleccionado.unidadMedida} de {productoSeleccionado.nombre}
                  </p>
                  {inventarioInicial && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Stock final:{' '}
                      <span className="font-medium">
                        {tipoAjuste === 'entrada'
                          ? inventarioInicial.cantidad + Number(form.watch('cantidad'))
                          : inventarioInicial.cantidad - Number(form.watch('cantidad'))}
                      </span>
                    </p>
                  )}
                </div>
                <Badge
                  className={
                    tipoAjuste === 'entrada'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }
                >
                  {tipoAjuste === 'entrada' ? 'Entrada' : 'Salida'}
                </Badge>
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
            disabled={loading || !productoSeleccionado || form.watch('cantidad') === 0}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Registrar Ajuste
          </Button>
        </div>
      </form>
    </Form>
  );
}