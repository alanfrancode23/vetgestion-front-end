"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LogOut, PawPrint, Calendar, User } from "lucide-react";
import { useEffect, useState } from "react";

const MENU = [
  { label: "Dashboard", href: "/tutor/dashboard", icon: PawPrint },
  { label: "Mis Mascotas", href: "/tutor/mascotas", icon: PawPrint },
  { label: "Mis Citas", href: "/tutor/citas", icon: Calendar },
  { label: "Mi Perfil", href: "/tutor/perfil", icon: User },
];

export default function TutorLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, logout, loading } = useAuth();
  const router = useRouter();

  const [usuario, setUsuario] = useState<{ nombre: string; rol: string } | null>(null);

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/login");
      } else {
        const userData = JSON.parse(localStorage.getItem("vg360_user") || "{}");
        setUsuario({
          nombre: userData.correo?.split("@")[0] || "Tutor",
          rol: userData.rol || "tutor",
        });
      }
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="px-6 py-5 border-b">
          <h1 className="font-bold text-xl text-indigo-600">VetGestión 360</h1>
          <p className="text-sm text-gray-500">Portal del Tutor</p>
        </div>
        
        <nav className="flex-1 mt-2">
          {MENU.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-6 py-3 text-sm transition ${
                pathname === href
                  ? "bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600 font-semibold"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
        
        <div className="border-t px-6 py-4 flex items-center justify-between">
          <div className="text-sm">
            <p className="font-medium text-gray-800">{usuario?.nombre}</p>
            <p className="text-gray-500 capitalize">{usuario?.rol}</p>
          </div>
          <button
            onClick={logout}
            className="text-gray-400 hover:text-red-600 transition"
            title="Cerrar sesión"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 p-8">
        <div className="bg-indigo-50 border-l-4 border-indigo-400 p-3 mb-6 rounded-md">
          <p className="text-sm text-indigo-700 font-medium">
            🐾 Portal del Tutor
          </p>
        </div>
        {children}
      </main>
    </div>
  );
}