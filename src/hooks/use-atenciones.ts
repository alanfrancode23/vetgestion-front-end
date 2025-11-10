import { useState, useCallback, useEffect, useRef } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';

// ==================== INTERFACES ====================

export type EstadoAtencion = 'borrador' | 'finalizada';
export type GravedadDiagnostico = 'leve' | 'moderado' | 'grave';

export interface Atencion {
  id: string;
  mascotaId: string;
  veterinarioId: string;
  salaEsperaId?: string;
  estado: EstadoAtencion;

  // Anamnesis
  motivoConsulta: string;
  historiaEnfermedadActual?: string;
  antecedentesRelevantes?: string;

  // Examen Físico
  pesoKg: number;
  temperaturaCelsius?: number;
  frecuenciaCardiacaLpm?: number;
  frecuenciaRespiratoriaRpm?: number;
  condicionCorporal?: number;
  hidratacionPorcentaje?: number;
  mucosas?: string;
  linfonodos?: string;
  auscultacionCardiopulmonar?: string;
  palpacionAbdominal?: string;
  examenFisicoObservaciones?: string;

  // Diagnóstico
  diagnostico?: string;
  gravedad?: GravedadDiagnostico;
  codigoCie10?: string;

  // Tratamiento
  planTerapeutico?: string;
  medicamentosRecetados?: string;
  indicacionesTratamiento?: string;

  // Procedimientos
  procedimientosRealizados?: string;
  vacunasAplicadas?: string;
  desparasitacion?: string;

  // Seguimiento
  proximoControl?: string;
  recomendacionesTutor?: string;
  senalesAlarma?: string;

  // Observaciones
  observacionesGenerales?: string;

  // Relaciones
  mascota: {
    id: string;
    nombre: string;
    especie: string;
    raza: string;
    sexo: string;
    edad?: number;
    tutor?: {
      id: string;
      nombre: string;
      apellidos: string;
      telefono: string;
      rut_dni_pasaporte: string;
    };
  };

  veterinario: {
    id: string;
    correo: string;
    nombre?: string;
  };

  // Timestamps
  fechaAtencion: string;
  fechaActualizacion: string;
  fechaFinalizacion?: string;
  ultimaActualizacionBorrador?: string;
}

export interface CrearAtencionDto {
  mascotaId: string;
  veterinarioId: string;
  salaEsperaId?: string;
  estado?: EstadoAtencion;
  motivoConsulta: string;
  pesoKg: number;
  
  // Todos los demás campos opcionales
  [key: string]: any;
}

export interface ActualizarAtencionDto {
  estado?: EstadoAtencion;
  [key: string]: any;
}

// ==================== HOOK ====================

