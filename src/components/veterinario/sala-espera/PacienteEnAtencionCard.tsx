'use client';
import { Clock, User, Phone, AlertCircle, Activity, CheckCircle, FileText } from 'lucide-react';
import type { SalaEsperaEntry } from '@/hooks/use-sala-espera';

interface PacienteEnAtencionCardProps {
  entrada: SalaEsperaEntry;
  onFinalizar: (id: string) => void;
  onVerPreAtencion: (entrada: SalaEsperaEntry) => void;
}

export default function PacienteEnAtencionCard({
  entrada,
  onFinalizar,
  onVerPreAtencion,
}: PacienteEnAtencionCardProps) {
  // Calcular tiempo en atención
  const calcularTiempoAtencion = () => {
    if (!entrada.fechaLlamado) return '0 min';
    
    const llamado = new Date(entrada.fechaLlamado);
    const ahora = new Date();
    const diffMs = ahora.getTime() - llamado.getTime();
    const diffMin = Math.floor(diffMs / 1000 / 60);
    
    if (diffMin < 60) return `${diffMin} min`;
    const horas = Math.floor(diffMin / 60);
    const minutos = diffMin % 60;
    return `${horas}h ${minutos}m`;
  };

  // Emoji según especie
  const getEmojiEspecie = (especie: string) => {
    const especieLower = especie.toLowerCase();
    if (especieLower.includes('canino') || especieLower.includes('perro')) return '🐕';
    if (especieLower.includes('felino') || especieLower.includes('gato')) return '🐈';
    return '🐾';
  };

  const tienePreAtencion = !!(
    entrada.pesoActual ||
    entrada.temperaturaPrevia ||
    entrada.vacunasAlDia !== undefined ||
    entrada.alergiasConocidas ||
    entrada.medicamentosActuales
  );

  const handleFinalizar = () => {
    const confirmar = window.confirm(
      `¿Finalizar atención de ${entrada.mascota.nombre}?\n\nEsto marcará al paciente como atendido y liberará el espacio para el siguiente.`
    );
    
    if (confirmar) {
      onFinalizar(entrada.id);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg border-2 border-blue-300 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Activity className="text-blue-600 animate-pulse" size={28} />
          <div>
            <h2 className="text-lg font-bold text-gray-900">👨‍⚕️ Paciente en Atención</h2>
            <p className="text-sm text-gray-600">
              Llamado hace: <strong>{calcularTiempoAtencion()}</strong>
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold animate-pulse">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          EN ATENCIÓN
        </div>
      </div>

      {/* Info Principal */}
      <div className="bg-white rounded-lg p-6 shadow-md border border-blue-200">
        <div className="flex items-start gap-4">
          {/* Emoji Grande */}
          <div className="text-6xl">{getEmojiEspecie(entrada.mascota.especie)}</div>

          {/* Datos */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 uppercase mb-2">
              {entrada.mascota.nombre}
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-xs text-gray-500">Especie / Raza</p>
                <p className="text-sm font-semibold text-gray-800">
                  {entrada.mascota.especie} - {entrada.mascota.raza}
                </p>
              </div>
              
              <div>
                <p className="text-xs text-gray-500">Sexo / Edad</p>
                <p className="text-sm font-semibold text-gray-800">
                  {entrada.mascota.sexo} {entrada.mascota.edad ? `- ${entrada.mascota.edad} años` : ''}
                </p>
              </div>
              
              {entrada.pesoActual && (
                <div>
                  <p className="text-xs text-gray-500">Peso Actual</p>
                  <p className="text-sm font-semibold text-blue-600">{entrada.pesoActual} kg</p>
                </div>
              )}
              
              {entrada.temperaturaPrevia && (
                <div>
                  <p className="text-xs text-gray-500">Temperatura</p>
                  <p className="text-sm font-semibold text-red-600">{entrada.temperaturaPrevia} °C</p>
                </div>
              )}
            </div>

            {/* Tutor */}
            {entrada.mascota.tutor && (
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <User size={16} className="text-indigo-700" />
                  <h4 className="font-bold text-indigo-900 text-sm">Tutor Responsable</h4>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {entrada.mascota.tutor.nombre} {entrada.mascota.tutor.apellidos}
                    </p>
                    <p className="text-gray-600">RUT: {entrada.mascota.tutor.rut_dni_pasaporte}</p>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Phone size={14} />
                    <span>{entrada.mascota.tutor.telefono}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Motivo de Consulta */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle size={16} className="text-orange-600" />
                <h4 className="font-bold text-gray-900 text-sm">Motivo de Consulta</h4>
              </div>
              <p className="text-gray-800 text-sm">{entrada.motivoConsulta}</p>
            </div>

            {/* Alergias Críticas */}
            {entrada.alergiasConocidas && (
              <div className="bg-red-50 border-2 border-red-400 rounded-lg p-3 mt-3">
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle size={18} className="text-red-600" />
                  <h4 className="font-bold text-red-700 text-sm">⚠️ ALERGIAS CONOCIDAS</h4>
                </div>
                <p className="text-red-900 text-sm font-semibold">{entrada.alergiasConocidas}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Acciones */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
        {tienePreAtencion && (
          <button
            onClick={() => onVerPreAtencion(entrada)}
            className="px-6 py-3 bg-white border-2 border-indigo-300 text-indigo-700 rounded-lg hover:bg-indigo-50 transition font-medium flex items-center justify-center gap-2"
          >
            <FileText size={18} />
            Ver Pre-atención
          </button>
        )}
        
        {/* NUEVO: Botón Registrar Atención */}
        <a
          href={`/veterinario/atencion/nueva?salaEsperaId=${entrada.id}&mascotaId=${entrada.mascotaId}`}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          <FileText size={18} />
          📝 Registrar Atención
        </a>
        
        <button
          onClick={handleFinalizar}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          <CheckCircle size={20} />
          ✅ Finalizar
        </button>
      </div>
    </div>
  );
}