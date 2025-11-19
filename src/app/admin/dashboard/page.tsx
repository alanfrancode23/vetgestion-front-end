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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EstadisticaCard } from "@/components/admin/EstadisticaCard";
import { useDashboard } from "@/hooks/use-admin-dashboard";

export default function AdminDashboardPage() {
  const { estadisticas, loading, refrescar } = useDashboard();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  if (!estadisticas) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No se pudieron cargar las estadísticas</p>
        <Button onClick={refrescar} className="mt-4">
          Reintentar
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Vista general del sistema</p>
        </div>
        <Button onClick={refrescar} variant="outline" size="sm">
          <RefreshCw className="mr-2 h-4 w-4" />
          Refrescar
        </Button>
      </div>

      {/* Tarjetas de Estadísticas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <EstadisticaCard
          titulo="Atenciones Hoy"
          valor={estadisticas.atencionesHoy}
          descripcion="Consultas finalizadas"
          icon={Stethoscope}
          colorIcon="text-blue-600"
        />

        <EstadisticaCard
          titulo="En Sala de Espera"
          valor={estadisticas.mascotasEnEspera}
          descripcion="Esperando atención"
          icon={Clock}
          colorIcon="text-orange-600"
        />

        <EstadisticaCard
          titulo="Tiempo Promedio"
          valor={`${estadisticas.tiempoPromedioEspera} min`}
          descripcion="Últimas 24 horas"
          icon={Activity}
          colorIcon="text-green-600"
        />

        <EstadisticaCard
          titulo="Stock Crítico"
          valor={estadisticas.productosStockCritico}
          descripcion="Productos bajo mínimo"
          icon={PackageX}
          colorIcon="text-red-600"
        />

        <EstadisticaCard
          titulo="Veterinarios Activos"
          valor={estadisticas.veterinariosActivos}
          descripcion="Atendiendo hoy"
          icon={Users}
          colorIcon="text-purple-600"
        />
      </div>

      {/* Gráficos */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Atenciones Semanales */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Atenciones de la Semana
            </CardTitle>
            <CardDescription>Últimos 7 días</CardDescription>
          </CardHeader>
          <CardContent>
            {estadisticas.atencionesSemanales.length > 0 ? (
              <div className="space-y-2">
                {estadisticas.atencionesSemanales.map((dia, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground w-24">
                      {new Date(dia.fecha).toLocaleDateString("es-CL", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <div className="flex-1 h-8 bg-muted rounded-md overflow-hidden">
                      <div
                        className="h-full bg-primary flex items-center px-2 text-xs text-primary-foreground font-medium"
                        style={{
                          width: `${Math.max((dia.cantidad / Math.max(...estadisticas.atencionesSemanales.map((d) => d.cantidad))) * 100, 10)}%`,
                        }}
                      >
                        {dia.cantidad}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>

        {/* Especies Atendidas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PawPrint className="h-5 w-5" />
              Especies Atendidas
            </CardTitle>
            <CardDescription>Último mes</CardDescription>
          </CardHeader>
          <CardContent>
            {estadisticas.especiesAtendidas.length > 0 ? (
              <div className="space-y-3">
                {estadisticas.especiesAtendidas.map((especie, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-sm font-medium w-20 capitalize">{especie.especie}</span>
                    <div className="flex-1 h-8 bg-muted rounded-md overflow-hidden">
                      <div
                        className="h-full bg-blue-500 flex items-center px-2 text-xs text-white font-medium"
                        style={{
                          width: `${Math.max((especie.cantidad / Math.max(...estadisticas.especiesAtendidas.map((e) => e.cantidad))) * 100, 10)}%`,
                        }}
                      >
                        {especie.cantidad}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">No hay datos disponibles</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Microchips Implantados */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cpu className="h-5 w-5" />
            Microchips Implantados
          </CardTitle>
          <CardDescription>Últimos 6 meses</CardDescription>
        </CardHeader>
        <CardContent>
          {estadisticas.microchipsImplantados.length > 0 ? (
            <div className="space-y-3">
              {estadisticas.microchipsImplantados.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {new Date(item.mes + "-01").toLocaleDateString("es-CL", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{item.cantidad}</span>
                    <span className="text-sm text-muted-foreground">chips</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No hay microchips registrados</p>
          )}
        </CardContent>
      </Card>

      {/* Vacunas Aplicadas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Syringe className="h-5 w-5" />
            Vacunas Aplicadas
          </CardTitle>
          <CardDescription>Top 5 de los últimos 3 meses</CardDescription>
        </CardHeader>
        <CardContent>
          {estadisticas.vacunasAplicadas.length > 0 ? (
            <div className="space-y-3">
              {estadisticas.vacunasAplicadas.map((vacuna, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium">{vacuna.tipoVacuna}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{vacuna.cantidad}</span>
                    <span className="text-sm text-muted-foreground">dosis</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No hay vacunas registradas</p>
          )}
        </CardContent>
      </Card>

      {/* Consumo de Medicamentos */}
      <Card>
        <CardHeader>
          <CardTitle>Consumo de Medicamentos</CardTitle>
          <CardDescription>Top 10 de la última semana</CardDescription>
        </CardHeader>
        <CardContent>
          {estadisticas.consumoMedicamentos.length > 0 ? (
            <div className="space-y-2">
              {estadisticas.consumoMedicamentos.map((med, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-sm w-8 text-muted-foreground">#{index + 1}</span>
                  <span className="text-sm flex-1">{med.producto}</span>
                  <span className="text-sm font-bold">{med.cantidad} unidades</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No hay movimientos registrados</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
