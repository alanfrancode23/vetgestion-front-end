// src/hooks/inventario/use-inventario-consulta.ts
'use client';

import { useState, useCallback } from 'react';
import { inventarioConsultaApi } from '@/lib/api/inventario/inventario-consulta';
import type {
  InventarioConsulta,
  UsarEnAtencionDto,
  FiltrosInventarioConsulta,
  RespuestaInventarioConsulta,
} from '@/lib/api/inventario/inventario-consulta';
import { toast } from 'sonner';

export function useInventarioConsulta() {
  const [inventario, setInventario] = useState<InventarioConsulta[]>([]);
  const [inventarioActual, setInventarioActual] = useState<InventarioConsulta | null>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Obtener todo el inventario
  const obtenerTodo = useCallback(async (filtros?: FiltrosInventarioConsulta) => {
    setLoading(true);
    try {
      const data: RespuestaInventarioConsulta = await inventarioConsultaApi.obtenerTodo(filtros);
      setInventario(data.inventario);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('Error al obtener inventario:', error);
      toast.error('Error al cargar inventario de consulta');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener solo productos disponibles
  const obtenerDisponibles = useCallback(async () => {
    setLoading(true);
    try {
      const productos = await inventarioConsultaApi.obtenerDisponibles();
      setInventario(productos);
      return productos;
    } catch (error: any) {
      console.error('Error al obtener productos disponibles:', error);
      toast.error('Error al cargar productos disponibles');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener inventario de un producto
  const obtenerPorProducto = useCallback(async (productoId: string) => {
    setLoading(true);
    try {
      const inv = await inventarioConsultaApi.obtenerPorProducto(productoId);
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

  // Usar producto en atención
  const usarEnAtencion = useCallback(async (dto: UsarEnAtencionDto) => {
    setLoading(true);
    try {
      await inventarioConsultaApi.usarEnAtencion(dto);
      toast.success(`✅ Producto usado en atención. Stock actualizado.`);
    } catch (error: any) {
      console.error('Error al usar producto:', error);
      toast.error(error.response?.data?.message || 'Error al usar producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener alertas
  const obtenerAlertas = useCallback(async () => {
    setLoading(true);
    try {
      const alertas = await inventarioConsultaApi.obtenerAlertas();
      return alertas;
    } catch (error: any) {
      console.error('Error al obtener alertas:', error);
      toast.error('Error al cargar alertas');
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
    obtenerDisponibles,
    obtenerPorProducto,
    usarEnAtencion,
    obtenerAlertas,
    setInventarioActual,
  };
}