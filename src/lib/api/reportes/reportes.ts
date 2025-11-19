// src/lib/api/reportes/reportes.ts
import apiClient from '../config';

export interface EstadisticasDashboard {
  atencionesHoy: number;
  mascotasEnEspera: number;
  tiempoPromedioEspera: number;
  productosStockCritico: number;
  veterinariosActivos: number;
  atencionesSemanales: {
    fecha: string;
    cantidad: number;
  }[];
  microchipsImplantados: {
    mes: string;
    cantidad: number;
  }[];
  vacunasAplicadas: {
    tipoVacuna: string;
    cantidad: number;
  }[];
  especiesAtendidas: {
    especie: string;
    cantidad: number;
  }[];
  consumoMedicamentos: {
    producto: string;
    cantidad: number;
  }[];
}

export interface FiltrosReporte {
  fechaInicio: string;
  fechaFin: string;
  veterinarioId?: string;
  especie?: string;
  gravedad?: 'leve' | 'moderado' | 'grave';
}

export interface ReporteAtenciones {
  totalAtenciones: number;
  porVeterinario: {
    veterinario: string;
    correo: string;
    cantidad: number;
  }[];
  porEspecie: {
    especie: string;
    cantidad: number;
    porcentaje: number;
  }[];
  porGravedad: {
    gravedad: string;
    cantidad: number;
  }[];
  diagnosticosFrecuentes: {
    diagnostico: string;
    cantidad: number;
  }[];
  atencionesDetalladas: {
    fecha: string;
    mascota: string;
    especie: string;
    tutor: string;
    veterinario: string;
    diagnostico: string;
    gravedad: string;
  }[];
}

export interface ReporteInventario {
  totalMovimientos: number;
  entradasVsSalidas: {
    entradas: number;
    salidas: number;
  };
  productosMasUsados: {
    producto: string;
    codigo: string;
    cantidad: number;
    categoria: string;
  }[];
  movimientosPorTipo: {
    tipo: string;
    cantidad: number;
  }[];
  valorInventario: {
    totalCompra: number;
    totalVenta: number;
  };
  movimientosDetallados: {
    fecha: string;
    producto: string;
    tipo: string;
    cantidad: number;
    origen: string;
    destino: string;
    realizadoPor: string;
  }[];
}

export const reportesApi = {
  // Dashboard
  obtenerDashboard: async (): Promise<EstadisticasDashboard> => {
    const res = await apiClient.get('/reportes/dashboard');
    return res.data;
  },

  // Reporte de atenciones
  generarReporteAtenciones: async (filtros: FiltrosReporte): Promise<ReporteAtenciones> => {
    const params = new URLSearchParams();
    params.append('fechaInicio', filtros.fechaInicio);
    params.append('fechaFin', filtros.fechaFin);
    if (filtros.veterinarioId) params.append('veterinarioId', filtros.veterinarioId);
    if (filtros.especie) params.append('especie', filtros.especie);
    if (filtros.gravedad) params.append('gravedad', filtros.gravedad);

    const res = await apiClient.get(`/reportes/atenciones?${params.toString()}`);
    return res.data;
  },

  // Reporte de inventario
  generarReporteInventario: async (
    fechaInicio: string,
    fechaFin: string
  ): Promise<ReporteInventario> => {
    const params = new URLSearchParams();
    params.append('fechaInicio', fechaInicio);
    params.append('fechaFin', fechaFin);

    const res = await apiClient.get(`/reportes/inventario?${params.toString()}`);
    return res.data;
  },
};