'use client';
import { useEffect, useState } from 'react';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/use-auth';

interface Usuario {
  id: string;
  correo: string;
  rol: string;
  activo: boolean;
  creado_en: string;
}

export default function AdminDashboard() {
  const { logout } = useAuth();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Usuario | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);

  // 📡 Cargar usuarios
  const fetchUsuarios = async () => {
    try {
      const res = await apiClient.get('/usuarios');
      setUsuarios(res.data);
    } catch (err) {
      toast.error('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // 🔁 Alternar estado (activo/inactivo)
  const toggleEstado = async (id: string, activo: boolean) => {
    try {
      await apiClient.patch(`/usuarios/${id}/estado`, { activo: !activo });
      toast.success(`Usuario ${activo ? 'desactivado' : 'activado'} correctamente`);
      fetchUsuarios();
    } catch {
      toast.error('Error al cambiar estado del usuario');
    }
  };

  // ✏️ Guardar cambios del modal (editar)
  const handleUpdate = async () => {
    if (!selected) return;
    if (!selected.correo.trim()) {
      toast.error('El correo no puede estar vacío');
      return;
    }

    setSaving(true);
    try {
      await apiClient.patch(`/usuarios/${selected.id}`, {
        correo: selected.correo,
        rol: selected.rol,
      });
      toast.success('Usuario actualizado correctamente');
      setShowModal(false);
      fetchUsuarios();
    } catch {
      toast.error('Error al actualizar usuario');
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
      </div>
    );

  return (
    <div className="p-8 min-h-screen bg-gradient-to-b from-gray-50 to-gray-200">
      <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Panel de Administración
          </h1>
          <button
            onClick={logout}
            className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-lg shadow transition"
          >
            Cerrar sesión
          </button>
        </div>

      {/* Tabla de usuarios */}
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
                className={`border-b ${
                  index % 2 === 0 ? 'bg-gray-50 text-gray-800' : 'bg-white text-gray-800'
                } hover:bg-gray-300 transition`}
              >
                <td className="p-4">{u.correo}</td>
                <td className="p-4 capitalize">{u.rol}</td>
                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      u.activo
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {u.activo ? 'Activo' : 'Inactivo'}
                  </span>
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
                  <button
                    onClick={() => toggleEstado(u.id, u.activo)}
                    className={`${
                      u.activo
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-green-500 hover:bg-green-600'
                    } text-white px-3 py-1.5 rounded-md transition`}
                  >
                    {u.activo ? 'Desactivar' : 'Activar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ✨ Modal de edición */}
      {showModal && selected && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-96 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 border-b pb-2">
              Editar Usuario
            </h2>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              Correo electrónico
            </label>
            <input
              type="email"
              value={selected.correo}
              onChange={(e) => setSelected({ ...selected, correo: e.target.value })}
              className="border rounded w-full p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <label className="block mb-2 text-sm font-medium text-gray-700">Rol</label>
            <select
              value={selected.rol}
              onChange={(e) => setSelected({ ...selected, rol: e.target.value })}
              className="border rounded w-full p-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="veterinario">Veterinario</option>
              <option value="secretaria">Secretaria</option>
              <option value="admin">Administrador</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleUpdate}
                disabled={saving}
                className={`px-5 py-2 rounded text-white ${
                  saving
                    ? 'bg-blue-300 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                } transition`}
              >
                {saving ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
