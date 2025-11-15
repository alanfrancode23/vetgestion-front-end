// src/components/inventario/shared/BadgeNivelStock.tsx
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface BadgeNivelStockProps {
  nivel: 'normal' | 'bajo' | 'critico' | 'agotado';
  cantidad?: number;
  className?: string;
}

export function BadgeNivelStock({ nivel, cantidad, className }: BadgeNivelStockProps) {
  const configs = {
    normal: {
      label: 'Normal',
      variant: 'default' as const,
      icon: CheckCircle,
      className: 'bg-green-100 text-green-800 border-green-200',
    },
    bajo: {
      label: 'Stock Bajo',
      variant: 'warning' as const,
      icon: AlertTriangle,
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    },
    critico: {
      label: 'Stock Crítico',
      variant: 'destructive' as const,
      icon: AlertCircle,
      className: 'bg-orange-100 text-orange-800 border-orange-200',
    },
    agotado: {
      label: 'Agotado',
      variant: 'destructive' as const,
      icon: XCircle,
      className: 'bg-red-100 text-red-800 border-red-200',
    },
  };

  const config = configs[nivel];
  const Icon = config.icon;

  return (
    <Badge defaultValue={config.variant} className={`${config.className} ${className}`}>
      <Icon className="w-3 h-3 mr-1" />
      {config.label}
      {cantidad !== undefined && ` (${cantidad})`}
    </Badge>
  );
}