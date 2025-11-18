// src/lib/api/inventario/productos.ts
import apiClient from '../config';

export interface Producto {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria: string;
  tipoMedicamento?: string;
  unidadMedida: string;
  requiereReceta: boolean;
  principioActivo?: string;
  concentracion?: string;
  formaFarmaceutica?: string;
  viaAdministracion?: string;
  stockMinimo: number;
  stockCritico: number;
  precioCompra: number;
  precioVenta: number;
  activo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CrearProductoDto {
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria: string;
  tipoMedicamento?: string;
  unidadMedida: string;
  requiereReceta?: boolean;
  principioActivo?: string;
  concentracion?: string;
  formaFarmaceutica?: string;
  viaAdministracion?: string;
  stockMinimo?: number;
  stockCritico?: number;
  precioCompra: number;
  precioVenta: number;
  activo?: boolean;
}

export interface FiltrosProductos {
  busqueda?: string;
  categoria?: string;
  tipoMedicamento?: string;
  activo?: boolean;
  requiereReceta?: boolean;
  pagina?: number;
  limite?: number;
  ordenarPor?: string;
  orden?: 'ASC' | 'DESC';
}

export interface RespuestaProductos {
  productos: Producto[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

// ✅ HELPER: Limpiar strings vacíos y campos innecesarios
function limpiarPayload(data: any): any {
  const limpio: any = {};

  for (const key in data) {
    const value = data[key];

    // Omitir strings vacíos, null, undefined
    if (value === '' || value === null || value === undefined) {
      continue;
    }

    limpio[key] = value;
  }

  // Si NO es medicamento, eliminar campos de medicamento
  if (limpio.categoria && limpio.categoria !== 'medicamento') {
    delete limpio.tipoMedicamento;
    delete limpio.principioActivo;
    delete limpio.concentracion;
    delete limpio.formaFarmaceutica;
    delete limpio.viaAdministracion;
    delete limpio.requiereReceta;
  }

  return limpio;
}

export const productosApi = {
  // Obtener todos los productos
  obtenerTodos: async (filtros?: FiltrosProductos): Promise<RespuestaProductos> => {
    const params = new URLSearchParams();
    if (filtros?.busqueda) params.append('busqueda', filtros.busqueda);
    if (filtros?.categoria) params.append('categoria', filtros.categoria);
    if (filtros?.tipoMedicamento) params.append('tipoMedicamento', filtros.tipoMedicamento);
    if (filtros?.activo !== undefined) params.append('activo', String(filtros.activo));
    if (filtros?.requiereReceta !== undefined) params.append('requiereReceta', String(filtros.requiereReceta));
    if (filtros?.pagina) params.append('pagina', String(filtros.pagina));
    if (filtros?.limite) params.append('limite', String(filtros.limite));
    if (filtros?.ordenarPor) params.append('ordenarPor', filtros.ordenarPor);
    if (filtros?.orden) params.append('orden', filtros.orden);

    const res = await apiClient.get(`/inventario/productos?${params.toString()}`);
    return res.data;
  },

  // Obtener producto por ID
  obtenerPorId: async (id: string): Promise<Producto> => {
    const res = await apiClient.get(`/inventario/productos/${id}`);
    return res.data;
  },

  // Obtener producto por código
  obtenerPorCodigo: async (codigo: string): Promise<Producto> => {
    const res = await apiClient.get(`/inventario/productos/codigo/${codigo}`);
    return res.data;
  },

  // Crear producto
  crear: async (dto: CrearProductoDto): Promise<Producto> => {
    // ✅ Limpiar payload ANTES de enviar
    const payload = limpiarPayload(dto);
    console.log('📤 Payload limpio enviado:', payload);

    const res = await apiClient.post('/inventario/productos', payload);
    return res.data;
  },

  // Actualizar producto
  actualizar: async (id: string, dto: Partial<CrearProductoDto>): Promise<Producto> => {
    // ✅ Limpiar payload ANTES de enviar
    const payload = limpiarPayload(dto);
    console.log('📤 Payload limpio enviado:', payload);

    const res = await apiClient.patch(`/inventario/productos/${id}`, payload);
    return res.data;
  },

  // Desactivar producto
  desactivar: async (id: string): Promise<Producto> => {
    const res = await apiClient.patch(`/inventario/productos/${id}/desactivar`);
    return res.data;
  },

  // Activar producto
  activar: async (id: string): Promise<Producto> => {
    const res = await apiClient.patch(`/inventario/productos/${id}/activar`);
    return res.data;
  },

  // Eliminar producto
  eliminar: async (id: string): Promise<void> => {
    await apiClient.delete(`/inventario/productos/${id}`);
  },

  // Obtener productos con stock bajo
  obtenerConStockBajo: async (): Promise<Producto[]> => {
    const res = await apiClient.get('/inventario/productos/alertas/stock-bajo');
    return res.data;
  },
};