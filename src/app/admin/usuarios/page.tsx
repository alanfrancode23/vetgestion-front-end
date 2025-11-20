"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Users,
  UserPlus,
  Mail,
  Shield,
  Search,
  Filter,
  UserCheck,
  UserX,
  Edit,
  Loader2,
  Check,
  X,
  Eye,
  EyeOff,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

const ROL_GRADIENTS: Record<string, string> = {
  admin: "from-red-500 via-pink-500 to-rose-500",
  veterinario: "from-blue-500 via-cyan-500 to-teal-500",
  secretaria: "from-purple-500 via-indigo-500 to-violet-500",
  tutor: "from-green-500 via-emerald-500 to-lime-500",
};

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Usuario | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRol, setFilterRol] = useState<string>("todos");

  const fetchUsuarios = async () => {
    try {
      const data = (await UsuariosApiService.getAll()) as Usuario[] | any;
      const list: Usuario[] = Array.isArray(data)
        ? data
        : data?.usuarios || data?.items || data?.data || [];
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
      <div className="min-h-screen bg-gradient-to-br from-slate-800 via-violet-900 to-slate-800 p-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Loader2 className="animate-spin h-12 w-12 text-cyan-400 mx-auto mb-4" />
          <p className="text-slate-300">Cargando usuarios...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-700 via-indigo-800 to-slate-700 p-6 space-y-6">
      {/* Decoración de fondo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto space-y-6">
        {/* Header con gradiente mejorado */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Gestión de Usuarios
            </h1>
            <p className="text-slate-400 mt-1">
              Administra los usuarios del sistema VetGestión 360
            </p>
          </div>
          <Button
            onClick={() => {
              setSelected(null);
              setShowModal(true);
            }}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            <UserPlus className="mr-2 h-4 w-4" />
            Nuevo Usuario
          </Button>
        </motion.div>

        {/* Estadísticas con glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Total */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Total Usuarios</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.total}</div>
              <p className="text-xs text-slate-400 mt-1">Registrados en el sistema</p>
            </CardContent>
          </Card>

          {/* Activos */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Activos</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                <UserCheck className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.activos}</div>
              <p className="text-xs text-slate-400 mt-1">Usuarios habilitados</p>
            </CardContent>
          </Card>

          {/* Inactivos */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Inactivos</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                <UserX className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.inactivos}</div>
              <p className="text-xs text-slate-400 mt-1">Usuarios deshabilitados</p>
            </CardContent>
          </Card>

          {/* Admins */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Administradores</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-lg">
                <Shield className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.admins}</div>
              <p className="text-xs text-slate-400 mt-1">Con permisos totales</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabla con glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-slate-100">Usuarios del Sistema</CardTitle>
              <CardDescription className="text-slate-400">
                Lista completa de usuarios registrados
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Filtros con tema oscuro */}
              <div className="flex flex-col gap-4 md:flex-row md:items-center mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Buscar por correo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-slate-400 focus:bg-white/10"
                  />
                </div>
                <Select value={filterRol} onValueChange={setFilterRol}>
                  <SelectTrigger className="w-full md:w-48 bg-white/5 border-white/10 text-white">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Filtrar por rol" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="todos">Todos los roles</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                    <SelectItem value="veterinario">Veterinario</SelectItem>
                    <SelectItem value="secretaria">Secretaria</SelectItem>
                    <SelectItem value="tutor">Tutor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tabla mejorada */}
              <div className="rounded-lg border border-white/10 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white/5 hover:bg-white/5 border-white/10">
                      <TableHead className="text-slate-300">Usuario</TableHead>
                      <TableHead className="text-slate-300">Rol</TableHead>
                      <TableHead className="text-center text-slate-300">Estado</TableHead>
                      <TableHead className="text-center text-slate-300">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <AnimatePresence>
                      {usuariosFiltrados.length > 0 ? (
                        usuariosFiltrados.map((u, index) => (
                          <motion.tr
                            key={u.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ delay: index * 0.05 }}
                            className="border-white/10 hover:bg-white/5 transition-colors"
                          >
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <div
                                  className={`h-11 w-11 rounded-full bg-gradient-to-br ${ROL_GRADIENTS[u.rol]} flex items-center justify-center text-white font-bold shadow-lg`}
                                >
                                  {u.correo[0].toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-medium text-slate-100">{u.correo}</p>
                                  <p className="text-xs text-slate-400">
                                    {new Date(u.creado_en).toLocaleDateString("es-CL", {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                    })}
                                  </p>
                                </div>
                              </div>
                            </TableCell>

                            <TableCell>
                              <Badge variant={ROL_COLORS[u.rol] as any} className="font-medium">
                                {ROL_LABELS[u.rol] || u.rol}
                              </Badge>
                            </TableCell>

                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-3">
                                <Badge
                                  variant={u.activo ? "default" : "secondary"}
                                  className={
                                    u.activo ? "bg-green-500 hover:bg-green-600" : "bg-slate-700"
                                  }
                                >
                                  {u.activo ? (
                                    <>
                                      <Check className="mr-1 h-3 w-3" />
                                      Activo
                                    </>
                                  ) : (
                                    <>
                                      <X className="mr-1 h-3 w-3" />
                                      Inactivo
                                    </>
                                  )}
                                </Badge>
                                <Switch
                                  checked={u.activo}
                                  onCheckedChange={() => toggleEstado(u.id, u.activo)}
                                  disabled={togglingId === u.id}
                                />
                              </div>
                            </TableCell>

                            <TableCell>
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    setSelected(u);
                                    setShowModal(true);
                                  }}
                                  className="hover:bg-cyan-500/20 hover:text-cyan-300 text-slate-300"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </motion.tr>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center py-12">
                            <div className="flex flex-col items-center gap-2">
                              <Users className="h-12 w-12 text-slate-600 opacity-50" />
                              <p className="text-slate-400">No se encontraron usuarios</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </AnimatePresence>
                  </TableBody>
                </Table>
              </div>

              {usuariosFiltrados.length > 0 && (
                <div className="mt-4 text-sm text-slate-400 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                  Mostrando {usuariosFiltrados.length} de {usuarios.length} usuarios
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Modal */}
      {showModal && (
        <UserModal
          initialUser={selected}
          onClose={() => {
            setShowModal(false);
            setSelected(null);
          }}
          onSaved={async () => {
            setShowModal(false);
            setSelected(null);
            await fetchUsuarios();
          }}
        />
      )}
    </div>
  );
}

/* ============ Modal con tema oscuro ============ */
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
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!correo.trim()) return toast.error("El correo es obligatorio");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      return toast.error("Ingresa un correo válido");
    }
    if (!isEdit && !password.trim()) return toast.error("La contraseña es obligatoria");
    if (!isEdit && password.length < 6)
      return toast.error("La contraseña debe tener al menos 6 caracteres");

    try {
      setSaving(true);

      if (isEdit && initialUser?.id) {
        await UsuariosApiService.update(initialUser.id, {
          correo: correo.trim(),
          rol: rol as "admin" | "veterinario" | "secretaria",
        });
        toast.success("✅ Usuario actualizado correctamente");
      } else {
        await UsuariosApiService.create({
          correo: correo.trim(),
          password: password,
          rol: rol as "admin" | "veterinario" | "secretaria",
        });
        toast.success("✅ Usuario creado exitosamente");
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
      <DialogContent className="sm:max-w-md bg-slate-900/95 backdrop-blur-xl border-slate-700">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-100">
            {isEdit ? <Edit className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}
            {isEdit ? "Editar Usuario" : "Nuevo Usuario"}
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            {isEdit
              ? "Modifica la información del usuario"
              : "Completa los datos para crear un nuevo usuario"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Correo */}
          <div className="space-y-2">
            <Label htmlFor="correo" className="text-sm font-semibold text-slate-200">
              Correo Electrónico *
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                id="correo"
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="usuario@vetgestion.cl"
                className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Rol */}
          <div className="space-y-2">
            <Label htmlFor="rol" className="text-sm font-semibold text-slate-200">
              Rol en el Sistema *
            </Label>
            <Select value={rol} onValueChange={setRol}>
              <SelectTrigger id="rol" className="bg-white/5 border-white/10 text-white">
                <Shield className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="veterinario">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                    Veterinario
                  </div>
                </SelectItem>
                <SelectItem value="secretaria">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-purple-500" />
                    Secretaria
                  </div>
                </SelectItem>
                <SelectItem value="admin">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    Administrador
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Contraseña */}
          {!isEdit && (
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-slate-200">
                Contraseña *
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  className="pr-10 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={saving}
            className="border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white"
          >
            {saving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Guardando...
              </>
            ) : isEdit ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Guardar Cambios
              </>
            ) : (
              <>
                <UserPlus className="mr-2 h-4 w-4" />
                Crear Usuario
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}