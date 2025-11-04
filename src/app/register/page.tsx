"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRegistrarTutorPublico } from "@/hooks/use-registrarTutorPublico";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const { registrar, loading } = useRegistrarTutorPublico();
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    tipo_identificacion: "rut",
    nombre: "",
    apellidos: "",
    rut_dni_pasaporte: "",
    direccion: "",
    telefono: "+569",
    correo: "",
    comuna: "",
    region: "",
    fecha_nacimiento: "",
    password: "",
    password_confirm: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMsg("");

    // Validaciones
    if (form.password !== form.password_confirm) {
      setMsg("Las contraseñas no coinciden");
      return;
    }

    if (form.password.length < 6) {
      setMsg("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    const telRegex = /^(\+569\d{8}|\+562\d{7})$/;
    if (!telRegex.test(form.telefono)) {
      setMsg("El teléfono debe ser móvil (+569XXXXXXXX) o fijo (+562XXXXXXX)");
      return;
    }

    if (new Date(form.fecha_nacimiento) > new Date()) {
      setMsg("La fecha de nacimiento no puede ser futura");
      return;
    }

    try {
      await registrar(form);

      // ✅ Redirigir al dashboard del tutor (el usuario ya está autenticado)
      router.push("/tutor/dashboard");
    } catch (error: any) {
      console.error("Error en registro:", error);

      // Manejo de errores mejorado
      let errMsg = "No pudimos completar el registro, intenta más tarde.";

      if (error?.response?.data?.message) {
        const backendMsg = error.response.data.message;
        errMsg = Array.isArray(backendMsg) ? backendMsg.join(", ") : backendMsg;
      } else if (error?.message) {
        errMsg = error.message;
      }

      setMsg(errMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-300 py-6 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-2xl rounded-lg shadow-lg p-8 space-y-4"
      >
        <h1 className="text-2xl font-semibold text-slate-800 text-center">Registro de Tutor</h1>
        <p className="text-slate-600 text-center text-sm mb-4">
          Crea tu cuenta para poder registrar tus mascotas y pedir hora.
        </p>

        {msg && (
          <div className="bg-red-100 text-red-700 border border-red-200 rounded p-3 text-sm">
            {msg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Tipo identificación */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Tipo identificación
            </label>
            <select
              name="tipo_identificacion"
              value={form.tipo_identificacion}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            >
              <option value="rut">RUT</option>
              <option value="dni">DNI</option>
              <option value="pasaporte">Pasaporte</option>
            </select>
          </div>

          {/* N° documento */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">N° documento</label>
            <input
              name="rut_dni_pasaporte"
              value={form.rut_dni_pasaporte}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="12.345.678-9"
              required
            />
          </div>

          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Nombre</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Juan"
              required
            />
          </div>

          {/* Apellidos */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Apellidos</label>
            <input
              name="apellidos"
              value={form.apellidos}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Pérez González"
              required
            />
          </div>

          {/* Correo */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Correo electrónico
            </label>
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="correo@ejemplo.com"
              required
            />
          </div>

          {/* Teléfono */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Teléfono</label>
            <input
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="+569XXXXXXXX"
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          {/* Región */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Región</label>
            <input
              name="region"
              value={form.region}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Metropolitana"
              required
            />
          </div>

          {/* Comuna */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Comuna</label>
            <input
              name="comuna"
              value={form.comuna}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Santiago"
              required
            />
          </div>

          {/* Dirección */}
          <div className="col-span-1 md:col-span-2">
            <label className="block text-sm font-medium mb-1 text-gray-700">Dirección</label>
            <input
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Calle 123, Depto 456"
              required
            />
          </div>

          {/* Fecha de nacimiento */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Fecha de nacimiento
            </label>
            <input
              type="date"
              name="fecha_nacimiento"
              value={form.fecha_nacimiento}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="••••••••"
              minLength={6}
              required
            />
          </div>

          {/* Confirmar contraseña */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Confirmar contraseña
            </label>
            <input
              type="password"
              name="password_confirm"
              value={form.password_confirm}
              onChange={handleChange}
              className="border rounded w-full p-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="••••••••"
              minLength={6}
              required
            />
          </div>
        </div>

        {/* Botón de registro */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-medium transition-all ${
            loading
              ? "bg-indigo-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg"
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Registrando...
            </span>
          ) : (
            "Crear cuenta"
          )}
        </button>

        {/* Link a login */}
        <div className="text-center pt-2">
          <Link
            href="/login"
            className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline"
          >
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </div>
      </form>
    </div>
  );
}