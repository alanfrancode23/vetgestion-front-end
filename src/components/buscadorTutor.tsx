'use client';
import { useState } from 'react';
import { Search, CheckCircle, X } from 'lucide-react';
import type { Tutor } from '@/hooks/use-mascotas';

interface BuscadorTutorProps {
  onTutorSeleccionado: (tutor: Tutor | null) => void;
  onBuscar: (rut: string) => Promise<Tutor | null>;
  loading?: boolean;
}

export default function BuscadorTutor({ 
  onTutorSeleccionado, 
  onBuscar,
  loading = false 
}: BuscadorTutorProps) {
  const [rut, setRut] = useState('');
  const [tutorEncontrado, setTutorEncontrado] = useState<Tutor | null>(null);

  const handleBuscar = async () => {
    const tutor = await onBuscar(rut);
    setTutorEncontrado(tutor);
    onTutorSeleccionado(tutor);
  };

  const handleLimpiar = () => {
    setRut('');
    setTutorEncontrado(null);
    onTutorSeleccionado(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBuscar();
    }
  };

  return (
    <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
      <h3 className="text-sm font-semibold text-indigo-900 mb-3 flex items-center gap-2">
        <Search size={16} />
        Buscar Tutor por RUT
      </h3>

      {/* Input de búsqueda */}
      {!tutorEncontrado && (
        <div className="flex gap-2">
          <input
            type="text"
            value={rut}
            onChange={(e) => setRut(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="12.345.678-9"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            onClick={handleBuscar}
            disabled={loading || !rut.trim()}
            className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
              loading || !rut.trim()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            <Search size={16} />
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
      )}

      {/* Tutor encontrado */}
      {tutorEncontrado && (
        <div className="bg-white rounded-lg p-4 border border-green-200">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle size={20} />
              <span className="font-semibold">Tutor Seleccionado</span>
            </div>
            <button
              onClick={handleLimpiar}
              className="text-gray-400 hover:text-red-600 transition"
              title="Cambiar tutor"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-2 text-sm">
            <div>
              <span className="font-semibold text-gray-700">Nombre:</span>
              <p className="text-gray-900">
                {tutorEncontrado.nombre} {tutorEncontrado.apellidos}
              </p>
            </div>
            
            <div>
              <span className="font-semibold text-gray-700">RUT:</span>
              <p className="text-gray-900">{tutorEncontrado.rut_dni_pasaporte}</p>
            </div>
            
            <div>
              <span className="font-semibold text-gray-700">Teléfono:</span>
              <p className="text-gray-900">{tutorEncontrado.telefono}</p>
            </div>
            
            <div>
              <span className="font-semibold text-gray-700">Email:</span>
              <p className="text-gray-900">{tutorEncontrado.correo}</p>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje informativo si no hay tutor */}
      {!tutorEncontrado && !loading && (
        <p className="text-xs text-gray-600 mt-2">
          💡 Ingresa el RUT del tutor para vincularlo con la mascota
        </p>
      )}
    </div>
  );
}