// src/lib/api/inventario/inventario-consulta.ts
import apiClient from '../config';
import type {
  InventarioConsulta,
  RespuestaInventarioConsulta,
  FiltrosInventario,
} from '@/constants/inventario-stock';

export const inventarioConsultaApi = {
  // Obtener todo el inventario de consulta
  obtenerTodo: async (filtros?: FiltrosInventario): Promise<RespuestaInventarioConsulta> => {
    const params = new URLSearchParams();

    if (filtros?.busqueda) params.append('busqueda', filtros.busqueda);
    if (filtros?.categoria) params.append('categoria', filtros.categoria);
    if (filtros?.nivelStock) params.append('nivelStock', filtros.nivelStock);
    if (filtros?.soloDisponibles !== undefined) params.append('soloDisponibles', String(filtros.soloDisponibles));
    if (filtros?.alertasStock !== undefined) params.append('alertasStock', String(filtros.alertasStock));
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));

    const res = await apiClient.get(`/inventario/consulta?${params.toString()}`);
    return res.data;
  },

  // Obtener solo productos disponibles (stock > 0)
  obtenerDisponibles: async (): Promise<InventarioConsulta[]> => {
    const res = await apiClient.get('/inventario/consulta/disponibles');
    return res.data;
  },

  // Obtener inventario de un producto específico
  obtenerPorProducto: async (productoId: string): Promise<InventarioConsulta | null> => {
    const res = await apiClient.get(`/inventario/consulta/producto/${productoId}`);
    return res.data;
  },

  // Usar producto en atención (descuenta stock)
  usarEnAtencion: async (data: {
    productoId: string;
    cantidad: number;
    atencionId: string;
  }): Promise<void> => {
    await apiClient.post('/inventario/consulta/usar-en-atencion', data);
  },

  // Obtener alertas de stock
  obtenerAlertas: async (): Promise<InventarioConsulta[]> => {
    const res = await apiClient.get('/inventario/consulta/alertas');
    return res.data;
  },
};