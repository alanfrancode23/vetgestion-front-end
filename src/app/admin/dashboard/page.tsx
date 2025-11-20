// src/app/admin/dashboard/page.tsx
"use client";

import {
  Activity,
  Clock,
  PackageX,
  Stethoscope,
  Users,
  RefreshCw,
  TrendingUp,
  Cpu,
  PawPrint,
  Syringe,
  Loader2,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EstadisticaCard } from "@/components/admin/EstadisticaCard";
import { useDashboard } from "@/hooks/use-admin-dashboard";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
  const { estadisticas, loading, refrescar } = useDashboard();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Loader2 className="animate-spin h-12 w-12 text-cyan-400 mx-auto mb-4" />
          <p className="text-slate-300">Cargando estadísticas...</p>
        </motion.div>
      </div>
    );
  }

  if (!estadisticas) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-300 mb-4">No se pudieron cargar las estadísticas</p>
          <Button
            onClick={refrescar}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700"
          >
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 p-6 space-y-6">
      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-cyan-400" />
              Dashboard
            </h1>
            <p className="text-slate-400 mt-1">Vista general del sistema VetGestión 360</p>
          </div>
          <Button
            onClick={refrescar}
            variant="outline"
            size="sm"
            className="bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refrescar
          </Button>
        </motion.div>

        {/* Tarjetas de Estadísticas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-5"
        >
          {/* Atenciones Hoy */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Atenciones Hoy</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{estadisticas.atencionesHoy}</div>
              <p className="text-xs text-slate-400 mt-1">Consultas finalizadas</p>
            </CardContent>
          </Card>

          {/* En Sala de Espera */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">
                En Sala de Espera
              </CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
                <Clock className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{estadisticas.mascotasEnEspera}</div>
              <p className="text-xs text-slate-400 mt-1">Esperando atención</p>
            </CardContent>
          </Card>

          {/* Tiempo Promedio */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Tiempo Promedio</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg">
                <Activity className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {estadisticas.tiempoPromedioEspera}
              </div>
              <p className="text-xs text-slate-400 mt-1">minutos - Últimas 24h</p>
            </CardContent>
          </Card>

          {/* Stock Crítico */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Stock Crítico</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                <PackageX className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {estadisticas.productosStockCritico}
              </div>
              <p className="text-xs text-slate-400 mt-1">Productos bajo mínimo</p>
            </CardContent>
          </Card>

          {/* Veterinarios Activos */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">Veterinarios</CardTitle>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-lg">
                <Users className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {estadisticas.veterinariosActivos}
              </div>
              <p className="text-xs text-slate-400 mt-1">Activos hoy</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Gráficos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid gap-4 md:grid-cols-2"
        >
          {/* Atenciones Semanales */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-100">
                <TrendingUp className="h-5 w-5 text-cyan-400" />
                Atenciones de la Semana
              </CardTitle>
              <CardDescription className="text-slate-400">Últimos 7 días</CardDescription>
            </CardHeader>
            <CardContent>
              {estadisticas.atencionesSemanales.length > 0 ? (
                <div className="space-y-3">
                  {estadisticas.atencionesSemanales.map((dia, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-sm text-slate-400 w-24">
                        {new Date(dia.fecha).toLocaleDateString("es-CL", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${Math.max((dia.cantidad / Math.max(...estadisticas.atencionesSemanales.map((d) => d.cantidad))) * 100, 10)}%`,
                          }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center px-3 text-xs text-white font-medium shadow-lg"
                        >
                          {dia.cantidad}
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 py-8">No hay datos disponibles</p>
              )}
            </CardContent>
          </Card>

          {/* Especies Atendidas */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-100">
                <PawPrint className="h-5 w-5 text-purple-400" />
                Especies Atendidas
              </CardTitle>
              <CardDescription className="text-slate-400">Último mes</CardDescription>
            </CardHeader>
            <CardContent>
              {estadisticas.especiesAtendidas.length > 0 ? (
                <div className="space-y-3">
                  {estadisticas.especiesAtendidas.map((especie, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-sm font-medium w-20 capitalize text-slate-200">
                        {especie.especie}
                      </span>
                      <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${Math.max((especie.cantidad / Math.max(...estadisticas.especiesAtendidas.map((e) => e.cantidad))) * 100, 10)}%`,
                          }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center px-3 text-xs text-white font-medium shadow-lg"
                        >
                          {especie.cantidad}
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 py-8">No hay datos disponibles</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Microchips y Vacunas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid gap-4 md:grid-cols-2"
        >
          {/* Microchips Implantados */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-100">
                <Cpu className="h-5 w-5 text-cyan-400" />
                Microchips Implantados
              </CardTitle>
              <CardDescription className="text-slate-400">Últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
              {estadisticas.microchipsImplantados.length > 0 ? (
                <div className="space-y-3">
                  {estadisticas.microchipsImplantados.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <span className="text-sm text-slate-300 capitalize">
                        {new Date(item.mes + "-01").toLocaleDateString("es-CL", {
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-white">{item.cantidad}</span>
                        <span className="text-sm text-slate-400">chips</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 py-8">No hay microchips registrados</p>
              )}
            </CardContent>
          </Card>

          {/* Vacunas Aplicadas */}
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-100">
                <Syringe className="h-5 w-5 text-green-400" />
                Vacunas Aplicadas
              </CardTitle>
              <CardDescription className="text-slate-400">
                Top 5 de los últimos 3 meses
              </CardDescription>
            </CardHeader>
            <CardContent>
              {estadisticas.vacunasAplicadas.length > 0 ? (
                <div className="space-y-3">
                  {estadisticas.vacunasAplicadas.map((vacuna, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <p className="font-medium text-slate-200">{vacuna.tipoVacuna}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-white">{vacuna.cantidad}</span>
                        <span className="text-sm text-slate-400">dosis</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 py-8">No hay vacunas registradas</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Consumo de Medicamentos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-slate-100">Consumo de Medicamentos</CardTitle>
              <CardDescription className="text-slate-400">
                Top 10 de la última semana
              </CardDescription>
            </CardHeader>
            <CardContent>
              {estadisticas.consumoMedicamentos.length > 0 ? (
                <div className="space-y-2">
                  {estadisticas.consumoMedicamentos.map((med, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <span className="text-sm w-8 text-slate-500 font-mono">#{index + 1}</span>
                      <span className="text-sm flex-1 text-slate-200">{med.producto}</span>
                      <span className="text-sm font-bold text-cyan-400">
                        {med.cantidad} unidades
                      </span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-400 py-8">No hay movimientos registrados</p>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}