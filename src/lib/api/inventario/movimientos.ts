// src/lib/api/inventario/movimientos.ts
import apiClient from '../config';
import type { Producto } from './productos';

export type TipoMovimiento =
  | 'entrada_compra'
  | 'salida_traslado_consulta'
  | 'entrada_traslado_consulta'
  | 'salida_uso_atencion'
  | 'ajuste_inventario'
  | 'merma'
  | 'vencimiento';

export type OrigenDestino = 'bodega' | 'consulta' | 'atencion' | 'desecho' | 'proveedor';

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
  producto: Producto;
  realizadoPor: any;
  atencion?: any;
  traslado?: any;
}

export interface RegistrarMovimientoDto {
  tipo: TipoMovimiento;
  productoId: string;
  cantidad: number;
  origen: OrigenDestino;
  destino: OrigenDestino;
  atencionId?: string;
  trasladoId?: string;
  observaciones?: string;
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

export interface RespuestaMovimientos {
  movimientos: MovimientoInventario[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

export interface ReporteConsumo {
  producto: string;
  cantidadTotal: number;
  numeroUsos: number;
}

export const movimientosApi = {
  // Registrar movimiento manual
  registrar: async (dto: RegistrarMovimientoDto): Promise<MovimientoInventario> => {
    const res = await apiClient.post('/inventario/movimientos', dto);
    return res.data;
  },

  // Obtener todos los movimientos
  obtenerTodos: async (filtros?: FiltrosMovimientos): Promise<RespuestaMovimientos> => {
    const params = new URLSearchParams();
    if (filtros?.tipo) params.append('tipo', filtros.tipo);
    if (filtros?.productoId) params.append('productoId', filtros.productoId);
    if (filtros?.origen) params.append('origen', filtros.origen);
    if (filtros?.destino) params.append('destino', filtros.destino);
    if (filtros?.atencionId) params.append('atencionId', filtros.atencionId);
    if (filtros?.realizadoPorId) params.append('realizadoPorId', filtros.realizadoPorId);
    if (filtros?.fechaDesde) params.append('fechaDesde', filtros.fechaDesde);
    if (filtros?.fechaHasta) params.append('fechaHasta', filtros.fechaHasta);
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));

    const res = await apiClient.get(`/inventario/movimientos?${params.toString()}`);
    return res.data;
  },

  // Obtener movimientos recientes
  obtenerRecientes: async (limite: number = 100): Promise<MovimientoInventario[]> => {
    const res = await apiClient.get(`/inventario/movimientos/recientes?limite=${limite}`);
    return res.data;
  },

  // Obtener movimientos de un producto
  obtenerPorProducto: async (
    productoId: string,
    limite: number = 50,
  ): Promise<MovimientoInventario[]> => {
    const res = await apiClient.get(
      `/inventario/movimientos/producto/${productoId}?limite=${limite}`,
    );
    return res.data;
  },

  // Obtener movimientos de una atención
  obtenerPorAtencion: async (atencionId: string): Promise<MovimientoInventario[]> => {
    const res = await apiClient.get(`/inventario/movimientos/atencion/${atencionId}`);
    return res.data;
  },

  // Obtener reporte de consumo
  obtenerReporteConsumo: async (
    fechaDesde: string,
    fechaHasta: string,
  ): Promise<ReporteConsumo[]> => {
    const res = await apiClient.get(
      `/inventario/movimientos/reportes/consumo?fechaDesde=${fechaDesde}&fechaHasta=${fechaHasta}`,
    );
    return res.data;
  },
};