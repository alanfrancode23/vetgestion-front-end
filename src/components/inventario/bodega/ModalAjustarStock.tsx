// src/components/inventario/stock/ModalAjustarStock.tsx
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { BadgeNivelStock } from '../shared/BadgeNivelStock';
import { AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import type { InventarioBodegaApi, AjustarInventarioDto } from '@/constants/inventario-stock';

const ajustarStockSchema = z.object({
  tipo: z.enum(['entrada', 'salida'], {
    message: 'Selecciona el tipo de ajuste',
  }),
  cantidad: z.number().int().positive('La cantidad debe ser mayor a 0'),
  lote: z.string().optional(),
  fechaVencimiento: z.string().optional(),
  ubicacion: z.string().optional(),
  observaciones: z.string().optional(),
});

type FormValues = z.infer<typeof ajustarStockSchema>;

interface ModalAjustarStockProps {
  open: boolean;
  onClose: () => void;
  inventario: InventarioBodegaApi | null;
  onSubmit: (dto: AjustarInventarioDto) => Promise<void>;
  loading?: boolean;
}

export function ModalAjustarStock({
  open,
  onClose,
  inventario,
  onSubmit,
  loading = false,
}: ModalAjustarStockProps) {
  const [previewStock, setPreviewStock] = useState(0);

  const form = useForm<FormValues>({
    resolver: zodResolver(ajustarStockSchema),
    defaultValues: {
      tipo: 'entrada',
      cantidad: 0,
      lote: '',
      fechaVencimiento: '',
      ubicacion: '',
      observaciones: '',
    },
  });

  const tipoSeleccionado = form.watch('tipo');
  const cantidadIngresada = form.watch('cantidad') || 0;

  // Calcular preview del nuevo stock
  useEffect(() => {
    if (!inventario) return;
    
    const cantidadFinal = tipoSeleccionado === 'entrada'
      ? inventario.cantidad + cantidadIngresada
      : inventario.cantidad - cantidadIngresada;

    setPreviewStock(Math.max(0, cantidadFinal));
  }, [inventario, tipoSeleccionado, cantidadIngresada]);

  // Reset form cuando cambia el inventario
  useEffect(() => {
    if (inventario && open) {
      form.reset({
        tipo: 'entrada',
        cantidad: 0,
        lote: inventario.lote || '',
        fechaVencimiento: inventario.fechaVencimiento 
          ? new Date(inventario.fechaVencimiento).toISOString().split('T')[0]
          : '',
        ubicacion: inventario.ubicacion || '',
        observaciones: '',
      });
      setPreviewStock(inventario.cantidad);
    }
  }, [inventario, open, form]);

  const handleSubmit = async (data: FormValues) => {
    if (!inventario) return;

    const cantidadFinal = data.tipo === 'entrada' ? data.cantidad : -data.cantidad;

    // Validar que no quede negativo
    if (inventario.cantidad + cantidadFinal < 0) {
      form.setError('cantidad', {
        message: `Stock insuficiente. Disponible: ${inventario.cantidad}`,
      });
      return;
    }

    try {
      await onSubmit({
        productoId: inventario.productoId,
        cantidad: cantidadFinal,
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

  if (!inventario) return null;

  const stockInsuficiente = tipoSeleccionado === 'salida' && cantidadIngresada > inventario.cantidad;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Ajustar Stock</DialogTitle>
          <DialogDescription>
            {inventario.producto.nombre} - {inventario.producto.codigo}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          {/* Stock Actual */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Stock Actual</span>
              <BadgeNivelStock
                cantidad={inventario.cantidad}
                stockMinimo={inventario.producto.stockMinimo}
                stockCritico={inventario.producto.stockCritico}
              />
            </div>
            <p className="text-3xl font-bold">{inventario.cantidad}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {inventario.producto.unidadMedida}
            </p>
          </div>

          {/* Tipo de Ajuste */}
          <div className="space-y-3">
            <Label>Tipo de Ajuste *</Label>
            <RadioGroup
              value={form.watch('tipo')}
              onValueChange={(value) => form.setValue('tipo', value as 'entrada' | 'salida')}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem
                  value="entrada"
                  id="entrada"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="entrada"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <TrendingUp className="h-6 w-6 mb-2 text-green-500" />
                  <span className="font-semibold">Entrada</span>
                  <span className="text-xs text-muted-foreground">Agregar stock</span>
                </Label>
              </div>

              <div>
                <RadioGroupItem
                  value="salida"
                  id="salida"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="salida"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                >
                  <TrendingDown className="h-6 w-6 mb-2 text-red-500" />
                  <span className="font-semibold">Salida</span>
                  <span className="text-xs text-muted-foreground">Retirar stock</span>
                </Label>
              </div>
            </RadioGroup>
            {form.formState.errors.tipo && (
              <p className="text-sm text-red-500">{form.formState.errors.tipo.message}</p>
            )}
          </div>

          {/* Cantidad */}
          <div className="space-y-2">
            <Label htmlFor="cantidad">
              Cantidad a {tipoSeleccionado === 'entrada' ? 'agregar' : 'retirar'} *
            </Label>
            <Input
              id="cantidad"
              type="number"
              min="1"
              {...form.register('cantidad', { valueAsNumber: true })}
              placeholder="0"
              disabled={loading}
            />
            {form.formState.errors.cantidad && (
              <p className="text-sm text-red-500">
                {form.formState.errors.cantidad.message}
              </p>
            )}
            {stockInsuficiente && (
              <div className="flex items-start gap-2 text-sm text-red-500">
                <AlertCircle className="h-4 w-4 mt-0.5" />
                <span>Stock insuficiente. Disponible: {inventario.cantidad}</span>
              </div>
            )}
          </div>

          <Separator />

          {/* Información Adicional (Solo para entradas) */}
          {tipoSeleccionado === 'entrada' && (
            <div className="space-y-4">
              <h4 className="font-medium">Información Adicional (Opcional)</h4>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="lote">Lote</Label>
                  <Input
                    id="lote"
                    {...form.register('lote')}
                    placeholder="LOT-2025-001"
                    disabled={loading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fechaVencimiento">Fecha de Vencimiento</Label>
                  <Input
                    id="fechaVencimiento"
                    type="date"
                    {...form.register('fechaVencimiento')}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ubicacion">Ubicación en Bodega</Label>
                <Input
                  id="ubicacion"
                  {...form.register('ubicacion')}
                  placeholder="Estante A-3, Nivel 2"
                  disabled={loading}
                />
              </div>
            </div>
          )}

          {/* Observaciones */}
          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea
              id="observaciones"
              {...form.register('observaciones')}
              placeholder="Motivo del ajuste..."
              rows={3}
              disabled={loading}
            />
          </div>

          {/* Preview del Nuevo Stock */}
          <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  Nuevo Stock
                </p>
                <p className="text-2xl font-bold">{previewStock}</p>
              </div>
              <BadgeNivelStock
                cantidad={previewStock}
                stockMinimo={inventario.producto.stockMinimo}
                stockCritico={inventario.producto.stockCritico}
                showIcon={false}
              />
            </div>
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
            <Button type="submit" disabled={loading || stockInsuficiente}>
              {loading ? 'Guardando...' : 'Ajustar Stock'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}