// src/components/inventario/stock/TablaStock.tsx
'use client';

import { useRouter } from 'next/navigation';
import { PackagePlus, PackageMinus, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BadgeNivelStock } from '../shared/BadgeNivelStock';
import type { InventarioBodegaApi } from '@/constants/inventario-stock';
import { CATEGORIAS_PRODUCTOS, UNIDADES_MEDIDA } from '@/constants/inventario';

interface TablaStockProps {
  inventario: InventarioBodegaApi[];
  onAjustar: (item: InventarioBodegaApi) => void;
  loading?: boolean;
}

export function TablaStock({ inventario, onAjustar, loading = false }: TablaStockProps) {
  const router = useRouter();

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-muted animate-pulse rounded" />
        ))}
      </div>
    );
  }

  if (inventario.length === 0) {
    return (
      <div className="text-center py-12">
        <PackageMinus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold mb-2">No hay productos en inventario</h3>
        <p className="text-sm text-muted-foreground">
          Los productos se agregarán automáticamente al ajustar el stock
        </p>
      </div>
    );
  }

  const categoriaLabel = (cat: string) =>
    CATEGORIAS_PRODUCTOS.find(c => c.value === cat)?.label || cat;

  const unidadLabel = (unidad: string) =>
    UNIDADES_MEDIDA.find(u => u.value === unidad)?.label || unidad;

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Producto</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead className="text-center">Stock Actual</TableHead>
            <TableHead className="text-center">Stock Mínimo</TableHead>
            <TableHead className="text-center">Estado</TableHead>
            <TableHead>Lote</TableHead>
            <TableHead>Ubicación</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inventario.map((item) => (
            <TableRow key={item.id}>
              {/* Producto */}
              <TableCell>
                <div>
                  <p className="font-medium">{item.producto.nombre}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.producto.codigo}
                  </p>
                </div>
              </TableCell>

              {/* Categoría */}
              <TableCell>
                <Badge variant="outline">
                  {categoriaLabel(item.producto.categoria)}
                </Badge>
              </TableCell>

              {/* Stock Actual */}
              <TableCell className="text-center">
                <div className="font-bold text-lg">
                  {item.cantidad}
                </div>
                <p className="text-xs text-muted-foreground">
                  {unidadLabel(item.producto.unidadMedida)}
                </p>
              </TableCell>

              {/* Stock Mínimo */}
              <TableCell className="text-center text-muted-foreground">
                {item.producto.stockMinimo}
              </TableCell>

              {/* Estado (Badge) */}
              <TableCell className="text-center">
                <BadgeNivelStock
                  cantidad={item.cantidad}
                  stockMinimo={item.producto.stockMinimo}
                  stockCritico={item.producto.stockCritico}
                />
              </TableCell>

              {/* Lote */}
              <TableCell>
                {item.lote ? (
                  <div>
                    <p className="text-sm font-medium">{item.lote}</p>
                    {item.fechaVencimiento && (
                      <p className="text-xs text-muted-foreground">
                        Vence: {new Date(item.fechaVencimiento).toLocaleDateString('es-CL')}
                      </p>
                    )}
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">Sin lote</span>
                )}
              </TableCell>

              {/* Ubicación */}
              <TableCell>
                {item.ubicacion ? (
                  <span className="text-sm">{item.ubicacion}</span>
                ) : (
                  <span className="text-muted-foreground text-sm">No especificada</span>
                )}
              </TableCell>

              {/* Acciones */}
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onAjustar(item)}
                    title="Ajustar stock"
                  >
                    <PackagePlus className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push(`/inventario/stock/historial?productoId=${item.productoId}`)}
                    title="Ver historial"
                  >
                    <History className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}