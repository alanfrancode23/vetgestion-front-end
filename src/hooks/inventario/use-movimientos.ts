// src/hooks/inventario/use-movimientos.ts
'use client';

import { useState, useCallback } from 'react';
import { movimientosApi } from '@/lib/api/inventario/movimientos';
import type {
  MovimientoInventario,
  RegistrarMovimientoDto,
  FiltrosMovimientos,
  ReporteConsumo,
} from '@/lib/api/inventario/movimientos';
import { toast } from 'sonner';

export function useMovimientos() {
  const [movimientos, setMovimientos] = useState<MovimientoInventario[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Registrar movimiento manual
  const registrar = useCallback(async (dto: RegistrarMovimientoDto) => {
    setLoading(true);
    try {
      const nuevoMovimiento = await movimientosApi.registrar(dto);
      toast.success('✅ Movimiento registrado exitosamente');
      return nuevoMovimiento;
    } catch (error: any) {
      console.error('Error al registrar movimiento:', error);
      toast.error(error.response?.data?.message || 'Error al registrar movimiento');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener todos los movimientos
  const obtenerTodos = useCallback(async (filtros?: FiltrosMovimientos) => {
    setLoading(true);
    try {
      const data = await movimientosApi.obtenerTodos(filtros);
      setMovimientos(data.movimientos);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('Error al obtener movimientos:', error);
      toast.error('Error al cargar movimientos');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener movimientos recientes
  const obtenerRecientes = useCallback(async (limite: number = 100) => {
    setLoading(true);
    try {
      const recientes = await movimientosApi.obtenerRecientes(limite);
      setMovimientos(recientes);
      return recientes;
    } catch (error: any) {
      console.error('Error al obtener movimientos recientes:', error);
      toast.error('Error al cargar movimientos recientes');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener movimientos de un producto
  const obtenerPorProducto = useCallback(
    async (productoId: string, limite: number = 50) => {
      setLoading(true);
      try {
        const movimientosProducto = await movimientosApi.obtenerPorProducto(
          productoId,
          limite,
        );
        setMovimientos(movimientosProducto);
        return movimientosProducto;
      } catch (error: any) {
        console.error('Error al obtener movimientos del producto:', error);
        toast.error('Error al cargar historial del producto');
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Obtener movimientos de una atención
  const obtenerPorAtencion = useCallback(async (atencionId: string) => {
    setLoading(true);
    try {
      const movimientosAtencion = await movimientosApi.obtenerPorAtencion(atencionId);
      setMovimientos(movimientosAtencion);
      return movimientosAtencion;
    } catch (error: any) {
      console.error('Error al obtener movimientos de la atención:', error);
      toast.error('Error al cargar productos de la atención');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener reporte de consumo
  const obtenerReporteConsumo = useCallback(
    async (fechaDesde: string, fechaHasta: string) => {
      setLoading(true);
      try {
        const reporte: ReporteConsumo[] = await movimientosApi.obtenerReporteConsumo(
          fechaDesde,
          fechaHasta,
        );
        return reporte;
      } catch (error: any) {
        console.error('Error al obtener reporte de consumo:', error);
        toast.error('Error al generar reporte de consumo');
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Calcular estadísticas de movimientos cargados
  const calcularEstadisticas = useCallback(() => {
    const totalMovimientos = movimientos.length;
    
    const entradas = movimientos.filter((m) => m.cantidad > 0).length;
    const salidas = movimientos.filter((m) => m.cantidad < 0).length;
    
    const porTipo = movimientos.reduce((acc, m) => {
      if (!acc[m.tipo]) {
        acc[m.tipo] = 0;
      }
      acc[m.tipo] += 1;
      return acc;
    }, {} as Record<string, number>);

    const porOrigen = movimientos.reduce((acc, m) => {
      if (!acc[m.origen]) {
        acc[m.origen] = 0;
      }
      acc[m.origen] += 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalMovimientos,
      entradas,
      salidas,
      porTipo,
      porOrigen,
    };
  }, [movimientos]);

  return {
    movimientos,
    loading,
    total,
    pagina,
    totalPaginas,
    registrar,
    obtenerTodos,
    obtenerRecientes,
    obtenerPorProducto,
    obtenerPorAtencion,
    obtenerReporteConsumo,
    calcularEstadisticas,
    setMovimientos,
  };
}