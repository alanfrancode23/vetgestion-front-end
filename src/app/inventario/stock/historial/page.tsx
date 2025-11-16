// src/app/inventario/stock/historial/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Calendar, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Paginacion } from '@/components/inventario/shared/Paginacion';
import { TablaMovimientos } from '@/components/inventario/bodega/TablaMovimientos';
import { useMovimientos } from '@/hooks/inventario/use-movimientos';
import {
  LABELS_TIPO_MOVIMIENTO,
  LABELS_ORIGEN_DESTINO,
  TipoMovimiento,
  OrigenDestino,
  type FiltrosMovimientos,
} from '@/constants/inventario-stock';

export default function HistorialPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productoIdParam = searchParams.get('productoId');

  // Estado de filtros
  const [filtros, setFiltros] = useState<FiltrosMovimientos>({
    productoId: productoIdParam || undefined,
    tipo: undefined,
    origen: undefined,
    destino: undefined,
    fechaDesde: '',
    fechaHasta: '',
    pagina: 1,
    limite: 20,
  });

  const {
    movimientos,
    loading,
    total,
    pagina,
    totalPaginas,
    obtenerTodos,
  } = useMovimientos();

  // Cargar movimientos cuando cambian filtros
  useEffect(() => {
    obtenerTodos(filtros);
  }, [filtros, obtenerTodos]);

  // Handlers
  const handleFiltrosChange = (nuevosFiltros: Partial<FiltrosMovimientos>) => {
    setFiltros(prev => ({
      ...prev,
      ...nuevosFiltros,
      pagina: 1, // Reset página al cambiar filtros
    }));
  };

  const handlePaginaChange = (nuevaPagina: number) => {
    setFiltros(prev => ({ ...prev, pagina: nuevaPagina }));
  };

  const handleLimiteChange = (nuevoLimite: number) => {
    setFiltros(prev => ({ ...prev, limite: nuevoLimite, pagina: 1 }));
  };

  const handleLimpiarFiltros = () => {
    setFiltros({
      tipo: undefined,
      origen: undefined,
      destino: undefined,
      fechaDesde: '',
      fechaHasta: '',
      pagina: 1,
      limite: 20,
    });
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Historial de Movimientos
          </h1>
          <p className="text-muted-foreground">
            Registro completo de entradas y salidas de inventario
          </p>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filtros
              </CardTitle>
              <CardDescription>
                Personaliza la búsqueda de movimientos
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLimpiarFiltros}
            >
              Limpiar Filtros
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Tipo de Movimiento */}
            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo de Movimiento</Label>
              <Select
                value={filtros.tipo || 'todos'}
                onValueChange={(value) =>
                  handleFiltrosChange({
                    tipo: value === 'todos' ? undefined : (value as TipoMovimiento),
                  })
                }
              >
                <SelectTrigger id="tipo">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los tipos</SelectItem>
                  {Object.entries(LABELS_TIPO_MOVIMIENTO).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Origen */}
            <div className="space-y-2">
              <Label htmlFor="origen">Origen</Label>
              <Select
                value={filtros.origen || 'todos'}
                onValueChange={(value) =>
                  handleFiltrosChange({
                    origen: value === 'todos' ? undefined : (value as OrigenDestino),
                  })
                }
              >
                <SelectTrigger id="origen">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  {Object.entries(LABELS_ORIGEN_DESTINO).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Destino */}
            <div className="space-y-2">
              <Label htmlFor="destino">Destino</Label>
              <Select
                value={filtros.destino || 'todos'}
                onValueChange={(value) =>
                  handleFiltrosChange({
                    destino: value === 'todos' ? undefined : (value as OrigenDestino),
                  })
                }
              >
                <SelectTrigger id="destino">
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  {Object.entries(LABELS_ORIGEN_DESTINO).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Rango de Fechas */}
            <div className="space-y-2">
              <Label>Rango de Fechas</Label>
              <div className="flex gap-2">
                <Input
                  type="date"
                  value={filtros.fechaDesde || ''}
                  onChange={(e) =>
                    handleFiltrosChange({ fechaDesde: e.target.value })
                  }
                  placeholder="Desde"
                />
                <Input
                  type="date"
                  value={filtros.fechaHasta || ''}
                  onChange={(e) =>
                    handleFiltrosChange({ fechaHasta: e.target.value })
                  }
                  placeholder="Hasta"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabla de Movimientos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Historial
          </CardTitle>
          <CardDescription>
            {total} movimiento{total !== 1 ? 's' : ''} registrado{total !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TablaMovimientos
            movimientos={movimientos}
            loading={loading}
            showProducto={!productoIdParam}
          />

          {/* Paginación */}
          {movimientos.length > 0 && (
            <Paginacion
              paginaActual={pagina}
              totalPaginas={totalPaginas}
              total={total}
              limite={filtros.limite || 20}
              onPaginaChange={handlePaginaChange}
              onLimiteChange={handleLimiteChange}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}