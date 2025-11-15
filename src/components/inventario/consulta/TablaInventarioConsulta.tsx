// src/components/inventario/consulta/TablaInventarioConsulta.tsx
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
  MoreHorizontal,
  Eye,
  AlertTriangle,
  Package,
  Calendar,
  ShoppingCart,
} from 'lucide-react';
import { BadgeNivelStock } from '../shared/BadgeNivelStock';
import type { InventarioConsulta } from '@/lib/api/inventario/inventario-consulta';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TablaInventarioConsultaProps {
  inventario: InventarioConsulta[];
  onSolicitarTraslado?: (inventario: InventarioConsulta) => void;
  onVerDetalles?: (inventario: InventarioConsulta) => void;
}

export function TablaInventarioConsulta({
  inventario,
  onSolicitarTraslado,
  onVerDetalles,
}: TablaInventarioConsultaProps) {
  const router = useRouter();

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
              <TableHead className="text-center">Stock Disponible</TableHead>
              <TableHead className="text-center">Lote</TableHead>
              <TableHead className="text-center">Vencimiento</TableHead>
              <TableHead className="text-center">Nivel Stock</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventario.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay productos en consulta</p>
                  <p className="text-sm mt-1">Solicita un traslado desde bodega</p>
                </TableCell>
              </TableRow>
            ) : (
              inventario.map((inv) => {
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
                        {inv.producto.requiereReceta && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Requiere receta
                          </Badge>
                        )}
                      </div>
                    </TableCell>

                    {/* Categoría */}
                    <TableCell>
                      <Badge variant="outline">{inv.producto.categoria}</Badge>
                    </TableCell>

                    {/* Stock Disponible */}
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className={`font-bold text-lg ${
                            inv.cantidad === 0
                              ? 'text-red-600'
                              : inv.nivelStock === 'critico'
                              ? 'text-orange-600'
                              : inv.nivelStock === 'bajo'
                              ? 'text-yellow-600'
                              : 'text-green-600'
                          }`}
                        >
                          {inv.cantidad}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {inv.producto.unidadMedida}
                        </span>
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

                    {/* Nivel Stock */}
                    <TableCell className="text-center">
                      <BadgeNivelStock nivel={inv.nivelStock} />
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
                          {onSolicitarTraslado && (
                            <DropdownMenuItem onClick={() => onSolicitarTraslado(inv)}>
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Solicitar traslado
                            </DropdownMenuItem>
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