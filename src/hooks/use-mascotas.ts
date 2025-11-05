'use client';
import { useState } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';


export interface Tutor {
  id: string;
  nombre: string;
  apellidos: string;
  rut_dni_pasaporte: string;
  telefono: string;
  correo: string;
  direccion: string;
  comuna: string;
  region: string;
}

export interface Mascota {
  id: string;
  nro_mascota?: string;
  microchip?: string;
  nombre: string;
  especie: string;
  raza: string;
  sexo: string;
  edad: number;
  peso: number;
  color: string;
  estado_reproductivo: string;
  razon_tenencia: string;
  modo_obtencion: string;
  tipo_tenencia: 'CON_DUENO' | 'SIN_DUENO';
  tutorId?: string;
  tutor?: Tutor;
  creado_en: string;
}

export interface BusquedaParams {
  rutTutor?: string;
  microchipNombre?: string;
}

export function useMascotas() {
  const [loading, setLoading] = useState(false);
  const [mascotas, setMascotas] = useState<Mascota[]>([]);

  /**
   * Búsqueda unificada:
   * - Si se proporciona RUT: busca por tutor y devuelve todas sus mascotas
   * - Si se proporciona microchip/nombre: busca mascotas directamente
   * - Si no hay parámetros: devuelve las últimas 20 mascotas
   */
  const buscarMascotas = async (params: BusquedaParams) => {
    try {
      setLoading(true);
      
      // Caso 1: Búsqueda por RUT del tutor
      if (params.rutTutor && params.rutTutor.trim()) {
        // Primero buscar el tutor
        const tutorRes = await apiClient.get(`/tutores/${params.rutTutor.trim()}`);
        const tutor = tutorRes.data;
        
        if (!tutor) {
          toast.error('Tutor no encontrado');
          setMascotas([]);
          return [];
        }

        // Luego buscar sus mascotas
        const mascotasRes = await apiClient.get(`/mascotas/tutor/${tutor.id}`);
        const mascotasData = mascotasRes.data.map((m: Mascota) => ({
          ...m,
          tutor: tutor
        }));
        
        setMascotas(mascotasData);
        
        if (mascotasData.length === 0) {
          toast.error(`El tutor ${tutor.nombre} ${tutor.apellidos} no tiene mascotas registradas`);
        } else {
          toast.success(`Se encontraron ${mascotasData.length} mascota(s) de ${tutor.nombre} ${tutor.apellidos}`);
        }
        
        return mascotasData;
      }
      
      // Caso 2: Búsqueda por microchip o nombre de mascota
      if (params.microchipNombre && params.microchipNombre.trim()) {
        const searchTerm = params.microchipNombre.trim();
        
        // Intentar búsqueda por microchip primero (si tiene 15 dígitos)
        const isMicrochip = /^\d{15}$/.test(searchTerm);
        
        const res = await apiClient.get('/mascotas/search', {
          params: isMicrochip 
            ? { microchip: searchTerm }
            : { nombre: searchTerm }
        });
        
        const mascotasData = res.data;
        setMascotas(mascotasData);
        
        if (mascotasData.length === 0) {
          toast.error('No se encontraron mascotas con ese criterio');
        } else {
          toast.success(`Se encontraron ${mascotasData.length} mascota(s)`);
        }
        
        return mascotasData;
      }
      
      // Caso 3: Sin parámetros - listar las últimas 20 mascotas
      const res = await apiClient.get('/mascotas', {
        params: { limit: 20, orderBy: 'creado_en', order: 'DESC' }
      });
      
      const mascotasData = res.data;
      setMascotas(mascotasData);
      return mascotasData;
      
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al buscar mascotas';
      toast.error(msg);
      setMascotas([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * Listar todas las mascotas (con límite y paginación)
   */
  const listarMascotas = async (limit = 20, offset = 0) => {
    try {
      setLoading(true);
      const res = await apiClient.get('/mascotas', {
        params: { 
          limit, 
          offset,
          orderBy: 'creado_en', 
          order: 'DESC' 
        }
      });
      
      const mascotasData = res.data;
      setMascotas(mascotasData);
      return mascotasData;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al cargar mascotas';
      toast.error(msg);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener una mascota específica por ID
   */
  const obtenerMascota = async (id: string) => {
    try {
      setLoading(true);
      const res = await apiClient.get(`/mascotas/${id}`);
      return res.data;
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al obtener mascota';
      toast.error(msg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    mascotas,
    loading,
    buscarMascotas,
    listarMascotas,
    obtenerMascota,
  };
}