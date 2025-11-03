"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LogOut, UserPlus, Search, PawPrint } from "lucide-react";
import { useEffect, useState } from "react";

const MENU = [
  { label: "Registrar Tutor", href: "/secretaria/tutores/registrar", icon: UserPlus },
  { label: "Buscar Tutor", href: "/secretaria/tutores/buscar", icon: Search },
  { label: "Registrar Mascota", href: "/secretaria/mascotas/registrar", icon: PawPrint },
  { label: "Buscar Mascota", href: "/secretaria/mascotas/buscar", icon: Search },
];

export default function SecretariaLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated, logout, loading } = useAuth();
  const router = useRouter();

  // 🧠 Estado temporal del usuario (si lo traes del token o API)
const [usuario, setUsuario] = useState<{ nombre: string; rol: string } | null>(null);
  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push("/");
      } else {
        // 🔹 Aquí puedes extraer info del token o fetch del endpoint /me
        const userData = JSON.parse(localStorage.getItem("usuario") || "{}");
        setUsuario({
          nombre: userData.nombre || "Secreee",
          rol: userData.rol || "Secrets",
        });
      }
    }
  }, [loading, isAuthenticated, router]);
  return (
    <div className="flex min-h-screen bg-gray-950">
      <aside className="w-64 bg-[#1E1E1E] text-white flex flex-col">
        <div className="px-6 py-5 border-b border-gray-800">
          <h1 className="font-bold text-lg text-orange-400">VetGestión 360 · Secretaría</h1>
        </div>
        <nav className="flex-1 mt-2">
          {MENU.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-6 py-3 text-sm ${
                pathname === href
                  ? "bg-orange-500 text-white font-semibold"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              <Icon size={18} /> {label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-gray-800 px-6 py-4 flex items-center justify-between">
          <div className="text-sm">
            <p className="font-medium">{usuario?.nombre ?? "secretaria"}</p>
            <p className="text-gray-400 capitalize">{usuario?.rol}</p>
          </div>
          <button onClick={logout} className="text-gray-400 hover:text-red-700">
            <LogOut size={18} />
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8">
        <div className="bg-orange-50 border-l-4 border-orange-400 p-3 mb-6 rounded-md">
          <p className="text-sm text-orange-700 font-medium">📎 Módulo de Secretaría</p>
        </div>
        {children}
      </main>
    </div>
  );
}
