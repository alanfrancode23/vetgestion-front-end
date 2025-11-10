'use client';
import SeccionFormulario from '../SeccionFormulario';
import { Pill } from 'lucide-react';

interface TratamientoSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function TratamientoSection({ formData, onChange }: TratamientoSectionProps) {
  return (
    <SeccionFormulario id="tratamiento" titulo="Tratamiento" icono="💊">
      {/* Plan Terapéutico */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Plan Terapéutico General
        </label>
        <textarea
          value={formData.planTerapeutico}
          onChange={(e) => onChange('planTerapeutico', e.target.value)}
          placeholder="Estrategia general de tratamiento, objetivos terapéuticos..."
          rows={4}
          maxLength={5000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Opcional - Máximo 5000 caracteres
        </p>
      </div>

      {/* Medicamentos Recetados */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <Pill size={18} className="text-purple-600" />
          Medicamentos Recetados
        </label>
        <textarea
          value={formData.medicamentosRecetados}
          onChange={(e) => onChange('medicamentosRecetados', e.target.value)}
          placeholder="Ejemplo:
• Amoxicilina 250mg: 1 comp cada 12h por 7 días
• Meloxicam 1.5mg: 1/2 comp cada 24h por 5 días
• Omeprazol 20mg: 1 comp cada 24h por 10 días"
          rows={8}
          maxLength={5000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          Incluya: nombre, dosis, frecuencia y duración
        </p>
      </div>

      {/* Indicaciones de Tratamiento */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Indicaciones Específicas de Tratamiento
        </label>
        <textarea
          value={formData.indicacionesTratamiento}
          onChange={(e) => onChange('indicacionesTratamiento', e.target.value)}
          placeholder="Cuidados especiales, administración de medicamentos, restricciones..."
          rows={5}
          maxLength={2000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Opcional - Máximo 2000 caracteres
        </p>
      </div>

      {/* Nota informativa */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <p className="text-sm text-purple-800">
          <strong>📝 Nota:</strong> Los medicamentos se registran como texto libre en esta versión. 
          En futuras actualizaciones se integrará con el sistema de inventario para control automático de stock.
        </p>
      </div>
    </SeccionFormulario>
  );
}