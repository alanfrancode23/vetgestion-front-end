// src/components/admin/dashboard/EstadisticaCard.tsx
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface EstadisticaCardProps {
  titulo: string;
  valor: number | string;
  descripcion?: string;
  icon: LucideIcon;
  colorIcon?: string;
}

export function EstadisticaCard({
  titulo,
  valor,
  descripcion,
  icon: Icon,
  colorIcon = 'text-primary',
}: EstadisticaCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{titulo}</CardTitle>
        <Icon className={`h-4 w-4 ${colorIcon}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{valor}</div>
        {descripcion && (
          <p className="text-xs text-muted-foreground mt-1">{descripcion}</p>
        )}
      </CardContent>
    </Card>
  );
}