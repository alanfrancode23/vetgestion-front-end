// src/components/inventario/productos/TablaProductos.tsx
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
  Edit,
  Trash2,
  Eye,
  Power,
  PowerOff,
  Package,
} from 'lucide-react';
import type { Producto } from '@/lib/api/inventario/productos';
import { useProductos } from '@/hooks/inventario/use-productos';

interface TablaProductosProps {
  productos: Producto[];
  onProductoActualizado?: () => void;
}

export function TablaProductos({ productos, onProductoActualizado }: TablaProductosProps) {
  const router = useRouter();
  const { desactivar, activar, eliminar } = useProductos();
  const [productoAEliminar, setProductoAEliminar] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDesactivar = async (producto: Producto) => {
    try {
      setLoading(true);
      await desactivar(producto.id);
      onProductoActualizado?.();
    } catch (error) {
      console.error('Error al desactivar:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleActivar = async (producto: Producto) => {
    try {
      setLoading(true);
      await activar(producto.id);
      onProductoActualizado?.();
    } catch (error) {
      console.error('Error al activar:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminar = async () => {
    if (!productoAEliminar) return;

    try {
      setLoading(true);
      await eliminar(productoAEliminar.id);
      setProductoAEliminar(null);
      onProductoActualizado?.();
    } catch (error) {
      console.error('Error al eliminar:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead className="text-right">Precio Compra</TableHead>
              <TableHead className="text-right">Precio Venta</TableHead>
              <TableHead className="text-center">Stock Mín.</TableHead>
              <TableHead className="text-center">Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No hay productos registrados</p>
                </TableCell>
              </TableRow>
            ) : (
              productos.map((producto) => (
                <TableRow key={producto.id}>
                  <TableCell className="font-mono text-sm">{producto.codigo}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{producto.nombre}</p>
                      {producto.descripcion && (
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {producto.descripcion}
                        </p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{producto.categoria}</Badge>
                  </TableCell>
                  <TableCell className="text-sm">{producto.unidadMedida}</TableCell>
                  <TableCell className="text-right font-medium">
                    ${producto.precioCompra.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right font-medium text-green-600">
                    ${producto.precioVenta.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-center">{producto.stockMinimo}</TableCell>
                  <TableCell className="text-center">
                    {producto.activo ? (
                      <Badge className="bg-green-100 text-green-800">Activo</Badge>
                    ) : (
                      <Badge variant="secondary">Inactivo</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" disabled={loading}>
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => router.push(`/inventario/productos/${producto.id}`)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Ver detalles
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            router.push(`/inventario/productos/${producto.id}/editar`)
                          }
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {producto.activo ? (
                          <DropdownMenuItem onClick={() => handleDesactivar(producto)}>
                            <PowerOff className="w-4 h-4 mr-2" />
                            Desactivar
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onClick={() => handleActivar(producto)}>
                            <Power className="w-4 h-4 mr-2" />
                            Activar
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => setProductoAEliminar(producto)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Alert Dialog para confirmar eliminación */}
      <AlertDialog
        open={!!productoAEliminar}
        onOpenChange={() => setProductoAEliminar(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará permanentemente el producto{' '}
              <span className="font-semibold">{productoAEliminar?.nombre}</span> y no se
              puede deshacer. Solo es posible si no tiene movimientos asociados.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={loading}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleEliminar}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Eliminando...' : 'Eliminar'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}