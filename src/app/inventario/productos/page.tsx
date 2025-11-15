'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Package } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useProductos } from '@/hooks/inventario/use-productos';
import { TablaProductos } from '@/components/inventario/productos/TablaProductos';
import { FiltrosProductos } from '@/components/inventario/productos/FiltrosProductos';
import { EstadisticasCard } from '@/components/inventario/shared/EstadisticasCard';
import { Paginacion } from '@/components/inventario/shared/Paginacion';
import type { FiltrosProductos as FiltrosProductosType } from '@/lib/api/inventario/productos';

export default function ProductosPage() {
  const router = useRouter();
  
  // Estado para filtros
  const [filtros, setFiltros] = useState<FiltrosProductosType>({
    busqueda: '',
    categoria: '',
    activo: true,
    limite: 10,
    pagina: 1,
  });

  // Hook personalizado para productos
  const {
    productos,
    loading,
    total,
    pagina,
    totalPaginas,
    obtenerTodos,
  } = useProductos();

  // Cargar productos cuando cambian los filtros
  useEffect(() => {
    obtenerTodos(filtros);
  }, [filtros, obtenerTodos]);

  // Handlers
  const handleNuevoProducto = () => {
    router.push('/inventario/productos/nuevo');
  };

  const handleProductoActualizado = () => {
    // Recargar la lista cuando se actualiza un producto
    obtenerTodos(filtros);
  };

  const handleFiltrosChange = (nuevosFiltros: Partial<FiltrosProductosType>) => {
    setFiltros(prev => ({
      ...prev,
      ...nuevosFiltros,
    }));
  };

  const handlePaginaChange = (nuevaPagina: number) => {
    setFiltros(prev => ({ ...prev, pagina: nuevaPagina }));
  };

  const handleLimiteChange = (nuevoLimite: number) => {
    setFiltros(prev => ({ ...prev, limite: nuevoLimite, pagina: 1 }));
  };

  // Calcular estadísticas básicas desde los productos
  const productosActivos = productos.filter(p => p.activo).length;
  const productosInactivos = productos.filter(p => !p.activo).length;

  // Renderizado de loading
  if (loading && !productos.length) {
    return (
      <div className="container mx-auto py-6 space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-40" />
        </div>
        
        <div className="grid gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>

        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-64" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Productos</h1>
          <p className="text-muted-foreground">
            Gestiona el catálogo de productos de tu veterinaria
          </p>
        </div>
        <Button onClick={handleNuevoProducto} size="lg">
          <Plus className="mr-2 h-5 w-5" />
          Nuevo Producto
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <EstadisticasCard
          titulo="Total Productos"
          valor={total}
          icon={Package}
          descripcion={`${productosActivos} activos`}
        />
        <EstadisticasCard
          titulo="Productos Activos"
          valor={productosActivos}
          icon={Package}
          descripcion="Disponibles para venta"
          className="border-green-500/50"
        />
        <EstadisticasCard
          titulo="Productos Inactivos"
          valor={productosInactivos}
          icon={Package}
          descripcion="No disponibles"
          className="border-gray-500/50"
        />
        <EstadisticasCard
          titulo="En esta página"
          valor={productos.length}
          icon={Package}
          descripcion={`de ${total} total`}
        />
      </div>

      {/* Error */}
      {loading && productos.length === 0 ? null : null}

      {/* Filtros y Tabla */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Productos</CardTitle>
          <CardDescription>
            {total} producto{total !== 1 ? 's' : ''} en total
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filtros */}
          <FiltrosProductos
            filtros={filtros}
            onFiltrosChange={handleFiltrosChange}
          />

          {/* Tabla */}
          {productos.length > 0 ? (
            <>
              <TablaProductos
                productos={productos}
                onProductoActualizado={handleProductoActualizado}
              />
              
              {/* Paginación */}
              <Paginacion
                paginaActual={pagina}
                totalPaginas={totalPaginas}
                total={total}
                limite={filtros.limite || 10}
                onPaginaChange={handlePaginaChange}
                onLimiteChange={handleLimiteChange}
              />
            </>
          ) : loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16" />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Package className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No hay productos</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {filtros.busqueda || filtros.categoria
                  ? 'No se encontraron productos con los filtros aplicados.'
                  : 'Comienza agregando tu primer producto al inventario.'}
              </p>
              {!filtros.busqueda && !filtros.categoria && (
                <Button onClick={handleNuevoProducto}>
                  <Plus className="mr-2 h-4 w-4" />
                  Agregar Primer Producto
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}