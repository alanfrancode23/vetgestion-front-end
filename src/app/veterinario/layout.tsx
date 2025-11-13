"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LogOut, Home, Clock, Stethoscope, FileText, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/protectedRoute";

const MENU = [
  { label: "Dashboard", href: "/veterinario/dashboard", icon: Home },
  { label: "Sala de Espera", href: "/veterinario/sala-espera", icon: Clock },
  { label: "Atenciones", href: "/veterinario/atencion", icon: Stethoscope },
  { label: "Historial Clínico", href: "/veterinario/historial", icon: FileText },
  { label: "Reportes", href: "/veterinario/reportes", icon: Activity },
];

export default function VeterinarioLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, logout, loading } = useAuth();
  const router = useRouter();

  const [usuario, setUsuario] = useState<{ nombre: string; rol: string } | null>(null);

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/");
      } else {
        const userData = JSON.parse(localStorage.getItem("usuario") || "{}");
        setUsuario({
          nombre: userData.nombre || "Veterinario",
          rol: userData.rol || "veterinario",
        });
      }
    }
  }, [loading, isAuthenticated, router]);

  return (
    <ProtectedRoute allowedRoles={["veterinario", "admin"]}>
      <div className="flex min-h-screen bg-sky-900">
        <aside className="w-64 bg-[#1E1E1E] text-white flex flex-col">
          <div className="px-6 py-5 border-b border-gray-800">
            <h1 className="font-bold text-lg text-teal-400">VetGestión 360 · Veterinario</h1>
          </div>
          <nav className="flex-1 mt-2">
            {MENU.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-6 py-3 text-sm ${
                  pathname === href
                    ? "bg-teal-500 text-white font-semibold"
                    : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                <Icon size={18} /> {label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-gray-800 px-6 py-4 flex items-center justify-between">
            <div className="text-sm">
              <p className="font-medium">{usuario?.nombre ?? "veterinario"}</p>
              <p className="text-gray-400 capitalize">{usuario?.rol}</p>
            </div>
            <button onClick={logout} className="text-gray-400 hover:text-red-700">
              <LogOut size={18} />
            </button>
          </div>
        </aside>
        <main className="flex-1 p-8">
          <div className="bg-teal-50 border-l-4 border-teal-400 p-3 mb-6 rounded-md">
            <p className="text-sm text-teal-700 font-medium">🐾 Módulo de Veterinario</p>
          </div>
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
