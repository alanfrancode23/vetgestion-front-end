import apiClient from '../config';

export interface LoginData {
  correo: string;
  password: string;
}

export interface RegisterData {
  correo: string;
  password: string;
  rol: 'veterinario' | 'secretaria' | 'admin' | 'tutor';
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  usuario: {
    id: string;
    correo: string;
    rol: 'admin' | 'veterinario' | 'secretaria' | 'tutor'; // ← Tipo específico
    activo: boolean;
  };
}

export class AuthApiService {
  private static TOKEN_KEY = 'vg360_token';
  private static USER_KEY = 'vg360_user';

  static async login(data: LoginData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    this.saveSession(response.data);
    return response.data;
  }

  static async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  }

  private static saveSession(data: AuthResponse) {
    localStorage.setItem(this.TOKEN_KEY, data.access_token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(data.usuario));
  }

  static getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem(this.TOKEN_KEY) : null;
  }

  static getUser(): AuthResponse['usuario'] | null {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  static logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}