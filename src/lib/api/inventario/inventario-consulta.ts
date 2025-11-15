// src/lib/api/inventario/inventario-consulta.ts
import apiClient from '../config';
import type { Producto } from './productos';

export interface InventarioConsulta {
  id: string;
  productoId: string;
  cantidad: number;
  lote?: string;
  fechaVencimiento?: string;
  nivelStock: 'normal' | 'bajo' | 'critico' | 'agotado';
  createdAt: string;
  updatedAt: string;
  producto: Producto;
}

export interface UsarEnAtencionDto {
  productoId: string;
  cantidad: number;
  atencionId: string;
}

// ✅ AGREGAR ESTAS INTERFACES QUE FALTABAN
export interface FiltrosInventarioConsulta {
  busqueda?: string;
  categoria?: string;
  nivelStock?: 'normal' | 'bajo' | 'critico' | 'agotado';
  soloDisponibles?: boolean;
  alertasStock?: boolean;
  pagina?: number;
  limite?: number;
}

export interface RespuestaInventarioConsulta {
  inventario: InventarioConsulta[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

export const inventarioConsultaApi = {
  // Obtener todo el inventario de consulta
  obtenerTodo: async (
    filtros?: FiltrosInventarioConsulta,
  ): Promise<RespuestaInventarioConsulta> => {
    const params = new URLSearchParams();
    if (filtros?.busqueda) params.append('busqueda', filtros.busqueda);
    if (filtros?.categoria) params.append('categoria', filtros.categoria);
    if (filtros?.nivelStock) params.append('nivelStock', filtros.nivelStock);
    if (filtros?.soloDisponibles)
      params.append('soloDisponibles', String(filtros.soloDisponibles));
    if (filtros?.alertasStock) params.append('alertasStock', String(filtros.alertasStock));
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));

    const res = await apiClient.get(`/inventario/consulta?${params.toString()}`);
    return res.data;
  },

  // Obtener solo productos disponibles
  obtenerDisponibles: async (): Promise<InventarioConsulta[]> => {
    const res = await apiClient.get('/inventario/consulta/disponibles');
    return res.data;
  },

  // Obtener inventario de un producto
  obtenerPorProducto: async (productoId: string): Promise<InventarioConsulta | null> => {
    const res = await apiClient.get(`/inventario/consulta/producto/${productoId}`);
    return res.data;
  },

  // Usar producto en atención
  usarEnAtencion: async (dto: UsarEnAtencionDto): Promise<void> => {
    await apiClient.post('/inventario/consulta/usar-en-atencion', dto);
  },

  // Obtener alertas
  obtenerAlertas: async (): Promise<InventarioConsulta[]> => {
    const res = await apiClient.get('/inventario/consulta/alertas');
    return res.data;
  },
};