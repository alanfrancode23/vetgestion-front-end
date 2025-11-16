// src/components/inventario/stock/FiltrosStock.tsx
'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { CATEGORIAS_PRODUCTOS } from '@/constants/inventario';
import { NivelStock, LABELS_NIVEL_STOCK } from '@/constants/inventario-stock';
import type { FiltrosInventario } from '@/constants/inventario-stock';

interface FiltrosStockProps {
  filtros: FiltrosInventario;
  onFiltrosChange: (filtros: Partial<FiltrosInventario>) => void;
  showNivelStock?: boolean;
}

export function FiltrosStock({
  filtros,
  onFiltrosChange,
  showNivelStock = false,
}: FiltrosStockProps) {
  const handleReset = () => {
    onFiltrosChange({
      busqueda: '',
      categoria: '',
      nivelStock: undefined,
      soloDisponibles: false,
      alertasStock: false,
    });
  };

  const hayFiltrosActivos =
    filtros.busqueda ||
    filtros.categoria ||
    filtros.nivelStock ||
    filtros.soloDisponibles ||
    filtros.alertasStock;

  return (
    <div className="space-y-4 p-4 bg-muted/50 rounded-lg border">
      <div className="flex items-center justify-between">
        <h3 className="font-medium flex items-center gap-2">
          <Search className="h-4 w-4" />
          Filtros
        </h3>
        {hayFiltrosActivos && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-8"
          >
            <X className="h-4 w-4 mr-1" />
            Limpiar
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Búsqueda */}
        <div className="space-y-2">
          <Label htmlFor="busqueda">Buscar Producto</Label>
          <Input
            id="busqueda"
            placeholder="Nombre o código..."
            value={filtros.busqueda || ''}
            onChange={(e) => onFiltrosChange({ busqueda: e.target.value })}
          />
        </div>

        {/* Categoría */}
        <div className="space-y-2">
          <Label htmlFor="categoria">Categoría</Label>
          <Select
            value={filtros.categoria || 'todas'}
            onValueChange={(value) =>
              onFiltrosChange({ categoria: value === 'todas' ? '' : value })
            }
          >
            <SelectTrigger id="categoria">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas las categorías</SelectItem>
              {CATEGORIAS_PRODUCTOS.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Nivel de Stock (Solo para Consulta) */}
        {showNivelStock && (
          <div className="space-y-2">
            <Label htmlFor="nivelStock">Nivel de Stock</Label>
            <Select
              value={filtros.nivelStock || 'todos'}
              onValueChange={(value) =>
                onFiltrosChange({
                  nivelStock: value === 'todos' ? undefined : (value as NivelStock),
                })
              }
            >
              <SelectTrigger id="nivelStock">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los niveles</SelectItem>
                {Object.entries(LABELS_NIVEL_STOCK).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Checkboxes */}
        <div className="space-y-3">
          <Label>Opciones</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="soloDisponibles"
                checked={filtros.soloDisponibles || false}
                onCheckedChange={(checked) =>
                  onFiltrosChange({ soloDisponibles: checked as boolean })
                }
              />
              <Label
                htmlFor="soloDisponibles"
                className="text-sm font-normal cursor-pointer"
              >
                Solo con stock
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="alertasStock"
                checked={filtros.alertasStock || false}
                onCheckedChange={(checked) =>
                  onFiltrosChange({ alertasStock: checked as boolean })
                }
              />
              <Label
                htmlFor="alertasStock"
                className="text-sm font-normal cursor-pointer"
              >
                Solo alertas
              </Label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}