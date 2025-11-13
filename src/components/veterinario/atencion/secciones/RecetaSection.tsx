'use client';

import { useState } from 'react';
import { Plus, Trash2, Printer, ChevronDown, ChevronUp } from 'lucide-react';
import SeccionFormulario from '../SeccionFormulario';
import apiClient from '@/lib/api/config';
import toast from 'react-hot-toast';

interface RecetaSectionProps {
  atencionId: string;
}

export default function RecetaSection({ atencionId }: RecetaSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false); // ✨ Inicia cerrada
  const [medicamentos, setMedicamentos] = useState<any[]>([]);
  const [nuevoMed, setNuevoMed] = useState({
    nombre: '',
    principioActivo: '',
    presentacion: '',
    dosis: '',
    frecuencia: '',
    duracion: '',
    cantidadTotal: '',
    viaAdministracion: 'Oral',
    observaciones: '',
  });

  const agregarMedicamento = () => {
    if (!nuevoMed.nombre || !nuevoMed.dosis) {
      toast.error('Completa al menos el nombre y la dosis del medicamento');
      return;
    }

    setMedicamentos([...medicamentos, { ...nuevoMed }]);
    toast.success(`✅ ${nuevoMed.nombre} agregado a la receta`);
    
    setNuevoMed({
      nombre: '',
      principioActivo: '',
      presentacion: '',
      dosis: '',
      frecuencia: '',
      duracion: '',
      cantidadTotal: '',
      viaAdministracion: 'Oral',
      observaciones: '',
    });
  };

  const eliminarMedicamento = (index: number) => {
    const medicamento = medicamentos[index];
    setMedicamentos(medicamentos.filter((_, i) => i !== index));
    toast.success(`❌ ${medicamento.nombre} eliminado de la receta`);
  };

  const generarReceta = async () => {
    if (medicamentos.length === 0) {
      toast.error('Debes agregar al menos un medicamento');
      return;
    }

    if (atencionId === 'nueva') {
      toast.error('Debes guardar la atención primero antes de generar la receta');
      return;
    }

    try {
      const res = await apiClient.post(`/atenciones/${atencionId}/receta`, {
        medicamentos,
      });

      if (res.data.pdfUrl) {
        window.open(res.data.pdfUrl, '_blank');
        toast.success('✅ Receta generada exitosamente');
      }
    } catch (error: any) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || '❌ Error al generar receta');
    }
  };

  return (
    <section id="receta" className="scroll-mt-24 mb-6">
      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        {/* ✨ HEADER COLAPSABLE */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between px-6 py-4 bg-purple-50 hover:bg-purple-100 transition border-b border-purple-200"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">📄</span>
            <div className="text-left">
              <h2 className="text-2xl font-bold text-gray-900">Prescripción Médica</h2>
              <p className="text-sm text-gray-600">
                {medicamentos.length > 0 
                  ? `${medicamentos.length} medicamento${medicamentos.length !== 1 ? 's' : ''} en la receta`
                  : 'Haz clic para agregar medicamentos'}
              </p>
            </div>
          </div>
          <div className="text-purple-600">
            {isExpanded ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
          </div>
        </button>

        {/* ✨ CONTENIDO COLAPSABLE */}
        {isExpanded && (
          <div className="p-6">
            {/* Lista de medicamentos agregados */}
            {medicamentos.length > 0 && (
              <div className="mb-6 space-y-3">
                <h3 className="font-bold text-gray-900 mb-3">📋 Medicamentos en la Receta:</h3>
                {medicamentos.map((med, index) => (
                  <div
                    key={index}
                    className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4 flex items-start justify-between hover:shadow-md transition"
                  >
                    <div className="flex-1">
                      <p className="font-bold text-lg text-gray-900">{med.nombre}</p>
                      {med.principioActivo && (
                        <p className="text-sm text-gray-600 italic">
                          Principio activo: {med.principioActivo}
                        </p>
                      )}
                      <p className="text-sm text-gray-700 mt-2">
                        <strong>Dosis:</strong> {med.dosis} • <strong>Frecuencia:</strong> {med.frecuencia} • <strong>Duración:</strong> {med.duracion}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Vía:</strong> {med.viaAdministracion} • <strong>Cantidad total:</strong> {med.cantidadTotal} {med.presentacion}
                      </p>
                      {med.observaciones && (
                        <p className="text-sm text-gray-500 mt-2 italic">
                          {med.observaciones}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => eliminarMedicamento(index)}
                      className="ml-4 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                      title="Eliminar medicamento"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Formulario para agregar medicamento */}
            <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200 mb-6">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">
                ➕ Agregar Medicamento a la Receta
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Nombre del Medicamento */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Nombre del Medicamento <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={nuevoMed.nombre}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, nombre: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Amoxicilina"
                  />
                </div>

                {/* Principio Activo */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Principio Activo (Opcional)
                  </label>
                  <input
                    type="text"
                    value={nuevoMed.principioActivo}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, principioActivo: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Amoxicilina trihidratada"
                  />
                </div>

                {/* Presentación */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Presentación
                  </label>
                  <input
                    type="text"
                    value={nuevoMed.presentacion}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, presentacion: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: Comprimidos 500mg"
                  />
                </div>

                {/* Dosis */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Dosis <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={nuevoMed.dosis}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, dosis: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: 1 comprimido"
                  />
                </div>

                {/* Frecuencia */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Frecuencia <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={nuevoMed.frecuencia}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, frecuencia: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="cada 6 horas">Cada 6 horas</option>
                    <option value="cada 8 horas">Cada 8 horas</option>
                    <option value="cada 12 horas">Cada 12 horas</option>
                    <option value="cada 24 horas">Cada 24 horas (1 vez al día)</option>
                    <option value="cada 48 horas">Cada 48 horas</option>
                  </select>
                </div>

                {/* Duración */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Duración del Tratamiento <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={nuevoMed.duracion}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, duracion: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">Seleccionar...</option>
                    <option value="3 días">3 días</option>
                    <option value="5 días">5 días</option>
                    <option value="7 días">7 días</option>
                    <option value="10 días">10 días</option>
                    <option value="14 días">14 días</option>
                    <option value="21 días">21 días</option>
                    <option value="30 días">30 días</option>
                  </select>
                </div>

                {/* Cantidad Total */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Cantidad Total <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    value={nuevoMed.cantidadTotal}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, cantidadTotal: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ej: 14"
                    min="1"
                  />
                </div>

                {/* Vía de Administración */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Vía de Administración
                  </label>
                  <select
                    value={nuevoMed.viaAdministracion}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, viaAdministracion: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="Oral">Oral</option>
                    <option value="Tópica">Tópica</option>
                    <option value="Inyectable">Inyectable (IM/IV/SC)</option>
                    <option value="Oftálmica">Oftálmica</option>
                    <option value="Ótica">Ótica</option>
                    <option value="Rectal">Rectal</option>
                  </select>
                </div>

                {/* Observaciones */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Observaciones / Instrucciones Especiales
                  </label>
                  <textarea
                    value={nuevoMed.observaciones}
                    onChange={(e) => setNuevoMed({ ...nuevoMed, observaciones: e.target.value })}
                    rows={3}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    placeholder="Ej: Administrar con comida, No suspender antes de completar el tratamiento..."
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {nuevoMed.observaciones.length}/500 caracteres
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={agregarMedicamento}
                className="mt-6 w-full md:w-auto px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Plus size={20} />
                Agregar Medicamento a la Receta
              </button>
            </div>

            {/* Botón para generar receta */}
            {medicamentos.length > 0 && (
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-green-900 text-lg mb-1">
                    ✅ Receta lista para generar
                  </p>
                  <p className="text-sm text-green-700">
                    {medicamentos.length} medicamento{medicamentos.length !== 1 ? 's' : ''} agregado{medicamentos.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={generarReceta}
                  className="px-8 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-bold shadow-lg hover:shadow-xl flex items-center gap-3 text-lg"
                >
                  <Printer size={24} />
                  Generar e Imprimir Receta PDF
                </button>
              </div>
            )}

            {/* Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3 mt-6">
              <div className="text-2xl">💊</div>
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">📝 Nota importante:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>La receta se generará en formato PDF para el tutor</li>
                  <li>Incluirá el logo de la clínica y tus datos profesionales</li>
                  <li>Los medicamentos quedarán registrados en el historial clínico</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}