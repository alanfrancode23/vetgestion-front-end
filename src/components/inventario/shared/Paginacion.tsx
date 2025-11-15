// src/components/inventario/shared/Paginacion.tsx
'use client';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginacionProps {
  paginaActual: number;
  totalPaginas: number;
  total: number;
  limite: number;
  onPaginaChange: (pagina: number) => void;
  onLimiteChange: (limite: number) => void;
}

export function Paginacion({
  paginaActual,
  totalPaginas,
  total,
  limite,
  onPaginaChange,
  onLimiteChange,
}: PaginacionProps) {
  const inicio = (paginaActual - 1) * limite + 1;
  const fin = Math.min(paginaActual * limite, total);

  return (
    <div className="flex items-center justify-between px-2 py-4">
      {/* Información de resultados */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div>
          Mostrando <span className="font-medium text-foreground">{inicio}</span> a{' '}
          <span className="font-medium text-foreground">{fin}</span> de{' '}
          <span className="font-medium text-foreground">{total}</span> resultados
        </div>

        {/* Selector de límite */}
        <div className="flex items-center gap-2">
          <span>Mostrar</span>
          <Select
            value={limite.toString()}
            onValueChange={(value) => onLimiteChange(parseInt(value))}
          >
            <SelectTrigger className="h-8 w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
          <span>por página</span>
        </div>
      </div>

      {/* Controles de navegación */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPaginaChange(paginaActual - 1)}
          disabled={paginaActual === 1}
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </Button>

        <div className="flex items-center gap-1">
          <span className="text-sm">
            Página <span className="font-medium">{paginaActual}</span> de{' '}
            <span className="font-medium">{totalPaginas}</span>
          </span>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPaginaChange(paginaActual + 1)}
          disabled={paginaActual === totalPaginas}
        >
          Siguiente
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}