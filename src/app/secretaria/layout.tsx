"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LogOut, UserPlus, Search, PawPrint } from "lucide-react";
import { useEffect, useState } from "react";

type Usuario = { nombre: string; rol: string };

const MENU = [
  { label: "Registrar Tutor", href: "/secretaria/tutores/registrar", icon: UserPlus },
  { label: "Buscar Tutor", href: "/secretaria/tutores/buscar", icon: Search },
  { label: "Registrar Mascota", href: "/secretaria/mascotas/registrar", icon: PawPrint },
  { label: "Buscar Mascota", href: "/secretaria/mascotas/buscar", icon: Search },
];

export default function SecretariaLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, logout, loading } = useAuth();

  // Estado del usuario mostrado en el footer del sidebar
  const [usuario, setUsuario] = useState<Usuario>({ nombre: "secretaria", rol: "" });

  // Resalta activo si coincide exacto o si es una subruta de la opción
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  // Guardia de autenticación + carga de datos del usuario
  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated) {
      // Evita dejar historial del login protegido
      router.replace("/");
      return;
    }

    // Carga simple desde localStorage (puedes cambiar por /me o decodificar JWT)
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("usuario") : null;
      if (raw) {
        const data = JSON.parse(raw);
        setUsuario({
          nombre: data?.nombre ?? "secretaria",
          rol: data?.rol ?? "",
        });
      } else {
        setUsuario({ nombre: "secretaria", rol: "" });
      }
    } catch {
      setUsuario({ nombre: "secretaria", rol: "" });
    }
  }, [loading, isAuthenticated, router]);

  // Mientras el hook de auth resuelve, evita parpadeos
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-950">
        <div className="text-gray-200 text-sm">Cargando módulo de Secretaría…</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-950">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1E1E1E] text-white flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-800">
          <h1 className="font-bold text-lg text-orange-400">
            VetGestión 360 · Secretaría
          </h1>
        </div>

        {/* Navegación */}
        <nav className="flex-1 mt-2">
          {MENU.map(({ label, href, icon: Icon }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 px-6 py-3 text-sm ${
                  active
                    ? "bg-orange-500 text-white font-semibold"
                    : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer: datos de usuario + logout */}
        <div className="border-t border-gray-800 px-6 py-4 flex items-center justify-between">
          <div className="text-sm">
            <p className="font-medium">{usuario.nombre}</p>
            <p className="text-gray-400 capitalize">{usuario.rol || "—"}</p>
          </div>
          <button
            onClick={logout}
            aria-label="Cerrar sesión"
            className="text-gray-400 hover:text-red-700 transition-colors"
          >
            <LogOut size={18} aria-hidden="true" />
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 p-8">
        <div className="bg-orange-50 border-l-4 border-orange-400 p-3 mb-6 rounded-md">
          <p className="text-sm text-orange-700 font-medium">📎 Módulo de Secretaría</p>
        </div>
        {children}
      </main>
    </div>
  );
}
