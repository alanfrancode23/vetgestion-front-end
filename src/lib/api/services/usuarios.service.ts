// frontend/src/lib/api/services/usuarios.service.ts
import apiClient from '../config';

export interface CreateUsuarioDto {
  correo: string;
  password: string;
  rol: 'admin' | 'veterinario' | 'secretaria';
}

export interface UpdateUsuarioDto {
  correo?: string;
  rol?: 'admin' | 'veterinario' | 'secretaria';
}

export interface Usuario {
  id: string;
  correo: string;
  rol: string;
  activo: boolean;
  creado_en: string;
  actualizado_en: string;
}

export class UsuariosApiService {
  private static readonly BASE_PATH = '/usuarios';

  // Obtener todos los usuarios
  static async getAll(): Promise<Usuario[]> {
    const response = await apiClient.get(this.BASE_PATH);
    return response.data;
  }

  // Obtener usuario por ID
  static async getById(id: string): Promise<Usuario> {
    const response = await apiClient.get(`${this.BASE_PATH}/${id}`);
    return response.data;
  }

  // Crear usuario
  static async create(data: CreateUsuarioDto): Promise<Usuario> {
    const response = await apiClient.post(this.BASE_PATH, data);
    return response.data;
  }

  // Actualizar usuario
  static async update(id: string, data: UpdateUsuarioDto): Promise<Usuario> {
    const response = await apiClient.put(`${this.BASE_PATH}/${id}`, data);
    return response.data;
  }

  // Toggle activo/inactivo
  static async toggleActive(id: string): Promise<Usuario> {
    const response = await apiClient.patch(`${this.BASE_PATH}/${id}/toggle-active`);
    return response.data;
  }

  // Eliminar usuario (si tienes este endpoint)
  static async delete(id: string): Promise<void> {
    await apiClient.delete(`${this.BASE_PATH}/${id}`);
  }
}