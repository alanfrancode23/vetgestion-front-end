// src/hooks/inventario/use-productos.ts
'use client';

import { useState, useCallback } from 'react';
import { productosApi } from '@/lib/api/inventario/productos';
import type {
  Producto,
  CrearProductoDto,
  FiltrosProductos,
  RespuestaProductos,
} from '@/lib/api/inventario/productos';
import { toast } from 'sonner';

export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [productoActual, setProductoActual] = useState<Producto | null>(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);

  // Obtener todos los productos
  const obtenerTodos = useCallback(async (filtros?: FiltrosProductos) => {
    setLoading(true);
    try {
      const data: RespuestaProductos = await productosApi.obtenerTodos(filtros);
      setProductos(data.productos);
      setTotal(data.total);
      setPagina(data.pagina);
      setTotalPaginas(data.totalPaginas);
      return data;
    } catch (error: any) {
      console.error('Error al obtener productos:', error);
      toast.error(error.response?.data?.message || 'Error al cargar productos');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener producto por ID
  const obtenerPorId = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const producto = await productosApi.obtenerPorId(id);
      setProductoActual(producto);
      return producto;
    } catch (error: any) {
      console.error('Error al obtener producto:', error);
      toast.error(error.response?.data?.message || 'Producto no encontrado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener producto por código
  const obtenerPorCodigo = useCallback(async (codigo: string) => {
    setLoading(true);
    try {
      const producto = await productosApi.obtenerPorCodigo(codigo);
      setProductoActual(producto);
      return producto;
    } catch (error: any) {
      console.error('Error al obtener producto:', error);
      toast.error(error.response?.data?.message || 'Producto no encontrado');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear producto
  const crear = useCallback(async (dto: CrearProductoDto) => {
    setLoading(true);
    try {
      const nuevoProducto = await productosApi.crear(dto);
      toast.success(`✅ Producto "${nuevoProducto.nombre}" creado exitosamente`);
      return nuevoProducto;
    } catch (error: any) {
      console.error('Error al crear producto:', error);
      toast.error(error.response?.data?.message || 'Error al crear producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Actualizar producto
  const actualizar = useCallback(async (id: string, dto: Partial<CrearProductoDto>) => {
    setLoading(true);
    try {
      const productoActualizado = await productosApi.actualizar(id, dto);
      toast.success(`✅ Producto "${productoActualizado.nombre}" actualizado`);
      setProductoActual(productoActualizado);
      return productoActualizado;
    } catch (error: any) {
      console.error('Error al actualizar producto:', error);
      toast.error(error.response?.data?.message || 'Error al actualizar producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Desactivar producto
  const desactivar = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const productoDesactivado = await productosApi.desactivar(id);
      toast.success(`❌ Producto "${productoDesactivado.nombre}" desactivado`);
      return productoDesactivado;
    } catch (error: any) {
      console.error('Error al desactivar producto:', error);
      toast.error(error.response?.data?.message || 'Error al desactivar producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Activar producto
  const activar = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const productoActivado = await productosApi.activar(id);
      toast.success(`✅ Producto "${productoActivado.nombre}" activado`);
      return productoActivado;
    } catch (error: any) {
      console.error('Error al activar producto:', error);
      toast.error(error.response?.data?.message || 'Error al activar producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Eliminar producto
  const eliminar = useCallback(async (id: string) => {
    setLoading(true);
    try {
      await productosApi.eliminar(id);
      toast.success('🗑️ Producto eliminado permanentemente');
    } catch (error: any) {
      console.error('Error al eliminar producto:', error);
      toast.error(error.response?.data?.message || 'Error al eliminar producto');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Obtener productos con stock bajo
  const obtenerConStockBajo = useCallback(async () => {
    setLoading(true);
    try {
      const productosStockBajo = await productosApi.obtenerConStockBajo();
      return productosStockBajo;
    } catch (error: any) {
      console.error('Error al obtener productos con stock bajo:', error);
      toast.error('Error al cargar alertas de stock');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    productos,
    productoActual,
    loading,
    total,
    pagina,
    totalPaginas,
    obtenerTodos,
    obtenerPorId,
    obtenerPorCodigo,
    crear,
    actualizar,
    desactivar,
    activar,
    eliminar,
    obtenerConStockBajo,
    setProductoActual,
  };
}