'use client';
import SeccionFormulario from '../SeccionFormulario';
import { AlertCircle } from 'lucide-react';

interface DiagnosticoSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function DiagnosticoSection({ formData, onChange }: DiagnosticoSectionProps) {
  return (
    <SeccionFormulario id="diagnostico" titulo="Diagnóstico" icono="🔍">
      {/* Diagnóstico Principal */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Diagnóstico Principal <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.diagnostico}
          onChange={(e) => onChange('diagnostico', e.target.value)}
          placeholder="Diagnóstico presuntivo o definitivo..."
          rows={4}
          maxLength={2000}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Obligatorio - Mínimo 5 caracteres, máximo 2000
        </p>
      </div>

      {/* Gravedad */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
          <AlertCircle size={18} className="text-orange-600" />
          Gravedad del Caso
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition border-green-300 bg-green-50">
            <input
              type="radio"
              name="gravedad"
              value="leve"
              checked={formData.gravedad === 'leve'}
              onChange={(e) => onChange('gravedad', e.target.value)}
              className="w-5 h-5 text-green-600"
            />
            <div>
              <p className="font-bold text-gray-900">🟢 Leve</p>
              <p className="text-xs text-gray-600">Sin riesgo vital inmediato</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition border-yellow-300 bg-yellow-50">
            <input
              type="radio"
              name="gravedad"
              value="moderado"
              checked={formData.gravedad === 'moderado'}
              onChange={(e) => onChange('gravedad', e.target.value)}
              className="w-5 h-5 text-yellow-600"
            />
            <div>
              <p className="font-bold text-gray-900">🟡 Moderado</p>
              <p className="text-xs text-gray-600">Requiere seguimiento cercano</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition border-red-300 bg-red-50">
            <input
              type="radio"
              name="gravedad"
              value="grave"
              checked={formData.gravedad === 'grave'}
              onChange={(e) => onChange('gravedad', e.target.value)}
              className="w-5 h-5 text-red-600"
            />
            <div>
              <p className="font-bold text-gray-900">🔴 Grave</p>
              <p className="text-xs text-gray-600">Riesgo vital, atención urgente</p>
            </div>
          </label>
        </div>
      </div>

      {/* Código CIE-10 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Código CIE-10 Veterinario (Opcional)
        </label>
        <input
          type="text"
          value={formData.codigoCie10}
          onChange={(e) => onChange('codigoCie10', e.target.value)}
          placeholder="Ej: A15.0"
          maxLength={50}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-500 mt-1">
          Para implementación futura de clasificación internacional
        </p>
      </div>

      {/* Alerta informativa */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
        <div className="text-sm text-blue-800">
          <p className="font-medium mb-1">💡 Recomendaciones:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Sea específico en el diagnóstico</li>
            <li>Indique si es presuntivo o definitivo</li>
            <li>Mencione diagnósticos diferenciales si aplica</li>
          </ul>
        </div>
      </div>
    </SeccionFormulario>
  );
}