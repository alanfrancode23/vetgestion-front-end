// src/hooks/inventario/use-movimientos.ts
'use client';

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { movimientosApi } from '@/lib/api/inventario/movimientos';
import type {
  MovimientoInventario,
  FiltrosMovimientos,
} from '@/constants/inventario-stock';

export function useMovimientos() {
  const [loading, setLoading] = useState(false);
  const [movimientos, setMovimientos] = useState<MovimientoInventario[]>([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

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
      toast.error('Error al cargar historial');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener movimientos recientes
  const obtenerRecientes = useCallback(async (limite: number = 100) => {
    setLoading(true);
    try {
      const data = await movimientosApi.obtenerRecientes(limite);
      setMovimientos(data);
      return data;
    } catch (error: any) {
      console.error('Error al obtener movimientos recientes:', error);
      toast.error('Error al cargar actividad reciente');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener movimientos de un producto
  const obtenerPorProducto = useCallback(async (productoId: string, limite: number = 50) => {
    setLoading(true);
    try {
      const data = await movimientosApi.obtenerPorProducto(productoId, limite);
      setMovimientos(data);
      return data;
    } catch (error: any) {
      console.error('Error al obtener movimientos del producto:', error);
      toast.error('Error al cargar historial del producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener movimientos de una atención
  const obtenerPorAtencion = useCallback(async (atencionId: string) => {
    setLoading(true);
    try {
      const data = await movimientosApi.obtenerPorAtencion(atencionId);
      return data;
    } catch (error: any) {
      console.error('Error al obtener movimientos de la atención:', error);
      toast.error('Error al cargar productos usados');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    movimientos,
    loading,
    total,
    pagina,
    totalPaginas,
    obtenerTodos,
    obtenerRecientes,
    obtenerPorProducto,
    obtenerPorAtencion,
  };
}