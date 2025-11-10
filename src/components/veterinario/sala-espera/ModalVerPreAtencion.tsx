'use client';
import { X, Activity, Thermometer, Syringe, AlertTriangle, Pill } from 'lucide-react';
import type { SalaEsperaEntry } from '@/hooks/use-sala-espera';

interface ModalVerPreAtencionProps {
  entrada: SalaEsperaEntry | null;
  show: boolean;
  onClose: () => void;
}

export default function ModalVerPreAtencion({
  entrada,
  show,
  onClose,
}: ModalVerPreAtencionProps) {
  if (!show || !entrada) return null;

  const tienePreAtencion = !!(
    entrada.pesoActual ||
    entrada.temperaturaPrevia ||
    entrada.vacunasAlDia !== undefined ||
    entrada.alergiasConocidas ||
    entrada.medicamentosActuales
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <Activity className="text-white" size={24} />
            <h2 className="text-xl font-bold text-white">Pre-atención - Solo Lectura</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Info de la Mascota */}
        <div className="bg-gray-50 px-6 py-4 border-b">
          <h3 className="text-lg font-bold text-gray-900 uppercase">
            {entrada.mascota.nombre}
          </h3>
          <p className="text-sm text-gray-600">
            {entrada.mascota.especie} • {entrada.mascota.raza} • {entrada.mascota.sexo}
          </p>
          {entrada.mascota.edad && (
            <p className="text-sm text-gray-600">Edad: {entrada.mascota.edad} años</p>
          )}
        </div>

        {/* Contenido */}
        <div className="p-6">
          {!tienePreAtencion ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Sin pre-atención registrada
              </h3>
              <p className="text-gray-500">
                La secretaría no completó datos de pre-atención para este paciente
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Peso Actual */}
              {entrada.pesoActual && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity size={20} className="text-blue-600" />
                    <h4 className="font-bold text-gray-900">Peso Actual</h4>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{entrada.pesoActual} kg</p>
                </div>
              )}

              {/* Temperatura */}
              {entrada.temperaturaPrevia && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Thermometer size={20} className="text-red-600" />
                    <h4 className="font-bold text-gray-900">Temperatura</h4>
                  </div>
                  <p className="text-2xl font-bold text-red-600">{entrada.temperaturaPrevia} °C</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Normal: 38-39°C (perros), 38-39.2°C (gatos)
                  </p>
                </div>
              )}

              {/* Vacunas */}
              {entrada.vacunasAlDia !== undefined && (
                <div className={`border rounded-lg p-4 ${
                  entrada.vacunasAlDia ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Syringe size={20} className={entrada.vacunasAlDia ? 'text-green-600' : 'text-yellow-600'} />
                    <h4 className="font-bold text-gray-900">Vacunas</h4>
                  </div>
                  <p className={`text-lg font-semibold ${
                    entrada.vacunasAlDia ? 'text-green-600' : 'text-yellow-600'
                  }`}>
                    {entrada.vacunasAlDia ? '✅ Al día' : '⚠️ Atrasadas o desconocido'}
                  </p>
                </div>
              )}

              {/* Alergias */}
              {entrada.alergiasConocidas && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={20} className="text-yellow-600" />
                    <h4 className="font-bold text-red-700">⚠️ ALERGIAS CONOCIDAS</h4>
                  </div>
                  <p className="text-gray-900 whitespace-pre-wrap">{entrada.alergiasConocidas}</p>
                </div>
              )}

              {/* Medicamentos */}
              {entrada.medicamentosActuales && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Pill size={20} className="text-purple-600" />
                    <h4 className="font-bold text-gray-900">Medicamentos Actuales</h4>
                  </div>
                  <p className="text-gray-900 whitespace-pre-wrap">{entrada.medicamentosActuales}</p>
                </div>
              )}

              {/* Observaciones Previas */}
              {entrada.observacionesPrevias && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <h4 className="font-bold text-gray-900 mb-2">Observaciones Previas</h4>
                  <p className="text-gray-700 whitespace-pre-wrap">{entrada.observacionesPrevias}</p>
                </div>
              )}

              {/* Info del Registro */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
                <p className="font-medium mb-1">📝 Información del registro:</p>
                <p>Registrado por: {entrada.registradoPor.correo}</p>
                <p>Fecha de llegada: {new Date(entrada.fechaLlegada).toLocaleString('es-CL')}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end border-t rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}