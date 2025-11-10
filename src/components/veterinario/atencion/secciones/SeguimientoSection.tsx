'use client';
import SeccionFormulario from '../SeccionFormulario';
import { Calendar, AlertTriangle, Heart } from 'lucide-react';

interface SeguimientoSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function SeguimientoSection({ formData, onChange }: SeguimientoSectionProps) {
  return (
    <SeccionFormulario id="seguimiento" titulo="Seguimiento" icono="📅">
      {/* Próximo Control */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <Calendar size={18} className="text-indigo-600" />
          Fecha de Próximo Control (Opcional)
        </label>
        <input
          type="date"
          value={formData.proximoControl}
          onChange={(e) => onChange('proximoControl', e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-500 mt-1">
          Agendar fecha sugerida para revisión o seguimiento
        </p>
      </div>

      {/* Recomendaciones para el Tutor */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <Heart size={18} className="text-pink-600" />
          Recomendaciones para el Tutor
        </label>
        <textarea
          value={formData.recomendacionesTutor}
          onChange={(e) => onChange('recomendacionesTutor', e.target.value)}
          placeholder="Ejemplo:
• Mantener reposo absoluto por 5 días
• Administrar medicamentos con comida
• Usar collar isabelino para evitar lamido
• Alimentación blanda los primeros 3 días
• Evitar ejercicio intenso por 2 semanas
• Control de puntos en 7 días"
          rows={8}
          maxLength={2000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Instrucciones claras para el cuidado en casa
        </p>
      </div>

      {/* Señales de Alarma */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <AlertTriangle size={18} className="text-red-600" />
          Señales de Alarma - ¿Cuándo Volver Urgente?
        </label>
        <textarea
          value={formData.senalesAlarma}
          onChange={(e) => onChange('senalesAlarma', e.target.value)}
          placeholder="Indicaciones de cuándo debe traer al paciente de urgencia. Ejemplo:

⚠️ VOLVER INMEDIATAMENTE SI:
• Dificultad para respirar
• Vómitos o diarrea persistentes
• Sangrado abundante
• Pérdida de consciencia
• Temperatura > 40°C o < 37°C
• Rechazo total de alimentos por más de 24h
• Empeoramiento súbito del estado general"
          rows={10}
          maxLength={1000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-red-600 mt-1 font-semibold">
          ⚠️ Importante: Especifique claramente las situaciones que requieren atención urgente
        </p>
      </div>

      {/* Card informativo */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Heart className="text-indigo-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-indigo-800">
            <p className="font-medium mb-2">💙 Comunicación con el Tutor:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Use lenguaje claro y comprensible</li>
              <li>Sea específico en las instrucciones</li>
              <li>Enfatice los puntos críticos</li>
              <li>Ofrezca disponibilidad para consultas</li>
            </ul>
          </div>
        </div>
      </div>
    </SeccionFormulario>
  );
}