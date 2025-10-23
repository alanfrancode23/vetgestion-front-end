'use client';
import { useEffect, useState } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';
import ToggleSwitch from "@/components/ToggleSwitch"; // 👈 importar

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
  const [saving, setSaving] = useState(false);

  // NEW: para desactivar el toggle mientras se actualiza
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetchUsuarios = async () => {
    try {
      const res = await apiClient.get("/usuarios");
      setUsuarios(res.data);
    } catch {
      toast.error("Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // ✅ Toggle con loading por fila
  const toggleEstado = async (id: string, activo: boolean) => {
    try {
      setTogglingId(id);
      await apiClient.patch(`/usuarios/${id}/estado`, { activo: !activo });
      toast.success(`Usuario ${activo ? "desactivado" : "activado"} correctamente`);
      await fetchUsuarios();
    } catch {
      toast.error("Error al cambiar estado del usuario");
    } finally {
      setTogglingId(null);
    }
  };

  const handleUpdate = async () => {
    if (!selected) return;
    if (!selected.correo.trim()) {
      toast.error("El correo no puede estar vacío");
      return;
    }
    setSaving(true);
    try {
      await apiClient.patch(`/usuarios/${selected.id}`, {
        correo: selected.correo,
        rol: selected.rol,
      });
      toast.success("Usuario actualizado correctamente");
      setShowModal(false);
      await fetchUsuarios();
    } catch {
      toast.error("Error al actualizar usuario");
    } finally {
      setSaving(false);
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
            setSelected(null); // por si abrimos luego para crear/editar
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
            {usuarios.map((u, index) => (
              <tr
                key={u.id}
                className={`border-b ${index % 2 === 0 ? "bg-gray-400" : "bg-gray-500"} hover:bg-gray-950 transition`}
              >
                <td className="p-4">{u.correo}</td>
                <td className="p-4 capitalize">{u.rol}</td>

                {/* 🔁 Estado con chip + toggle */}
                <td className="p-4">
                  <div className="flex items-center justify-center gap-3">
                    <span
                      className={`px-3 py-1 text-sm font-medium rounded-full ${
                        u.activo ? "bg-green-700 text-green-100" : "bg-red-100 text-red-700"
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
            ))}
          </tbody>
        </table>
      </div>

      {/* ✨ Modal: reutilizamos uno para Editar y Crear (simple) */}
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
  const [password, setPassword] = useState(""); // solo se usa en crear
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!correo.trim()) return toast.error("El correo es obligatorio");
    if (!isEdit && !password.trim()) return toast.error("La contraseña es obligatoria");

    try {
      setSaving(true);
      if (isEdit) {
        await apiClient.patch(`/usuarios/${initialUser!.id}`, { correo, rol });
        toast.success("Usuario actualizado");
      } else {
        await apiClient.post("/usuarios", { correo, password, rol });
        toast.success("Usuario creado");
      }
      await onSaved();
    } catch (e: any) {
      toast.error(e?.response?.data?.message ?? "Error al guardar usuario");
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
