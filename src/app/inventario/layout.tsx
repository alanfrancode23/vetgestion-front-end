"use client";

import { useAuth } from "@/hooks/use-auth";
import {
  LogOut,
  UserCircle2,
  LayoutDashboard,
  Users,
  Settings,
  Package,
  Warehouse,
  History,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Bell,
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { logout, isAuthenticated, loading, perfil } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [inventarioExpanded, setInventarioExpanded] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/");
    }
  }, [loading, isAuthenticated, router]);

  // Auto-expandir inventario si estamos en esa ruta
  useEffect(() => {
    if (pathname.startsWith("/inventario")) {
      setInventarioExpanded(true);
    }
  }, [pathname]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-slate-300">Verificando sesión...</p>
        </motion.div>
      </div>
    );
  }

  const navItems = [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Usuarios",
      href: "/admin/usuarios",
      icon: Users,
    },
    {
      label: "Inventario",
      icon: Package,
      isExpandable: true,
      subItems: [
        {
          label: "Productos",
          href: "/inventario/productos",
          icon: Package,
        },
        {
          label: "Stock",
          href: "/inventario/stock",
          icon: Warehouse,
        },
        {
          label: "Historial",
          href: "/inventario/stock/historial",
          icon: History,
        },
      ],
    },
  ];

  const NavItem = ({ item, isMobile = false }: { item: any; isMobile?: boolean }) => {
    const Icon = item.icon;
    const isActive = item.href && pathname.startsWith(item.href);
    const hasSubItems = item.isExpandable && item.subItems;

    if (hasSubItems) {
      return (
        <div>
          <button
            onClick={() => setInventarioExpanded(!inventarioExpanded)}
            className={cn(
              "flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-all",
              "text-slate-300 hover:bg-white/10 hover:text-white",
              inventarioExpanded && "bg-white/5",
            )}
          >
            <div className="flex items-center gap-3">
              <Icon className="h-5 w-5" />
              {item.label}
            </div>
            <ChevronDown
              className={cn("h-4 w-4 transition-transform", inventarioExpanded && "rotate-180")}
            />
          </button>

          <AnimatePresence>
            {inventarioExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="ml-4 mt-2 space-y-1 border-l-2 border-cyan-500/30 pl-4"
              >
                {item.subItems.map((subItem: any) => {
                  const SubIcon = subItem.icon;
                  const isSubActive = pathname.startsWith(subItem.href);

                  return (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      onClick={() => isMobile && setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                        isSubActive
                          ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/50"
                          : "text-slate-300 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <SubIcon className="h-4 w-4" />
                      {subItem.label}
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    return (
      <Link
        href={item.href}
        onClick={() => isMobile && setSidebarOpen(false)}
        className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
          isActive
            ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/50"
            : "text-slate-300 hover:bg-white/10 hover:text-white",
        )}
      >
        <Icon className="h-5 w-5" />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      {/* 🧭 Sidebar Desktop */}
      <aside className="hidden lg:flex w-72 flex-col relative">
        {/* Glassmorphism background */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border-r border-white/10" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  VetGestión 360
                </h2>
                <p className="text-xs text-slate-400">Sistema Veterinario</p>
              </div>
            </div>
          </div>

          {/* Navegación */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
              <NavItem key={item.label} item={item} />
            ))}
          </nav>

          {/* User Info */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 mb-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                <UserCircle2 className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {perfil?.nombreCompleto || "Administrador"}
                </p>
                <p className="text-xs text-slate-400 capitalize">{perfil?.rol || "admin"}</p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
            >
              <LogOut className="h-5 w-5" />
              Cerrar sesión
            </button>
          </div>
        </div>
      </aside>

      {/* 🧭 Sidebar Mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-72 z-50"
            >
              {/* Glassmorphism background */}
              <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl border-r border-white/10" />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                {/* Logo */}
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        VetGestión 360
                      </h2>
                      <p className="text-xs text-slate-400">Sistema Veterinario</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Navegación */}
                <nav className="flex-1 p-4 space-y-2">
                  {navItems.map((item) => (
                    <NavItem key={item.label} item={item} isMobile />
                  ))}
                </nav>

                {/* User Info */}
                <div className="p-4 border-t border-white/10">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 mb-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                      <UserCircle2 className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {perfil?.nombreCompleto || "Administrador"}
                      </p>
                      <p className="text-xs text-slate-400 capitalize">{perfil?.rol || "admin"}</p>
                    </div>
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                  >
                    <LogOut className="h-5 w-5" />
                    Cerrar sesión
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 🌐 Contenido principal */}
      <main className="flex-1 flex flex-col relative">
        {/* 🧩 Header superior */}
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/5 border-b border-white/10">
          <div className="flex justify-between items-center px-4 lg:px-6 h-16">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Título */}
            <h1 className="text-xl font-semibold text-white hidden lg:block">
              {pathname.startsWith("/inventario")
                ? "Inventario"
                : pathname.startsWith("/admin/usuarios")
                  ? "Gestión de Usuarios"
                  : "Panel de Administración"}
            </h1>

            {/* Spacer en mobile */}
            <div className="lg:hidden"></div>

            {/* User Info Desktop */}
            <div className="flex items-center gap-3">
              {/* Notificaciones */}
              <button className="hidden sm:flex p-2 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse" />
              </button>

              {/* Avatar */}
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg">
                <UserCircle2 className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* 📄 Contenido dinámico */}
        <div className="flex-1 overflow-auto">{children}</div>
      </main>
    </div>
  );
}