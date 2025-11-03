"use client";

import { useState } from "react";
import apiClient from "@/lib/api/config";

type PublicRegisterForm = {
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
  password: string;
  password_confirm: string;
};

export function useRegistrarTutorPublico() {
  const [loading, setLoading] = useState(false);

  const registrar = async (data: PublicRegisterForm) => {
    setLoading(true);
    try {
      // 1) crear usuario
      await apiClient.post("/auth/register", {
        correo: data.correo,
        password: data.password,
      });

      // 2) crear tutor
      const res = await apiClient.post("/tutores", {
        tipo_identificacion: data.tipo_identificacion,
        nombre: data.nombre,
        apellidos: data.apellidos,
        rut_dni_pasaporte: data.rut_dni_pasaporte,
        direccion: data.direccion,
        telefono: data.telefono,
        correo: data.correo,
        comuna: data.comuna,
        region: data.region,
        fecha_nacimiento: data.fecha_nacimiento,
      });

      return res.data;
    } catch (err: any) {
      // 👇 re-lanzamos el error completo para que el page lo pueda leer
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { registrar, loading };
}
