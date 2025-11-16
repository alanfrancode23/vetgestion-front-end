"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useTutores } from "@/hooks/use-tutores";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

// 🔒 Validación de RUT chileno
function validarRUT(rut: string): boolean {
  // Eliminar puntos y guión
  const rutLimpio = rut.replace(/\./g, "").replace(/-/g, "");

  if (rutLimpio.length < 2) return false;

  const cuerpo = rutLimpio.slice(0, -1);
  const dv = rutLimpio.slice(-1).toUpperCase();

  // Calcular dígito verificador
  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const dvEsperado = 11 - (suma % 11);
  const dvCalculado = dvEsperado === 11 ? "0" : dvEsperado === 10 ? "K" : dvEsperado.toString();

  return dv === dvCalculado;
}

// 📋 Schema de validación con Zod
const tutorSchema = z.object({
  tipo_identificacion: z.enum(["rut", "dni", "pasaporte"], {
    message: "Selecciona un tipo de identificación",
  }),
  rut_dni_pasaporte: z
    .string()
    .min(1, "Este campo es obligatorio")
    .refine(
      (val) => {
        // Si es RUT, validar formato chileno
        const tipo = document.querySelector<HTMLSelectElement>(
          '[name="tipo_identificacion"]',
        )?.value;
        if (tipo === "rut") {
          return validarRUT(val);
        }
        return true;
      },
      { message: "RUT inválido" },
    ),
  nombre: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "El nombre solo puede contener letras"),
  apellidos: z
    .string()
    .min(2, "Los apellidos deben tener al menos 2 caracteres")
    .max(100, "Los apellidos no pueden exceder 100 caracteres")
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, "Los apellidos solo pueden contener letras"),
  telefono: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Teléfono inválido (ej: +56912345678)")
    .min(8, "El teléfono debe tener al menos 8 dígitos"),
  correo: z.string().email("Correo electrónico inválido").min(1, "El correo es obligatorio"),
  region: z
    .string()
    .min(3, "La región debe tener al menos 3 caracteres")
    .max(100, "La región no puede exceder 100 caracteres"),
  comuna: z
    .string()
    .min(3, "La comuna debe tener al menos 3 caracteres")
    .max(100, "La comuna no puede exceder 100 caracteres"),
  direccion: z
    .string()
    .min(5, "La dirección debe tener al menos 5 caracteres")
    .max(255, "La dirección no puede exceder 255 caracteres"),
  fecha_nacimiento: z
    .string()
    .min(1, "La fecha de nacimiento es obligatoria")
    .refine(
      (fecha) => {
        const fechaNac = new Date(fecha);
        const hoy = new Date();
        const edad = hoy.getFullYear() - fechaNac.getFullYear();
        return edad >= 18 && edad <= 120;
      },
      { message: "El tutor debe ser mayor de 18 años" },
    ),
});

type TutorFormData = z.infer<typeof tutorSchema>;

