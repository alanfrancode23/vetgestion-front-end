"use client";

import { useEffect, useState, ChangeEvent } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import apiClient from "@/lib/api/config";
import { useAuth } from "@/hooks/use-auth";
import type { Tenant } from "@/lib/types";

export default function TenantInfoCard() {
  const { tenant } = useAuth(); // trae id, name, admin_email
  const [form, setForm] = useState({ name: "", admin_email: "" });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Cargar datos iniciales desde useAuth
  useEffect(() => {
    if (tenant) {
      setForm({
        name: tenant.name ?? "",
        admin_email: tenant.admin_email ?? "",
      });
    }
  }, [tenant]);

  const onSave = async () => {
    if (!tenant?.id) return;
    try {
      setSaving(true);
      setMsg(null);
      setError(null);

      if (!form.name.trim()) throw new Error("El nombre no puede estar vacío");
      if (
        form.admin_email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.admin_email)
      ) {
        throw new Error("Email no válido");
      }

      // PATCH parcial (solo lo que cambias)
      const { data } = await apiClient.patch<Tenant>(`/tenants/${tenant.id}`, {
        name: form.name.trim(),
        admin_email: form.admin_email.trim(),
      });

      // Actualiza el form con la respuesta
      setForm({
        name: data.name ?? "",
        admin_email: data.admin_email ?? "",
      });

      // Mantén coherente el tenant cacheado del AuthService (localStorage)
      try {
        localStorage.setItem(
          "tp_tenant_data",
          JSON.stringify({
            id: data.id,
            name: data.name,
            admin_email: data.admin_email,
          })
        );
      } catch {
        /* noop */
      }

      // (Opcional) avisa a otras partes de la UI
      try {
        window.dispatchEvent(new CustomEvent("tenant:updated", { detail: data }));
      } catch {
        /* noop */
      }

      setEditing(false);
      setMsg("Información actualizada correctamente.");
    } catch (e: any) {
      setError(e?.message ?? "No se pudo guardar");
    } finally {
      setSaving(false);
    }
  };

  const onCancel = () => {
    setEditing(false);
    setMsg(null);
    setError(null);
    // Regresar a valores actuales
    if (tenant) {
      setForm({
        name: tenant.name ?? "",
        admin_email: tenant.admin_email ?? "",
      });
    }
  };

  // Handlers tipados para evitar TS7006
  const handleInput =
    (key: "name" | "admin_email") =>
    (e: ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle>Información del Tenant</CardTitle>
        <CardDescription>Datos básicos de tu empresa IPTV</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && <p className="text-sm text-red-500">{error}</p>}
        {msg && <p className="text-sm text-green-600">{msg}</p>}

        <div className="space-y-2">
          <Label htmlFor="tenant-name">Nombre de la Empresa</Label>
          <Input
            id="tenant-name"
            value={form.name}
            disabled={!editing || saving}
            onChange={handleInput("name")}
            placeholder="Mi Empresa IPTV"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="admin-email">Email del Administrador</Label>
          <Input
            id="admin-email"
            type="email"
            value={form.admin_email}
            disabled={!editing || saving}
            onChange={handleInput("admin_email")}
            placeholder="admin@empresa.com"
          />
        </div>

        {!editing ? (
          <Button variant="outline" onClick={() => setEditing(true)}>
            Editar Información
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={onSave} disabled={saving}>
              {saving ? "Guardando…" : "Guardar"}
            </Button>
            <Button variant="outline" onClick={onCancel} disabled={saving}>
              Cancelar
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
