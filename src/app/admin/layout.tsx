'use client';

import { useAuth } from '@/hooks/use-auth';
import { LogOut, UserCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { logout, isAuthenticated, loading } = useAuth();
  const router = useRouter();

  // 🧠 Estado temporal del usuario (si lo traes del token o API)
  const [usuario, setUsuario] = useState<{ nombre: string; rol: string } | null>(null);

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push('/');
      } else {
        // 🔹 Aquí puedes extraer info del token o fetch del endpoint /me
        const userData = JSON.parse(localStorage.getItem('usuario') || '{}');
        setUsuario({
          nombre: userData.nombre || 'Administrador',
          rol: userData.rol || 'admin',
        });
      }
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        Verificando sesión...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* 🧭 Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5 flex flex-col ">
        <div>
          <h2 className="text-2xl font-bold mb-4 text-indigo-600">VetGestión 360</h2>
          <nav className="space-y-2">
            <a href="/admin/dashboard" className="block text-gray-700 hover:text-indigo-500">
              👥 Usuarios
            </a>
            <a href="/admin/config" className="block text-gray-700 hover:text-indigo-500">
              ⚙️ Configuración
            </a>
          </nav>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-2 mt-4 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </aside>

      {/* 🌐 Contenido principal */}
      <main className="flex-1 flex flex-col">
        {/* 🧩 Header superior */}
        <header className="flex justify-between items-center bg-white shadow-sm p-4">
          <h1 className="text-xl font-semibold text-gray-800">Panel de Administración</h1>
          <div className="flex items-center gap-3">
            <UserCircle2 size={28} className="text-gray-600" />
            <div className="text-right">
              <p className="text-gray-800 font-medium">{usuario?.nombre}</p>
              <p className="text-sm text-gray-500 capitalize">{usuario?.rol}</p>
            </div>
          </div>
        </header>

        {/* 📄 Contenido dinámico */}
        <div className="p-6 flex-1">{children}</div>
      </main>
    </div>
  );
}
