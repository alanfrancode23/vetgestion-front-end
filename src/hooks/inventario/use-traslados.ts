// src/hooks/inventario/use-traslados.ts
'use client';

import { useState, useCallback } from 'react';
import { trasladosApi } from '@/lib/api/inventario/traslados';
import type {
  Traslado,
  CrearTrasladoDto,
  AprobarTrasladoDto,
} from '@/lib/api/inventario/traslados';
import { toast } from 'sonner';

export function useTraslados() {
  const [traslados, setTraslados] = useState<Traslado[]>([]);
  const [trasladoActual, setTrasladoActual] = useState<Traslado | null>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Crear solicitud de traslado
  const crear = useCallback(async (dto: CrearTrasladoDto) => {
    setLoading(true);
    try {
      const nuevoTraslado = await trasladosApi.crear(dto);
      toast.success('✅ Solicitud de traslado creada exitosamente');
      return nuevoTraslado;
    } catch (error: any) {
      console.error('Error al crear traslado:', error);
      toast.error(error.response?.data?.message || 'Error al crear traslado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener todos los traslados
  const obtenerTodos = useCallback(async (filtros?: any) => {
    setLoading(true);
    try {
      const data = await trasladosApi.obtenerTodos(filtros);
      setTraslados(data.traslados);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('Error al obtener traslados:', error);
      toast.error('Error al cargar traslados');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener traslados pendientes
  const obtenerPendientes = useCallback(async () => {
    setLoading(true);
    try {
      const pendientes = await trasladosApi.obtenerPendientes();
      setTraslados(pendientes);
      return pendientes;
    } catch (error: any) {
      console.error('Error al obtener traslados pendientes:', error);
      toast.error('Error al cargar traslados pendientes');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener estadísticas
  const obtenerEstadisticas = useCallback(
    async (fechaDesde?: string, fechaHasta?: string) => {
      setLoading(true);
      try {
        const stats = await trasladosApi.obtenerEstadisticas(fechaDesde, fechaHasta);
        return stats;
      } catch (error: any) {
        console.error('Error al obtener estadísticas:', error);
        toast.error('Error al cargar estadísticas');
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Obtener por ID
  const obtenerPorId = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const traslado = await trasladosApi.obtenerPorId(id);
      setTrasladoActual(traslado);
      return traslado;
    } catch (error: any) {
      console.error('Error al obtener traslado:', error);
      toast.error('Traslado no encontrado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Aprobar traslado
  const aprobar = useCallback(async (id: string, dto: AprobarTrasladoDto) => {
    setLoading(true);
    try {
      const trasladoAprobado = await trasladosApi.aprobar(id, dto);
      toast.success('✅ Traslado aprobado exitosamente');
      setTrasladoActual(trasladoAprobado);
      return trasladoAprobado;
    } catch (error: any) {
      console.error('Error al aprobar traslado:', error);
      toast.error(error.response?.data?.message || 'Error al aprobar traslado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Marcar en tránsito
  const marcarEnTransito = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const trasladoEnTransito = await trasladosApi.marcarEnTransito(id);
      toast.success('🚚 Traslado marcado en tránsito. Stock descontado de bodega.');
      setTrasladoActual(trasladoEnTransito);
      return trasladoEnTransito;
    } catch (error: any) {
      console.error('Error al marcar traslado en tránsito:', error);
      toast.error(error.response?.data?.message || 'Error al marcar en tránsito');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Recibir traslado
  const recibir = useCallback(async (id: string, observaciones?: string) => {
    setLoading(true);
    try {
      const trasladoRecibido = await trasladosApi.recibir(id, observaciones);
      toast.success('✅ Traslado recibido. Stock agregado a consulta.');
      setTrasladoActual(trasladoRecibido);
      return trasladoRecibido;
    } catch (error: any) {
      console.error('Error al recibir traslado:', error);
      toast.error(error.response?.data?.message || 'Error al recibir traslado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Cancelar traslado
  const cancelar = useCallback(async (id: string, motivo: string) => {
    setLoading(true);
    try {
      const trasladoCancelado = await trasladosApi.cancelar(id, motivo);
      toast.success('❌ Traslado cancelado');
      setTrasladoActual(trasladoCancelado);
      return trasladoCancelado;
    } catch (error: any) {
      console.error('Error al cancelar traslado:', error);
      toast.error(error.response?.data?.message || 'Error al cancelar traslado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Refrescar traslado actual
  const refrescar = useCallback(async () => {
    if (!trasladoActual?.id) return;
    await obtenerPorId(trasladoActual.id);
  }, [trasladoActual?.id, obtenerPorId]);

  return {
    traslados,
    trasladoActual,
    loading,
    total,
    pagina,
    totalPaginas,
    crear,
    obtenerTodos,
    obtenerPendientes,
    obtenerEstadisticas,
    obtenerPorId,
    aprobar,
    marcarEnTransito,
    recibir,
    cancelar,
    refrescar,
    setTrasladoActual,
  };
}