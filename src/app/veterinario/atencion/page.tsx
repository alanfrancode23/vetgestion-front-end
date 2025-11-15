'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import apiClient from '@/lib/api/config';
import Link from 'next/link';
import {
  Search,
  Filter,
  Calendar,
  FileText,
  CheckCircle,
  Clock,
  Eye,
} from 'lucide-react';

export default function AtencionesPage() {
  const { user } = useAuth();
  const [atenciones, setAtenciones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    estado: 'todas',
    gravedad: 'todas',
    busqueda: '',
    fechaDesde: '',
    fechaHasta: '',
  });

  useEffect(() => {
    cargarAtenciones();
  }, [filtros]);

  const cargarAtenciones = async () => {
    try {
      setLoading(true);
      console.log("Cargando atenciones con filtros:", filtros);
      // Construir query params
      const params = new URLSearchParams();
      if (user?.id) params.append("veterinarioId", user.id);
      if (filtros.estado !== "todas") params.append("estado", filtros.estado);
      if (filtros.gravedad !== "todas") params.append("gravedad", filtros.gravedad);
      if (filtros.fechaDesde) params.append("fechaDesde", filtros.fechaDesde);
      if (filtros.fechaHasta) params.append("fechaHasta", filtros.fechaHasta);

      const res = await apiClient.get(`/atenciones/veterinario/${user?.id}`);
      let data = res.data;

      // Filtrar por búsqueda en frontend
      if (filtros.busqueda) {
        const busqueda = filtros.busqueda.toLowerCase();
        data = data.filter(
          (a: any) =>
            a.mascota.nombre.toLowerCase().includes(busqueda) ||
            a.diagnostico?.toLowerCase().includes(busqueda) ||
            a.mascota.tutor?.nombre.toLowerCase().includes(busqueda)
        );
      }

      setAtenciones(data);
    } catch (error) {
      console.error('Error al cargar atenciones:', error);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoBadge = (estado: string) => {
    if (estado === 'finalizada') {
      return (
        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold flex items-center gap-1">
          <CheckCircle size={14} />
          Finalizada
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-semibold flex items-center gap-1">
        <Clock size={14} />
        Borrador
      </span>
    );
  };

  const getGravedadColor = (gravedad: string) => {
    switch (gravedad) {
      case 'leve':
        return 'text-green-600';
      case 'moderado':
        return 'text-yellow-600';
      case 'grave':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-CL', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <FileText size={36} className="text-blue-600" />
          Mis Atenciones
        </h1>
        <p className="text-gray-600 mt-1">
          Historial completo de atenciones realizadas
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-600" />
          <h2 className="text-lg font-bold text-gray-900">Filtros</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Búsqueda */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                value={filtros.busqueda}
                onChange={(e) =>
                  setFiltros({ ...filtros, busqueda: e.target.value })
                }
                placeholder="Mascota, diagnóstico, tutor..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Estado */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <select
              value={filtros.estado}
              onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todas">Todas</option>
              <option value="finalizada">Finalizadas</option>
              <option value="borrador">Borradores</option>
            </select>
          </div>

          {/* Gravedad */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gravedad
            </label>
            <select
              value={filtros.gravedad}
              onChange={(e) =>
                setFiltros({ ...filtros, gravedad: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todas">Todas</option>
              <option value="leve">Leve</option>
              <option value="moderado">Moderado</option>
              <option value="grave">Grave</option>
            </select>
          </div>

          {/* Botón Limpiar */}
          <div className="flex items-end">
            <button
              onClick={() =>
                setFiltros({
                  estado: 'todas',
                  gravedad: 'todas',
                  busqueda: '',
                  fechaDesde: '',
                  fechaHasta: '',
                })
              }
              className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <p className="text-gray-600">
            Se encontraron <strong>{atenciones.length}</strong> atención(es)
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Cargando atenciones...</p>
          </div>
        ) : atenciones.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No se encontraron atenciones</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {atenciones.map((atencion: any) => (
              <div
                key={atencion.id}
                className="p-6 hover:bg-gray-50 transition"
              >
                <div className="flex items-start justify-between">
                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">
                        🐾 {atencion.mascota.nombre}
                      </h3>
                      {getEstadoBadge(atencion.estado)}
                      <span
                        className={`font-semibold text-sm ${getGravedadColor(
                          atencion.gravedad
                        )}`}
                      >
                        {atencion.gravedad?.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-sm text-gray-700 mb-1">
                      <strong>Diagnóstico:</strong> {atencion.diagnostico}
                    </p>

                    <p className="text-sm text-gray-600 mb-1">
                      <strong>Especie:</strong> {atencion.mascota.especie} •{' '}
                      <strong>Peso:</strong> {atencion.pesoKg} kg
                    </p>

                    <p className="text-sm text-gray-600">
                      <strong>Tutor:</strong> {atencion.mascota.tutor?.nombre}{' '}
                      {atencion.mascota.tutor?.apellidos}
                    </p>

                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-2">
                      <Calendar size={14} />
                      {formatFecha(atencion.fechaAtencion)}
                    </p>
                  </div>

                  {/* Acciones */}
                  <div className="flex gap-2">
                    {atencion.estado === 'borrador' ? (
                      <Link
                        href={`/veterinario/atencion/nueva?atencionId=${atencion.id}`}
                        className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition text-sm"
                      >
                        Continuar
                      </Link>
                    ) : (
                      <Link
                        href={`/veterinario/atenciones/${atencion.id}`}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm flex items-center gap-2"
                      >
                        <Eye size={16} />
                        Ver Detalle
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}