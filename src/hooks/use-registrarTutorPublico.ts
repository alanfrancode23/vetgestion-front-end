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
      // 1) ✅ Crear usuario tutor (endpoint público)
      await apiClient.post("/auth/register/tutor", {
        correo: data.correo,
        password: data.password,
        rol: "tutor",
      });

      // 2) 🔑 Hacer login automático para obtener token
      const loginRes = await apiClient.post("/auth/login", {
        correo: data.correo,
        password: data.password,
      });

      const { access_token, usuario } = loginRes.data;

      // 3) 💾 Guardar token para que el interceptor lo use
      localStorage.setItem("vg360_token", access_token);
      localStorage.setItem("vg360_user", JSON.stringify(usuario));

      // 4) ✅ Crear perfil de tutor (con autenticación)
      // 👇 CAMBIO: /tutor → /tutores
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

      // 5) ✅ Usuario queda autenticado
      return res.data;
    } catch (err: any) {
      // 🛑 Limpiar tokens si falla
      localStorage.removeItem("vg360_token");
      localStorage.removeItem("vg360_user");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { registrar, loading };
}