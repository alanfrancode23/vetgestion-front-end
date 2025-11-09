'use client';
import { useState } from 'react';
import { Clock, AlertCircle, User, Phone, ChevronDown, ChevronUp, X } from 'lucide-react';
import type { SalaEsperaEntry } from '@/hooks/use-sala-espera';

interface PacienteEsperaCardProps {
  entrada: SalaEsperaEntry;
  onActualizarPreAtencion: (id: string) => void;
  onCancelar: (id: string) => void;
}

export default function PacienteEsperaCard({
  entrada,
  onActualizarPreAtencion,
  onCancelar,
}: PacienteEsperaCardProps) {
  const [expandido, setExpandido] = useState(false);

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
          label: 'EMERGENCIA',
        };
      case 'urgente':
        return {
          border: 'border-yellow-500',
          bg: 'bg-yellow-50',
          badge: 'bg-yellow-600 text-white',
          icon: '🟡',
          label: 'URGENTE',
        };
      default:
        return {
          border: 'border-green-500',
          bg: 'bg-green-50',
          badge: 'bg-green-600 text-white',
          icon: '🟢',
          label: 'NORMAL',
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
    <div className={`bg-white rounded-xl shadow-md border-l-4 ${styles.border} overflow-hidden transition-all duration-300 hover:shadow-lg`}>
      {/* Header */}
      <div className={`${styles.bg} px-6 py-4 border-b`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3 flex-1">
            {/* Emoji + Nombre */}
            <span className="text-3xl">{getEmojiEspecie(entrada.mascota.especie)}</span>
            <div>
              <h3 className="text-xl font-bold text-gray-900 uppercase">
                {entrada.mascota.nombre}
              </h3>
              <p className="text-sm text-gray-600">
                {entrada.mascota.especie} • {entrada.mascota.raza} • {entrada.mascota.sexo}
              </p>
            </div>
          </div>

          {/* Badge de prioridad */}
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${styles.badge} flex items-center gap-1`}>
              <span>{styles.icon}</span>
              {styles.label}
            </span>
          </div>
        </div>

        {/* Tiempo de espera */}
        <div className="flex items-center gap-2 mt-3 text-sm">
          <Clock size={16} className="text-gray-600" />
          <span className="text-gray-700 font-medium">
            Esperando hace: <strong>{calcularTiempoEspera()}</strong>
          </span>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="p-6 space-y-4">
        {/* Tutor */}
        {entrada.mascota.tutor && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <User size={18} className="text-indigo-700" />
              <h4 className="font-bold text-indigo-900">
                {entrada.mascota.tutor.nombre} {entrada.mascota.tutor.apellidos}
              </h4>
            </div>
            <div className="space-y-1 text-sm text-indigo-700">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>{entrada.mascota.tutor.telefono}</span>
              </div>
              <div>
                <span className="font-medium">RUT:</span> {entrada.mascota.tutor.rut_dni_pasaporte}
              </div>
            </div>
          </div>
        )}

        {/* Motivo de Consulta */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle size={18} className="text-orange-600" />
            <h4 className="font-bold text-gray-900">Motivo de Consulta</h4>
          </div>
          <p className="text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
            {entrada.motivoConsulta}
          </p>
        </div>

        {/* Observaciones Previas */}
        {entrada.observacionesPrevias && (
          <div>
            <h4 className="font-bold text-gray-900 mb-2">Observaciones</h4>
            <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg border border-gray-200">
              {entrada.observacionesPrevias}
            </p>
          </div>
        )}

        {/* Pre-atención (expandible) */}
        {tienePreAtencion && (
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandido(!expandido)}
              className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
            >
              <span className="font-semibold text-gray-800">📋 Datos de Pre-atención</span>
              {expandido ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            {expandido && (
              <div className="p-4 bg-white space-y-3">
                {entrada.pesoActual && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Peso Actual:</span>
                    <span className="font-semibold text-gray-900">{entrada.pesoActual} kg</span>
                  </div>
                )}
                
                {entrada.temperaturaPrevia && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Temperatura:</span>
                    <span className="font-semibold text-gray-900">{entrada.temperaturaPrevia} °C</span>
                  </div>
                )}
                
                {entrada.vacunasAlDia !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vacunas al día:</span>
                    <span className={`font-semibold ${entrada.vacunasAlDia ? 'text-green-600' : 'text-red-600'}`}>
                      {entrada.vacunasAlDia ? '✅ Sí' : '❌ No'}
                    </span>
                  </div>
                )}
                
                {entrada.alergiasConocidas && (
                  <div>
                    <span className="text-gray-600">Alergias:</span>
                    <p className="font-semibold text-red-600 mt-1">{entrada.alergiasConocidas}</p>
                  </div>
                )}
                
                {entrada.medicamentosActuales && (
                  <div>
                    <span className="text-gray-600">Medicamentos:</span>
                    <p className="font-semibold text-gray-900 mt-1">{entrada.medicamentosActuales}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Acciones */}
      <div className="bg-gray-50 px-6 py-4 flex gap-3 justify-end border-t">
        <button
          onClick={() => onActualizarPreAtencion(entrada.id)}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        >
          {tienePreAtencion ? '✏️ Editar Pre-atención' : '➕ Agregar Pre-atención'}
        </button>
        
        <button
          onClick={() => onCancelar(entrada.id)}
          className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition flex items-center gap-2"
        >
          <X size={16} />
          Cancelar
        </button>
      </div>
    </div>
  );
}