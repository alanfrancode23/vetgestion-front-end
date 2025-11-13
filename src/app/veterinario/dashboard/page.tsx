"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import apiClient from "@/lib/api/config";
import Link from "next/link";
import { Calendar, FileText, Clock, Activity, AlertCircle, User, Stethoscope } from "lucide-react";

export default function VeterinarioDashboardPage() {
  const { perfil, user } = useAuth();
  const [estadisticas, setEstadisticas] = useState({
    atencionesHoy: 0,
    atencionesSemana: 0,
    borradoresPendientes: 0,
  });
  const [ultimasAtenciones, setUltimasAtenciones] = useState<any[]>([]);
  const [borradores, setBorradores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      cargarDatos();
    }
  }, [user]);

  const cargarDatos = async () => {
    try {
      setLoading(true);

      // Obtener atenciones del veterinario
      const resAtenciones = await apiClient.get(`/atenciones/veterinario/${user?.id}`);
      const atenciones = resAtenciones.data;

      // Calcular estadísticas
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);

      const inicioSemana = new Date(hoy);
      inicioSemana.setDate(hoy.getDate() - hoy.getDay());

      const atencionesHoy = atenciones.filter((a: any) => {
        const fecha = new Date(a.fechaAtencion);
        fecha.setHours(0, 0, 0, 0);
        return fecha.getTime() === hoy.getTime() && a.estado === "finalizada";
      }).length;

      const atencionesSemana = atenciones.filter((a: any) => {
        const fecha = new Date(a.fechaAtencion);
        return fecha >= inicioSemana && a.estado === "finalizada";
      }).length;

      const borradoresData = atenciones.filter((a: any) => a.estado === "borrador");

      setEstadisticas({
        atencionesHoy,
        atencionesSemana,
        borradoresPendientes: borradoresData.length,
      });

      // Últimas 5 atenciones finalizadas
      setUltimasAtenciones(atenciones.filter((a: any) => a.estado === "finalizada").slice(0, 5));

      setBorradores(borradoresData.slice(0, 3));
    } catch (error) {
      console.error("Error al cargar datos:", error);
    } finally {
      setLoading(false);
    }
  };

  const getGravedadColor = (gravedad: string) => {
    switch (gravedad) {
      case "leve":
        return "bg-green-100 text-green-700 border-green-300";
      case "moderado":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "grave":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header con saludo */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Stethoscope size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">
              👋 ¡Hola, Dr(a). {perfil?.nombre || "Veterinario"}!
            </h1>
            <p className="text-blue-100 mt-1">Bienvenido al sistema VetGestion 360</p>
          </div>
        </div>
      </div>

      {/* Cards de Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Atenciones Hoy */}
        <div className="bg-white rounded-xl shadow-md border-2 border-blue-200 p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="text-blue-600" size={28} />
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-blue-600">{estadisticas.atencionesHoy}</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 font-medium">Atenciones Hoy</p>
        </div>

        {/* Atenciones Esta Semana */}
        <div className="bg-white rounded-xl shadow-md border-2 border-green-200 p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
              <Activity className="text-green-600" size={28} />
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-green-600">{estadisticas.atencionesSemana}</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 font-medium">Esta Semana</p>
        </div>

        {/* Borradores Pendientes */}
        <div className="bg-white rounded-xl shadow-md border-2 border-orange-200 p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-4">
            <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center">
              <FileText className="text-orange-600" size={28} />
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-orange-600">
                {estadisticas.borradoresPendientes}
              </p>
            </div>
          </div>
          <p className="text-sm text-gray-600 font-medium">Borradores Pendientes</p>
        </div>
      </div>

      {/* Borradores Pendientes */}
      {borradores.length > 0 && (
        <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="text-orange-600" size={28} />
            <h2 className="text-xl font-bold text-gray-900">
              ⚠️ Tienes {borradores.length} atención(es) sin finalizar
            </h2>
          </div>
          <div className="space-y-3">
            {borradores.map((borrador: any) => (
              <div
                key={borrador.id}
                className="bg-white rounded-lg p-4 flex items-center justify-between shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <User className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      🐾 {borrador.mascota?.nombre || "Paciente"}
                    </p>
                    <p className="text-sm text-gray-600">
                      Última edición:{" "}
                      {formatFecha(borrador.ultimaActualizacionBorrador || borrador.fechaAtencion)}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/veterinario/atencion/nueva?atencionId=${borrador.id}`}
                  className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-semibold shadow-md hover:shadow-lg"
                >
                  Continuar
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Últimas Atenciones */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
              <Clock size={24} className="text-blue-600" />
              Últimas Atenciones Finalizadas
            </h2>
            <Link
              href="/veterinario/atenciones"
              className="text-blue-600 hover:underline font-semibold"
            >
              Ver todas →
            </Link>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {ultimasAtenciones.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="mx-auto text-gray-400 mb-4" size={56} />
              <p className="text-gray-600 text-lg mb-4">No hay atenciones registradas aún</p>
              <Link
                href="/veterinario/sala-espera"
                className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold shadow-md"
              >
                Ir a Sala de Espera
              </Link>
            </div>
          ) : (
            ultimasAtenciones.map((atencion: any) => (
              <div key={atencion.id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        🐾 {atencion.mascota?.nombre || "Paciente"}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${getGravedadColor(
                          atencion.gravedad,
                        )}`}
                      >
                        {atencion.gravedad?.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Diagnóstico:</strong> {atencion.diagnostico?.substring(0, 100)}
                      {atencion.diagnostico?.length > 100 && "..."}
                    </p>

                    <p className="text-xs text-gray-500 flex items-center gap-2">
                      <Calendar size={14} />
                      {formatFecha(atencion.fechaAtencion)}
                    </p>
                  </div>

                  <Link
                    href={`/veterinario/atenciones/${atencion.id}`}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold shadow-sm"
                  >
                    Ver Detalle
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Accesos Rápidos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/veterinario/sala-espera"
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-8 text-white hover:shadow-xl transition group"
        >
          <Calendar size={48} className="mb-4 group-hover:scale-110 transition" />
          <h3 className="text-2xl font-bold mb-2">Sala de Espera</h3>
          <p className="text-blue-100">Ver pacientes en espera</p>
        </Link>

        <Link
          href="/veterinario/atenciones"
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white hover:shadow-xl transition group"
        >
          <FileText size={48} className="mb-4 group-hover:scale-110 transition" />
          <h3 className="text-2xl font-bold mb-2">Historial</h3>
          <p className="text-green-100">Ver todas las atenciones</p>
        </Link>
      </div>
    </div>
  );
}
