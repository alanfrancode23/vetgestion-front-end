// src/hooks/inventario/use-inventario-bodega.ts
'use client';

import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { inventarioBodegaApi } from '@/lib/api/inventario/inventario-bodega';
import type {
  InventarioBodegaApi,
  AjustarInventarioDto,
  FiltrosInventario,
} from '@/constants/inventario-stock';

export function useInventarioBodega() {
  const [loading, setLoading] = useState(false);
  const [inventario, setInventario] = useState<InventarioBodegaApi[]>([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Obtener todo el inventario
  const obtenerTodo = useCallback(async (filtros?: FiltrosInventario) => {
    setLoading(true);
    console.log('🔍 [Hook] Obteniendo inventario con filtros:', filtros);

    try {
      const data = await inventarioBodegaApi.obtenerTodo(filtros);

      console.log('📦 [Hook] Respuesta recibida:', {
        total: data.total,
        inventarioLength: data.inventario?.length,
        pagina: data.pagina,
        totalPaginas: data.totalPaginas,
      });

      if (data.inventario && data.inventario.length > 0) {
        console.log('✅ [Hook] Primer item:', data.inventario[0]);
      } else {
        console.warn('⚠️ [Hook] Inventario vacío recibido');
      }

      setInventario(data.inventario);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('❌ [Hook] Error completo:', error);
      console.error('❌ [Hook] Error response:', error.response);
      console.error('❌ [Hook] Error data:', error.response?.data);

      toast.error(error.response?.data?.message || 'Error al cargar inventario');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener inventario de un producto
  const obtenerPorProducto = useCallback(async (productoId: string) => {
    setLoading(true);
    try {
      const data = await inventarioBodegaApi.obtenerPorProducto(productoId);
      return data;
    } catch (error: any) {
      console.error('Error al obtener inventario del producto:', error);
      toast.error(error.response?.data?.message || 'Error al cargar stock');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Ajustar inventario
  const ajustar = useCallback(async (dto: AjustarInventarioDto) => {
    setLoading(true);
    try {
      const data = await inventarioBodegaApi.ajustar(dto);
      toast.success(
        dto.cantidad > 0
          ? `✅ Se agregaron ${dto.cantidad} unidades`
          : `✅ Se retiraron ${Math.abs(dto.cantidad)} unidades`
      );
      return data;
    } catch (error: any) {
      console.error('Error al ajustar inventario:', error);
      toast.error(error.response?.data?.message || 'Error al ajustar stock');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener productos próximos a vencer
  const obtenerProximosAVencer = useCallback(async () => {
    setLoading(true);
    try {
      const data = await inventarioBodegaApi.obtenerProximosAVencer();
      return data;
    } catch (error: any) {
      console.error('Error al obtener productos próximos a vencer:', error);
      toast.error('Error al cargar alertas de vencimiento');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener alertas de stock bajo
  const obtenerAlertasStockBajo = useCallback(async () => {
    setLoading(true);
    try {
      const data = await inventarioBodegaApi.obtenerAlertasStockBajo();
      return data;
    } catch (error: any) {
      console.error('Error al obtener alertas de stock bajo:', error);
      toast.error('Error al cargar alertas');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener alertas de stock crítico
  const obtenerAlertasStockCritico = useCallback(async () => {
    setLoading(true);
    try {
      const data = await inventarioBodegaApi.obtenerAlertasStockCritico();
      return data;
    } catch (error: any) {
      console.error('Error al obtener alertas de stock crítico:', error);
      toast.error('Error al cargar alertas críticas');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    inventario,
    loading,
    total,
    pagina,
    totalPaginas,
    obtenerTodo,
    obtenerPorProducto,
    ajustar,
    obtenerProximosAVencer,
    obtenerAlertasStockBajo,
    obtenerAlertasStockCritico,
  };
}