export default function RegistrarTutor() {
  const { registrarTutor, loading } = useTutores();
  const [tipoId, setTipoId] = useState("rut");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<TutorFormData>({
    resolver: zodResolver(tutorSchema),
    defaultValues: {
      tipo_identificacion: "rut",
      nombre: "",
      apellidos: "",
      rut_dni_pasaporte: "",
      direccion: "",
      telefono: "",
      correo: "",
      comuna: "",
      region: "",
      fecha_nacimiento: "",
    },
  });

  const onSubmit = async (data: TutorFormData) => {
    try {
      await registrarTutor(data);
      reset(); // Limpiar formulario
      setTipoId("rut"); // Reset tipo identificación
      toast.success("✅ Tutor registrado correctamente");
    } catch (error) {
      // El error ya se maneja en el hook con toast
      console.error("Error al registrar tutor:", error);
    }
  };

  return (
    <div className="container mx-auto py-6 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Registrar Tutor</CardTitle>
          <CardDescription>
            Complete el formulario con los datos del tutor responsable de la mascota
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Grid de 2 columnas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Tipo de Identificación */}
              <div className="space-y-2">
                <Label htmlFor="tipo_identificacion">
                  Tipo de Identificación <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={tipoId}
                  onValueChange={(value) => {
                    setTipoId(value);
                    setValue("tipo_identificacion", value as "rut" | "dni" | "pasaporte");
                  }}
                >
                  <SelectTrigger id="tipo_identificacion">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rut">RUT (Chile)</SelectItem>
                    <SelectItem value="dni">DNI</SelectItem>
                    <SelectItem value="pasaporte">Pasaporte</SelectItem>
                  </SelectContent>
                </Select>
                {errors.tipo_identificacion && (
                  <p className="text-sm text-red-500">{errors.tipo_identificacion.message}</p>
                )}
              </div>

              {/* RUT/DNI/Pasaporte */}
              <div className="space-y-2">
                <Label htmlFor="rut_dni_pasaporte">
                  {tipoId === "rut" ? "RUT" : tipoId === "dni" ? "DNI" : "Pasaporte"}{" "}
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="rut_dni_pasaporte"
                  placeholder={
                    tipoId === "rut" ? "12.345.678-9" : tipoId === "dni" ? "12345678" : "AB123456"
                  }
                  {...register("rut_dni_pasaporte")}
                />
                {errors.rut_dni_pasaporte && (
                  <p className="text-sm text-red-500">{errors.rut_dni_pasaporte.message}</p>
                )}
              </div>

              {/* Nombre */}
              <div className="space-y-2">
                <Label htmlFor="nombre">
                  Nombre <span className="text-red-500">*</span>
                </Label>
                <Input id="nombre" placeholder="Juan" {...register("nombre")} />
                {errors.nombre && <p className="text-sm text-red-500">{errors.nombre.message}</p>}
              </div>

              {/* Apellidos */}
              <div className="space-y-2">
                <Label htmlFor="apellidos">
                  Apellidos <span className="text-red-500">*</span>
                </Label>
                <Input id="apellidos" placeholder="Pérez García" {...register("apellidos")} />
                {errors.apellidos && (
                  <p className="text-sm text-red-500">{errors.apellidos.message}</p>
                )}
              </div>

              {/* Teléfono */}
              <div className="space-y-2">
                <Label htmlFor="telefono">
                  Teléfono <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="telefono"
                  type="tel"
                  placeholder="+56912345678"
                  {...register("telefono")}
                />
                {errors.telefono && (
                  <p className="text-sm text-red-500">{errors.telefono.message}</p>
                )}
              </div>

              {/* Correo */}
              <div className="space-y-2">
                <Label htmlFor="correo">
                  Correo Electrónico <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="correo"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  {...register("correo")}
                />
                {errors.correo && <p className="text-sm text-red-500">{errors.correo.message}</p>}
              </div>

              {/* Región */}
              <div className="space-y-2">
                <Label htmlFor="region">
                  Región <span className="text-red-500">*</span>
                </Label>
                <Input id="region" placeholder="Región Metropolitana" {...register("region")} />
                {errors.region && <p className="text-sm text-red-500">{errors.region.message}</p>}
              </div>

              {/* Comuna */}
              <div className="space-y-2">
                <Label htmlFor="comuna">
                  Comuna <span className="text-red-500">*</span>
                </Label>
                <Input id="comuna" placeholder="Santiago" {...register("comuna")} />
                {errors.comuna && <p className="text-sm text-red-500">{errors.comuna.message}</p>}
              </div>

              {/* Fecha de Nacimiento */}
              <div className="space-y-2">
                <Label htmlFor="fecha_nacimiento">
                  Fecha de Nacimiento <span className="text-red-500">*</span>
                </Label>
                <Input id="fecha_nacimiento" type="date" {...register("fecha_nacimiento")} />
                {errors.fecha_nacimiento && (
                  <p className="text-sm text-red-500">{errors.fecha_nacimiento.message}</p>
                )}
              </div>
            </div>

            {/* Dirección (full width) */}
            <div className="space-y-2">
              <Label htmlFor="direccion">
                Dirección <span className="text-red-500">*</span>
              </Label>
              <Input
                id="direccion"
                placeholder="Av. Libertador Bernardo O'Higgins 1234"
                {...register("direccion")}
              />
              {errors.direccion && (
                <p className="text-sm text-red-500">{errors.direccion.message}</p>
              )}
            </div>

            {/* Botón Submit */}
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => reset()}>
                Limpiar
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Registrando...
                  </>
                ) : (
                  "Registrar Tutor"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}