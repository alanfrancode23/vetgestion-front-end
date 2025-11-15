// src/lib/api/inventario/traslados.ts
import apiClient from '../config';

export interface ProductoTraslado {
  productoId: string;
  nombreProducto: string;
  cantidadSolicitada: number;
  cantidadAprobada?: number;
  lote?: string;
}

export interface Traslado {
  id: string;
  solicitadoPorId: string;
  aprobadoPorId?: string;
  estado: 'pendiente' | 'aprobado' | 'en_transito' | 'recibido' | 'cancelado';
  fechaSolicitud: string;
  fechaAprobacion?: string;
  fechaRecepcion?: string;
  observaciones?: string;
  productos: ProductoTraslado[];
  createdAt: string;
  updatedAt: string;
  solicitadoPor: any;
  aprobadoPor?: any;
}

export interface CrearTrasladoDto {
  productos: {
    productoId: string;
    cantidadSolicitada: number;
    lote?: string;
  }[];
  observaciones?: string;
}

export interface AprobarTrasladoDto {
  productos: {
    productoId: string;
    cantidadAprobada: number;
    lote?: string;
  }[];
  observaciones?: string;
}

export const trasladosApi = {
  // Crear solicitud de traslado
  crear: async (dto: CrearTrasladoDto): Promise<Traslado> => {
    const res = await apiClient.post('/inventario/traslados', dto);
    return res.data;
  },

  // Obtener todos los traslados
  obtenerTodos: async (filtros?: any): Promise<any> => {
    const params = new URLSearchParams();
    if (filtros?.estado) params.append('estado', filtros.estado);
    if (filtros?.fechaDesde) params.append('fechaDesde', filtros.fechaDesde);
    if (filtros?.fechaHasta) params.append('fechaHasta', filtros.fechaHasta);
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));

    const res = await apiClient.get(`/inventario/traslados?${params.toString()}`);
    return res.data;
  },

  // Obtener traslados pendientes
  obtenerPendientes: async (): Promise<Traslado[]> => {
    const res = await apiClient.get('/inventario/traslados/pendientes');
    return res.data;
  },

  // Obtener estadísticas
  obtenerEstadisticas: async (fechaDesde?: string, fechaHasta?: string): Promise<any> => {
    const params = new URLSearchParams();
    if (fechaDesde) params.append('fechaDesde', fechaDesde);
    if (fechaHasta) params.append('fechaHasta', fechaHasta);

    const res = await apiClient.get(`/inventario/traslados/estadisticas?${params.toString()}`);
    return res.data;
  },

  // Obtener por ID
  obtenerPorId: async (id: string): Promise<Traslado> => {
    const res = await apiClient.get(`/inventario/traslados/${id}`);
    return res.data;
  },

  // Aprobar traslado
  aprobar: async (id: string, dto: AprobarTrasladoDto): Promise<Traslado> => {
    const res = await apiClient.patch(`/inventario/traslados/${id}/aprobar`, dto);
    return res.data;
  },

  // Marcar en tránsito
  marcarEnTransito: async (id: string): Promise<Traslado> => {
    const res = await apiClient.patch(`/inventario/traslados/${id}/en-transito`);
    return res.data;
  },

  // Recibir traslado
  recibir: async (id: string, observaciones?: string): Promise<Traslado> => {
    const res = await apiClient.patch(`/inventario/traslados/${id}/recibir`, { observaciones });
    return res.data;
  },

  // Cancelar traslado
  cancelar: async (id: string, motivo: string): Promise<Traslado> => {
    const res = await apiClient.patch(`/inventario/traslados/${id}/cancelar`, { motivo });
    return res.data;
  },
};