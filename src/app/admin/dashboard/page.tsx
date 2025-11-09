'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import ToggleSwitch from "@/components/ToggleSwitch";
import { UsuariosApiService } from "@/lib/api/services/usuarios.service";

// TIPOS
interface Usuario {
  id: string;
  correo: string;
  rol: string;
  activo: boolean;
  creado_en: string;
}

export default function AdminDashboard() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Usuario | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  // ⬇️ Solo esta función cambia (tipado + normalización segura)
  const fetchUsuarios = async () => {
    try {
      const data = (await UsuariosApiService.getAll()) as
        | Usuario[]
        | { usuarios?: Usuario[]; items?: Usuario[]; data?: Usuario[] }
        | unknown;

      const list: Usuario[] = Array.isArray(data)
        ? (data as Usuario[])
        : Array.isArray((data as any)?.usuarios)
        ? ((data as any).usuarios as Usuario[])
        : Array.isArray((data as any)?.items)
        ? ((data as any).items as Usuario[])
        : Array.isArray((data as any)?.data)
        ? ((data as any).data as Usuario[])
        : [];

      setUsuarios(list);
    } catch (e: any) {
      console.error("Error cargando usuarios:", e);
      toast.error(e?.message ?? "Error al cargar usuarios");
      setUsuarios([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const toggleEstado = async (id: string, activo: boolean) => {
    try {
      setTogglingId(id);
      await UsuariosApiService.toggleActive(id);
      toast.success(`Usuario ${activo ? "desactivado" : "activado"} correctamente`);
      await fetchUsuarios();
    } catch (e: any) {
      toast.error(e?.message ?? "Error al cambiar estado del usuario");
    } finally {
      setTogglingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="p-8 min-h-screen bg-gradient-to-b from-gray-600 to-gray-200">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">Panel de Administración 🧭</h1>

        {/* 👉 Botón “Nuevo Usuario” */}
        <button
          onClick={() => {
            setSelected(null);
            setShowModal(true);
          }}
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-md"
        >
          Nuevo Usuario
        </button>
      </div>

      <div className="overflow-x-auto shadow-lg rounded-2xl bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="p-4 text-left">Correo</th>
              <th className="p-4 text-left">Rol</th>
              <th className="p-4 text-center">Estado</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(usuarios) && usuarios.length > 0 ? (
              usuarios.map((u, index) => (
                <tr
                  key={u.id}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-400" : "bg-gray-500"
                  } hover:bg-gray-950 transition`}
                >
                  <td className="p-4">{u.correo}</td>
                  <td className="p-4 capitalize">{u.rol}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <span
                        className={`px-3 py-1 text-sm font-medium rounded-full ${
                          u.activo
                            ? "bg-green-700 text-green-100"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.activo ? "Activo" : "Inactivo"}
                      </span>
                      <ToggleSwitch
                        checked={u.activo}
                        onChange={() => toggleEstado(u.id, u.activo)}
                        disabled={togglingId === u.id}
                      />
                    </div>
                  </td>
                  <td className="p-4 text-center space-x-2">
                    <button
                      onClick={() => {
                        setSelected(u);
                        setShowModal(true);
                      }}
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-md hover:bg-blue-700 transition"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-6 text-center text-gray-700">
                  No hay usuarios disponibles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ✨ Modal Create/Edit */}
      {showModal && (
        <UserModal
          initialUser={selected}
          onClose={() => setShowModal(false)}
          onSaved={async () => {
            setShowModal(false);
            await fetchUsuarios();
          }}
        />
      )}
    </div>
  );
}

/* ============ Modal Create/Edit ============ */
function UserModal({
  initialUser,
  onClose,
  onSaved,
}: {
  initialUser: { id?: string; correo: string; rol: string } | null;
  onClose: () => void;
  onSaved: () => Promise<void> | void;
}) {
  const isEdit = !!initialUser?.id;
  const [correo, setCorreo] = useState(initialUser?.correo ?? "");
  const [rol, setRol] = useState(initialUser?.rol ?? "veterinario");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!correo.trim()) return toast.error("El correo es obligatorio");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      return toast.error("Ingresa un correo válido");
    }
    if (!isEdit && !password.trim()) return toast.error("La contraseña es obligatoria");

    try {
      setSaving(true);

      if (isEdit && initialUser?.id) {
        await UsuariosApiService.update(initialUser.id, {
          correo: correo.trim(),
          rol: rol as "admin" | "veterinario" | "secretaria",
        });
        toast.success("Usuario actualizado");
      } else {
        await UsuariosApiService.create({
          correo: correo.trim(),
          password: password,
          rol: rol as "admin" | "veterinario" | "secretaria",
        });
        toast.success("Usuario creado");
      }

      await onSaved();
    } catch (e: any) {
      const msg =
        e?.response?.data?.message || e?.message || "Error al guardar usuario";
      toast.error(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 w-96 shadow-2xl">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 border-b pb-2">
          {isEdit ? "Editar Usuario" : "Nuevo Usuario"}
        </h2>

        <label className="block mb-2 text-sm font-medium text-gray-700">Correo</label>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="border rounded w-full p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="correo@vetgestion.cl"
        />

        <label className="block mb-2 text-sm font-medium text-gray-700">Rol</label>
        <select
          value={rol}
          onChange={(e) => setRol(e.target.value)}
          className="border rounded w-full p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option value="veterinario">Veterinario</option>
          <option value="secretaria">Secretaria</option>
          <option value="admin">Administrador</option>
        </select>

        {!isEdit && (
          <>
            <label className="block mb-2 text-sm font-medium text-gray-700">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded w-full p-2 mb-6 focus:outline-none focus:ring-2 focus:ring-orange-400"
              placeholder="••••••••"
            />
          </>
        )}

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`px-5 py-2 rounded text-white ${
              saving ? "bg-orange-300 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"
            } transition`}
          >
            {saving ? "Guardando..." : isEdit ? "Guardar" : "Crear"}
          </button>
        </div>
      </div>
    </div>
  );
}
