// src/components/inventario/shared/EstadisticasCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EstadisticasCardProps {
  titulo: string;
  valor: number | string;
  icon: LucideIcon;
  descripcion?: string;
  className?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function EstadisticasCard({
  titulo,
  valor,
  icon: Icon,
  descripcion,
  className,
  trend,
}: EstadisticasCardProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{titulo}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{valor}</div>
        {descripcion && <p className="text-xs text-muted-foreground mt-1">{descripcion}</p>}
        {trend && (
          <div className="flex items-center mt-2">
            <span
              className={cn(
                "text-xs font-medium",
                trend.isPositive ? "text-green-600" : "text-red-600",
              )}
            >
              {trend.isPositive ? "+" : "-"}
              {Math.abs(trend.value)}%
            </span>
            <span className="text-xs text-muted-foreground ml-1">vs. mes anterior</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}