'use client';
import { useState, useEffect } from 'react';
import { RefreshCw, Users, Activity, CheckCircle, Clock, AlertCircle, Bell } from 'lucide-react';
import { useSalaEspera } from '@/hooks/use-sala-espera';
import PacienteVeterinarioCard from "@/components/veterinario/sala-espera/PacienteVeterinarioCard";
import PacienteEnAtencionCard from "@/components/veterinario/sala-espera/PacienteEnAtencionCard";
import ModalVerPreAtencion from "@/components/veterinario/sala-espera/ModalVerPreAtencion";
import type { SalaEsperaEntry } from '@/hooks/use-sala-espera';
import toast from 'react-hot-toast';

export default function VeterinarioSalaEsperaPage() {
  const {
    loading,
    listaEspera,
    enAtencion,
    estadisticas,
    obtenerListaActual,
    obtenerEnAtencion,
    obtenerEstadisticas,
    llamarSiguiente,
    llamarEspecifico,
    finalizarAtencion,
  } = useSalaEspera();

  const [mostrarModalPreAtencion, setMostrarModalPreAtencion] = useState(false);
  const [entradaSeleccionada, setEntradaSeleccionada] = useState<SalaEsperaEntry | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Obtener usuario actual (veterinario logueado)
  const [miPacienteEnAtencion, setMiPacienteEnAtencion] = useState<SalaEsperaEntry | null>(null);

  // Cargar datos iniciales
  useEffect(() => {
    cargarDatos();
  }, []);

  // Auto-refresh cada 30 segundos
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      cargarDatos(true); // true = silencioso
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const cargarDatos = async (silencioso = false) => {
    await Promise.all([
      obtenerListaActual(),
      obtenerEnAtencion(),
      obtenerEstadisticas(),
    ]);
    
    // Filtrar mi paciente en atención
    const enAtencionData = await obtenerEnAtencion();
    
    // TODO: Filtrar por veterinarioId del usuario logueado
    // Por ahora, asumimos que solo hay uno
    if (enAtencionData && enAtencionData.length > 0) {
      setMiPacienteEnAtencion(enAtencionData[0]);
    } else {
      setMiPacienteEnAtencion(null);
    }
  };

  const handleLlamarSiguiente = async () => {
    if (miPacienteEnAtencion) {
      toast.error('Ya tienes un paciente en atención. Finaliza la consulta actual primero.');
      return;
    }

    const resultado = await llamarSiguiente();
    if (resultado) {
      setMiPacienteEnAtencion(resultado);
      await cargarDatos();
    }
  };

  const handleLlamarEspecifico = async (id: string) => {
    if (miPacienteEnAtencion) {
      toast.error('Ya tienes un paciente en atención. Finaliza la consulta actual primero.');
      return;
    }

    const resultado = await llamarEspecifico(id);
    if (resultado) {
      setMiPacienteEnAtencion(resultado);
      await cargarDatos();
    }
  };

  const handleFinalizarAtencion = async (id: string) => {
    const success = await finalizarAtencion(id);
    if (success) {
      setMiPacienteEnAtencion(null);
      await cargarDatos();
    }
  };

  const handleVerPreAtencion = (entrada: SalaEsperaEntry) => {
    setEntradaSeleccionada(entrada);
    setMostrarModalPreAtencion(true);
  };

  const handleCerrarModal = () => {
    setMostrarModalPreAtencion(false);
    setEntradaSeleccionada(null);
  };

  // Agrupar por prioridad
  const emergencias = listaEspera.filter((e) => e.prioridad === 'emergencia');
  const urgentes = listaEspera.filter((e) => e.prioridad === 'urgente');
  const normales = listaEspera.filter((e) => e.prioridad === 'normal');

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🩺 Sala de Espera - Veterinario
          </h1>
          <p className="text-gray-600">
            Gestión de atenciones y cola de pacientes
          </p>
        </div>

        {/* Controles */}
        <div className="flex items-center gap-3">
          {/* Toggle Auto-refresh */}
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span>Auto-actualizar (30s)</span>
          </label>

          {/* Botón Refresh Manual */}
          <button
            onClick={() => cargarDatos()}
            disabled={loading}
            className={`flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium transition ${
              loading
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-blue-700 shadow-md hover:shadow-lg'
            }`}
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            Actualizar
          </button>

          {/* Botón Llamar Siguiente */}
          <button
            onClick={handleLlamarSiguiente}
            disabled={loading || !!miPacienteEnAtencion || listaEspera.length === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
              loading || !!miPacienteEnAtencion || listaEspera.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-xl'
            }`}
          >
            <Bell size={20} />
            🔔 Llamar Siguiente
          </button>
        </div>
      </div>

      {/* Estadísticas */}
      {estadisticas && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* En Espera */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">En Espera</p>
                <p className="text-3xl font-bold text-orange-600">{estadisticas.enEspera}</p>
              </div>
              <Clock className="text-orange-500" size={32} />
            </div>
          </div>

          {/* En Atención */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">En Atención</p>
                <p className="text-3xl font-bold text-blue-600">{estadisticas.enAtencion}</p>
              </div>
              <Activity className="text-blue-500" size={32} />
            </div>
          </div>

          {/* Atendidos Hoy */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Atendidos Hoy</p>
                <p className="text-3xl font-bold text-green-600">{estadisticas.atendidos}</p>
              </div>
              <CheckCircle className="text-green-500" size={32} />
            </div>
          </div>

          {/* Tiempo Promedio */}
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Tiempo Promedio</p>
                <p className="text-3xl font-bold text-purple-600">{estadisticas.tiempoEsperaPromedio}</p>
                <p className="text-xs text-gray-500">minutos</p>
              </div>
              <Clock className="text-purple-500" size={32} />
            </div>
          </div>
        </div>
      )}

      {/* Mi Paciente en Atención */}
      {miPacienteEnAtencion && (
        <div className="mb-8">
          <PacienteEnAtencionCard
            entrada={miPacienteEnAtencion}
            onFinalizar={handleFinalizarAtencion}
            onVerPreAtencion={handleVerPreAtencion}
          />
        </div>
      )}

      {/* Alerta si hay emergencias */}
      {emergencias.length > 0 && !miPacienteEnAtencion && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg flex items-start gap-3">
          <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={24} />
          <div>
            <h3 className="font-bold text-red-900 mb-1">
              🚨 ¡Atención! {emergencias.length} emergencia(s) en espera
            </h3>
            <p className="text-sm text-red-700">
              Se recomienda atender las emergencias de inmediato. Usa "Llamar Siguiente" para atenderlas automáticamente.
            </p>
          </div>
        </div>
      )}

      {/* Cola de Espera */}
      <div className="space-y-6">
        {/* Loading State */}
        {loading && listaEspera.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500 mb-4"></div>
            <p className="text-gray-600">Cargando cola de espera...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && listaEspera.length === 0 && !miPacienteEnAtencion && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center border-2 border-dashed border-gray-300">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No hay pacientes en espera
            </h3>
            <p className="text-gray-500">
              Todos los pacientes han sido atendidos. ¡Buen trabajo!
            </p>
          </div>
        )}

        {/* Emergencias */}
        {emergencias.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
              <AlertCircle size={24} />
              🚨 EMERGENCIAS ({emergencias.length})
            </h2>
            <div className="space-y-3">
              {emergencias.map((entrada) => (
                <PacienteVeterinarioCard
                  key={entrada.id}
                  entrada={entrada}
                  onLlamar={handleLlamarEspecifico}
                  onVerPreAtencion={handleVerPreAtencion}
                  deshabilitado={!!miPacienteEnAtencion}
                />
              ))}
            </div>
          </div>
        )}

        {/* Urgentes */}
        {urgentes.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-yellow-600 mb-4 flex items-center gap-2">
              <Clock size={24} />
              ⚠️ URGENTES ({urgentes.length})
            </h2>
            <div className="space-y-3">
              {urgentes.map((entrada) => (
                <PacienteVeterinarioCard
                  key={entrada.id}
                  entrada={entrada}
                  onLlamar={handleLlamarEspecifico}
                  onVerPreAtencion={handleVerPreAtencion}
                  deshabilitado={!!miPacienteEnAtencion}
                />
              ))}
            </div>
          </div>
        )}

        {/* Normales */}
        {normales.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-green-600 mb-4 flex items-center gap-2">
              <Users size={24} />
              📋 NORMALES ({normales.length})
            </h2>
            <div className="space-y-3">
              {normales.map((entrada) => (
                <PacienteVeterinarioCard
                  key={entrada.id}
                  entrada={entrada}
                  onLlamar={handleLlamarEspecifico}
                  onVerPreAtencion={handleVerPreAtencion}
                  deshabilitado={!!miPacienteEnAtencion}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal Ver Pre-atención */}
      <ModalVerPreAtencion
        entrada={entradaSeleccionada}
        show={mostrarModalPreAtencion}
        onClose={handleCerrarModal}
      />
    </div>
  );
}