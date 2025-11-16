// src/app/inventario/stock/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Package, Warehouse, Calendar, TrendingUp, PackagePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EstadisticasCard } from '@/components/inventario/shared/EstadisticasCard';
import { Paginacion } from '@/components/inventario/shared/Paginacion';
import { TablaStock } from '@/components/inventario/bodega/TablaStock';
import { FiltrosStock } from '@/components/inventario/bodega/FiltrosStock';
import { ModalAjustarStock } from '@/components/inventario/bodega/ModalAjustarStock';
import { ModalAgregarProductoStock } from '@/components/inventario/bodega/ModalAgregarProductoStock';
import { useInventarioBodega } from '@/hooks/inventario/use-inventario-bodega';
import { useProductos } from '@/hooks/inventario/use-productos';
import type { InventarioBodegaApi, FiltrosInventario } from '@/constants/inventario-stock';

export default function StockPage() {
  const router = useRouter();
  const [tabActual, setTabActual] = useState<'bodega' | 'consulta'>('bodega');
  
  // Estado de filtros
  const [filtros, setFiltros] = useState<FiltrosInventario>({
    busqueda: '',
    categoria: '',
    soloDisponibles: false,
    alertasStock: false,
    pagina: 1,
    limite: 10,
  });

  // Modal de ajuste
  const [modalAjustarOpen, setModalAjustarOpen] = useState(false);
  const [inventarioSeleccionado, setInventarioSeleccionado] = useState<InventarioBodegaApi | null>(null);

  // Modal de agregar producto
  const [modalAgregarOpen, setModalAgregarOpen] = useState(false);

  // Hook de inventario bodega
  const {
    inventario,
    loading,
    total,
    pagina,
    totalPaginas,
    obtenerTodo,
    ajustar,
  } = useInventarioBodega();

  // Hook de productos (para el modal de agregar)
  const { productos, obtenerTodos: obtenerProductos } = useProductos();

  // Cargar inventario cuando cambian filtros
  useEffect(() => {
    obtenerTodo(filtros);
  }, [filtros, obtenerTodo]);

  // Cargar productos cuando se abre el modal de agregar
  useEffect(() => {
    if (modalAgregarOpen) {
      obtenerProductos({ activo: true });
    }
  }, [modalAgregarOpen, obtenerProductos]);

  // Handlers
  const handleFiltrosChange = (nuevosFiltros: Partial<FiltrosInventario>) => {
    setFiltros(prev => ({
      ...prev,
      ...nuevosFiltros,
      pagina: nuevosFiltros.pagina || 1, // Reset página al cambiar filtros
    }));
  };

  const handlePaginaChange = (nuevaPagina: number) => {
    setFiltros(prev => ({ ...prev, pagina: nuevaPagina }));
  };

  const handleLimiteChange = (nuevoLimite: number) => {
    setFiltros(prev => ({ ...prev, limite: nuevoLimite, pagina: 1 }));
  };

  const handleAbrirModalAjustar = (item: InventarioBodegaApi) => {
    setInventarioSeleccionado(item);
    setModalAjustarOpen(true);
  };

  const handleCerrarModal = () => {
    setModalAjustarOpen(false);
    setInventarioSeleccionado(null);
  };

  const handleAjustarStock = async (dto: any) => {
    try {
      await ajustar(dto);
      handleCerrarModal();
      // Forzar recarga después de cerrar modal
      setTimeout(async () => {
        await obtenerTodo(filtros);
      }, 300);
    } catch (error) {
      // Si hay error, recargar de todas formas para mostrar estado real
      await obtenerTodo(filtros);
    }
  };

  const handleAgregarProducto = async (dto: any) => {
    try {
      await ajustar(dto);
      setModalAgregarOpen(false);
      // Forzar recarga después de cerrar modal
      setTimeout(async () => {
        await obtenerTodo(filtros);
      }, 300);
    } catch (error) {
      // Si hay error, recargar de todas formas
      await obtenerTodo(filtros);
    }
  };

  // Calcular estadísticas
  const productosConStock = inventario.filter(i => i.cantidad > 0).length;
  const productosSinStock = inventario.filter(i => i.cantidad === 0).length;
  const productosStockBajo = inventario.filter(
    i => i.cantidad > 0 && i.cantidad <= i.producto.stockMinimo
  ).length;
  const productosStockCritico = inventario.filter(
    i => i.cantidad > 0 && i.cantidad <= i.producto.stockCritico
  ).length;

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Control de Stock</h1>
          <p className="text-muted-foreground">
            Gestiona el inventario de bodega y consulta
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setModalAgregarOpen(true)}
          >
            <PackagePlus className="mr-2 h-4 w-4" />
            Agregar Producto
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push('/inventario/stock/historial')}
          >
            <Calendar className="mr-2 h-4 w-4" />
            Ver Historial
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push('/inventario/productos')}
          >
            <Package className="mr-2 h-4 w-4" />
            Productos
          </Button>
        </div>
      </div>

      {/* Estadísticas Generales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <EstadisticasCard
          titulo="Total Productos"
          valor={total}
          icon={Package}
          descripcion={`${productosConStock} con stock`}
        />
        <EstadisticasCard
          titulo="Stock Bajo"
          valor={productosStockBajo}
          icon={TrendingUp}
          descripcion="Requieren reabastecimiento"
          className="border-yellow-500/50"
        />
        <EstadisticasCard
          titulo="Stock Crítico"
          valor={productosStockCritico}
          icon={TrendingUp}
          descripcion="Urgente reabastecer"
          className="border-red-500/50"
        />
        <EstadisticasCard
          titulo="Sin Stock"
          valor={productosSinStock}
          icon={Package}
          descripcion="Productos agotados"
          className="border-gray-500/50"
        />
      </div>

      {/* Tabs: Bodega / Consulta */}
      <Tabs value={tabActual} onValueChange={(v) => setTabActual(v as 'bodega' | 'consulta')}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="bodega" className="flex items-center gap-2">
            <Warehouse className="h-4 w-4" />
            Bodega Principal
          </TabsTrigger>
          <TabsTrigger value="consulta" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Stock Consulta
          </TabsTrigger>
        </TabsList>

        {/* Tab Bodega */}
        <TabsContent value="bodega" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventario de Bodega</CardTitle>
              <CardDescription>
                Stock principal y almacenamiento de productos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Filtros */}
              <FiltrosStock
                filtros={filtros}
                onFiltrosChange={handleFiltrosChange}
                showNivelStock={false}
              />

              {/* Tabla */}
              <TablaStock
                inventario={inventario}
                onAjustar={handleAbrirModalAjustar}
                loading={loading}
              />

              {/* Paginación */}
              {inventario.length > 0 && (
                <Paginacion
                  paginaActual={pagina}
                  totalPaginas={totalPaginas}
                  total={total}
                  limite={filtros.limite || 10}
                  onPaginaChange={handlePaginaChange}
                  onLimiteChange={handleLimiteChange}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Consulta */}
        <TabsContent value="consulta" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Inventario de Consulta</CardTitle>
              <CardDescription>
                Stock disponible para uso inmediato en atenciones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-12 text-center">
                <div className="space-y-4">
                  <Package className="h-16 w-16 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Inventario de Consulta
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md">
                      Esta funcionalidad estará disponible próximamente.
                      Aquí podrás gestionar el stock de productos disponibles
                      para uso directo en atenciones veterinarias.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modal de Ajustar Stock */}
      <ModalAjustarStock
        open={modalAjustarOpen}
        onClose={handleCerrarModal}
        inventario={inventarioSeleccionado}
        onSubmit={handleAjustarStock}
        loading={loading}
      />

      {/* Modal de Agregar Producto */}
      <ModalAgregarProductoStock
        open={modalAgregarOpen}
        onClose={() => setModalAgregarOpen(false)}
        productos={productos}
        onSubmit={handleAgregarProducto}
        loading={loading}
      />
    </div>
  );
}