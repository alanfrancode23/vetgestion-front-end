'use client';
import { useState } from 'react';
import { X, AlertCircle, Clock } from 'lucide-react';
import { useSalaEspera } from '@/hooks/use-sala-espera';
import type { Mascota } from '@/hooks/use-mascotas';

interface ModalAgregarEsperaProps {
  mascota: Mascota;
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ModalAgregarEspera({
  mascota,
  show,
  onClose,
  onSuccess,
}: ModalAgregarEsperaProps) {
  const { agregarAEspera, loading } = useSalaEspera();

  const [prioridad, setPrioridad] = useState<'normal' | 'urgente' | 'emergencia'>('normal');
  const [motivoConsulta, setMotivoConsulta] = useState('');
  const [observaciones, setObservaciones] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!motivoConsulta.trim() || motivoConsulta.length < 5) {
      return;
    }

    try {
      await agregarAEspera({
        mascotaId: mascota.id,
        prioridad,
        motivoConsulta: motivoConsulta.trim(),
        observacionesPrevias: observaciones.trim() || undefined,
      });

      onSuccess();
      onClose();
      
      // Limpiar formulario
      setPrioridad('normal');
      setMotivoConsulta('');
      setObservaciones('');
    } catch (err) {
      // Error manejado en el hook
    }
  };

  if (!show) return null;

  const getEmojiEspecie = (especie: string) => {
    const especieLower = especie.toLowerCase();
    if (especieLower.includes('canino') || especieLower.includes('perro')) return '🐕';
    if (especieLower.includes('felino') || especieLower.includes('gato')) return '🐈';
    return '🐾';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <Clock className="text-white" size={24} />
            <h2 className="text-xl font-bold text-white">Agregar a Sala de Espera</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition"
            disabled={loading}
          >
            <X size={20} />
          </button>
        </div>

        {/* Información de la Mascota */}
        <div className="bg-gray-50 px-6 py-4 border-b">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{getEmojiEspecie(mascota.especie)}</span>
            <div>
              <h3 className="text-lg font-bold text-gray-900 uppercase">
                {mascota.nombre}
              </h3>
              <p className="text-sm text-gray-600">
                {mascota.especie} • {mascota.raza} • {mascota.sexo}
              </p>
              {mascota.tutor && (
                <p className="text-sm text-gray-700 mt-1">
                  <span className="font-medium">Tutor:</span> {mascota.tutor.nombre} {mascota.tutor.apellidos}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Prioridad */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Prioridad de Atención <span className="text-red-500">*</span>
            </label>
            
            <div className="space-y-2">
              <label
                className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition ${
                  prioridad === 'normal'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <input
                  type="radio"
                  name="prioridad"
                  value="normal"
                  checked={prioridad === 'normal'}
                  onChange={(e) => setPrioridad(e.target.value as any)}
                  className="w-4 h-4 text-green-500"
                />
                <div>
                  <p className="font-medium text-gray-900">🟢 Normal</p>
                  <p className="text-sm text-gray-600">Consulta de rutina, vacunación, control</p>
                </div>
              </label>

              <label
                className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition ${
                  prioridad === 'urgente'
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <input
                  type="radio"
                  name="prioridad"
                  value="urgente"
                  checked={prioridad === 'urgente'}
                  onChange={(e) => setPrioridad(e.target.value as any)}
                  className="w-4 h-4 text-yellow-500"
                />
                <div>
                  <p className="font-medium text-gray-900">🟡 Urgente</p>
                  <p className="text-sm text-gray-600">Malestar, dolor moderado, síntomas preocupantes</p>
                </div>
              </label>

              <label
                className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition ${
                  prioridad === 'emergencia'
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <input
                  type="radio"
                  name="prioridad"
                  value="emergencia"
                  checked={prioridad === 'emergencia'}
                  onChange={(e) => setPrioridad(e.target.value as any)}
                  className="w-4 h-4 text-red-500"
                />
                <div>
                  <p className="font-medium text-gray-900">🔴 Emergencia</p>
                  <p className="text-sm text-gray-600">Situación crítica, requiere atención inmediata</p>
                </div>
              </label>
            </div>
          </div>

          {/* Motivo de Consulta */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Motivo de Consulta <span className="text-red-500">*</span>
            </label>
            <textarea
              value={motivoConsulta}
              onChange={(e) => setMotivoConsulta(e.target.value)}
              placeholder="Ej: Vacunación anual, Control post-operatorio, Diarrea desde ayer..."
              rows={3}
              required
              minLength={5}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              {motivoConsulta.length}/500 caracteres (mínimo 5)
            </p>
          </div>

          {/* Observaciones Previas */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Observaciones Adicionales (Opcional)
            </label>
            <textarea
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              placeholder="Información adicional que pueda ser útil para el veterinario..."
              rows={2}
              maxLength={1000}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Alerta Informativa */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Información importante:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>La mascota será agregada a la cola de espera</li>
                <li>Las emergencias tienen prioridad sobre otras consultas</li>
                <li>El tiempo de espera depende de la disponibilidad del veterinario</li>
              </ul>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 justify-end pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium disabled:opacity-50"
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              disabled={loading || !motivoConsulta.trim() || motivoConsulta.length < 5}
              className={`px-8 py-3 rounded-lg font-medium transition flex items-center gap-2 ${
                loading || !motivoConsulta.trim() || motivoConsulta.length < 5
                  ? 'bg-orange-300 cursor-not-allowed text-white'
                  : 'bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg'
              }`}
            >
              <Clock size={18} />
              {loading ? 'Agregando...' : 'Agregar a Espera'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}