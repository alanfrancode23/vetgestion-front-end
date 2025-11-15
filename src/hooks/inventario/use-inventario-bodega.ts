// src/hooks/inventario/use-inventario-bodega.ts
'use client';

import { useState, useCallback } from 'react';
import { inventarioBodegaApi } from '@/lib/api/inventario/inventario-bodega';
import type {
  InventarioBodega,
  AjustarInventarioDto,
  FiltrosInventario,
  RespuestaInventario,
} from '@/lib/api/inventario/inventario-bodega';
import { toast } from 'sonner';

export function useInventarioBodega() {
  const [inventario, setInventario] = useState<InventarioBodega[]>([]);
  const [inventarioActual, setInventarioActual] = useState<InventarioBodega | null>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Obtener todo el inventario
  const obtenerTodo = useCallback(async (filtros?: FiltrosInventario) => {
    setLoading(true);
    try {
      const data: RespuestaInventario = await inventarioBodegaApi.obtenerTodo(filtros);
      setInventario(data.inventario);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('Error al obtener inventario:', error);
      toast.error('Error al cargar inventario de bodega');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener inventario de un producto
  const obtenerPorProducto = useCallback(async (productoId: string) => {
    setLoading(true);
    try {
      const inv = await inventarioBodegaApi.obtenerPorProducto(productoId);
      setInventarioActual(inv);
      return inv;
    } catch (error: any) {
      console.error('Error al obtener inventario del producto:', error);
      toast.error('Error al cargar inventario del producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Ajustar inventario
  const ajustar = useCallback(async (dto: AjustarInventarioDto) => {
    setLoading(true);
    try {
      const inventarioActualizado = await inventarioBodegaApi.ajustar(dto);
      const accion = dto.cantidad > 0 ? 'agregado' : 'reducido';
      toast.success(
        `✅ Stock ${accion}: ${Math.abs(dto.cantidad)} unidades de ${inventarioActualizado.producto.nombre}`,
      );
      return inventarioActualizado;
    } catch (error: any) {
      console.error('Error al ajustar inventario:', error);
      toast.error(error.response?.data?.message || 'Error al ajustar inventario');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener productos próximos a vencer
  const obtenerProximosAVencer = useCallback(async () => {
    setLoading(true);
    try {
      const productos = await inventarioBodegaApi.obtenerProximosAVencer();
      return productos;
    } catch (error: any) {
      console.error('Error al obtener productos próximos a vencer:', error);
      toast.error('Error al cargar productos próximos a vencer');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener alertas de stock bajo
  const obtenerAlertasStockBajo = useCallback(async () => {
    setLoading(true);
    try {
      const alertas = await inventarioBodegaApi.obtenerAlertasStockBajo();
      return alertas;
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
      const alertas = await inventarioBodegaApi.obtenerAlertasStockCritico();
      return alertas;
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
    inventarioActual,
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
    setInventarioActual,
  };
}