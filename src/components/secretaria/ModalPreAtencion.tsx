'use client';
import { useState, useEffect } from 'react';
import { X, Activity, Thermometer, Syringe, AlertTriangle, Pill } from 'lucide-react';
import { useSalaEspera } from '@/hooks/use-sala-espera';
import type { SalaEsperaEntry, ActualizarPreAtencionDto } from '@/hooks/use-sala-espera';

interface ModalPreAtencionProps {
  entrada: SalaEsperaEntry | null;
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ModalPreAtencion({
  entrada,
  show,
  onClose,
  onSuccess,
}: ModalPreAtencionProps) {
  const { actualizarPreAtencion, loading } = useSalaEspera();

  const [peso, setPeso] = useState('');
  const [temperatura, setTemperatura] = useState('');
  const [vacunasAlDia, setVacunasAlDia] = useState<boolean | null>(null);
  const [alergias, setAlergias] = useState('');
  const [medicamentos, setMedicamentos] = useState('');

  // Cargar datos existentes cuando se abre el modal
  useEffect(() => {
    if (entrada && show) {
      setPeso(entrada.pesoActual?.toString() || '');
      setTemperatura(entrada.temperaturaPrevia?.toString() || '');
      setVacunasAlDia(entrada.vacunasAlDia ?? null);
      setAlergias(entrada.alergiasConocidas || '');
      setMedicamentos(entrada.medicamentosActuales || '');
    }
  }, [entrada, show]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!entrada) return;

    const dto: ActualizarPreAtencionDto = {};

    if (peso) dto.pesoActual = Number(peso);
    if (temperatura) dto.temperaturaPrevia = Number(temperatura);
    if (vacunasAlDia !== null) dto.vacunasAlDia = vacunasAlDia;
    if (alergias.trim()) dto.alergiasConocidas = alergias.trim();
    if (medicamentos.trim()) dto.medicamentosActuales = medicamentos.trim();

    const success = await actualizarPreAtencion(entrada.id, dto);

    if (success) {
      onSuccess();
      onClose();
    }
  };

  const handleLimpiar = () => {
    setPeso('');
    setTemperatura('');
    setVacunasAlDia(null);
    setAlergias('');
    setMedicamentos('');
  };

  if (!show || !entrada) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <Activity className="text-white" size={24} />
            <h2 className="text-xl font-bold text-white">Pre-atención</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-2 transition"
            disabled={loading}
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
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Peso Actual */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Activity size={18} className="text-blue-600" />
              Peso Actual (kg)
            </label>
            <input
              type="number"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              placeholder="Ej: 15.5"
              step="0.1"
              min="0"
              max="200"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Peso registrado en báscula de recepción
            </p>
          </div>

          {/* Temperatura Previa */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Thermometer size={18} className="text-red-600" />
              Temperatura (°C)
            </label>
            <input
              type="number"
              value={temperatura}
              onChange={(e) => setTemperatura(e.target.value)}
              placeholder="Ej: 38.5"
              step="0.1"
              min="30"
              max="45"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              Temperatura normal en perros: 38-39°C, gatos: 38-39.2°C
            </p>
          </div>

          {/* Vacunas al Día */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <Syringe size={18} className="text-green-600" />
              ¿Vacunas al día?
            </label>
            
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="vacunas"
                  checked={vacunasAlDia === true}
                  onChange={() => setVacunasAlDia(true)}
                  className="w-4 h-4 text-green-500"
                />
                <span className="text-gray-700">✅ Sí, al día</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="vacunas"
                  checked={vacunasAlDia === false}
                  onChange={() => setVacunasAlDia(false)}
                  className="w-4 h-4 text-red-500"
                />
                <span className="text-gray-700">❌ No, atrasadas</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="vacunas"
                  checked={vacunasAlDia === null}
                  onChange={() => setVacunasAlDia(null)}
                  className="w-4 h-4 text-gray-500"
                />
                <span className="text-gray-700">❓ No sabe</span>
              </label>
            </div>
          </div>

          {/* Alergias Conocidas */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <AlertTriangle size={18} className="text-yellow-600" />
              Alergias Conocidas
            </label>
            <textarea
              value={alergias}
              onChange={(e) => setAlergias(e.target.value)}
              placeholder="Ej: Alérgico a penicilina, reacción a vacuna antirrábica..."
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Importante para evitar reacciones adversas durante la atención
            </p>
          </div>

          {/* Medicamentos Actuales */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Pill size={18} className="text-purple-600" />
              Medicamentos Actuales
            </label>
            <textarea
              value={medicamentos}
              onChange={(e) => setMedicamentos(e.target.value)}
              placeholder="Ej: Antibiótico (Amoxicilina 250mg cada 12h), analgésico..."
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Incluye dosis y frecuencia si es posible
            </p>
          </div>

          {/* Alerta Informativa */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <Activity className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">Información importante:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Esta información ayudará al veterinario en la consulta</li>
                <li>Todos los campos son opcionales</li>
                <li>Puedes actualizar esta información en cualquier momento</li>
              </ul>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 justify-end pt-4 border-t">
            <button
              type="button"
              onClick={handleLimpiar}
              className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Limpiar
            </button>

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
              disabled={loading}
              className={`px-8 py-3 rounded-lg font-medium transition flex items-center gap-2 ${
                loading
                  ? 'bg-blue-300 cursor-not-allowed text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg'
              }`}
            >
              <Activity size={18} />
              {loading ? 'Guardando...' : 'Guardar Pre-atención'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}