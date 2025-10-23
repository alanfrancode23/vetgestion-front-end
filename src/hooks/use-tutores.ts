'use client';
import { useState } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';

export interface Tutor {
  id?: string;
  tipo_identificacion: string;
  nombre: string;
  apellidos: string;
  rut_dni_pasaporte: string;
  direccion: string;
  telefono: string;
  correo: string;
  comuna: string;
  region: string;
  fecha_nacimiento: string;
}

export function useTutores() {
  const [loading, setLoading] = useState(false);

  const registrarTutor = async (data: Tutor) => {
    try {
      setLoading(true);
      const res = await apiClient.post('/tutores', data);
      toast.success('Tutor registrado correctamente');
      return res.data;
    } catch (err: any) {
      const msg =
        err.response?.data?.message || 'Error al registrar tutor';
      toast.error(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const buscarTutor = async (rut: string) => {
    try {
      setLoading(true);
      const res = await apiClient.get(`/tutores/${rut}`);
      return res.data;
    } catch {
      toast.error('Tutor no encontrado');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { registrarTutor, buscarTutor, loading };
}
