'use client';
import SeccionFormulario from '../SeccionFormulario';
import { FileText } from 'lucide-react';

interface ObservacionesSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function ObservacionesSection({ formData, onChange }: ObservacionesSectionProps) {
  return (
    <SeccionFormulario id="observaciones" titulo="Observaciones Generales" icono="📝">
      {/* Observaciones */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <FileText size={18} className="text-gray-600" />
          Notas Adicionales y Observaciones
        </label>
        <textarea
          value={formData.observacionesGenerales}
          onChange={(e) => onChange('observacionesGenerales', e.target.value)}
          placeholder="Cualquier información adicional relevante que no se haya incluido en las secciones anteriores:

• Comportamiento del paciente durante la consulta
• Interacciones con el tutor
• Consideraciones especiales
• Observaciones del entorno o condiciones de vida
• Hallazgos incidentales
• Notas para próximas consultas"
          rows={10}
          maxLength={5000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Opcional - Máximo 5000 caracteres
        </p>
      </div>

      {/* Info Card */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          <strong>💡 Sugerencia:</strong> Utilice esta sección para registrar cualquier información 
          que pueda ser útil para futuras consultas o para otros profesionales que atiendan al paciente.
        </p>
      </div>

      {/* Recordatorio Final */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <div className="flex items-start gap-3">
          <FileText className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-bold text-blue-900 mb-1">
              📋 Atención Completada
            </h4>
            <p className="text-sm text-blue-800 mb-2">
              Revise toda la información antes de finalizar. Una vez guardada como 
              <strong className="text-blue-900"> "Finalizada"</strong>, no podrá editar la atención.
            </p>
            <p className="text-xs text-blue-700">
              Puede guardar como <strong>borrador</strong> si necesita completar información más tarde.
            </p>
          </div>
        </div>
      </div>
    </SeccionFormulario>
  );
}