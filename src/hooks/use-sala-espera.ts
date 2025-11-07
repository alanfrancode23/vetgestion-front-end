'use client';
import { useState } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';

export interface EntradaSalaEspera {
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
  mascota?: any;
  registradoPor?: any;
  atendidoPor?: any;
  
  // Timestamps
  fechaLlegada: string;
  fechaLlamado?: string;
  fechaFinalizacion?: string;
}

export interface AgregarSalaEsperaForm {
  mascotaId: string;
  prioridad: 'normal' | 'urgente' | 'emergencia';
  motivoConsulta: string;
  observacionesPrevias?: string;
}

export function useSalaEspera() {
  const [loading, setLoading] = useState(false);
  const [listaEspera, setListaEspera] = useState<EntradaSalaEspera[]>([]);

  /**
   * Agregar mascota a sala de espera
   */
  const agregarAEspera = async (form: AgregarSalaEsperaForm) => {
    try {
      setLoading(true);
      const res = await apiClient.post('/sala-espera', form);
      toast.success(`✅ Mascota agregada a sala de espera`);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al agregar a espera';
      toast.error(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener lista de espera actual
   */
  const obtenerListaActual = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get('/sala-espera/actual');
      setListaEspera(res.data);
      return res.data;
    } catch (err: any) {
      toast.error('Error al cargar lista de espera');
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener pacientes en atención
   */
  const obtenerEnAtencion = async () => {
    try {
      const res = await apiClient.get('/sala-espera/en-atencion');
      return res.data;
    } catch (err: any) {
      toast.error('Error al cargar pacientes en atención');
      return [];
    }
  };

  /**
   * Actualizar pre-atención
   */
  const actualizarPreAtencion = async (id: string, datos: any) => {
    try {
      setLoading(true);
      const res = await apiClient.patch(`/sala-espera/${id}/pre-atencion`, datos);
      toast.success('Pre-atención actualizada');
      return res.data;
    } catch (err: any) {
      toast.error('Error al actualizar pre-atención');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Cancelar entrada
   */
  const cancelar = async (id: string, motivo?: string) => {
    try {
      setLoading(true);
      await apiClient.patch(`/sala-espera/${id}/cancelar`, { motivo });
      toast.success('Entrada cancelada');
      await obtenerListaActual(); // Recargar lista
    } catch (err: any) {
      toast.error('Error al cancelar entrada');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Llamar siguiente (veterinario)
   */
  const llamarSiguiente = async () => {
    try {
      setLoading(true);
      const res = await apiClient.post('/sala-espera/llamar-siguiente');
      toast.success(`✅ Paciente llamado: ${res.data.mascota.nombre}`);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al llamar paciente';
      toast.error(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Llamar paciente específico (veterinario)
   */
  const llamarEspecifico = async (id: string) => {
    try {
      setLoading(true);
      const res = await apiClient.post(`/sala-espera/${id}/llamar`);
      toast.success(`✅ Paciente llamado: ${res.data.mascota.nombre}`);
      return res.data;
    } catch (err: any) {
      toast.error('Error al llamar paciente');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Finalizar atención (veterinario)
   */
  const finalizar = async (id: string) => {
    try {
      setLoading(true);
      await apiClient.patch(`/sala-espera/${id}/finalizar`);
      toast.success('Atención finalizada');
    } catch (err: any) {
      toast.error('Error al finalizar atención');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener estadísticas del día
   */
  const obtenerEstadisticas = async (fecha?: string) => {
    try {
      const res = await apiClient.get('/sala-espera/estadisticas', {
        params: { fecha },
      });
      return res.data;
    } catch (err: any) {
      toast.error('Error al obtener estadísticas');
      return null;
    }
  };

  return {
    loading,
    listaEspera,
    agregarAEspera,
    obtenerListaActual,
    obtenerEnAtencion,
    actualizarPreAtencion,
    cancelar,
    llamarSiguiente,
    llamarEspecifico,
    finalizar,
    obtenerEstadisticas,
  };
}