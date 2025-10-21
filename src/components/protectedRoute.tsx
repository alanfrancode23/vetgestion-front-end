'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[]; // opcional: puedes pasar ['admin'] o ['veterinario']
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      // Si no hay token, redirigir al login
      if (!isAuthenticated) {
        router.push('/login');
        return;
      }

      // Verificar rol guardado en localStorage
      const userData = localStorage.getItem('vg360_user');
      if (allowedRoles && userData) {
        const { rol } = JSON.parse(userData);
        if (!allowedRoles.includes(rol)) {
          router.push('/login');
        }
      }
    }
  }, [loading, isAuthenticated, router, allowedRoles]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-gray-600">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-gray-500 mb-3"></div>
      <p>Verificando sesión...</p>
    </div>
  );
  }

  return <>{children}</>;
}