// src/components/inventario/traslados/TablaTraslados.tsx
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
  CheckCircle,
  Truck,
  PackageCheck,
  XCircle,
  FileText,
} from 'lucide-react';
import { BadgeEstadoTraslado } from '../shared/BadgeEstadoTraslado';
import type { Traslado } from '@/lib/api/inventario/traslados';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TablaTrasladosProps {
  traslados: Traslado[];
  onVerDetalle?: (traslado: Traslado) => void;
  onAprobar?: (traslado: Traslado) => void;
  onMarcarEnTransito?: (traslado: Traslado) => void;
  onRecibir?: (traslado: Traslado) => void;
  onCancelar?: (traslado: Traslado) => void;
  mostrarAcciones?: boolean;
}

export function TablaTraslados({
  traslados,
  onVerDetalle,
  onAprobar,
  onMarcarEnTransito,
  onRecibir,
  onCancelar,
  mostrarAcciones = true,
}: TablaTrasladosProps) {
  const router = useRouter();

  // Calcular total de productos en un traslado
  const calcularTotalProductos = (traslado: Traslado): number => {
    return traslado.productos.reduce((sum, p) => sum + p.cantidadSolicitada, 0);
  };

  // Calcular productos aprobados
  const calcularProductosAprobados = (traslado: Traslado): number => {
    return traslado.productos.reduce(
      (sum, p) => sum + (p.cantidadAprobada || 0),
      0,
    );
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID / Fecha</TableHead>
              <TableHead>Solicitado por</TableHead>
              <TableHead className="text-center">Productos</TableHead>
              <TableHead className="text-center">Cantidad</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Fechas</TableHead>
              {mostrarAcciones && <TableHead className="text-right">Acciones</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {traslados.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={mostrarAcciones ? 7 : 6}
                  className="text-center py-8 text-muted-foreground"
                >
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay traslados registrados</p>
                </TableCell>
              </TableRow>
            ) : (
              traslados.map((traslado) => {
                const totalProductos = calcularTotalProductos(traslado);
                const productosAprobados = calcularProductosAprobados(traslado);

                return (
                  <TableRow key={traslado.id}>
                    {/* ID / Fecha */}
                    <TableCell>
                      <div>
                        <p className="font-mono text-xs text-muted-foreground">
                          #{traslado.id.slice(0, 8)}
                        </p>
                        <p className="text-sm">
                          {format(new Date(traslado.fechaSolicitud), 'dd/MM/yyyy', {
                            locale: es,
                          })}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(traslado.fechaSolicitud), 'HH:mm', {
                            locale: es,
                          })}
                        </p>
                      </div>
                    </TableCell>

                    {/* Solicitado por */}
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {traslado.solicitadoPor?.nombre || 'Usuario'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {traslado.solicitadoPor?.rol || '-'}
                        </p>
                      </div>
                    </TableCell>

                    {/* Productos */}
                    <TableCell className="text-center">
                      <Badge variant="outline">{traslado.productos.length} producto(s)</Badge>
                    </TableCell>

                    {/* Cantidad */}
                    <TableCell className="text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-semibold">{totalProductos}</span>
                        {traslado.estado !== 'pendiente' && productosAprobados > 0 && (
                          <span className="text-xs text-muted-foreground">
                            {productosAprobados !== totalProductos && (
                              <>Aprobado: {productosAprobados}</>
                            )}
                          </span>
                        )}
                      </div>
                    </TableCell>

                    {/* Estado */}
                    <TableCell>
                      <BadgeEstadoTraslado estado={traslado.estado} />
                    </TableCell>

                    {/* Fechas */}
                    <TableCell>
                      <div className="text-xs space-y-1">
                        {traslado.fechaAprobacion && (
                          <div className="flex items-center gap-1">
                            <CheckCircle className="w-3 h-3 text-blue-600" />
                            <span>
                              Aprob:{' '}
                              {format(new Date(traslado.fechaAprobacion), 'dd/MM', {
                                locale: es,
                              })}
                            </span>
                          </div>
                        )}
                        {traslado.fechaRecepcion && (
                          <div className="flex items-center gap-1">
                            <PackageCheck className="w-3 h-3 text-green-600" />
                            <span>
                              Recib:{' '}
                              {format(new Date(traslado.fechaRecepcion), 'dd/MM', {
                                locale: es,
                              })}
                            </span>
                          </div>
                        )}
                        {traslado.estado === 'pendiente' && (
                          <span className="text-muted-foreground">Esperando aprobación</span>
                        )}
                      </div>
                    </TableCell>

                    {/* Acciones */}
                    {mostrarAcciones && (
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

                            {/* Ver detalle */}
                            {onVerDetalle && (
                              <DropdownMenuItem onClick={() => onVerDetalle(traslado)}>
                                <Eye className="w-4 h-4 mr-2" />
                                Ver detalle
                              </DropdownMenuItem>
                            )}

                            <DropdownMenuSeparator />

                            {/* Aprobar (solo pendientes) */}
                            {traslado.estado === 'pendiente' && onAprobar && (
                              <DropdownMenuItem onClick={() => onAprobar(traslado)}>
                                <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                                Aprobar
                              </DropdownMenuItem>
                            )}

                            {/* Marcar en tránsito (solo aprobados) */}
                            {traslado.estado === 'aprobado' && onMarcarEnTransito && (
                              <DropdownMenuItem onClick={() => onMarcarEnTransito(traslado)}>
                                <Truck className="w-4 h-4 mr-2 text-purple-600" />
                                Marcar en tránsito
                              </DropdownMenuItem>
                            )}

                            {/* Recibir (solo en tránsito) */}
                            {traslado.estado === 'en_transito' && onRecibir && (
                              <DropdownMenuItem onClick={() => onRecibir(traslado)}>
                                <PackageCheck className="w-4 h-4 mr-2 text-green-600" />
                                Recibir
                              </DropdownMenuItem>
                            )}

                            {/* Cancelar (solo pendiente o aprobado) */}
                            {(traslado.estado === 'pendiente' ||
                              traslado.estado === 'aprobado') &&
                              onCancelar && (
                                <>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() => onCancelar(traslado)}
                                    className="text-red-600"
                                  >
                                    <XCircle className="w-4 h-4 mr-2" />
                                    Cancelar
                                  </DropdownMenuItem>
                                </>
                              )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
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