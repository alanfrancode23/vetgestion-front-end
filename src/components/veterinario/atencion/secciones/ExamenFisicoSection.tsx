'use client';
import SeccionFormulario from '../SeccionFormulario';
import { Activity, Thermometer, Heart, Wind } from 'lucide-react';

interface ExamenFisicoSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function ExamenFisicoSection({ formData, onChange }: ExamenFisicoSectionProps) {
  return (
    <SeccionFormulario id="examen-fisico" titulo="Examen Físico" icono="🩺">
      {/* Signos Vitales - Grid */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity size={20} className="text-blue-600" />
          Signos Vitales
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Peso */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Peso (kg) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={formData.pesoKg}
              onChange={(e) => onChange('pesoKg', e.target.value)}
              placeholder="15.5"
              step="0.1"
              min="0.1"
              max="200"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Temperatura */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Thermometer size={16} className="text-red-600" />
              Temperatura (°C)
            </label>
            <input
              type="number"
              value={formData.temperaturaCelsius}
              onChange={(e) => onChange('temperaturaCelsius', e.target.value)}
              placeholder="38.5"
              step="0.1"
              min="30"
              max="45"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Normal: 38-39°C</p>
          </div>

          {/* FC */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Heart size={16} className="text-red-600" />
              FC (lpm)
            </label>
            <input
              type="number"
              value={formData.frecuenciaCardiacaLpm}
              onChange={(e) => onChange('frecuenciaCardiacaLpm', e.target.value)}
              placeholder="100"
              min="20"
              max="300"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Normal: 60-140 lpm</p>
          </div>

          {/* FR */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <Wind size={16} className="text-blue-600" />
              FR (rpm)
            </label>
            <input
              type="number"
              value={formData.frecuenciaRespiratoriaRpm}
              onChange={(e) => onChange('frecuenciaRespiratoriaRpm', e.target.value)}
              placeholder="30"
              min="5"
              max="100"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Normal: 10-40 rpm</p>
          </div>

          {/* Condición Corporal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Condición Corporal (1-5)
            </label>
            <select
              value={formData.condicionCorporal}
              onChange={(e) => onChange('condicionCorporal', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccionar...</option>
              <option value="1">1 - Caquéctico</option>
              <option value="2">2 - Delgado</option>
              <option value="3">3 - Ideal</option>
              <option value="4">4 - Sobrepeso</option>
              <option value="5">5 - Obeso</option>
            </select>
          </div>

          {/* Hidratación */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hidratación (%)
            </label>
            <input
              type="number"
              value={formData.hidratacionPorcentaje}
              onChange={(e) => onChange('hidratacionPorcentaje', e.target.value)}
              placeholder="100"
              min="0"
              max="100"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Normal: 95-100%</p>
          </div>
        </div>
      </div>

      {/* Exploración Física */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mucosas */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mucosas
          </label>
          <input
            type="text"
            value={formData.mucosas}
            onChange={(e) => onChange('mucosas', e.target.value)}
            placeholder="Ej: Rosadas y húmedas"
            maxLength={200}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Linfonodos */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Linfonodos
          </label>
          <input
            type="text"
            value={formData.linfonodos}
            onChange={(e) => onChange('linfonodos', e.target.value)}
            placeholder="Ej: Normales, no aumentados"
            maxLength={200}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Auscultación Cardiopulmonar */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Auscultación Cardiopulmonar
        </label>
        <textarea
          value={formData.auscultacionCardiopulmonar}
          onChange={(e) => onChange('auscultacionCardiopulmonar', e.target.value)}
          placeholder="Ruidos cardíacos, soplos, ruidos respiratorios..."
          rows={3}
          maxLength={1000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Palpación Abdominal */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Palpación Abdominal
        </label>
        <textarea
          value={formData.palpacionAbdominal}
          onChange={(e) => onChange('palpacionAbdominal', e.target.value)}
          placeholder="Dolor, masas, distensión, órganos palpables..."
          rows={3}
          maxLength={1000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>

      {/* Observaciones Adicionales */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Observaciones Adicionales del Examen Físico
        </label>
        <textarea
          value={formData.examenFisicoObservaciones}
          onChange={(e) => onChange('examenFisicoObservaciones', e.target.value)}
          placeholder="Hallazgos adicionales, comportamiento, estado general..."
          rows={4}
          maxLength={2000}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
      </div>
    </SeccionFormulario>
  );
}