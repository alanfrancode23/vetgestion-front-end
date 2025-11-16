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
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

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

  const puedeIrAnterior = paginaActual > 1;
  const puedeIrSiguiente = paginaActual < totalPaginas;

  // Generar array de páginas a mostrar
  const generarPaginas = () => {
    const paginas: (number | string)[] = [];
    const maxPaginas = 7; // Máximo de botones de página a mostrar

    if (totalPaginas <= maxPaginas) {
      // Mostrar todas las páginas
      for (let i = 1; i <= totalPaginas; i++) {
        paginas.push(i);
      }
    } else {
      // Mostrar páginas con elipsis
      if (paginaActual <= 4) {
        // Inicio: 1 2 3 4 5 ... 10
        for (let i = 1; i <= 5; i++) {
          paginas.push(i);
        }
        paginas.push("...");
        paginas.push(totalPaginas);
      } else if (paginaActual >= totalPaginas - 3) {
        // Final: 1 ... 6 7 8 9 10
        paginas.push(1);
        paginas.push("...");
        for (let i = totalPaginas - 4; i <= totalPaginas; i++) {
          paginas.push(i);
        }
      } else {
        // Medio: 1 ... 4 5 6 ... 10
        paginas.push(1);
        paginas.push("...");
        for (let i = paginaActual - 1; i <= paginaActual + 1; i++) {
          paginas.push(i);
        }
        paginas.push("...");
        paginas.push(totalPaginas);
      }
    }

    return paginas;
  };

  if (totalPaginas <= 1) {
    return null; // No mostrar paginación si solo hay una página
  }

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">
      {/* Info de resultados */}
      <div className="text-sm text-muted-foreground">
        Mostrando <span className="font-medium">{inicio}</span> a{" "}
        <span className="font-medium">{fin}</span> de <span className="font-medium">{total}</span>{" "}
        resultado
        {total !== 1 ? "s" : ""}
      </div>

      {/* Controles de paginación */}
      <div className="flex items-center gap-2">
        {/* Selector de límite */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Por página:</span>
          <Select value={String(limite)} onValueChange={(value) => onLimiteChange(Number(value))}>
            <SelectTrigger className="w-20 h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Separador */}
        <div className="w-px h-6 bg-border" />

        {/* Botones de navegación */}
        <div className="flex items-center gap-1">
          {/* Primera página */}
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onPaginaChange(1)}
            disabled={!puedeIrAnterior}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>

          {/* Página anterior */}
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onPaginaChange(paginaActual - 1)}
            disabled={!puedeIrAnterior}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          {/* Números de página */}
          <div className="hidden sm:flex items-center gap-1">
            {generarPaginas().map((pagina, index) => {
              if (pagina === "...") {
                return (
                  <span key={`ellipsis-${index}`} className="px-2 text-muted-foreground">
                    ...
                  </span>
                );
              }

              const numeroPagina = pagina as number;
              const esActual = numeroPagina === paginaActual;

              return (
                <Button
                  key={numeroPagina}
                  variant={esActual ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onPaginaChange(numeroPagina)}
                >
                  {numeroPagina}
                </Button>
              );
            })}
          </div>

          {/* Indicador móvil */}
          <div className="sm:hidden px-3 py-1 text-sm">
            {paginaActual} / {totalPaginas}
          </div>

          {/* Página siguiente */}
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onPaginaChange(paginaActual + 1)}
            disabled={!puedeIrSiguiente}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Última página */}
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onPaginaChange(totalPaginas)}
            disabled={!puedeIrSiguiente}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}