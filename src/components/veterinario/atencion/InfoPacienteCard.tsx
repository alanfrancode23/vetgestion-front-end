'use client';
import { User, Phone, AlertCircle } from 'lucide-react';

interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  raza: string;
  sexo: string;
  edad?: number;
  peso?: number;
  tutor?: {
    id: string;
    nombre: string;
    apellidos: string;
    telefono: string;
    rut_dni_pasaporte: string;
  };
}

interface InfoPacienteCardProps {
  mascota: Mascota;
  motivoConsulta?: string;
  alergias?: string;
}

export default function InfoPacienteCard({
  mascota,
  motivoConsulta,
  alergias,
}: InfoPacienteCardProps) {
  const getEmojiEspecie = (especie: string) => {
    const especieLower = especie.toLowerCase();
    if (especieLower.includes('canino') || especieLower.includes('perro')) return '🐕';
    if (especieLower.includes('felino') || especieLower.includes('gato')) return '🐈';
    return '🐾';
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-md border-2 border-blue-300 p-6 mb-6">
      <div className="flex items-start gap-4">
        {/* Emoji */}
        <div className="text-6xl">{getEmojiEspecie(mascota.especie)}</div>

        {/* Info */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 uppercase mb-2">
            {mascota.nombre}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <div>
              <p className="text-xs text-gray-500">Especie</p>
              <p className="text-sm font-semibold text-gray-800">{mascota.especie}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Raza</p>
              <p className="text-sm font-semibold text-gray-800">{mascota.raza}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Sexo</p>
              <p className="text-sm font-semibold text-gray-800">{mascota.sexo}</p>
            </div>
            {mascota.edad && (
              <div>
                <p className="text-xs text-gray-500">Edad</p>
                <p className="text-sm font-semibold text-gray-800">{mascota.edad} años</p>
              </div>
            )}
          </div>

          {/* Tutor */}
          {mascota.tutor && (
            <div className="bg-white rounded-lg p-3 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <User size={16} className="text-indigo-600" />
                <h3 className="text-sm font-bold text-gray-900">Tutor Responsable</h3>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="font-semibold text-gray-900">
                    {mascota.tutor.nombre} {mascota.tutor.apellidos}
                  </p>
                  <p className="text-gray-600">RUT: {mascota.tutor.rut_dni_pasaporte}</p>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Phone size={14} />
                  <span>{mascota.tutor.telefono}</span>
                </div>
              </div>
            </div>
          )}

          {/* Motivo */}
          {motivoConsulta && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-3">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle size={16} className="text-orange-600" />
                <h3 className="text-sm font-bold text-gray-900">Motivo de Consulta</h3>
              </div>
              <p className="text-sm text-gray-800">{motivoConsulta}</p>
            </div>
          )}

          {/* Alergias */}
          {alergias && (
            <div className="bg-red-50 border-2 border-red-400 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle size={18} className="text-red-600" />
                <h3 className="text-sm font-bold text-red-700">⚠️ ALERGIAS CONOCIDAS</h3>
              </div>
              <p className="text-sm text-red-900 font-semibold">{alergias}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}