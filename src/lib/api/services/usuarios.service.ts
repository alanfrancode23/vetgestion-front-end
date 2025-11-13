import apiClient from '../config';
import type { Usuario, CrearUsuarioDto, ActualizarUsuarioDto } from '@/constants/type-usuario';

export const UsuariosApiService = {
  /**
   * Obtener todos los usuarios (solo admin)
   */
  async getAll(): Promise<Usuario[]> {
    const res = await apiClient.get('/admin/usuarios');
    return res.data;
  },

  /**
   * Obtener un usuario por ID
   */
  async getById(id: string): Promise<Usuario> {
    const res = await apiClient.get(`/admin/usuarios/${id}`);
    return res.data;
  },

  /**
   * Crear un nuevo usuario
   * Si es admin, usa /admin/usuarios, si no usa /usuarios
   */
  async create(data: CrearUsuarioDto): Promise<Usuario> {
    const endpoint = data.rol === 'admin' ? '/admin/usuarios' : '/usuarios';
    const res = await apiClient.post(endpoint, data);
    return res.data;
  },

  /**
   * Actualizar un usuario existente
   */
  async update(id: string, data: ActualizarUsuarioDto): Promise<Usuario> {
    const res = await apiClient.patch(`/admin/usuarios/${id}`, data);
    return res.data;
  },

  /**
   * Activar/Desactivar un usuario
   */
  async toggleActive(id: string): Promise<Usuario> {
    const res = await apiClient.patch(`/admin/usuarios/${id}/estado`);
    return res.data;
  },

  /**
   * Eliminar un usuario
   */
  async remove(id: string): Promise<void> {
    await apiClient.delete(`/admin/usuarios/${id}`);
  },

  /**
   * Obtener usuarios por rol
   */
  async getByRol(rol: Usuario['rol']): Promise<Usuario[]> {
    const res = await apiClient.get(`/admin/usuarios?rol=${rol}`);
    return res.data;
  },

  /**
   * Obtener solo veterinarios activos (útil para asignar atenciones)
   */
  async getVeterinariosActivos(): Promise<Usuario[]> {
    const res = await apiClient.get('/admin/usuarios?rol=veterinario&activo=true');
    return res.data;
  },
};