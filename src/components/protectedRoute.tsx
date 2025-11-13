"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ("admin" | "veterinario" | "secretaria" | "tutor")[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { isAuthenticated, loading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      // Si no está autenticado, redirigir a login
      if (!isAuthenticated) {
        router.push("/login");
        return;
      }

      // Si hay roles permitidos, verificar acceso
      if (allowedRoles && user) {
        if (!allowedRoles.includes(user.rol)) {
          // Redirigir al dashboard apropiado según su rol
          switch (user.rol) {
            case "admin":
              router.push("/admin/dashboard");
              break;
            case "veterinario":
              router.push("/veterinario/dashboard");
              break;
            case "secretaria":
              router.push("/secretaria/dashboard");
              break;
            case "tutor":
              router.push("/tutor");
              break;
          }
        }
      }
    }
  }, [isAuthenticated, loading, user, allowedRoles, router]);

  // Mostrar loading mientras verifica
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado, no mostrar nada (ya está redirigiendo)
  if (!isAuthenticated) {
    return null;
  }

  // Si hay roles permitidos y no tiene acceso, no mostrar nada
  if (allowedRoles && user && !allowedRoles.includes(user.rol)) {
    return null;
  }

  // Usuario autenticado y con el rol correcto
  return <>{children}</>;
}