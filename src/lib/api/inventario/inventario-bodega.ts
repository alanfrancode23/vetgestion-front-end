// src/lib/api/inventario/inventario-bodega.ts
import apiClient from '../config';
import type {
  InventarioBodegaApi,
  RespuestaInventarioBodega,
  AjustarInventarioDto,
  FiltrosInventario,
} from '@/constants/inventario-stock';

export const inventarioBodegaApi = {
  // Obtener todo el inventario de bodega
  obtenerTodo: async (filtros?: FiltrosInventario): Promise<RespuestaInventarioBodega> => {
    const params = new URLSearchParams();

    // ✅ SOLO agregar parámetros si tienen valor REAL
    if (filtros?.busqueda && filtros.busqueda.trim()) {
      params.append('busqueda', filtros.busqueda);
    }

    if (filtros?.categoria && filtros.categoria.trim()) {
      params.append('categoria', filtros.categoria);
    }

    // ✅ SOLO agregar si es TRUE (no enviar si es false)
    if (filtros?.soloDisponibles === true) {
      params.append('soloDisponibles', 'true');
    }

    if (filtros?.alertasStock === true) {
      params.append('alertasStock', 'true');
    }

    // Paginación siempre se envía
    if (filtros?.pagina) {
      params.append('pagina', String(filtros.pagina));
    }

    if (filtros?.limite) {
      params.append('limite', String(filtros.limite));
    }

    const url = `/inventario/bodega?${params.toString()}`;
    console.log('🌐 [API] URL completa:', url);
    console.log('🔑 [API] Token:', localStorage.getItem('vg360_token') ? 'Presente' : 'FALTA');

    try {
      const res = await apiClient.get(url);
      console.log('✅ [API] Respuesta exitosa:', res.data);
      return res.data;
    } catch (error: any) {
      console.error('❌ [API] Error en petición:', error);
      console.error('❌ [API] Error response:', error.response);
      throw error;
    }
  },

  // Obtener inventario de un producto específico
  obtenerPorProducto: async (productoId: string): Promise<InventarioBodegaApi | null> => {
    const res = await apiClient.get(`/inventario/bodega/producto/${productoId}`);
    return res.data;
  },

  // Ajustar inventario (entrada o salida)
  ajustar: async (dto: AjustarInventarioDto): Promise<InventarioBodegaApi> => {
    const res = await apiClient.post('/inventario/bodega/ajustar', dto);
    return res.data;
  },

  // Obtener productos próximos a vencer (30 días)
  obtenerProximosAVencer: async (): Promise<InventarioBodegaApi[]> => {
    const res = await apiClient.get('/inventario/bodega/alertas/proximos-a-vencer');
    return res.data;
  },

  // Obtener alertas de stock bajo
  obtenerAlertasStockBajo: async (): Promise<InventarioBodegaApi[]> => {
    const res = await apiClient.get('/inventario/bodega/alertas/stock-bajo');
    return res.data;
  },

  // Obtener alertas de stock crítico
  obtenerAlertasStockCritico: async (): Promise<InventarioBodegaApi[]> => {
    const res = await apiClient.get('/inventario/bodega/alertas/stock-critico');
    return res.data;
  },
};