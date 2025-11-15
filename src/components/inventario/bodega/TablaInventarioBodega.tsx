// src/components/inventario/bodega/TablaInventarioBodega.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  MoreHorizontal,
  Plus,
  Minus,
  Eye,
  AlertTriangle,
  Package,
  Calendar,
  MapPin,
} from 'lucide-react';
import { BadgeNivelStock } from '../shared/BadgeNivelStock';
import type { InventarioBodega } from '@/lib/api/inventario/inventario-bodega';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TablaInventarioBodegaProps {
  inventario: InventarioBodega[];
  onAjustarStock?: (inventario: InventarioBodega) => void;
  onVerDetalles?: (inventario: InventarioBodega) => void;
}

export function TablaInventarioBodega({
  inventario,
  onAjustarStock,
  onVerDetalles,
}: TablaInventarioBodegaProps) {
  const router = useRouter();

  // Calcular nivel de stock
  const calcularNivelStock = (inv: InventarioBodega): 'normal' | 'bajo' | 'critico' | 'agotado' => {
    const { cantidad, producto } = inv;
    
    if (cantidad === 0) return 'agotado';
    if (cantidad <= producto.stockCritico) return 'critico';
    if (cantidad <= producto.stockMinimo) return 'bajo';
    return 'normal';
  };

  // Calcular días hasta vencimiento
  const diasHastaVencimiento = (fechaVencimiento?: string): number | null => {
    if (!fechaVencimiento) return null;
    const hoy = new Date();
    const vencimiento = new Date(fechaVencimiento);
    const diff = vencimiento.getTime() - hoy.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead className="text-center">Stock</TableHead>
              <TableHead className="text-center">Lote</TableHead>
              <TableHead className="text-center">Ubicación</TableHead>
              <TableHead className="text-center">Vencimiento</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventario.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay productos en bodega</p>
                </TableCell>
              </TableRow>
            ) : (
              inventario.map((inv) => {
                const nivelStock = calcularNivelStock(inv);
                const diasVencimiento = diasHastaVencimiento(inv.fechaVencimiento);
                const proximoAVencer = diasVencimiento !== null && diasVencimiento <= 30;

                return (
                  <TableRow key={inv.id}>
                    {/* Producto */}
                    <TableCell>
                      <div>
                        <p className="font-medium">{inv.producto.nombre}</p>
                        <p className="text-xs text-muted-foreground">
                          {inv.producto.codigo}
                        </p>
                      </div>
                    </TableCell>

                    {/* Categoría */}
                    <TableCell>
                      <Badge variant="outline">{inv.producto.categoria}</Badge>
                    </TableCell>

                    {/* Stock */}
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-bold text-lg">{inv.cantidad}</span>
                        <span className="text-xs text-muted-foreground">
                          {inv.producto.unidadMedida}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span>Mín: {inv.producto.stockMinimo}</span>
                          <span>|</span>
                          <span>Crít: {inv.producto.stockCritico}</span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Lote */}
                    <TableCell className="text-center">
                      {inv.lote ? (
                        <Badge variant="secondary" className="font-mono text-xs">
                          {inv.lote}
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
                    </TableCell>

                    {/* Ubicación */}
                    <TableCell className="text-center">
                      {inv.ubicacion ? (
                        <div className="flex items-center justify-center gap-1">
                          <MapPin className="w-3 h-3 text-muted-foreground" />
                          <span className="text-sm">{inv.ubicacion}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                      )}
                    </TableCell>

                    {/* Vencimiento */}
                    <TableCell className="text-center">
                      {inv.fechaVencimiento ? (
                        <div className="flex flex-col items-center gap-1">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-muted-foreground" />
                            <span className="text-sm">
                              {format(new Date(inv.fechaVencimiento), 'dd/MM/yyyy', {
                                locale: es,
                              })}
                            </span>
                          </div>
                          {proximoAVencer && (
                            <Badge
                              variant="destructive"
                              className="text-xs bg-orange-100 text-orange-800 border-orange-200"
                            >
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {diasVencimiento! > 0
                                ? `${diasVencimiento} días`
                                : 'Vencido'}
                            </Badge>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">Sin vencimiento</span>
                      )}
                    </TableCell>

                    {/* Estado */}
                    <TableCell className="text-center">
                      <BadgeNivelStock nivel={nivelStock} cantidad={inv.cantidad} />
                    </TableCell>

                    {/* Acciones */}
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          {onVerDetalles && (
                            <DropdownMenuItem onClick={() => onVerDetalles(inv)}>
                              <Eye className="w-4 h-4 mr-2" />
                              Ver detalles
                            </DropdownMenuItem>
                          )}
                          {onAjustarStock && (
                            <>
                              <DropdownMenuItem onClick={() => onAjustarStock(inv)}>
                                <Plus className="w-4 h-4 mr-2" />
                                Ajustar stock
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() =>
                              router.push(`/inventario/productos/${inv.producto.id}`)
                            }
                          >
                            <Package className="w-4 h-4 mr-2" />
                            Ver producto
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}