export function useAtenciones() {
  const [loading, setLoading] = useState(false);
  const [atenciones, setAtenciones] = useState<Atencion[]>([]);
  const [borradores, setBorradores] = useState<Atencion[]>([]);
  const [atencionActual, setAtencionActual] = useState<Atencion | null>(null);

  // Autosave
  const [autosaveEnabled, setAutosaveEnabled] = useState(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const autosaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Crear nueva atención (puede ser borrador)
   */
  const crear = useCallback(async (dto: CrearAtencionDto): Promise<Atencion | null> => {
    try {
      setLoading(true);
      const res = await apiClient.post('/atenciones', dto);
      
      const mensaje = dto.estado === 'finalizada' 
        ? '✅ Atención registrada exitosamente'
        : '📝 Borrador guardado';
      
      toast.success(mensaje);
      
      setAtencionActual(res.data);
      setHasUnsavedChanges(false);
      
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al crear atención';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Obtener atención por ID
   */
  const obtenerPorId = useCallback(async (id: string): Promise<Atencion | null> => {
    try {
      setLoading(true);
      const res = await apiClient.get(`/atenciones/${id}`);
      setAtencionActual(res.data);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener atención';
      toast.error(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Actualizar atención (incluye autosave)
   */
  const actualizar = useCallback(
    async (id: string, dto: ActualizarAtencionDto, silencioso = false): Promise<Atencion | null> => {
      try {
        if (!silencioso) setLoading(true);
        
        const res = await apiClient.patch(`/atenciones/${id}`, dto);
        
        if (!silencioso) {
          const mensaje = dto.estado === 'finalizada'
            ? '✅ Atención finalizada'
            : '💾 Cambios guardados';
          toast.success(mensaje);
        }
        
        setAtencionActual(res.data);
        setHasUnsavedChanges(false);
        
        return res.data;
      } catch (err: any) {
        if (!silencioso) {
          const msg = err.response?.data?.message || 'Error al actualizar atención';
          toast.error(msg);
        }
        return null;
      } finally {
        if (!silencioso) setLoading(false);
      }
    },
    []
  );

  /**
   * Finalizar atención
   */
  const finalizar = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        setLoading(true);
        await apiClient.patch(`/atenciones/${id}/finalizar`);
        toast.success('✅ Atención finalizada exitosamente');
        setAtencionActual(null);
        setHasUnsavedChanges(false);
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

  /**
   * Obtener historial de atenciones de una mascota
   */
  const obtenerHistorialMascota = useCallback(
    async (mascotaId: string, limite = 50): Promise<Atencion[]> => {
      try {
        const res = await apiClient.get(`/atenciones/mascota/${mascotaId}`, {
          params: { limite },
        });
        return res.data;
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Error al obtener historial';
        toast.error(msg);
        return [];
      }
    },
    []
  );

  /**
   * Obtener borradores del veterinario actual
   */
  const obtenerBorradores = useCallback(async (): Promise<Atencion[]> => {
    try {
      const res = await apiClient.get('/atenciones/borradores');
      setBorradores(res.data);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener borradores';
      toast.error(msg);
      return [];
    }
  }, []);

  /**
   * Obtener últimas atenciones (para dashboard)
   */
  const obtenerUltimas = useCallback(async (limite = 10): Promise<Atencion[]> => {
    try {
      const res = await apiClient.get('/atenciones/ultimas', {
        params: { limite },
      });
      setAtenciones(res.data);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener atenciones';
      toast.error(msg);
      return [];
    }
  }, []);

  /**
   * Eliminar borrador
   */
  const eliminarBorrador = useCallback(async (id: string): Promise<boolean> => {
    try {
      await apiClient.delete(`/atenciones/${id}`);
      toast.success('🗑️ Borrador eliminado');
      setBorradores((prev) => prev.filter((b) => b.id !== id));
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al eliminar borrador';
      toast.error(msg);
      return false;
    }
  }, []);

  /**
   * Habilitar autosave
   */
  const iniciarAutosave = useCallback(
    (atencionId: string, getDatos: () => ActualizarAtencionDto) => {
      if (!autosaveEnabled) return;

      // Limpiar timer anterior si existe
      if (autosaveTimerRef.current) {
        clearInterval(autosaveTimerRef.current);
      }

      // Autosave cada 30 segundos
      autosaveTimerRef.current = setInterval(async () => {
        if (hasUnsavedChanges) {
          const datos = getDatos();
          await actualizar(atencionId, datos, true); // silencioso = true
          console.log('💾 Autosave ejecutado');
        }
      }, 30000); // 30 segundos
    },
    [autosaveEnabled, hasUnsavedChanges, actualizar]
  );

  /**
   * Detener autosave
   */
  const detenerAutosave = useCallback(() => {
    if (autosaveTimerRef.current) {
      clearInterval(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    }
  }, []);

  /**
   * Limpiar al desmontar
   */
  useEffect(() => {
    return () => {
      detenerAutosave();
    };
  }, [detenerAutosave]);

  return {
    // Estado
    loading,
    atenciones,
    borradores,
    atencionActual,
    hasUnsavedChanges,
    autosaveEnabled,

    // Acciones
    crear,
    obtenerPorId,
    actualizar,
    finalizar,
    obtenerHistorialMascota,
    obtenerBorradores,
    obtenerUltimas,
    eliminarBorrador,

    // Autosave
    setHasUnsavedChanges,
    setAutosaveEnabled,
    iniciarAutosave,
    detenerAutosave,
    
    // Setters
    setAtencionActual,
  };
}