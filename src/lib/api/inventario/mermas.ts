// src/lib/api/inventario/mermas.ts
import apiClient from '../config';
import type { Producto } from './productos';

export interface Merma {
  id: string;
  productoId: string;
  cantidad: number;
  tipo: 'vencimiento' | 'dano_fisico' | 'robo' | 'extravio' | 'contaminacion' | 'error_humano' | 'otro';
  origen: 'bodega' | 'consulta';
  lote?: string;
  fechaVencimiento?: string;
  costoTotal: number;
  descripcion: string;
  accionesCorrectivas?: string;
  registradoPorId: string;
  aprobada: boolean;
  aprobadaPorId?: string;
  fechaAprobacion?: string;
  createdAt: string;
  producto: Producto;
  registradoPor: any;
  aprobadaPor?: any;
}

export interface RegistrarMermaDto {
  productoId: string;
  cantidad: number;
  tipo: string;
  origen: string;
  lote?: string;
  fechaVencimiento?: string;
  descripcion: string;
  accionesCorrectivas?: string;
}

export const mermasApi = {
  // Registrar merma
  registrar: async (dto: RegistrarMermaDto): Promise<Merma> => {
    const res = await apiClient.post('/inventario/mermas', dto);
    return res.data;
  },

  // Obtener todas las mermas
  obtenerTodas: async (filtros?: any): Promise<any> => {
    const params = new URLSearchParams();
    if (filtros?.tipo) params.append('tipo', filtros.tipo);
    if (filtros?.origen) params.append('origen', filtros.origen);
    if (filtros?.aprobada !== undefined) params.append('aprobada', String(filtros.aprobada));
    if (filtros?.pendientes) params.append('pendientes', String(filtros.pendientes));
    if (filtros?.fechaDesde) params.append('fechaDesde', filtros.fechaDesde);
    if (filtros?.fechaHasta) params.append('fechaHasta', filtros.fechaHasta);
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));

    const res = await apiClient.get(`/inventario/mermas?${params.toString()}`);
    return res.data;
  },

  // Obtener pendientes
  obtenerPendientes: async (): Promise<Merma[]> => {
    const res = await apiClient.get('/inventario/mermas/pendientes');
    return res.data;
  },

  // Detectar vencidos
  detectarVencidos: async (): Promise<Merma[]> => {
    const res = await apiClient.get('/inventario/mermas/detectar-vencidos');
    return res.data;
  },

  // Obtener reporte
  obtenerReporte: async (fechaDesde: string, fechaHasta: string): Promise<any> => {
    const res = await apiClient.get(
      `/inventario/mermas/reportes/periodo?fechaDesde=${fechaDesde}&fechaHasta=${fechaHasta}`,
    );
    return res.data;
  },

  // Obtener por ID
  obtenerPorId: async (id: string): Promise<Merma> => {
    const res = await apiClient.get(`/inventario/mermas/${id}`);
    return res.data;
  },

  // Aprobar merma
  aprobar: async (id: string, observaciones?: string): Promise<Merma> => {
    const res = await apiClient.patch(`/inventario/mermas/${id}/aprobar`, { observaciones });
    return res.data;
  },

  // Rechazar merma
  rechazar: async (id: string, motivo: string): Promise<void> => {
    await apiClient.delete(`/inventario/mermas/${id}/rechazar`, { data: { motivo } });
  },
};