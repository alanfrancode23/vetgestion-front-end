'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AuthApiService, LoginData, RegisterData } from '@/lib/api/services/auth.service';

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
    const data = await AuthApiService.login(credentials);
    setIsAuthenticated(true);
    router.push('/dashboard');
    return data;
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
