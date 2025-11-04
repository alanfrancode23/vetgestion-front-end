'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthApiService, } from '@/lib/api/services/auth.service';
import type { LoginData, RegisterData } from '@/lib/api/services/auth.service';
import type { fr } from 'zod/locales';    

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = AuthApiService.getToken();
    setIsAuthenticated(!!token);
    setLoading(false);
  }, []);

  const login = async (credentials: LoginData) => {
    try {
      const response = await AuthApiService.login(credentials);

    // Guardar estado de sesión
    setIsAuthenticated(true);

      // Obtener el rol del usuario autenticado
      const rol = response.usuario.rol;

      // Redirigir según el rol
      switch (rol) {
        case 'admin':
          router.push('/admin/dashboard');
          break;
        case 'veterinario':
          router.push('/veterinario/dashboard');
          break;
        case 'secretaria':
          router.push('/secretaria/dashboard');
          break;
        case 'tutor':
          router.push('/tutor');
          break;
        default:
          router.push('/login');
          break;
      }

      // Retorna el response por si necesitas usarlo en otra parte
      return response;
    } catch (error: unknown) {
      console.error('Error en login:', error);
      let message = 'Credenciales inválidas';
      if (error instanceof Error) {
        message = error.message || message;
      } else if (error && typeof error === 'object' && 'response' in error) {
        const err = error as { response?: { data?: { message?: string } } };
        if (err.response?.data?.message) {
          message = err.response.data.message;
        }
      }
      throw new Error(message);
    }
  };

  const register = async (data: RegisterData) => {
    await AuthApiService.register(data);
    router.push('/login');
  };

  const logout = () => {
    AuthApiService.logout();
    setIsAuthenticated(false);
    router.push('/login');
  };

  return { isAuthenticated, loading, login, register, logout };
}
