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
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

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
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Verificando sesión...</p>
        </div>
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
    {
      label: "Configuración",
      href: "/admin/config",
      icon: Settings,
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
              "flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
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

          {inventarioExpanded && (
            <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-4">
              {item.subItems.map((subItem: any) => {
                const SubIcon = subItem.icon;
                const isSubActive = pathname.startsWith(subItem.href);

                return (
                  <Link
                    key={subItem.href}
                    href={subItem.href}
                    onClick={() => isMobile && setSidebarOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      isSubActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                    )}
                  >
                    <SubIcon className="h-4 w-4" />
                    {subItem.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        href={item.href}
        onClick={() => isMobile && setSidebarOpen(false)}
        className={cn(
          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
          isActive
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        )}
      >
        <Icon className="h-5 w-5" />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* 🧭 Sidebar Desktop */}
      <aside className="hidden lg:flex w-64 border-r bg-card flex-col">
        {/* Logo */}
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            VetGestión 360
          </h2>
          <p className="text-xs text-muted-foreground mt-1">Sistema de Gestión Veterinaria</p>
        </div>

        {/* Navegación */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <NavItem key={item.label} item={item} />
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* 🧭 Sidebar Mobile */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />

          {/* Sidebar */}
          <aside className="absolute left-0 top-0 bottom-0 w-64 border-r bg-card flex flex-col shadow-lg">
            {/* Logo */}
            <div className="p-6 border-b flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  VetGestión 360
                </h2>
                <p className="text-xs text-muted-foreground mt-1">Sistema Veterinario</p>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-accent rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navegación */}
            <nav className="flex-1 p-4 space-y-1">
              {navItems.map((item) => (
                <NavItem key={item.label} item={item} isMobile />
              ))}
            </nav>

            {/* Logout Button */}
            <div className="p-4 border-t">
              <button
                onClick={logout}
                className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                Cerrar sesión
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* 🌐 Contenido principal */}
      <main className="flex-1 flex flex-col">
        {/* 🧩 Header superior */}
        <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50 sticky top-0 z-40">
          <div className="flex justify-between items-center px-4 lg:px-6 h-16">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-accent rounded-lg"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Título */}
            <h1 className="text-xl font-semibold hidden lg:block">
              {pathname.startsWith("/inventario") ? "Inventario" : "Panel de Administración"}
            </h1>

            {/* Spacer en mobile */}
            <div className="lg:hidden"></div>

            {/* User Info */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium">{perfil?.nombreCompleto || "Administrador"}</p>
                <p className="text-xs text-muted-foreground capitalize">{perfil?.rol || "admin"}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCircle2 className="h-6 w-6 text-primary" />
              </div>
            </div>
          </div>
        </header>

        {/* 📄 Contenido dinámico */}
        <div className="flex-1 overflow-auto">
          <div className="container mx-auto p-4 lg:p-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
