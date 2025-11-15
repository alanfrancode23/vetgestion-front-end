// src/components/inventario/shared/EstadisticasCard.tsx
import { Card, CardContent } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';

interface EstadisticasCardProps {
  titulo: string;
  valor: string | number;
  descripcion?: string;
  icon: LucideIcon;
  tendencia?: {
    valor: number;
    esPositiva: boolean;
  };
  colorIcon?: string;
  className?: string;
}

export function EstadisticasCard({
  titulo,
  valor,
  descripcion,
  icon: Icon,
  tendencia,
  colorIcon = 'text-blue-600',
  className,
}: EstadisticasCardProps) {
  return (
    <Card className={className}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-muted-foreground">{titulo}</p>
            <h3 className="text-3xl font-bold mt-2">{valor}</h3>
            {descripcion && (
              <p className="text-xs text-muted-foreground mt-1">{descripcion}</p>
            )}
            {tendencia && (
              <div className="flex items-center mt-2">
                <span
                  className={`text-xs font-medium ${
                    tendencia.esPositiva ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {tendencia.esPositiva ? '↑' : '↓'} {Math.abs(tendencia.valor)}%
                </span>
                <span className="text-xs text-muted-foreground ml-1">vs mes anterior</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-full bg-opacity-10 ${colorIcon}`}>
            <Icon className={`w-6 h-6 ${colorIcon}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}