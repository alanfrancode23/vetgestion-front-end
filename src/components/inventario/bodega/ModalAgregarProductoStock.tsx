// src/components/inventario/stock/ModalAgregarProductoStock.tsx
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, PackagePlus } from 'lucide-react';
import type { Producto } from '@/constants/inventario';
import type { AjustarInventarioDto } from '@/constants/inventario-stock';

const agregarProductoSchema = z.object({
  productoId: z.string().min(1, 'Debes seleccionar un producto'),
  cantidad: z.number().int().positive('La cantidad debe ser mayor a 0'),
  lote: z.string().optional(),
  fechaVencimiento: z.string().optional(),
  ubicacion: z.string().optional(),
  observaciones: z.string().optional(),
});

type FormValues = z.infer<typeof agregarProductoSchema>;

interface ModalAgregarProductoStockProps {
  open: boolean;
  onClose: () => void;
  productos: Producto[];
  onSubmit: (dto: AjustarInventarioDto) => Promise<void>;
  loading?: boolean;
}

export function ModalAgregarProductoStock({
  open,
  onClose,
  productos,
  onSubmit,
  loading = false,
}: ModalAgregarProductoStockProps) {
  const [busqueda, setBusqueda] = useState('');
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(agregarProductoSchema),
    defaultValues: {
      productoId: '',
      cantidad: 0,
      lote: '',
      fechaVencimiento: '',
      ubicacion: '',
      observaciones: '',
    },
  });

  // Reset form cuando se abre el modal
  useEffect(() => {
    if (open) {
      form.reset({
        productoId: '',
        cantidad: 0,
        lote: '',
        fechaVencimiento: '',
        ubicacion: '',
        observaciones: '',
      });
      setBusqueda('');
      setProductoSeleccionado(null);
    }
  }, [open, form]);

  // Filtrar productos por búsqueda
  const productosFiltrados = productos.filter(p => 
    p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleSeleccionarProducto = (producto: Producto) => {
    setProductoSeleccionado(producto);
    form.setValue('productoId', producto.id);
    setBusqueda('');
  };

  const handleSubmit = async (data: FormValues) => {
    try {
      await onSubmit({
        productoId: data.productoId,
        cantidad: data.cantidad, // Siempre positivo (entrada)
        lote: data.lote || undefined,
        fechaVencimiento: data.fechaVencimiento || undefined,
        ubicacion: data.ubicacion || undefined,
        observaciones: data.observaciones || undefined,
      });
      onClose();
    } catch (error) {
      // El error ya se maneja en el hook
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <PackagePlus className="h-5 w-5" />
            Agregar Producto a Inventario
          </DialogTitle>
          <DialogDescription>
            Registra un producto existente en el inventario de bodega
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          {/* Selección de Producto */}
          <div className="space-y-3">
            <Label htmlFor="buscarProducto">Seleccionar Producto *</Label>
            
            {!productoSeleccionado ? (
              <div className="space-y-3">
                {/* Buscador */}
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="buscarProducto"
                    placeholder="Buscar por nombre o código..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="pl-9"
                  />
                </div>

                {/* Lista de productos */}
                {busqueda && (
                  <div className="border rounded-lg max-h-60 overflow-y-auto">
                    {productosFiltrados.length === 0 ? (
                      <div className="p-4 text-center text-sm text-muted-foreground">
                        No se encontraron productos
                      </div>
                    ) : (
                      <div className="divide-y">
                        {productosFiltrados.map((producto) => (
                          <button
                            key={producto.id}
                            type="button"
                            onClick={() => handleSeleccionarProducto(producto)}
                            className="w-full p-3 text-left hover:bg-muted transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium">{producto.nombre}</p>
                                <p className="text-xs text-muted-foreground">
                                  {producto.codigo}
                                </p>
                              </div>
                              <Badge variant="outline">
                                {producto.categoria}
                              </Badge>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              // Producto seleccionado
              <div className="border rounded-lg p-4 bg-muted/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{productoSeleccionado.nombre}</p>
                    <p className="text-sm text-muted-foreground">
                      {productoSeleccionado.codigo}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setProductoSeleccionado(null);
                      form.setValue('productoId', '');
                    }}
                  >
                    Cambiar
                  </Button>
                </div>
              </div>
            )}
            {form.formState.errors.productoId && (
              <p className="text-sm text-red-500">
                {form.formState.errors.productoId.message}
              </p>
            )}
          </div>

          {/* Cantidad Inicial */}
          <div className="space-y-2">
            <Label htmlFor="cantidad">Cantidad Inicial *</Label>
            <Input
              id="cantidad"
              type="number"
              min="1"
              {...form.register('cantidad', { valueAsNumber: true })}
              placeholder="0"
              disabled={loading || !productoSeleccionado}
            />
            {form.formState.errors.cantidad && (
              <p className="text-sm text-red-500">
                {form.formState.errors.cantidad.message}
              </p>
            )}
          </div>

          {/* Información Adicional */}
          <div className="space-y-4">
            <h4 className="font-medium">Información Adicional (Opcional)</h4>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lote">Lote</Label>
                <Input
                  id="lote"
                  {...form.register('lote')}
                  placeholder="LOT-2025-001"
                  disabled={loading || !productoSeleccionado}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechaVencimiento">Fecha de Vencimiento</Label>
                <Input
                  id="fechaVencimiento"
                  type="date"
                  {...form.register('fechaVencimiento')}
                  disabled={loading || !productoSeleccionado}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ubicacion">Ubicación en Bodega</Label>
              <Input
                id="ubicacion"
                {...form.register('ubicacion')}
                placeholder="Estante A-3, Nivel 2"
                disabled={loading || !productoSeleccionado}
              />
            </div>
          </div>

          {/* Observaciones */}
          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea
              id="observaciones"
              {...form.register('observaciones')}
              placeholder="Stock inicial, compra a proveedor, etc..."
              rows={3}
              disabled={loading || !productoSeleccionado}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading || !productoSeleccionado}>
              {loading ? 'Agregando...' : 'Agregar a Inventario'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}