'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthApiService } from '@/lib/api/services/auth.service';
import type { LoginData, RegisterData } from '@/lib/api/services/auth.service';
import type { RolUsuario } from '@/constants/type-usuario';

// ==================== INTERFACES ====================

export interface UsuarioAuth {
  id: string;
  correo: string;
  rol: RolUsuario;
  activo: boolean;
}

export interface PerfilCompleto extends UsuarioAuth {
  nombre?: string;
  apellidos?: string;
  nombreCompleto?: string;
}

// ==================== HOOK ====================

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UsuarioAuth | null>(null);
  const [perfil, setPerfil] = useState<PerfilCompleto | null>(null);

  // Cargar usuario al montar
  useEffect(() => {
    const initAuth = () => {
      const token = AuthApiService.getToken();

      if (token) {
        const userData = AuthApiService.getUser();
        if (userData) {
          setUser(userData);
          setIsAuthenticated(true);

          // Crear perfil básico desde el correo
          const nombreDesdeCorreo = userData.correo.split('@')[0];
          const nombreCapitalizado = nombreDesdeCorreo.charAt(0).toUpperCase() + nombreDesdeCorreo.slice(1);

          setPerfil({
            ...userData,
            nombre: nombreCapitalizado,
            apellidos: '',
            nombreCompleto: nombreCapitalizado,
          });
        } else {
          AuthApiService.logout();
        }
      }

      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials: LoginData) => {
    try {
      const response = await AuthApiService.login(credentials);

      setUser(response.usuario);
      setIsAuthenticated(true);

      // Crear perfil desde correo
      const nombreDesdeCorreo = response.usuario.correo.split('@')[0];
      const nombreCapitalizado = nombreDesdeCorreo.charAt(0).toUpperCase() + nombreDesdeCorreo.slice(1);

      setPerfil({
        ...response.usuario,
        nombre: nombreCapitalizado,
        apellidos: '',
        nombreCompleto: nombreCapitalizado,
      });

      // Redirigir según el rol
      const routes: Record<RolUsuario, string> = {
        admin: '/admin/dashboard',
        veterinario: '/veterinario/dashboard',
        secretaria: '/secretaria/dashboard',
        tutor: '/tutor',
      };

      router.push(routes[response.usuario.rol]);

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
    setUser(null);
    setPerfil(null);
    setIsAuthenticated(false);
    router.push('/login');
  };

  // ==================== HELPERS ====================

  const hasRole = (roles: RolUsuario | RolUsuario[]): boolean => {
    if (!user) return false;
    const rolesArray = Array.isArray(roles) ? roles : [roles];
    return rolesArray.includes(user.rol);
  };

  const isVeterinario = (): boolean => user?.rol === 'veterinario';
  const isSecretaria = (): boolean => user?.rol === 'secretaria';
  const isAdmin = (): boolean => user?.rol === 'admin';
  const isTutor = (): boolean => user?.rol === 'tutor';

  return {
    // Estado
    isAuthenticated,
    loading,
    user,
    perfil,

    // Acciones
    login,
    register,
    logout,

    // Helpers
    hasRole,
    isVeterinario,
    isSecretaria,
    isAdmin,
    isTutor,
  };
}