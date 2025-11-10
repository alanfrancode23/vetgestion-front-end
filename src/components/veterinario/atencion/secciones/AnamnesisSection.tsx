'use client';
import SeccionFormulario from '../SeccionFormulario';

interface AnamnesisSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function AnamnesisSection({ formData, onChange }: AnamnesisSectionProps) {
  return (
    <SeccionFormulario id="anamnesis" titulo="Anamnesis" icono="📋">
      {/* Motivo de Consulta */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Motivo de Consulta <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.motivoConsulta}
          onChange={(e) => onChange('motivoConsulta', e.target.value)}
          placeholder="Describa el motivo principal de la consulta..."
          rows={3}
          maxLength={2000}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Mínimo 5 caracteres, máximo 2000
        </p>
      </div>

      {/* Historia de Enfermedad Actual */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Historia de la Enfermedad Actual
        </label>
        <textarea
          value={formData.historiaEnfermedadActual}
          onChange={(e) => onChange('historiaEnfermedadActual', e.target.value)}
          placeholder="Evolución de los síntomas, duración, tratamientos previos..."
          rows={5}
          maxLength={5000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Opcional - Máximo 5000 caracteres
        </p>
      </div>

      {/* Antecedentes Relevantes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Antecedentes Relevantes
        </label>
        <textarea
          value={formData.antecedentesRelevantes}
          onChange={(e) => onChange('antecedentesRelevantes', e.target.value)}
          placeholder="Enfermedades previas, cirugías, alergias, medicación crónica..."
          rows={4}
          maxLength={2000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Opcional - Máximo 2000 caracteres
        </p>
      </div>
    </SeccionFormulario>
  );
  
}

