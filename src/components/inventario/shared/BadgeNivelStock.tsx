// src/components/inventario/stock/BadgeNivelStock.tsx
import { Badge } from "@/components/ui/badge";
import { AlertCircle, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import { NivelStock, LABELS_NIVEL_STOCK } from "@/constants/inventario-stock";

interface BadgeNivelStockProps {
  cantidad: number;
  stockMinimo: number;
  stockCritico: number;
  nivelStock?: NivelStock;
  showIcon?: boolean;
}

export function BadgeNivelStock({
  cantidad,
  stockMinimo,
  stockCritico,
  nivelStock,
  showIcon = true,
}: BadgeNivelStockProps) {
  // Calcular nivel si no viene del backend
  const nivel = nivelStock || calcularNivel(cantidad, stockMinimo, stockCritico);

  const config = {
    [NivelStock.NORMAL]: {
      variant: "default" as const,
      className: "bg-green-500 hover:bg-green-600",
      icon: CheckCircle,
    },
    [NivelStock.BAJO]: {
      variant: "secondary" as const,
      className: "bg-yellow-500 hover:bg-yellow-600 text-white",
      icon: AlertTriangle,
    },
    [NivelStock.CRITICO]: {
      variant: "destructive" as const,
      className: "bg-red-500 hover:bg-red-600",
      icon: AlertCircle,
    },
    [NivelStock.AGOTADO]: {
      variant: "outline" as const,
      className: "border-gray-400 text-gray-600",
      icon: XCircle,
    },
  };

  const { className, icon: Icon } = config[nivel];
  const label = LABELS_NIVEL_STOCK[nivel];

  return (
    <Badge className={className}>
      {showIcon && <Icon className="h-3 w-3 mr-1" />}
      {label}
    </Badge>
  );
}

function calcularNivel(cantidad: number, stockMinimo: number, stockCritico: number): NivelStock {
  if (cantidad === 0) return NivelStock.AGOTADO;
  if (cantidad <= stockCritico) return NivelStock.CRITICO;
  if (cantidad <= stockMinimo) return NivelStock.BAJO;
  return NivelStock.NORMAL;
}
