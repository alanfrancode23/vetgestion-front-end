// src/components/inventario/traslados/FormularioTraslado.tsx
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
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2, Loader2, Package, ShoppingCart } from 'lucide-react';
import { BuscadorProductos } from '../shared/BuscadorProductos';
import type { Producto } from '@/lib/api/inventario/productos';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const productoSchema = z.object({
  productoId: z.string().uuid(),
  nombreProducto: z.string(),
  cantidadSolicitada: z.number()
    .int('Debe ser un número entero')
    .positive('Debe ser mayor a 0'),
  lote: z.string().optional().or(z.literal('')),
});

const formSchema = z.object({
  productos: z.array(productoSchema).min(1, 'Debes agregar al menos un producto'),
  observaciones: z.string().max(500, 'Máximo 500 caracteres').optional().or(z.literal('')),
});

type FormValues = z.infer<typeof formSchema>;
type ProductoForm = z.infer<typeof productoSchema>;

interface FormularioTrasladoProps {
  onSubmit: (values: FormValues) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
}

export function FormularioTraslado({
  onSubmit,
  onCancel,
  loading = false,
}: FormularioTrasladoProps) {
  const [productos, setProductos] = useState<ProductoForm[]>([]);
  const [productoTemp, setProductoTemp] = useState<{
    producto: Producto | null;
    cantidad: number;
    lote: string;
  }>({
    producto: null,
    cantidad: 1,
    lote: '',
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productos: [],
      observaciones: '',
    },
  });

  const handleAgregarProducto = () => {
    if (!productoTemp.producto || productoTemp.cantidad <= 0) return;

    // Verificar si el producto ya está en la lista
    const yaExiste = productos.some((p) => p.productoId === productoTemp.producto!.id);
    if (yaExiste) {
      alert('Este producto ya está en la lista');
      return;
    }

    const nuevoProducto: ProductoForm = {
      productoId: productoTemp.producto.id,
      nombreProducto: productoTemp.producto.nombre,
      cantidadSolicitada: productoTemp.cantidad,
      lote: productoTemp.lote || '',
    };

    const nuevosProductos = [...productos, nuevoProducto];
    setProductos(nuevosProductos);
    form.setValue('productos', nuevosProductos);

    // Limpiar temporal
    setProductoTemp({
      producto: null,
      cantidad: 1,
      lote: '',
    });
  };

  const handleEliminarProducto = (index: number) => {
    const nuevosProductos = productos.filter((_, i) => i !== index);
    setProductos(nuevosProductos);
    form.setValue('productos', nuevosProductos);
  };

  const calcularTotalUnidades = (): number => {
    return productos.reduce((sum, p) => sum + p.cantidadSolicitada, 0);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Agregar Productos */}
        <Card>
          <CardHeader>
            <CardTitle>Agregar Productos al Traslado</CardTitle>
            <CardDescription>
              Busca y agrega los productos que necesitas trasladar desde bodega
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Buscador de Producto */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Buscar Producto</label>
              <BuscadorProductos
                onSelect={(producto) =>
                  setProductoTemp({ ...productoTemp, producto })
                }
                placeholder="Buscar por código o nombre..."
              />
            </div>

            {/* Producto Seleccionado */}
            {productoTemp.producto && (
              <div className="rounded-lg border bg-blue-50 dark:bg-blue-950 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-medium">{productoTemp.producto.nombre}</p>
                      <p className="text-sm text-muted-foreground">
                        {productoTemp.producto.codigo} • {productoTemp.producto.categoria}
                      </p>
                    </div>
                  </div>
                  <Badge>{productoTemp.producto.unidadMedida}</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* Cantidad */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Cantidad *</label>
                    <Input
                      type="number"
                      min="1"
                      value={productoTemp.cantidad}
                      onChange={(e) =>
                        setProductoTemp({
                          ...productoTemp,
                          cantidad: parseInt(e.target.value) || 1,
                        })
                      }
                      placeholder="0"
                    />
                  </div>

                  {/* Lote */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Lote (opcional)</label>
                    <Input
                      value={productoTemp.lote}
                      onChange={(e) =>
                        setProductoTemp({
                          ...productoTemp,
                          lote: e.target.value,
                        })
                      }
                      placeholder="L2024-001"
                    />
                  </div>

                  {/* Botón Agregar */}
                  <div className="flex items-end">
                    <Button
                      type="button"
                      onClick={handleAgregarProducto}
                      className="w-full"
                      disabled={!productoTemp.producto || productoTemp.cantidad <= 0}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Error de validación */}
            {form.formState.errors.productos && (
              <p className="text-sm text-red-600">
                {form.formState.errors.productos.message}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Lista de Productos Agregados */}
        {productos.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Productos del Traslado</CardTitle>
              <CardDescription>
                {productos.length} producto(s) • {calcularTotalUnidades()} unidad(es) total
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead className="text-center">Cantidad</TableHead>
                      <TableHead className="text-center">Lote</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productos.map((producto, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <p className="font-medium">{producto.nombreProducto}</p>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge variant="outline" className="font-semibold">
                            {producto.cantidadSolicitada}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-center">
                          {producto.lote ? (
                            <Badge variant="secondary" className="font-mono text-xs">
                              {producto.lote}
                            </Badge>
                          ) : (
                            <span className="text-xs text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEliminarProducto(index)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Observaciones */}
        <Card>
          <CardHeader>
            <CardTitle>Observaciones</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="observaciones"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observaciones (opcional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Motivo del traslado, urgencia, notas adicionales..."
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
          </CardContent>
        </Card>

        {/* Resumen */}
        {productos.length > 0 && (
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resumen del traslado:</p>
                  <p className="text-lg font-semibold mt-1">
                    {productos.length} producto(s) • {calcularTotalUnidades()} unidad(es)
                  </p>
                </div>
                <ShoppingCart className="w-8 h-8 text-primary opacity-50" />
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
          <Button type="submit" disabled={loading || productos.length === 0}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Solicitar Traslado
          </Button>
        </div>
      </form>
    </Form>
  );
}