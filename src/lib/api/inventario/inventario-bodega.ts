// src/lib/api/inventario/inventario-bodega.ts
import apiClient from '../config';
import type { Producto } from './productos';

export interface InventarioBodega {
  id: string;
  productoId: string;
  cantidad: number;
  lote?: string;
  fechaVencimiento?: string;
  fechaIngreso: string;
  ubicacion?: string;
  createdAt: string;
  updatedAt: string;
  producto: Producto;
}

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
  soloDisponibles?: boolean;
  alertasStock?: boolean;
  pagina?: number;
  limite?: number;
}

export interface RespuestaInventario {
  inventario: InventarioBodega[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

export const inventarioBodegaApi = {
  // Obtener todo el inventario de bodega
  obtenerTodo: async (filtros?: FiltrosInventario): Promise<RespuestaInventario> => {
    const params = new URLSearchParams();
    if (filtros?.busqueda) params.append('busqueda', filtros.busqueda);
    if (filtros?.categoria) params.append('categoria', filtros.categoria);
    if (filtros?.soloDisponibles) params.append('soloDisponibles', String(filtros.soloDisponibles));
    if (filtros?.alertasStock) params.append('alertasStock', String(filtros.alertasStock));
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));

    const res = await apiClient.get(`/inventario/bodega?${params.toString()}`);
    return res.data;
  },

  // Obtener inventario de un producto
  obtenerPorProducto: async (productoId: string): Promise<InventarioBodega | null> => {
    const res = await apiClient.get(`/inventario/bodega/producto/${productoId}`);
    return res.data;
  },

  // Ajustar inventario
  ajustar: async (dto: AjustarInventarioDto): Promise<InventarioBodega> => {
    const res = await apiClient.post('/inventario/bodega/ajustar', dto);
    return res.data;
  },

  // Obtener productos próximos a vencer
  obtenerProximosAVencer: async (): Promise<InventarioBodega[]> => {
    const res = await apiClient.get('/inventario/bodega/alertas/proximos-a-vencer');
    return res.data;
  },

  // Obtener alertas de stock bajo
  obtenerAlertasStockBajo: async (): Promise<InventarioBodega[]> => {
    const res = await apiClient.get('/inventario/bodega/alertas/stock-bajo');
    return res.data;
  },

  // Obtener alertas de stock crítico
  obtenerAlertasStockCritico: async (): Promise<InventarioBodega[]> => {
    const res = await apiClient.get('/inventario/bodega/alertas/stock-critico');
    return res.data;
  },
};