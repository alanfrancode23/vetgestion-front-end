// src/types/inventario-stock.ts

// ==================== INVENTARIO BODEGA ====================

export interface InventarioBodegaApi {
  id: string;
  productoId: string;
  cantidad: number;
  lote?: string;
  fechaVencimiento?: string;
  fechaIngreso: string;
  ubicacion?: string;
  createdAt: string;
  updatedAt: string;
  producto: {
    id: string;
    codigo: string;
    nombre: string;
    categoria: string;
    unidadMedida: string;
    stockMinimo: number;
    stockCritico: number;
    activo: boolean;
  };
}

export interface RespuestaInventarioBodega {
  inventario: InventarioBodegaApi[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

// ==================== INVENTARIO CONSULTA ====================

export enum NivelStock {
  NORMAL = 'normal',
  BAJO = 'bajo',
  CRITICO = 'critico',
  AGOTADO = 'agotado',
}

export interface InventarioConsulta {
  id: string;
  productoId: string;
  cantidad: number;
  lote?: string;
  fechaVencimiento?: string;
  nivelStock: NivelStock;
  createdAt: string;
  updatedAt: string;
  producto: {
    id: string;
    codigo: string;
    nombre: string;
    categoria: string;
    unidadMedida: string;
    stockMinimo: number;
    stockCritico: number;
    activo: boolean;
  };
}

export interface RespuestaInventarioConsulta {
  inventario: InventarioConsulta[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

// ==================== MOVIMIENTOS ====================

export enum TipoMovimiento {
  ENTRADA_COMPRA = 'entrada_compra',
  ENTRADA_DEVOLUCION = 'entrada_devolucion',
  SALIDA_USO_ATENCION = 'salida_uso_atencion',
  SALIDA_TRASLADO = 'salida_traslado',
  SALIDA_MERMA = 'salida_merma',
  AJUSTE_INVENTARIO = 'ajuste_inventario',
}

export enum OrigenDestino {
  BODEGA = 'bodega',
  CONSULTA = 'consulta',
  ATENCION = 'atencion',
  PROVEEDOR = 'proveedor',
  DESECHO = 'desecho',
}

export interface MovimientoInventario {
  id: string;
  tipo: TipoMovimiento;
  productoId: string;
  cantidad: number;
  origen: OrigenDestino;
  destino: OrigenDestino;
  atencionId?: string;
  trasladoId?: string;
  realizadoPorId: string;
  observaciones?: string;
  createdAt: string;
  updatedAt: string;
  producto: {
    id: string;
    codigo: string;
    nombre: string;
    unidadMedida: string;
  };
  realizadoPor?: {
    id: string;
    correo: string;
    rol: string;
  };
  atencion?: {
    id: string;
    motivoConsulta: string;
  };
}

export interface RespuestaMovimientos {
  movimientos: MovimientoInventario[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

// ==================== DTOs ====================

export interface AjustarInventarioDto {
  productoId: string;
  cantidad: number;
  lote?: string;
  fechaVencimiento?: string;
  ubicacion?: string;
  observaciones?: string;
}

export interface FiltrosInventario {
  busqueda?: string;
  categoria?: string;
  nivelStock?: NivelStock;
  soloDisponibles?: boolean;
  alertasStock?: boolean;
  pagina?: number;
  limite?: number;
}

export interface FiltrosMovimientos {
  tipo?: TipoMovimiento;
  productoId?: string;
  origen?: OrigenDestino;
  destino?: OrigenDestino;
  atencionId?: string;
  realizadoPorId?: string;
  fechaDesde?: string;
  fechaHasta?: string;
  pagina?: number;
  limite?: number;
}

// ==================== LABELS ====================

export const LABELS_NIVEL_STOCK: Record<NivelStock, string> = {
  [NivelStock.NORMAL]: 'Normal',
  [NivelStock.BAJO]: 'Bajo',
  [NivelStock.CRITICO]: 'Crítico',
  [NivelStock.AGOTADO]: 'Agotado',
};

export const LABELS_TIPO_MOVIMIENTO: Record<TipoMovimiento, string> = {
  [TipoMovimiento.ENTRADA_COMPRA]: 'Entrada - Compra',
  [TipoMovimiento.ENTRADA_DEVOLUCION]: 'Entrada - Devolución',
  [TipoMovimiento.SALIDA_USO_ATENCION]: 'Salida - Uso en Atención',
  [TipoMovimiento.SALIDA_TRASLADO]: 'Salida - Traslado',
  [TipoMovimiento.SALIDA_MERMA]: 'Salida - Merma',
  [TipoMovimiento.AJUSTE_INVENTARIO]: 'Ajuste de Inventario',
};

export const LABELS_ORIGEN_DESTINO: Record<OrigenDestino, string> = {
  [OrigenDestino.BODEGA]: 'Bodega',
  [OrigenDestino.CONSULTA]: 'Consulta',
  [OrigenDestino.ATENCION]: 'Atención',
  [OrigenDestino.PROVEEDOR]: 'Proveedor',
  [OrigenDestino.DESECHO]: 'Desecho',
};