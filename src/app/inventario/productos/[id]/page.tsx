// src/app/inventario/productos/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Edit, Power, PowerOff, Trash2, Package, DollarSign, AlertTriangle, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useProductos } from '@/hooks/inventario/use-productos';
import {
  CATEGORIAS_PRODUCTOS,
  UNIDADES_MEDIDA,
  TIPOS_MEDICAMENTO,
  FORMAS_FARMACEUTICAS,
  VIAS_ADMINISTRACION,
} from '@/constants/inventario';

export default function DetalleProductoPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { productoActual, loading, obtenerPorId, eliminar, activar, desactivar } = useProductos();
  const [accionLoading, setAccionLoading] = useState(false);

  useEffect(() => {
    if (id) {
      obtenerPorId(id);
    }
  }, [id, obtenerPorId]);

  const handleEditar = () => {
    router.push(`/inventario/productos/${id}/editar`);
  };

  const handleEliminar = async () => {
    setAccionLoading(true);
    try {
      await eliminar(id);
      router.push('/inventario/productos');
      router.refresh();
    } catch (error) {
      console.error('Error al eliminar:', error);
    } finally {
      setAccionLoading(false);
    }
  };

  const handleToggleActivo = async () => {
    if (!productoActual) return;
    
    setAccionLoading(true);
    try {
      if (productoActual.activo) {
        await desactivar(id);
      } else {
        await activar(id);
      }
      // Recargar el producto para mostrar el nuevo estado
      await obtenerPorId(id);
    } catch (error) {
      console.error('Error al cambiar estado:', error);
    } finally {
      setAccionLoading(false);
    }
  };

  // Loading inicial
  if (loading && !productoActual) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
            <p className="text-muted-foreground">Cargando producto...</p>
          </div>
        </div>
      </div>
    );
  }

  // Producto no encontrado
  if (!productoActual && !loading) {
    return (
      <div className="container mx-auto py-6">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Producto no encontrado</CardTitle>
            <CardDescription>
              El producto que buscas no existe o fue eliminado.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => router.push('/inventario/productos')}
              className="w-full"
            >
              Volver a Productos
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!productoActual) return null;

  const categoriaLabel = CATEGORIAS_PRODUCTOS.find(c => c.value === productoActual.categoria)?.label;
  const unidadLabel = UNIDADES_MEDIDA.find(u => u.value === productoActual.unidadMedida)?.label;
  const tipoMedicamentoLabel = productoActual.tipoMedicamento 
    ? TIPOS_MEDICAMENTO.find(t => t.value === productoActual.tipoMedicamento)?.label 
    : null;
  const formaFarmaceuticaLabel = productoActual.formaFarmaceutica
    ? FORMAS_FARMACEUTICAS.find(f => f.value === productoActual.formaFarmaceutica)?.label
    : null;
  const viaAdministracionLabel = productoActual.viaAdministracion
    ? VIAS_ADMINISTRACION.find(v => v.value === productoActual.viaAdministracion)?.label
    : null;

  const margen = productoActual.precioCompra > 0
    ? ((productoActual.precioVenta - productoActual.precioCompra) / productoActual.precioCompra) * 100
    : 0;

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-bold">{productoActual.nombre}</h1>
              <Badge variant={productoActual.activo ? 'default' : 'secondary'}>
                {productoActual.activo ? 'Activo' : 'Inactivo'}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">
              Código: <span className="font-mono">{productoActual.codigo}</span>
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button 
            onClick={handleToggleActivo} 
            variant="outline"
            disabled={accionLoading}
          >
            {productoActual.activo ? (
              <>
                <PowerOff className="h-4 w-4 mr-2" />
                Desactivar
              </>
            ) : (
              <>
                <Power className="h-4 w-4 mr-2" />
                Activar
              </>
            )}
          </Button>
          
          <Button onClick={handleEditar} variant="outline" disabled={accionLoading}>
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Button>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" disabled={accionLoading}>
                <Trash2 className="h-4 w-4 mr-2" />
                Eliminar
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                <AlertDialogDescription>
                  Esta acción no se puede deshacer. El producto "{productoActual.nombre}" será eliminado permanentemente del sistema.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleEliminar} 
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Eliminar Permanentemente
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Información Básica */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Información Básica
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Categoría</p>
                  <p className="text-base font-semibold">{categoriaLabel}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Unidad de Medida</p>
                  <p className="text-base font-semibold">{unidadLabel}</p>
                </div>
              </div>

              {productoActual.descripcion && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Descripción</p>
                    <p className="text-base">{productoActual.descripcion}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Información de Medicamento */}
          {productoActual.categoria === 'medicamento' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Información de Medicamento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {tipoMedicamentoLabel && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tipo</p>
                      <p className="text-base font-semibold">{tipoMedicamentoLabel}</p>
                    </div>
                  )}
                  
                  {productoActual.principioActivo && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Principio Activo</p>
                      <p className="text-base font-semibold">{productoActual.principioActivo}</p>
                    </div>
                  )}

                  {productoActual.concentracion && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Concentración</p>
                      <p className="text-base font-semibold">{productoActual.concentracion}</p>
                    </div>
                  )}

                  {formaFarmaceuticaLabel && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Forma Farmacéutica</p>
                      <p className="text-base font-semibold">{formaFarmaceuticaLabel}</p>
                    </div>
                  )}

                  {viaAdministracionLabel && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Vía de Administración</p>
                      <p className="text-base font-semibold">{viaAdministracionLabel}</p>
                    </div>
                  )}
                </div>

                <Separator />
                <div className="flex items-center gap-2">
                  {productoActual.requiereReceta ? (
                    <Badge variant="destructive">Requiere Receta Médica</Badge>
                  ) : (
                    <Badge variant="secondary">Venta Libre</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Columna Lateral */}
        <div className="space-y-6">
          {/* Precios */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Precios
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Precio de Compra</p>
                <p className="text-2xl font-bold">${productoActual.precioCompra.toLocaleString('es-CL')}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Precio de Venta</p>
                <p className="text-2xl font-bold text-green-600">
                  ${productoActual.precioVenta.toLocaleString('es-CL')}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Margen de Ganancia</p>
                <p className={`text-lg font-semibold ${margen > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {margen.toFixed(1)}%
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Control de Stock */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Control de Stock
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Stock Mínimo</p>
                <p className="text-xl font-bold text-yellow-600">{productoActual.stockMinimo}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Alerta amarilla cuando esté por debajo
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Stock Crítico</p>
                <p className="text-xl font-bold text-red-600">{productoActual.stockCritico}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Alerta roja cuando esté por debajo
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Información del Sistema */}
          <Card>
            <CardHeader>
              <CardTitle>Información del Sistema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div>
                <p className="text-muted-foreground">Creado</p>
                <p className="font-medium">
                  {new Date(productoActual.createdAt).toLocaleDateString('es-CL', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-muted-foreground">Última actualización</p>
                <p className="font-medium">
                  {new Date(productoActual.updatedAt).toLocaleDateString('es-CL', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}