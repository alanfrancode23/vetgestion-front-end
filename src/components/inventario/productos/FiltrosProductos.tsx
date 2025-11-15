// src/components/inventario/productos/FiltrosProductos.tsx
'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, X, Filter } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import type { FiltrosProductos as FiltrosProductosType } from '@/lib/api/inventario/productos';

interface FiltrosProductosProps {
  filtros: FiltrosProductosType;
  onFiltrosChange: (filtros: Partial<FiltrosProductosType>) => void;
}

export function FiltrosProductos({ filtros, onFiltrosChange }: FiltrosProductosProps) {
  // Aplicar filtros automáticamente cuando cambia la búsqueda (con debounce)
  useEffect(() => {
    if (!filtros.busqueda) return;

    const timeout = setTimeout(() => {
      // El onChange ya se encarga de actualizar
    }, 500);

    return () => clearTimeout(timeout);
  }, [filtros.busqueda]);

  const limpiarFiltros = () => {
    onFiltrosChange({
      busqueda: '',
      categoria: '',
      tipoMedicamento: '',
      activo: true,
      requiereReceta: undefined,
      pagina: 1, // Reset pagination
    });
  };

  const contarFiltrosActivos = () => {
    let count = 0;
    if (filtros.busqueda) count++;
    if (filtros.categoria) count++;
    if (filtros.tipoMedicamento) count++;
    if (filtros.activo !== undefined && filtros.activo !== true) count++;
    if (filtros.requiereReceta !== undefined) count++;
    return count;
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Búsqueda */}
          <div className="space-y-2">
            <Label htmlFor="busqueda">Buscar</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                id="busqueda"
                placeholder="Código, nombre, descripción..."
                value={filtros.busqueda || ''}
                onChange={(e) => onFiltrosChange({ busqueda: e.target.value, pagina: 1 })}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Categoría */}
            <div className="space-y-2">
              <Label htmlFor="categoria">Categoría</Label>
              <Select
                value={filtros.categoria || 'todas'}
                onValueChange={(value) =>
                  onFiltrosChange({
                    categoria: value === 'todas' ? '' : value,
                    tipoMedicamento: value !== 'medicamento' ? '' : filtros.tipoMedicamento,
                    pagina: 1,
                  })
                }
              >
                <SelectTrigger id="categoria">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  <SelectItem value="medicamento">Medicamento</SelectItem>
                  <SelectItem value="vacuna">Vacuna</SelectItem>
                  <SelectItem value="antiparasitario">Antiparasitario</SelectItem>
                  <SelectItem value="suplemento">Suplemento</SelectItem>
                  <SelectItem value="material_quirurgico">Material Quirúrgico</SelectItem>
                  <SelectItem value="material_curacion">Material de Curación</SelectItem>
                  <SelectItem value="equipo_diagnostico">Equipo de Diagnóstico</SelectItem>
                  <SelectItem value="alimento">Alimento</SelectItem>
                  <SelectItem value="higiene">Higiene y Cuidado</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tipo de Medicamento (solo si categoría es medicamento) */}
            {filtros.categoria === 'medicamento' && (
              <div className="space-y-2">
                <Label htmlFor="tipoMedicamento">Tipo de Medicamento</Label>
                <Select
                  value={filtros.tipoMedicamento || 'todos'}
                  onValueChange={(value) =>
                    onFiltrosChange({
                      tipoMedicamento: value === 'todos' ? '' : value,
                      pagina: 1,
                    })
                  }
                >
                  <SelectTrigger id="tipoMedicamento">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos</SelectItem>
                    <SelectItem value="antibiotico">Antibiótico</SelectItem>
                    <SelectItem value="antiinflamatorio">Antiinflamatorio</SelectItem>
                    <SelectItem value="analgesico">Analgésico</SelectItem>
                    <SelectItem value="antipiretico">Antipirético</SelectItem>
                    <SelectItem value="corticoide">Corticoide</SelectItem>
                    <SelectItem value="antihistaminico">Antihistamínico</SelectItem>
                    <SelectItem value="anestesico">Anestésico</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Estado */}
            <div className="space-y-2">
              <Label htmlFor="activo">Estado</Label>
              <Select
                value={
                  filtros.activo === undefined
                    ? 'todos'
                    : filtros.activo
                    ? 'activo'
                    : 'inactivo'
                }
                onValueChange={(value) => {
                  const activo =
                    value === 'todos' ? undefined : value === 'activo';
                  onFiltrosChange({ activo, pagina: 1 });
                }}
              >
                <SelectTrigger id="activo">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="activo">Solo Activos</SelectItem>
                  <SelectItem value="inactivo">Solo Inactivos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Requiere Receta */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="requiereReceta"
              checked={filtros.requiereReceta === true}
              onCheckedChange={(checked) =>
                onFiltrosChange({
                  requiereReceta: checked ? true : undefined,
                  pagina: 1,
                })
              }
            />
            <Label htmlFor="requiereReceta" className="cursor-pointer">
              Solo productos que requieren receta
            </Label>
          </div>

          {/* Botones */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2">
              {contarFiltrosActivos() > 0 && (
                <Badge variant="secondary">
                  <Filter className="w-3 h-3 mr-1" />
                  {contarFiltrosActivos()} filtro(s) activo(s)
                </Badge>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={limpiarFiltros}
                disabled={contarFiltrosActivos() === 0}
              >
                <X className="w-4 h-4 mr-2" />
                Limpiar
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}