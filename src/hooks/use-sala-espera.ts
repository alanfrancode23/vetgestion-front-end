import { useState, useCallback } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';

// ==================== INTERFACES ====================

export interface SalaEsperaEntry {
  id: string;
  mascotaId: string;
  estado: 'esperando' | 'en_atencion' | 'atendido' | 'cancelado';
  prioridad: 'normal' | 'urgente' | 'emergencia';
  motivoConsulta: string;
  observacionesPrevias?: string;
  
  // Pre-atención
  pesoActual?: number;
  temperaturaPrevia?: number;
  vacunasAlDia?: boolean;
  alergiasConocidas?: string;
  medicamentosActuales?: string;
  
  // Relaciones
  mascota: {
    id: string;
    nombre: string;
    especie: string;
    raza: string;
    sexo: string;
    edad?: number;
    microchip?: string;
    tutor?: {
      id: string;
      nombre: string;
      apellidos: string;
      telefono: string;
      rut_dni_pasaporte: string;
    };
  };

  registradoPor: {
    id: string;
    correo: string;
  };

  atendidoPor?: {
    id: string;
    correo: string;
  };
  
  // Timestamps
  fechaLlegada: string;
  fechaLlamado?: string;
  fechaFinalizacion?: string;
}

export interface CrearSalaEsperaDto {
  mascotaId: string;
  prioridad: 'normal' | 'urgente' | 'emergencia';
  motivoConsulta: string;
  observacionesPrevias?: string;
}

export interface ActualizarPreAtencionDto {
  pesoActual?: number;
  temperaturaPrevia?: number;
  vacunasAlDia?: boolean;
  alergiasConocidas?: string;
  medicamentosActuales?: string;
}

export interface Estadisticas {
  fecha: string;
  total: number;
  enEspera: number;
  enAtencion: number;
  atendidos: number;
  cancelados: number;
  tiempoEsperaPromedio: number;
}

// ==================== HOOK ====================

export function useSalaEspera() {
  const [loading, setLoading] = useState(false);
  const [listaEspera, setListaEspera] = useState<SalaEsperaEntry[]>([]);
  const [enAtencion, setEnAtencion] = useState<SalaEsperaEntry[]>([]);
  const [estadisticas, setEstadisticas] = useState<Estadisticas | null>(null);

  // ==================== SECRETARÍA ====================

  /**
   * Agregar mascota a sala de espera
   */
  const agregarAEspera = useCallback(async (dto: CrearSalaEsperaDto): Promise<boolean> => {
    try {
      setLoading(true);
      await apiClient.post('/sala-espera', dto);
      toast.success('✅ Mascota agregada a sala de espera');
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al agregar a sala de espera';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Obtener lista de espera actual
   */
  const obtenerListaActual = useCallback(async (): Promise<SalaEsperaEntry[]> => {
    try {
      setLoading(true);
      const res = await apiClient.get('/sala-espera/actual');
      setListaEspera(res.data);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener lista de espera';
      toast.error(msg);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Obtener pacientes en atención
   */
  const obtenerEnAtencion = useCallback(async (): Promise<SalaEsperaEntry[]> => {
    try {
      const res = await apiClient.get('/sala-espera/en-atencion');
      setEnAtencion(res.data);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener pacientes en atención';
      toast.error(msg);
      return [];
    }
  }, []);

  /**
   * Actualizar pre-atención
   */
  const actualizarPreAtencion = useCallback(
    async (id: string, dto: ActualizarPreAtencionDto): Promise<boolean> => {
      try {
        setLoading(true);
        await apiClient.patch(`/sala-espera/${id}/pre-atencion`, dto);
        toast.success('✅ Pre-atención actualizada');

        // Actualizar lista local
        setListaEspera((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, ...dto } : item
          )
        );

        return true;
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Error al actualizar pre-atención';
        toast.error(msg);
        return false;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Cancelar entrada
   */
  const cancelarEntrada = useCallback(
    async (id: string, motivo?: string): Promise<boolean> => {
      try {
        setLoading(true);
        await apiClient.patch(`/sala-espera/${id}/cancelar`, { motivo });
        toast.success('⚠️ Entrada cancelada');

        // Remover de lista local
        setListaEspera((prev) => prev.filter((item) => item.id !== id));

        return true;
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Error al cancelar entrada';
        toast.error(msg);
        return false;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Obtener estadísticas del día
   */
  const obtenerEstadisticas = useCallback(async (fecha?: string): Promise<Estadisticas | null> => {
    try {
      const params = fecha ? { fecha } : {};
      const res = await apiClient.get('/sala-espera/estadisticas', { params });
      setEstadisticas(res.data);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener estadísticas';
      toast.error(msg);
      return null;
    }
  }, []);

  /**
   * Obtener historial del día
   */
  const obtenerHistorial = useCallback(async (fecha?: string): Promise<SalaEsperaEntry[]> => {
    try {
      const params = fecha ? { fecha } : {};
      const res = await apiClient.get('/sala-espera/historial', { params });
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener historial';
      toast.error(msg);
      return [];
    }
  }, []);

  /**
   * Obtener detalles de una entrada específica
   */
  const obtenerPorId = useCallback(async (id: string): Promise<SalaEsperaEntry | null> => {
    try {
      const res = await apiClient.get(`/sala-espera/${id}`);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener entrada';
      toast.error(msg);
      return null;
    }
  }, []);

  // ==================== VETERINARIO ====================

  /**
   * Llamar siguiente paciente (veterinario)
   */
  const llamarSiguiente = useCallback(async (): Promise<SalaEsperaEntry | null> => {
    try {
      setLoading(true);
      const res = await apiClient.post('/sala-espera/llamar-siguiente');
      toast.success(`🔔 ${res.data.mascota.nombre} llamado a consulta`);

      // Actualizar listas locales
      setListaEspera((prev) => prev.filter((item) => item.id !== res.data.id));
      setEnAtencion((prev) => [...prev, res.data]);

      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al llamar siguiente paciente';
      toast.error(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Llamar paciente específico (veterinario)
   */
  const llamarEspecifico = useCallback(
    async (id: string): Promise<SalaEsperaEntry | null> => {
      try {
        setLoading(true);
        const res = await apiClient.post(`/sala-espera/${id}/llamar`);
        toast.success(`🔔 ${res.data.mascota.nombre} llamado a consulta`);

        // Actualizar listas locales
        setListaEspera((prev) => prev.filter((item) => item.id !== id));
        setEnAtencion((prev) => [...prev, res.data]);

        return res.data;
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Error al llamar paciente';
        toast.error(msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  /**
   * Finalizar atención (veterinario)
   */
  const finalizarAtencion = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        setLoading(true);
        await apiClient.patch(`/sala-espera/${id}/finalizar`);
        toast.success('✅ Atención finalizada');

        // Remover de lista de atención
        setEnAtencion((prev) => prev.filter((item) => item.id !== id));

        return true;
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Error al finalizar atención';
        toast.error(msg);
        return false;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // ==================== RETURN ====================

  return {
    // Estado
    loading,
    listaEspera,
    enAtencion,
    estadisticas,

    // Secretaría
    agregarAEspera,
    obtenerListaActual,
    obtenerEnAtencion,
    actualizarPreAtencion,
    cancelarEntrada,
    obtenerEstadisticas,
    obtenerHistorial,
    obtenerPorId,

    // Veterinario
    llamarSiguiente,
    llamarEspecifico,
    finalizarAtencion,
  };
}