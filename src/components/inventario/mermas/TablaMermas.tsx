// src/components/inventario/mermas/TablaMermas.tsx
'use client';

import { useState } from 'react';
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
  XCircle,
  AlertTriangle,
  FileX,
} from 'lucide-react';
import type { Merma } from '@/lib/api/inventario/mermas';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TablaMermasProps {
  mermas: Merma[];
  onVerDetalle?: (merma: Merma) => void;
  onAprobar?: (merma: Merma) => void;
  onRechazar?: (merma: Merma) => void;
  mostrarAcciones?: boolean;
}

export function TablaMermas({
  mermas,
  onVerDetalle,
  onAprobar,
  onRechazar,
  mostrarAcciones = true,
}: TablaMermasProps) {
  const tipoMermaLabels: Record<string, string> = {
    vencimiento: 'Vencimiento',
    dano_fisico: 'Daño Físico',
    robo: 'Robo',
    extravio: 'Extravío',
    contaminacion: 'Contaminación',
    error_humano: 'Error Humano',
    otro: 'Otro',
  };

  const tipoMermaColors: Record<string, string> = {
    vencimiento: 'bg-orange-100 text-orange-800 border-orange-200',
    dano_fisico: 'bg-red-100 text-red-800 border-red-200',
    robo: 'bg-purple-100 text-purple-800 border-purple-200',
    extravio: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    contaminacion: 'bg-pink-100 text-pink-800 border-pink-200',
    error_humano: 'bg-blue-100 text-blue-800 border-blue-200',
    otro: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Origen</TableHead>
              <TableHead className="text-center">Cantidad</TableHead>
              <TableHead className="text-right">Costo</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead>Fecha</TableHead>
              {mostrarAcciones && <TableHead className="text-right">Acciones</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {mermas.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={mostrarAcciones ? 8 : 7}
                  className="text-center py-8 text-muted-foreground"
                >
                  <FileX className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay mermas registradas</p>
                </TableCell>
              </TableRow>
            ) : (
              mermas.map((merma) => (
                <TableRow key={merma.id}>
                  {/* Producto */}
                  <TableCell>
                    <div>
                      <p className="font-medium">{merma.producto.nombre}</p>
                      <p className="text-xs text-muted-foreground">
                        {merma.producto.codigo}
                      </p>
                      {merma.lote && (
                        <Badge variant="secondary" className="mt-1 text-xs font-mono">
                          {merma.lote}
                        </Badge>
                      )}
                    </div>
                  </TableCell>

                  {/* Tipo */}
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={tipoMermaColors[merma.tipo] || tipoMermaColors.otro}
                    >
                      {tipoMermaLabels[merma.tipo] || 'Otro'}
                    </Badge>
                  </TableCell>

                  {/* Origen */}
                  <TableCell>
                    <Badge variant="outline">
                      {merma.origen === 'bodega' ? 'Bodega' : 'Consulta'}
                    </Badge>
                  </TableCell>

                  {/* Cantidad */}
                  <TableCell className="text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-semibold text-red-600">{merma.cantidad}</span>
                      <span className="text-xs text-muted-foreground">
                        {merma.producto.unidadMedida}
                      </span>
                    </div>
                  </TableCell>

                  {/* Costo */}
                  <TableCell className="text-right">
                    <span className="font-semibold text-red-600">
                      ${Number(merma.costoTotal).toLocaleString()}
                    </span>
                  </TableCell>

                  {/* Estado */}
                  <TableCell className="text-center">
                    {merma.aprobada ? (
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Aprobada
                      </Badge>
                    ) : (
                      <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        Pendiente
                      </Badge>
                    )}
                  </TableCell>

                  {/* Fecha */}
                  <TableCell>
                    <div className="text-xs">
                      <p>
                        {format(new Date(merma.createdAt), 'dd/MM/yyyy', {
                          locale: es,
                        })}
                      </p>
                      <p className="text-muted-foreground">
                        {format(new Date(merma.createdAt), 'HH:mm', {
                          locale: es,
                        })}
                      </p>
                      {merma.fechaAprobacion && (
                        <p className="text-green-600 mt-1">
                          Aprob:{' '}
                          {format(new Date(merma.fechaAprobacion), 'dd/MM', {
                            locale: es,
                          })}
                        </p>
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
                            <DropdownMenuItem onClick={() => onVerDetalle(merma)}>
                              <Eye className="w-4 h-4 mr-2" />
                              Ver detalle
                            </DropdownMenuItem>
                          )}

                          {/* Aprobar (solo pendientes) */}
                          {!merma.aprobada && onAprobar && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => onAprobar(merma)}>
                                <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                                Aprobar
                              </DropdownMenuItem>
                            </>
                          )}

                          {/* Rechazar (solo pendientes) */}
                          {!merma.aprobada && onRechazar && (
                            <DropdownMenuItem
                              onClick={() => onRechazar(merma)}
                              className="text-red-600"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Rechazar
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}