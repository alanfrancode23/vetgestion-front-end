'use client';
import { useState } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';
import type { Tutor } from '@/hooks/use-mascotas';

export interface FormularioMascota {
  // Vinculación
  tieneDueno: boolean;
  tutorId: string | null;
  tipo_tenencia: 'CON_DUENO' | 'SIN_DUENO';
  
  // Obligatorios
  microchip?: string; // Opcional pero único
  nombre: string;
  especie: string;
  raza: string;
  sexo: string;
  estado_reproductivo: string;
  color: string;
  razon_tenencia: string;
  modo_obtencion: string;
  
  // Opcionales
  edad?: number;
  peso?: number;
  fecha_nacimiento?: string;
}

export function useRegistrarMascota() {
  const [loading, setLoading] = useState(false);
  const [verificandoMicrochip, setVerificandoMicrochip] = useState(false);

  /**
   * Verifica si un microchip ya está registrado
   */
  const verificarMicrochip = async (microchip: string): Promise<boolean> => {
    if (!microchip || microchip.trim() === '') {
      return true; // Válido (opcional)
    }

    // Validar formato: exactamente 15 dígitos
    if (!/^\d{15}$/.test(microchip)) {
      toast.error('El microchip debe tener exactamente 15 dígitos numéricos');
      return false;
    }

    try {
      setVerificandoMicrochip(true);
      
      // Buscar si ya existe
      const res = await apiClient.get('/mascotas/buscar', {
        params: { microchip: microchip.trim() }
      });

      if (res.data && res.data.length > 0) {
        const mascotaExistente = res.data[0];
        toast.error(
          `Este microchip ya está registrado para: ${mascotaExistente.nombre} (${mascotaExistente.especie})`
        );
        return false;
      }

      toast.success('✅ Microchip disponible');
      return true;
      
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al verificar microchip';
      toast.error(msg);
      return false;
    } finally {
      setVerificandoMicrochip(false);
    }
  };

  /**
   * Buscar tutor por RUT
   */
  const buscarTutor = async (rut: string): Promise<Tutor | null> => {
    if (!rut || rut.trim() === '') {
      toast.error('Debes ingresar un RUT');
      return null;
    }

    try {
      setLoading(true);
      const res = await apiClient.get(`/tutores/${rut.trim()}`);
      
      if (res.data) {
        toast.success(`✅ Tutor encontrado: ${res.data.nombre} ${res.data.apellidos}`);
        return res.data;
      }
      
      toast.error('No se encontró un tutor con ese RUT');
      return null;
      
    } catch (err: any) {
      toast.error('Tutor no encontrado. Verifica el RUT o regístralo primero.');
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Registrar nueva mascota
   */
  const registrarMascota = async (formulario: FormularioMascota) => {
    try {
      setLoading(true);

      // Validaciones
      if (formulario.tieneDueno && !formulario.tutorId) {
        toast.error('Debes seleccionar un tutor');
        return null;
      }

      if (!formulario.nombre || formulario.nombre.trim().length < 2) {
        toast.error('El nombre debe tener al menos 2 caracteres');
        return null;
      }

      if (formulario.nombre.length > 25) {
        toast.error('El nombre no puede tener más de 25 caracteres');
        return null;
      }

      if (!formulario.especie) {
        toast.error('Debes seleccionar una especie');
        return null;
      }

      if (!formulario.raza) {
        toast.error('Debes seleccionar una raza');
        return null;
      }

      if (!formulario.sexo) {
        toast.error('Debes seleccionar el sexo');
        return null;
      }

      // Validación coherencia sexo vs estado reproductivo
      if (formulario.sexo === 'macho' && 
          ['gestante', 'lactante'].includes(formulario.estado_reproductivo)) {
        toast.error('Un macho no puede estar gestante o lactante');
        return null;
      }

      // Construir payload
      const payload: any = {
        tipo_tenencia: formulario.tipo_tenencia,
        tutorId: formulario.tutorId,
        nombre: formulario.nombre.trim(),
        especie: formulario.especie,
        raza: formulario.raza,
        sexo: formulario.sexo,
        estado_reproductivo: formulario.estado_reproductivo,
        color: formulario.color || 'No especificado',
        razon_tenencia: formulario.razon_tenencia,
        modo_obtencion: formulario.modo_obtencion,
      };

      // Campos opcionales
      if (formulario.microchip && formulario.microchip.trim()) {
        payload.microchip = formulario.microchip.trim();
      }

      if (formulario.edad) {
        payload.edad = Number(formulario.edad);
      }

      if (formulario.peso) {
        payload.peso = Number(formulario.peso);
      }

      if (formulario.fecha_nacimiento) {
        payload.fecha_nacimiento = formulario.fecha_nacimiento;
      }

      // Enviar al backend
      const res = await apiClient.post('/mascotas', payload);
      
      toast.success(`✅ Mascota "${res.data.nombre}" registrada exitosamente`);
      return res.data;
      
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al registrar mascota';
      toast.error(Array.isArray(msg) ? msg.join(', ') : msg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    verificandoMicrochip,
    verificarMicrochip,
    buscarTutor,
    registrarMascota,
  };
}