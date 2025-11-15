// src/components/inventario/traslados/BadgeEstadoTraslado.tsx
import { Badge } from '@/components/ui/badge';
import {
  Clock,
  CheckCircle,
  Truck,
  PackageCheck,
  XCircle,
} from 'lucide-react';

interface BadgeEstadoTrasladoProps {
  estado: 'pendiente' | 'aprobado' | 'en_transito' | 'recibido' | 'cancelado';
  className?: string;
}

export function BadgeEstadoTraslado({ estado, className }: BadgeEstadoTrasladoProps) {
  const configs = {
    pendiente: {
      label: 'Pendiente',
      icon: Clock,
      className: 'bg-gray-100 text-gray-800 border-gray-200',
    },
    aprobado: {
      label: 'Aprobado',
      icon: CheckCircle,
      className: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    en_transito: {
      label: 'En Tránsito',
      icon: Truck,
      className: 'bg-purple-100 text-purple-800 border-purple-200',
    },
    recibido: {
      label: 'Recibido',
      icon: PackageCheck,
      className: 'bg-green-100 text-green-800 border-green-200',
    },
    cancelado: {
      label: 'Cancelado',
      icon: XCircle,
      className: 'bg-red-100 text-red-800 border-red-200',
    },
  };

  const config = configs[estado];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={`${config.className} ${className}`}>
      <Icon className="w-3 h-3 mr-1" />
      {config.label}
    </Badge>
  );
}