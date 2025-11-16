// src/lib/api/inventario/movimientos.ts
import apiClient from '../config';
import type {
  MovimientoInventario,
  RespuestaMovimientos,
  FiltrosMovimientos,
} from '@/constants/inventario-stock';

export const movimientosApi = {
  // Obtener todos los movimientos con filtros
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

  // Obtener movimientos de un producto específico
  obtenerPorProducto: async (productoId: string, limite: number = 50): Promise<MovimientoInventario[]> => {
    const res = await apiClient.get(`/inventario/movimientos/producto/${productoId}?limite=${limite}`);
    return res.data;
  },

  // Obtener movimientos de una atención
  obtenerPorAtencion: async (atencionId: string): Promise<MovimientoInventario[]> => {
    const res = await apiClient.get(`/inventario/movimientos/atencion/${atencionId}`);
    return res.data;
  },

  // Obtener reporte de consumo
  obtenerReporteConsumo: async (fechaDesde: string, fechaHasta: string): Promise<any> => {
    const res = await apiClient.get(
      `/inventario/movimientos/reportes/consumo?fechaDesde=${fechaDesde}&fechaHasta=${fechaHasta}`
    );
    return res.data;
  },
};