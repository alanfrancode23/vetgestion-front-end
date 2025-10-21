import apiClient from '../config';

export interface Usuario {
  id: string;
  correo: string;
  rol: string;
  activo: boolean;
  creado_en: string;
  actualizado_en: string;
}

export class UsuariosApiService {
  static async getAll(): Promise<Usuario[]> {
    const { data } = await apiClient.get<Usuario[]>('/usuarios');
    return data;
  }
}
