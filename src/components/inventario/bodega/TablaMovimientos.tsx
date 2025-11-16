// src/components/inventario/stock/TablaMovimientos.tsx
'use client';

import { useRouter } from 'next/navigation';
import { ArrowUp, ArrowDown, ExternalLink, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  LABELS_TIPO_MOVIMIENTO,
  LABELS_ORIGEN_DESTINO,
  type MovimientoInventario,
} from '@/constants/inventario-stock';

interface TablaMovimientosProps {
  movimientos: MovimientoInventario[];
  loading?: boolean;
  showProducto?: boolean;
}

export function TablaMovimientos({
  movimientos,
  loading = false,
  showProducto = true,
}: TablaMovimientosProps) {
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

  if (movimientos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No hay movimientos registrados</p>
      </div>
    );
  }

  const formatearFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-CL', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const esEntrada = (cantidad: number) => cantidad > 0;

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fecha</TableHead>
            {showProducto && <TableHead>Producto</TableHead>}
            <TableHead>Tipo</TableHead>
            <TableHead className="text-center">Cantidad</TableHead>
            <TableHead>Origen → Destino</TableHead>
            <TableHead>Usuario</TableHead>
            <TableHead>Observaciones</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {movimientos.map((mov) => (
            <TableRow key={mov.id}>
              {/* Fecha */}
              <TableCell className="whitespace-nowrap">
                {formatearFecha(mov.createdAt)}
              </TableCell>

              {/* Producto */}
              {showProducto && (
                <TableCell>
                  <div>
                    <p className="font-medium text-sm">{mov.producto.nombre}</p>
                    <p className="text-xs text-muted-foreground">
                      {mov.producto.codigo}
                    </p>
                  </div>
                </TableCell>
              )}

              {/* Tipo */}
              <TableCell>
                <Badge variant="outline" className="whitespace-nowrap">
                  {LABELS_TIPO_MOVIMIENTO[mov.tipo]}
                </Badge>
              </TableCell>

              {/* Cantidad */}
              <TableCell className="text-center">
                <div className="flex items-center justify-center gap-1">
                  {esEntrada(mov.cantidad) ? (
                    <ArrowUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDown className="h-4 w-4 text-red-500" />
                  )}
                  <span
                    className={`font-bold ${
                      esEntrada(mov.cantidad) ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {esEntrada(mov.cantidad) ? '+' : ''}
                    {mov.cantidad}
                  </span>
                  <span className="text-xs text-muted-foreground ml-1">
                    {mov.producto.unidadMedida}
                  </span>
                </div>
              </TableCell>

              {/* Origen → Destino */}
              <TableCell className="whitespace-nowrap">
                <div className="flex items-center gap-1 text-sm">
                  <span>{LABELS_ORIGEN_DESTINO[mov.origen]}</span>
                  <span className="text-muted-foreground">→</span>
                  <span>{LABELS_ORIGEN_DESTINO[mov.destino]}</span>
                </div>
              </TableCell>

              {/* Usuario */}
              <TableCell>
                {mov.realizadoPor ? (
                  <div className="flex items-center gap-1 text-sm">
                    <User className="h-3 w-3 text-muted-foreground" />
                    <span>{mov.realizadoPor.correo.split('@')[0]}</span>
                  </div>
                ) : (
                  <span className="text-muted-foreground text-sm">Sistema</span>
                )}
              </TableCell>

              {/* Observaciones */}
              <TableCell>
                {mov.observaciones ? (
                  <p className="text-sm max-w-xs truncate" title={mov.observaciones}>
                    {mov.observaciones}
                  </p>
                ) : (
                  <span className="text-muted-foreground text-sm">-</span>
                )}
              </TableCell>

              {/* Acciones */}
              <TableCell className="text-right">
                {mov.atencionId && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push(`/veterinario/atenciones/${mov.atencionId}`)}
                    title="Ver atención"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}