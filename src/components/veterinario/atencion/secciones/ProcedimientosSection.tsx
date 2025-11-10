'use client';
import SeccionFormulario from '../SeccionFormulario';
import { Syringe, Shield } from 'lucide-react';

interface ProcedimientosSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function ProcedimientosSection({ formData, onChange }: ProcedimientosSectionProps) {
  return (
    <SeccionFormulario id="procedimientos" titulo="Procedimientos" icono="🔬">
      {/* Procedimientos Realizados */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Procedimientos Realizados Durante la Consulta
        </label>
        <textarea
          value={formData.procedimientosRealizados}
          onChange={(e) => onChange('procedimientosRealizados', e.target.value)}
          placeholder="Ejemplo:
• Limpieza de herida
• Sutura simple (3 puntos)
• Extracción de garrapatas
• Toma de muestra de sangre
• Radiografía de tórax"
          rows={6}
          maxLength={2000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <p className="text-xs text-gray-500 mt-1">
          Liste cada procedimiento en una línea separada
        </p>
      </div>

      {/* Grid de Vacunas y Desparasitación */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Vacunas */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Syringe size={18} className="text-green-600" />
            Vacunas Aplicadas
          </label>
          <textarea
            value={formData.vacunasAplicadas}
            onChange={(e) => onChange('vacunasAplicadas', e.target.value)}
            placeholder="Ejemplo:
• Séxtuple - Lote: ABC123
• Antirrábica - Lote: XYZ789
Próximo refuerzo: 01/12/2025"
            rows={5}
            maxLength={200}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">
            Incluya tipo, lote y fecha de próximo refuerzo
          </p>
        </div>

        {/* Desparasitación */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            <Shield size={18} className="text-blue-600" />
            Desparasitación
          </label>
          <textarea
            value={formData.desparasitacion}
            onChange={(e) => onChange('desparasitacion', e.target.value)}
            placeholder="Ejemplo:
• Interna: Drontal Plus
  Dosis: 1 comp
• Externa: Bravecto
  Próxima dosis: 15/01/2026"
            rows={5}
            maxLength={200}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">
            Incluya producto y fecha de próxima aplicación
          </p>
        </div>
      </div>

      {/* Alerta informativa */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
        <Syringe className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
        <div className="text-sm text-green-800">
          <p className="font-medium mb-1">💉 Registro de Vacunación:</p>
          <p>
            Los datos de vacunas y desparasitaciones quedarán registrados en el historial clínico 
            de la mascota para futuras referencias.
          </p>
        </div>
      </div>
    </SeccionFormulario>
  );
}