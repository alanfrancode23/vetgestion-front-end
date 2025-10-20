"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";

// usa las mismas rutas que en app-sidebar.tsx
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ChevronUp } from "lucide-react";

type TenantMini = { id: number; name: string; admin_email: string };

export default function SidebarTenantButton() {
  const { tenant } = useAuth();
  const [name, setName] = useState(tenant?.name ?? "");
  const [email, setEmail] = useState(tenant?.admin_email ?? "");

  // sincroniza al cargar/cambiar tenant
  useEffect(() => {
    setName(tenant?.name ?? "");
    setEmail(tenant?.admin_email ?? "");
  }, [tenant?.name, tenant?.admin_email]);

  // escucha cambios tras guardar en Configuración y desde otras pestañas
  useEffect(() => {
    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<TenantMini>).detail;
      if (detail) {
        setName(detail.name ?? "");
        setEmail(detail.admin_email ?? "");
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === "tp_tenant_data" && e.newValue) {
        try {
          const t = JSON.parse(e.newValue) as TenantMini;
          setName(t.name ?? "");
          setEmail(t.admin_email ?? "");
        } catch {}
      }
    };
    window.addEventListener("tenant:updated", onUpdated as EventListener);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("tenant:updated", onUpdated as EventListener);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const initial = (name?.trim()?.charAt(0) || "U").toUpperCase();

  return (
    <SidebarMenuButton
      size="lg"
      className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
    >
      <Avatar className="h-8 w-8 rounded-lg">
        <AvatarImage
          src="/placeholder.svg?height=32&width=32"
          alt={name || "Usuario"}
        />
        <AvatarFallback className="rounded-lg">{initial}</AvatarFallback>
      </Avatar>

      <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-semibold">{name || "Usuario"}</span>
        <span className="truncate text-xs">{email || "email@ejemplo.com"}</span>
      </div>

      <ChevronUp className="ml-auto size-4" />
    </SidebarMenuButton>
  );
}
