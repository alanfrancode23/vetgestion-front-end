'use client';
import { Clock, User, Phone, AlertCircle, FileText } from 'lucide-react';
import type { SalaEsperaEntry } from '@/hooks/use-sala-espera';

interface PacienteVeterinarioCardProps {
  entrada: SalaEsperaEntry;
  onLlamar: (id: string) => void;
  onVerPreAtencion: (entrada: SalaEsperaEntry) => void;
  deshabilitado?: boolean;
}

export default function PacienteVeterinarioCard({
  entrada,
  onLlamar,
  onVerPreAtencion,
  deshabilitado = false,
}: PacienteVeterinarioCardProps) {
  // Calcular tiempo de espera
  const calcularTiempoEspera = () => {
    const llegada = new Date(entrada.fechaLlegada);
    const ahora = new Date();
    const diffMs = ahora.getTime() - llegada.getTime();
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

  // Estilos según prioridad
  const getPrioridadStyles = () => {
    switch (entrada.prioridad) {
      case 'emergencia':
        return {
          border: 'border-red-500',
          bg: 'bg-red-50',
          badge: 'bg-red-600 text-white',
          icon: '🔴',
        };
      case 'urgente':
        return {
          border: 'border-yellow-500',
          bg: 'bg-yellow-50',
          badge: 'bg-yellow-600 text-white',
          icon: '🟡',
        };
      default:
        return {
          border: 'border-green-500',
          bg: 'bg-green-50',
          badge: 'bg-green-600 text-white',
          icon: '🟢',
        };
    }
  };

  const styles = getPrioridadStyles();
  const tienePreAtencion = !!(
    entrada.pesoActual ||
    entrada.temperaturaPrevia ||
    entrada.vacunasAlDia !== undefined ||
    entrada.alergiasConocidas ||
    entrada.medicamentosActuales
  );

  return (
    <div className={`bg-white rounded-lg shadow border-l-4 ${styles.border} p-4 transition hover:shadow-md`}>
      <div className="flex items-start justify-between gap-4">
        {/* Info Principal */}
        <div className="flex items-start gap-3 flex-1">
          {/* Emoji + Nombre */}
          <span className="text-3xl">{getEmojiEspecie(entrada.mascota.especie)}</span>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-gray-900 uppercase">
                {entrada.mascota.nombre}
              </h3>
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${styles.badge} flex items-center gap-1`}>
                {styles.icon}
              </span>
              {tienePreAtencion && (
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                  ✓ PRE-ATENCIÓN
                </span>
              )}
            </div>
            
            <p className="text-sm text-gray-600 mb-2">
              {entrada.mascota.especie} • {entrada.mascota.raza} • {entrada.mascota.sexo}
            </p>

            {/* Tutor */}
            {entrada.mascota.tutor && (
              <div className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <User size={14} className="text-gray-500" />
                <span className="font-medium">
                  {entrada.mascota.tutor.nombre} {entrada.mascota.tutor.apellidos}
                </span>
                <Phone size={14} className="text-gray-500 ml-2" />
                <span>{entrada.mascota.tutor.telefono}</span>
              </div>
            )}

            {/* Motivo */}
            <div className="flex items-start gap-2 text-sm">
              <AlertCircle size={14} className="text-orange-600 mt-0.5 flex-shrink-0" />
              <p className="text-gray-700 line-clamp-2">{entrada.motivoConsulta}</p>
            </div>

            {/* Tiempo de espera */}
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
              <Clock size={12} />
              <span>Esperando hace: <strong>{calcularTiempoEspera()}</strong></span>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-col gap-2">
          <button
            onClick={() => onLlamar(entrada.id)}
            disabled={deshabilitado}
            className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 text-sm whitespace-nowrap ${
              deshabilitado
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
            }`}
          >
            🔔 Llamar
          </button>

          {tienePreAtencion && (
            <button
              onClick={() => onVerPreAtencion(entrada)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
            >
              <FileText size={16} />
              Pre-atención
            </button>
          )}
        </div>
      </div>
    </div>
  );
}