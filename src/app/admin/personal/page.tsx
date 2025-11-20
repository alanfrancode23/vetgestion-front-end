"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  Users,
  UserPlus,
  Search,
  Filter,
  UserCheck,
  UserX,
  IdCard,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Eye,
  Edit,
  Trash2,
  X,
  Loader2,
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
import { Label } from "@/components/ui/label";

// TIPOS
interface Personal {
  id: string;
  codigo: string;
  numeroSecuencial: number;
  rut: string;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string;
  telefono: string;
  telefonoEmergencia?: string;
  direccion?: string;
  comuna?: string;
  region?: string;
  fechaContratacion: string;
  cargo: string;
  estadoLaboral: string;
  usuarioId: string;
  usuario?: {
    correo: string;
    rol: string;
  };
  createdAt: string;
}

const ESTADO_COLORS: Record<string, string> = {
  activo: "default",
  inactivo: "secondary",
  vacaciones: "outline",
  licencia: "destructive",
};

const ESTADO_LABELS: Record<string, string> = {
  activo: "Activo",
  inactivo: "Inactivo",
  vacaciones: "Vacaciones",
  licencia: "Licencia Médica",
};

export default function PersonalPage() {
  const [personal, setPersonal] = useState<Personal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEstado, setFilterEstado] = useState<string>("todos");
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedPersonal, setSelectedPersonal] = useState<Personal | null>(null);

  const fetchPersonal = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3001/personal", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Error al cargar personal");

      const data = await response.json();
      setPersonal(data);
    } catch (error: any) {
      toast.error(error?.message || "Error al cargar personal");
      setPersonal([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPersonal();
  }, []);

  // Filtrar personal
  const personalFiltrado = personal.filter((p) => {
    const matchSearch =
      p.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.rut.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cargo.toLowerCase().includes(searchTerm.toLowerCase());

    const matchEstado = filterEstado === "todos" || p.estadoLaboral === filterEstado;

    return matchSearch && matchEstado;
  });

  // Estadísticas
  const stats = {
    total: personal.length,
    activos: personal.filter((p) => p.estadoLaboral === "activo").length,
    inactivos: personal.filter((p) => p.estadoLaboral === "inactivo").length,
    vacaciones: personal.filter((p) => p.estadoLaboral === "vacaciones").length,
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este registro?")) return;

    try {
      const response = await fetch(`http://localhost:3001/personal/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!response.ok) throw new Error("Error al eliminar");

      toast.success("Personal eliminado correctamente");
      fetchPersonal();
    } catch (error: any) {
      toast.error(error?.message || "Error al eliminar");
    }
  };

  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando personal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Gestión de Personal
          </h1>
          <p className="text-muted-foreground">Administra el personal del sistema</p>
        </div>
        <Button
          onClick={() => {
            setSelectedPersonal(null);
            setShowModal(true);
          }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          <UserPlus className="mr-2 h-4 w-4" />
          Nuevo Personal
        </Button>
      </motion.div>

      {/* Estadísticas */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Personal</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Registrados en el sistema</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Activos</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activos}</div>
            <p className="text-xs text-muted-foreground">Trabajando actualmente</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vacaciones</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.vacaciones}</div>
            <p className="text-xs text-muted-foreground">En período de descanso</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactivos</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.inactivos}</div>
            <p className="text-xs text-muted-foreground">No disponibles</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabla */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Personal Registrado</CardTitle>
            <CardDescription>Lista completa del personal del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Filtros */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por código, nombre, RUT o cargo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterEstado} onValueChange={setFilterEstado}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Estado laboral" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los estados</SelectItem>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="inactivo">Inactivo</SelectItem>
                  <SelectItem value="vacaciones">Vacaciones</SelectItem>
                  <SelectItem value="licencia">Licencia Médica</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tabla */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Código</TableHead>
                    <TableHead>Personal</TableHead>
                    <TableHead>RUT</TableHead>
                    <TableHead>Cargo</TableHead>
                    <TableHead className="text-center">Estado</TableHead>
                    <TableHead className="text-center">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence>
                    {personalFiltrado.length > 0 ? (
                      personalFiltrado.map((p, index) => (
                        <motion.tr
                          key={p.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.05 }}
                          className="hover:bg-muted/50"
                        >
                          <TableCell>
                            <Badge variant="outline" className="font-mono">
                              {p.codigo}
                            </Badge>
                          </TableCell>

                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                {p.nombres[0]}
                                {p.apellidos[0]}
                              </div>
                              <div>
                                <p className="font-medium">
                                  {p.nombres} {p.apellidos}
                                </p>
                                <p className="text-xs text-muted-foreground">{p.usuario?.correo}</p>
                              </div>
                            </div>
                          </TableCell>

                          <TableCell>
                            <span className="font-mono text-sm">{p.rut}</span>
                          </TableCell>

                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Briefcase className="h-4 w-4 text-muted-foreground" />
                              {p.cargo}
                            </div>
                          </TableCell>

                          <TableCell className="text-center">
                            <Badge variant={ESTADO_COLORS[p.estadoLaboral] as any}>
                              {ESTADO_LABELS[p.estadoLaboral] || p.estadoLaboral}
                            </Badge>
                          </TableCell>

                          <TableCell>
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedPersonal(p);
                                  setShowDetailModal(true);
                                }}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setSelectedPersonal(p);
                                  setShowModal(true);
                                }}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDelete(p.id)}
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </motion.tr>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No se encontró personal
                        </TableCell>
                      </TableRow>
                    )}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>

            {personalFiltrado.length > 0 && (
              <div className="mt-4 text-sm text-muted-foreground">
                Mostrando {personalFiltrado.length} de {personal.length} registros
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Modal Detalle */}
      {showDetailModal && selectedPersonal && (
        <DetallePersonalModal
          personal={selectedPersonal}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedPersonal(null);
          }}
        />
      )}

      {/* Modal Crear/Editar */}
      {showModal && (
        <FormPersonalModal
          initialPersonal={selectedPersonal}
          onClose={() => {
            setShowModal(false);
            setSelectedPersonal(null);
          }}
          onSaved={() => {
            setShowModal(false);
            setSelectedPersonal(null);
            fetchPersonal();
          }}
        />
      )}
    </div>
  );
}

/* ============ Modal Detalle ============ */
function DetallePersonalModal({
  personal,
  onClose,
}: {
  personal: Personal;
  onClose: () => void;
}) {
  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad;
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <IdCard className="h-5 w-5" />
            Detalle de Personal
          </DialogTitle>
          <DialogDescription>Información completa del personal</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header con código */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div>
              <Badge className="mb-2 font-mono text-base">{personal.codigo}</Badge>
              <h3 className="text-xl font-bold">
                {personal.nombres} {personal.apellidos}
              </h3>
              <p className="text-sm text-muted-foreground">{personal.cargo}</p>
            </div>
            <Badge variant={ESTADO_COLORS[personal.estadoLaboral] as any}>
              {ESTADO_LABELS[personal.estadoLaboral]}
            </Badge>
          </div>

          {/* Datos Personales */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-muted-foreground">RUT</label>
              <p className="font-mono">{personal.rut}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-muted-foreground">Edad</label>
              <p>{calcularEdad(personal.fechaNacimiento)} años</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-muted-foreground">Teléfono</label>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                {personal.telefono}
              </p>
            </div>
            {personal.telefonoEmergencia && (
              <div>
                <label className="text-sm font-semibold text-muted-foreground">
                  Tel. Emergencia
                </label>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-red-500" />
                  {personal.telefonoEmergencia}
                </p>
              </div>
            )}
          </div>

          {/* Dirección */}
          {personal.direccion && (
            <div>
              <label className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Dirección
              </label>
              <p>{personal.direccion}</p>
              {personal.comuna && personal.region && (
                <p className="text-sm text-muted-foreground">
                  {personal.comuna}, {personal.region}
                </p>
              )}
            </div>
          )}

          {/* Datos Laborales */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <label className="text-sm font-semibold text-muted-foreground">
                Fecha Contratación
              </label>
              <p>{new Date(personal.fechaContratacion).toLocaleDateString("es-CL")}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-muted-foreground">Correo</label>
              <p className="text-sm">{personal.usuario?.correo}</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ============ Modal Formulario (PLACEHOLDER) ============ */
function FormPersonalModal({
  initialPersonal,
  onClose,
  onSaved,
}: {
  initialPersonal: Personal | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const isEdit = !!initialPersonal;
  const [loading, setLoading] = useState(false);

  // Estado del formulario
  const [formData, setFormData] = useState({
    usuarioId: initialPersonal?.usuarioId || "",
    rut: initialPersonal?.rut || "",
    nombres: initialPersonal?.nombres || "",
    apellidos: initialPersonal?.apellidos || "",
    fechaNacimiento: initialPersonal?.fechaNacimiento?.split("T")[0] || "",
    telefono: initialPersonal?.telefono || "",
    telefonoEmergencia: initialPersonal?.telefonoEmergencia || "",
    direccion: initialPersonal?.direccion || "",
    comuna: initialPersonal?.comuna || "",
    region: initialPersonal?.region || "",
    fechaContratacion: initialPersonal?.fechaContratacion?.split("T")[0] || "",
    cargo: initialPersonal?.cargo || "",
    estadoLaboral: initialPersonal?.estadoLaboral || "activo",
  });

  const [usuarios, setUsuarios] = useState<any[]>([]);

  // Cargar usuarios disponibles (sin personal asignado)
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const response = await fetch("http://localhost:3001/usuarios", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await response.json();
        
        // Filtrar usuarios que ya tienen personal (excepto el actual en edición)
        const usuariosDisponibles = data.filter((u: any) => {
          if (isEdit && u.id === initialPersonal?.usuarioId) return true;
          // Aquí deberías verificar si el usuario ya tiene personal
          return true;
        });
        
        setUsuarios(usuariosDisponibles);
      } catch (error) {
        toast.error("Error al cargar usuarios");
      }
    };

    fetchUsuarios();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.usuarioId) {
      toast.error("Debes seleccionar un usuario");
      return;
    }

    if (!formData.rut || !formData.nombres || !formData.apellidos) {
      toast.error("Completa los campos obligatorios");
      return;
    }

    if (!formData.fechaNacimiento || !formData.fechaContratacion) {
      toast.error("Completa las fechas requeridas");
      return;
    }

    if (!formData.telefono || !formData.cargo) {
      toast.error("Completa los campos obligatorios");
      return;
    }

    try {
      setLoading(true);

      const url = isEdit
        ? `http://localhost:3001/personal/${initialPersonal.id}`
        : "http://localhost:3001/personal";

      const method = isEdit ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al guardar");
      }

      toast.success(isEdit ? "Personal actualizado" : "Personal creado exitosamente");
      onSaved();
    } catch (error: any) {
      toast.error(error.message || "Error al guardar personal");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            {isEdit ? "Editar Personal" : "Nuevo Personal"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Modifica la información del personal"
              : "Completa los datos para registrar nuevo personal"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Usuario */}
          <div className="space-y-2">
            <Label htmlFor="usuarioId">Usuario del Sistema *</Label>
            <Select
              value={formData.usuarioId}
              onValueChange={(value) => handleChange("usuarioId", value)}
              disabled={isEdit}
            >
              <SelectTrigger id="usuarioId">
                <SelectValue placeholder="Selecciona un usuario" />
              </SelectTrigger>
              <SelectContent>
                {usuarios.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.correo} ({u.rol})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Datos Personales */}
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <IdCard className="h-4 w-4" />
              Datos Personales
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="rut">RUT *</Label>
                <Input
                  id="rut"
                  value={formData.rut}
                  onChange={(e) => handleChange("rut", e.target.value)}
                  placeholder="12345678-9"
                  maxLength={12}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechaNacimiento">Fecha de Nacimiento *</Label>
                <Input
                  id="fechaNacimiento"
                  type="date"
                  value={formData.fechaNacimiento}
                  onChange={(e) => handleChange("fechaNacimiento", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nombres">Nombres *</Label>
                <Input
                  id="nombres"
                  value={formData.nombres}
                  onChange={(e) => handleChange("nombres", e.target.value)}
                  placeholder="Juan Carlos"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="apellidos">Apellidos *</Label>
                <Input
                  id="apellidos"
                  value={formData.apellidos}
                  onChange={(e) => handleChange("apellidos", e.target.value)}
                  placeholder="González Pérez"
                />
              </div>
            </div>
          </div>

          {/* Contacto */}
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Información de Contacto
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => handleChange("telefono", e.target.value)}
                  placeholder="+56912345678"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telefonoEmergencia">Teléfono Emergencia</Label>
                <Input
                  id="telefonoEmergencia"
                  value={formData.telefonoEmergencia}
                  onChange={(e) => handleChange("telefonoEmergencia", e.target.value)}
                  placeholder="+56912345678"
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="direccion">Dirección</Label>
                <Input
                  id="direccion"
                  value={formData.direccion}
                  onChange={(e) => handleChange("direccion", e.target.value)}
                  placeholder="Av. Libertador 1234, Depto 501"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="comuna">Comuna</Label>
                <Input
                  id="comuna"
                  value={formData.comuna}
                  onChange={(e) => handleChange("comuna", e.target.value)}
                  placeholder="Santiago"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="region">Región</Label>
                <Input
                  id="region"
                  value={formData.region}
                  onChange={(e) => handleChange("region", e.target.value)}
                  placeholder="Región Metropolitana"
                />
              </div>
            </div>
          </div>

          {/* Datos Laborales */}
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Información Laboral
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cargo">Cargo *</Label>
                <Input
                  id="cargo"
                  value={formData.cargo}
                  onChange={(e) => handleChange("cargo", e.target.value)}
                  placeholder="Veterinario, Secretaria, etc."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechaContratacion">Fecha de Contratación *</Label>
                <Input
                  id="fechaContratacion"
                  type="date"
                  value={formData.fechaContratacion}
                  onChange={(e) => handleChange("fechaContratacion", e.target.value)}
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="estadoLaboral">Estado Laboral</Label>
                <Select
                  value={formData.estadoLaboral}
                  onValueChange={(value) => handleChange("estadoLaboral", value)}
                >
                  <SelectTrigger id="estadoLaboral">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="activo">Activo</SelectItem>
                    <SelectItem value="inactivo">Inactivo</SelectItem>
                    <SelectItem value="vacaciones">Vacaciones</SelectItem>
                    <SelectItem value="licencia">Licencia Médica</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : isEdit ? (
                "Guardar Cambios"
              ) : (
                "Crear Personal"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}