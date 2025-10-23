import apiClient from "../../api/config";

export interface Usuario {
  id: string;
  correo: string;
  rol: "veterinario" | "secretaria" | "admin";
  activo: boolean;
  creado_en: string;
}

export const UsuariosApiService = {
  async getAll() {
    const res = await apiClient.get("/admin/usuarios");
    return res.data as Usuario[];
  },
  async create(data: { correo: string; rol: "veterinario" | "secretaria" | "admin" }) {
    const res = await apiClient.post("/admin/usuarios", data);
    return res.data;
  },
  async update(id: string, data: { correo?: string; rol?: "veterinario" | "secretaria" | "admin" }) {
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
