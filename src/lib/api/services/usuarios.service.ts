import apiClient from "../config";

export interface Usuario {
  id: string;
  correo: string;
  rol: "veterinario" | "secretaria" | "admin";
  activo: boolean;
  creado_en: string;
}

type RolUsuario = "veterinario" | "secretaria" | "admin";

export const UsuariosApiService = {
  async getAll() {
    const res = await apiClient.get("/admin/usuarios");
    return res.data as Usuario[];
  },

  // ✅ Cambio mínimo: si rol = admin -> /admin/usuarios, si no -> /usuarios
  async create(data: { correo: string; rol: RolUsuario; password?: string }) {
    const endpoint = data.rol === "admin" ? "/admin/usuarios" : "/usuarios";
    const res = await apiClient.post(endpoint, data);
    return res.data;
  },

  async update(id: string, data: { correo?: string; rol?: RolUsuario }) {
    const res = await apiClient.patch(`/admin/usuarios/${id}`, data);
    return res.data;
  },

  async toggleActive(id: string) {
    const res = await apiClient.patch(`/admin/usuarios/${id}/estado`);
    return res.data;
  },

  async remove(id: string) {
    const res = await apiClient.delete(`/admin/usuarios/${id}`);
    return res.data;
  },
};
