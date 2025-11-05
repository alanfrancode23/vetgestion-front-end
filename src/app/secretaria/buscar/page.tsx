'use client';
import { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { useMascotas } from '@/hooks/use-mascotas';
import MascotaCard from '@/components/mascotaCard';

export default function BuscarPage() {
  const { mascotas, loading, buscarMascotas, listarMascotas } = useMascotas();
  
  const [rutTutor, setRutTutor] = useState('');
  const [microchipNombre, setMicrochipNombre] = useState('');
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  // Cargar las últimas 20 mascotas al montar el componente
  useEffect(() => {
    listarMascotas(20);
  }, []);

  const handleBuscar = async () => {
    await buscarMascotas({
      rutTutor: rutTutor.trim(),
      microchipNombre: microchipNombre.trim()
    });
  };

  const handleLimpiar = async () => {
    setRutTutor('');
    setMicrochipNombre('');
    await listarMascotas(20); // Recargar lista por defecto
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBuscar();
    }
  };

  // Handlers para acciones de las cards
  const handleVerDetalle = (mascota: any) => {
    console.log('Ver detalle:', mascota);
    // TODO: Navegar a página de detalle o abrir modal
  };

  const handleEditar = (mascota: any) => {
    console.log('Editar:', mascota);
    // TODO: Navegar a página de edición o abrir modal
  };

  const handleAgendarHora = (mascota: any) => {
    console.log('Agendar hora:', mascota);
    // TODO: Abrir modal de agendamiento
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🔍 Búsqueda de Mascotas y Tutores
        </h1>
        <p className="text-gray-600">
          Busca por RUT del tutor o microchip/nombre de la mascota
        </p>
      </div>

      {/* Panel de Búsqueda */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Search size={20} className="text-orange-500" />
            Búsqueda Inteligente
          </h2>
          <button
            onClick={() => setMostrarFiltros(!mostrarFiltros)}
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-orange-500 transition"
          >
            <Filter size={16} />
            {mostrarFiltros ? 'Ocultar' : 'Más opciones'}
          </button>
        </div>

        {/* Campos de búsqueda principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* RUT Tutor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🆔 RUT del Tutor
            </label>
            <input
              type="text"
              value={rutTutor}
              onChange={(e) => setRutTutor(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="12.345.678-9"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
            />
            <p className="text-xs text-gray-500 mt-1">
              Busca todas las mascotas de un tutor específico
            </p>
          </div>

          {/* Microchip o Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🐾 Microchip o Nombre de Mascota
            </label>
            <input
              type="text"
              value={microchipNombre}
              onChange={(e) => setMicrochipNombre(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="123456789012345 o Firulais"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
            />
            <p className="text-xs text-gray-500 mt-1">
              Busca por microchip (15 dígitos) o nombre
            </p>
          </div>
        </div>

        {/* Filtros adicionales (colapsable) */}
        {mostrarFiltros && (
          <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-200">
            <p className="text-sm text-gray-600 italic">
              🚧 Filtros avanzados disponibles próximamente (especie, estado, etc.)
            </p>
          </div>
        )}

        {/* Botones de acción */}
        <div className="flex gap-3">
          <button
            onClick={handleBuscar}
            disabled={loading}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition ${
              loading
                ? 'bg-orange-300 cursor-not-allowed text-white'
                : 'bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg'
            }`}
          >
            <Search size={18} />
            {loading ? 'Buscando...' : 'Buscar'}
          </button>

          <button
            onClick={handleLimpiar}
            disabled={loading}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition flex items-center gap-2"
          >
            <X size={18} />
            Limpiar
          </button>
        </div>
      </div>

      {/* Resultados */}
      <div>
        {/* Header de resultados */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">
            📋 Resultados {mascotas.length > 0 && `(${mascotas.length})`}
          </h2>
          
          {mascotas.length === 0 && !loading && (
            <p className="text-sm text-gray-500">
              Sin búsqueda activa - Mostrando últimas mascotas registradas
            </p>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-orange-500 mb-4"></div>
            <p className="text-gray-600">Buscando mascotas...</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && mascotas.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center border-2 border-dashed border-gray-300">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No se encontraron mascotas
            </h3>
            <p className="text-gray-500">
              Intenta con otros criterios de búsqueda o registra una nueva mascota
            </p>
          </div>
        )}

        {/* Grid de mascotas */}
        {!loading && mascotas.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {mascotas.map((mascota) => (
              <MascotaCard
                key={mascota.id}
                mascota={mascota}
                onVerDetalle={handleVerDetalle}
                onEditar={handleEditar}
                onAgendarHora={handleAgendarHora}
              />
            ))}
          </div>
        )}
      </div>

      {/* Info adicional */}
      {!loading && mascotas.length > 0 && (
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            💡 <strong>Tip:</strong> Si un tutor tiene múltiples mascotas, cada una aparecerá en una card separada con los datos del tutor incluidos.
          </p>
        </div>
      )}
    </div>
  );
}