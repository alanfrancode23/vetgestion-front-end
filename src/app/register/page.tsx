"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRegistrarTutorPublico } from "@/hooks/use-registrarTutorPublico";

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

    if (form.password !== form.password_confirm) {
      setMsg("Las contraseñas no coinciden");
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
      router.push("/login");
    } catch (error: any) {
      const errMsg =
        error?.response?.data?.message ?? "No pudimos completar el registro, intenta más tarde.";
      setMsg(Array.isArray(errMsg) ? errMsg.join(", ") : errMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-300 py-6">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-500 w-full max-w-2xl rounded-lg shadow p-8 space-y-4"
      >
        <h1 className="text-2xl font-semibold text-slate-800 text-center">Registro de Tutor</h1>
        <p className="text-slate-500 text-center text-sm mb-4">
          Crea tu cuenta para poder registrar tus mascotas y pedir hora.
        </p>

        {msg && (
          <p className="bg-red-100 text-red-700 border border-red-200 rounded p-2 text-sm">{msg}</p>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Tipo identificación</label>
            <select
              name="tipo_identificacion"
              value={form.tipo_identificacion}
              onChange={handleChange}
              className="border rounded w-full p-2"
            >
              <option value="rut">RUT</option>
              <option value="dni">DNI</option>
              <option value="pasaporte">Pasaporte</option>
            </select>
          </div>

          <div>
            <label className="block text-sm mb-1">N° documento</label>
            <input
              name="rut_dni_pasaporte"
              value={form.rut_dni_pasaporte}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Nombre</label>
            <input
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Apellidos</label>
            <input
              name="apellidos"
              value={form.apellidos}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Correo</label>
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Teléfono</label>
            <input
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="+569XXXXXXXX"
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Región</label>
            <input
              name="region"
              value={form.region}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Comuna</label>
            <input
              name="comuna"
              value={form.comuna}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm mb-1">Dirección</label>
            <input
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Fecha de nacimiento</label>
            <input
              type="date"
              name="fecha_nacimiento"
              value={form.fecha_nacimiento}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Confirmar contraseña</label>
            <input
              type="password"
              name="password_confirm"
              value={form.password_confirm}
              onChange={handleChange}
              className="border rounded w-full p-2"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white font-medium ${
            loading ? "bg-slate-400" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {loading ? "Registrando..." : "Crear cuenta"}
        </button>
      </form>
    </div>
  );
}
