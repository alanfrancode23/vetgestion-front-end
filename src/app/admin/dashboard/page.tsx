"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Users,
  UserPlus,
  Mail,
  Shield,
  MoreVertical,
  Search,
  Filter,
  UserCheck,
  UserX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { UsuariosApiService } from "@/lib/api/services/usuarios.service";

// TIPOS
interface Usuario {
  id: string;
  correo: string;
  rol: string;
  activo: boolean;
  creado_en: string;
}

const ROL_LABELS: Record<string, string> = {
  admin: "Administrador",
  veterinario: "Veterinario",
  secretaria: "Secretaria",
  tutor: "Tutor",
};

const ROL_COLORS: Record<string, string> = {
  admin: "destructive",
  veterinario: "default",
  secretaria: "secondary",
  tutor: "outline",
};

export default function AdminDashboard() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Usuario | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRol, setFilterRol] = useState<string>("todos");

  const fetchUsuarios = async () => {
    try {
      const data = (await UsuariosApiService.getAll()) as
        | Usuario[]
        | { usuarios?: Usuario[]; items?: Usuario[]; data?: Usuario[] }
        | unknown;

      const list: Usuario[] = Array.isArray(data)
        ? (data as Usuario[])
        : Array.isArray((data as any)?.usuarios)
          ? ((data as any).usuarios as Usuario[])
          : Array.isArray((data as any)?.items)
            ? ((data as any).items as Usuario[])
            : Array.isArray((data as any)?.data)
              ? ((data as any).data as Usuario[])
              : [];

      setUsuarios(list);
    } catch (e: any) {
      console.error("Error cargando usuarios:", e);
      toast.error(e?.message ?? "Error al cargar usuarios");
      setUsuarios([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const toggleEstado = async (id: string, activo: boolean) => {
    try {
      setTogglingId(id);
      await UsuariosApiService.toggleActive(id);
      toast.success(`Usuario ${activo ? "desactivado" : "activado"} correctamente`);
      await fetchUsuarios();
    } catch (e: any) {
      toast.error(e?.message ?? "Error al cambiar estado del usuario");
    } finally {
      setTogglingId(null);
    }
  };

  // Filtrar usuarios
  const usuariosFiltrados = usuarios.filter((u) => {
    const matchSearch = u.correo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRol = filterRol === "todos" || u.rol === filterRol;
    return matchSearch && matchRol;
  });

  // Estadísticas
  const stats = {
    total: usuarios.length,
    activos: usuarios.filter((u) => u.activo).length,
    inactivos: usuarios.filter((u) => !u.activo).length,
    admins: usuarios.filter((u) => u.rol === "admin").length,
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
          <p className="text-muted-foreground">Administra los usuarios del sistema</p>
        </div>
        <Button
          onClick={() => {
            setSelected(null);
            setShowModal(true);
          }}
        >
          <UserPlus className="mr-2 h-4 w-4" />
          Nuevo Usuario
        </Button>
      </div>

      {/* Estadísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Registrados en el sistema</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activos</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activos}</div>
            <p className="text-xs text-muted-foreground">Usuarios habilitados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactivos</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inactivos}</div>
            <p className="text-xs text-muted-foreground">Usuarios deshabilitados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Administradores</CardTitle>
            <Shield className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.admins}</div>
            <p className="text-xs text-muted-foreground">Con permisos totales</p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Usuarios</CardTitle>
          <CardDescription>Lista completa de usuarios del sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por correo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterRol} onValueChange={setFilterRol}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filtrar por rol" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los roles</SelectItem>
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="veterinario">Veterinario</SelectItem>
                <SelectItem value="secretaria">Secretaria</SelectItem>
                <SelectItem value="tutor">Tutor</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabla */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead className="text-center">Estado</TableHead>
                  <TableHead className="text-center">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usuariosFiltrados.length > 0 ? (
                  usuariosFiltrados.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <Mail className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{u.correo}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(u.creado_en).toLocaleDateString("es-CL")}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge variant={ROL_COLORS[u.rol] as any}>
                          {ROL_LABELS[u.rol] || u.rol}
                        </Badge>
                      </TableCell>

                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-3">
                          <Badge variant={u.activo ? "default" : "secondary"}>
                            {u.activo ? "Activo" : "Inactivo"}
                          </Badge>
                          <Switch
                            checked={u.activo}
                            onCheckedChange={() => toggleEstado(u.id, u.activo)}
                            disabled={togglingId === u.id}
                          />
                        </div>
                      </TableCell>

                      <TableCell className="text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelected(u);
                            setShowModal(true);
                          }}
                        >
                          Editar
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                      No se encontraron usuarios
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {usuariosFiltrados.length > 0 && (
            <div className="mt-4 text-sm text-muted-foreground">
              Mostrando {usuariosFiltrados.length} de {usuarios.length} usuarios
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal Create/Edit */}
      {showModal && (
        <UserModal
          initialUser={selected}
          onClose={() => setShowModal(false)}
          onSaved={async () => {
            setShowModal(false);
            await fetchUsuarios();
          }}
        />
      )}
    </div>
  );
}

/* ============ Modal Create/Edit ============ */
function UserModal({
  initialUser,
  onClose,
  onSaved,
}: {
  initialUser: { id?: string; correo: string; rol: string } | null;
  onClose: () => void;
  onSaved: () => Promise<void> | void;
}) {
  const isEdit = !!initialUser?.id;
  const [correo, setCorreo] = useState(initialUser?.correo ?? "");
  const [rol, setRol] = useState(initialUser?.rol ?? "veterinario");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!correo.trim()) return toast.error("El correo es obligatorio");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      return toast.error("Ingresa un correo válido");
    }
    if (!isEdit && !password.trim()) return toast.error("La contraseña es obligatoria");

    try {
      setSaving(true);

      if (isEdit && initialUser?.id) {
        await UsuariosApiService.update(initialUser.id, {
          correo: correo.trim(),
          rol: rol as "admin" | "veterinario" | "secretaria",
        });
        toast.success("Usuario actualizado");
      } else {
        await UsuariosApiService.create({
          correo: correo.trim(),
          password: password,
          rol: rol as "admin" | "veterinario" | "secretaria",
        });
        toast.success("Usuario creado");
      }

      await onSaved();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Error al guardar usuario";
      toast.error(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar Usuario" : "Nuevo Usuario"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Modifica la información del usuario"
              : "Completa los datos para crear un nuevo usuario"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="correo">Correo Electrónico</Label>
            <Input
              id="correo"
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="usuario@vetgestion.cl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rol">Rol</Label>
            <Select value={rol} onValueChange={setRol}>
              <SelectTrigger id="rol">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="veterinario">Veterinario</SelectItem>
                <SelectItem value="secretaria">Secretaria</SelectItem>
                <SelectItem value="admin">Administrador</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {!isEdit && (
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Guardando..." : isEdit ? "Guardar Cambios" : "Crear Usuario"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
