// src/hooks/inventario/use-mermas.ts
'use client';

import { useState, useCallback } from 'react';
import { mermasApi } from '@/lib/api/inventario/mermas';
import type { Merma, RegistrarMermaDto } from '@/lib/api/inventario/mermas';
import { toast } from 'sonner';

export function useMermas() {
  const [mermas, setMermas] = useState<Merma[]>([]);
  const [mermaActual, setMermaActual] = useState<Merma | null>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Registrar merma
  const registrar = useCallback(async (dto: RegistrarMermaDto) => {
    setLoading(true);
    try {
      const nuevaMerma = await mermasApi.registrar(dto);
      toast.success('📝 Merma registrada. Pendiente de aprobación.');
      return nuevaMerma;
    } catch (error: any) {
      console.error('Error al registrar merma:', error);
      toast.error(error.response?.data?.message || 'Error al registrar merma');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener todas las mermas
  const obtenerTodas = useCallback(async (filtros?: any) => {
    setLoading(true);
    try {
      const data = await mermasApi.obtenerTodas(filtros);
      setMermas(data.mermas);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('Error al obtener mermas:', error);
      toast.error('Error al cargar mermas');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener mermas pendientes
  const obtenerPendientes = useCallback(async () => {
    setLoading(true);
    try {
      const pendientes = await mermasApi.obtenerPendientes();
      setMermas(pendientes);
      return pendientes;
    } catch (error: any) {
      console.error('Error al obtener mermas pendientes:', error);
      toast.error('Error al cargar mermas pendientes');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Detectar productos vencidos automáticamente
  const detectarVencidos = useCallback(async () => {
    setLoading(true);
    try {
      const mermasVencidos = await mermasApi.detectarVencidos();
      if (mermasVencidos.length > 0) {
        toast.success(
          `⚠️ Se detectaron ${mermasVencidos.length} productos vencidos. Mermas creadas.`,
        );
      } else {
        toast.success('✅ No se detectaron productos vencidos');
      }
      return mermasVencidos;
    } catch (error: any) {
      console.error('Error al detectar vencidos:', error);
      toast.error('Error al detectar productos vencidos');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener reporte de mermas
  const obtenerReporte = useCallback(async (fechaDesde: string, fechaHasta: string) => {
    setLoading(true);
    try {
      const reporte = await mermasApi.obtenerReporte(fechaDesde, fechaHasta);
      return reporte;
    } catch (error: any) {
      console.error('Error al obtener reporte:', error);
      toast.error('Error al generar reporte de mermas');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener por ID
  const obtenerPorId = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const merma = await mermasApi.obtenerPorId(id);
      setMermaActual(merma);
      return merma;
    } catch (error: any) {
      console.error('Error al obtener merma:', error);
      toast.error('Merma no encontrada');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Aprobar merma
  const aprobar = useCallback(async (id: string, observaciones?: string) => {
    setLoading(true);
    try {
      const mermaAprobada = await mermasApi.aprobar(id, observaciones);
      toast.success('✅ Merma aprobada. Stock descontado del inventario.');
      setMermaActual(mermaAprobada);
      return mermaAprobada;
    } catch (error: any) {
      console.error('Error al aprobar merma:', error);
      toast.error(error.response?.data?.message || 'Error al aprobar merma');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Rechazar merma
  const rechazar = useCallback(async (id: string, motivo: string) => {
    setLoading(true);
    try {
      await mermasApi.rechazar(id, motivo);
      toast.success('❌ Merma rechazada y eliminada');
      // Remover de la lista local
      setMermas((prev) => prev.filter((m) => m.id !== id));
      if (mermaActual?.id === id) {
        setMermaActual(null);
      }
    } catch (error: any) {
      console.error('Error al rechazar merma:', error);
      toast.error(error.response?.data?.message || 'Error al rechazar merma');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [mermaActual?.id]);

  // Calcular totales de mermas cargadas
  const calcularTotales = useCallback(() => {
    const totalMermas = mermas.length;
    const costoTotal = mermas.reduce((sum, m) => sum + Number(m.costoTotal), 0);
    const porTipo = mermas.reduce((acc, m) => {
      if (!acc[m.tipo]) {
        acc[m.tipo] = { cantidad: 0, costo: 0 };
      }
      acc[m.tipo].cantidad += 1;
      acc[m.tipo].costo += Number(m.costoTotal);
      return acc;
    }, {} as Record<string, { cantidad: number; costo: number }>);

    return {
      totalMermas,
      costoTotal,
      porTipo,
    };
  }, [mermas]);

  return {
    mermas,
    mermaActual,
    loading,
    total,
    pagina,
    totalPaginas,
    registrar,
    obtenerTodas,
    obtenerPendientes,
    detectarVencidos,
    obtenerReporte,
    obtenerPorId,
    aprobar,
    rechazar,
    calcularTotales,
    setMermaActual,
  };
}