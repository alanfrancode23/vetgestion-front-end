'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PawPrint, AlertCircle } from 'lucide-react';
import { useRegistrarMascota } from '@/hooks/use-registrar-mascota';
import BuscadorTutor from '@/components/buscadorTutor';
import type { Tutor } from '@/hooks/use-mascotas';
import {
  ESPECIES,
  RAZAS_CANINO,
  RAZAS_FELINO,
  RAZAS_OTRAS,
  SEXOS,
  ESTADOS_REPRODUCTIVOS,
  COLORES,
  RAZONES_TENENCIA,
  MODOS_OBTENCION,
  obtenerRazasPorEspecie,
} from '@/constants/mascota';

export default function RegistrarMascotaPage() {
  const router = useRouter();
  const { 
    loading, 
    verificandoMicrochip,
    verificarMicrochip, 
    buscarTutor, 
    registrarMascota 
  } = useRegistrarMascota();

  // PASO 1: Tipo de tenencia
  const [tieneDueno, setTieneDueno] = useState<boolean>(true);
  const [tutorSeleccionado, setTutorSeleccionado] = useState<Tutor | null>(null);

  // PASO 2: Microchip (PRIMERO)
  const [microchip, setMicrochip] = useState('');
  const [microchipVerificado, setMicrochipVerificado] = useState(false);

  // PASO 3: Datos obligatorios
  const [nombre, setNombre] = useState('');
  const [especie, setEspecie] = useState('');
  const [raza, setRaza] = useState('');
  const [sexo, setSexo] = useState('');
  const [estadoReproductivo, setEstadoReproductivo] = useState('');
  const [color, setColor] = useState('');

  // PASO 4: Datos opcionales
  const [edad, setEdad] = useState('');
  const [peso, setPeso] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');

  // PASO 5: Contexto obligatorio
  const [razonTenencia, setRazonTenencia] = useState('');
  const [modoObtencion, setModoObtencion] = useState('');

  // Razas dinámicas según especie
  const [razasDisponibles, setRazasDisponibles] = useState<string[]>([]);

  // Actualizar razas cuando cambia especie
  useEffect(() => {
    if (especie) {
      const razas = obtenerRazasPorEspecie(especie);
      setRazasDisponibles(razas);
      setRaza(''); // Reset raza
    }
  }, [especie]);

  // Handler: Verificar microchip
  const handleVerificarMicrochip = async () => {
    if (!microchip.trim()) {
      setMicrochipVerificado(true); // Opcional, puede estar vacío
      return;
    }

    const valido = await verificarMicrochip(microchip);
    setMicrochipVerificado(valido);
  };

  // Handler: Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Verificar microchip si no está verificado
    if (microchip.trim() && !microchipVerificado) {
      const valido = await verificarMicrochip(microchip);
      if (!valido) return;
    }

    const resultado = await registrarMascota({
      tieneDueno,
      tutorId: tutorSeleccionado?.id || null,
      tipo_tenencia: tieneDueno ? 'CON_DUENO' : 'SIN_DUENO',
      microchip: microchip.trim() || undefined,
      nombre,
      especie,
      raza,
      sexo,
      estado_reproductivo: estadoReproductivo,
      color: color || 'No especificado',
      razon_tenencia: razonTenencia,
      modo_obtencion: modoObtencion,
      edad: edad ? Number(edad) : undefined,
      peso: peso ? Number(peso) : undefined,
      fecha_nacimiento: fechaNacimiento || undefined,
    });

    if (resultado) {
      // Redirigir a búsqueda para ver la mascota registrada
      router.push('/secretaria/buscar');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <PawPrint className="text-orange-500" size={32} />
          Registrar Nueva Mascota
        </h1>
        <p className="text-gray-600 mt-2">
          Completa la información de la mascota para registrarla en el sistema
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* ==================== PASO 1: TIPO DE TENENCIA ==================== */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            🏠 Paso 1: Tipo de Tenencia
          </h2>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition hover:bg-gray-50
              {tieneDueno ? 'border-orange-500 bg-orange-50' : 'border-gray-300'}">
              <input
                type="radio"
                name="tenencia"
                checked={tieneDueno === true}
                onChange={() => {
                  setTieneDueno(true);
                  setTutorSeleccionado(null);
                }}
                className="w-4 h-4 text-orange-500"
              />
              <div>
                <p className="font-medium text-gray-900">Sí, tiene dueño</p>
                <p className="text-sm text-gray-600">Mascota con tutor asignado</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition hover:bg-gray-50
              {!tieneDueno ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}">
              <input
                type="radio"
                name="tenencia"
                checked={tieneDueno === false}
                onChange={() => {
                  setTieneDueno(false);
                  setTutorSeleccionado(null);
                }}
                className="w-4 h-4 text-blue-500"
              />
              <div>
                <p className="font-medium text-gray-900">No, sin dueño</p>
                <p className="text-sm text-gray-600">Rescate o mascota municipal</p>
              </div>
            </label>
          </div>
        </div>

        {/* ==================== PASO 2: BUSCAR TUTOR (si tiene dueño) ==================== */}
        {tieneDueno && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              👤 Paso 2: Buscar Tutor
            </h2>
            
            <BuscadorTutor
              onTutorSeleccionado={setTutorSeleccionado}
              onBuscar={buscarTutor}
              loading={loading}
            />

            {tieneDueno && !tutorSeleccionado && (
              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
                <AlertCircle size={18} className="text-yellow-600 mt-0.5" />
                <p className="text-sm text-yellow-800">
                  Debes buscar y seleccionar un tutor antes de continuar
                </p>
              </div>
            )}
          </div>
        )}

        {/* ==================== PASO 3: MICROCHIP (PRIMERO!) ==================== */}
        {(!tieneDueno || tutorSeleccionado) && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              🔢 Paso 3: Microchip (Opcional)
            </h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-800">
                ℹ️ El microchip es un chip físico implantado en la mascota que permite
                identificar al dueño si se pierde. Es opcional, pero si la mascota lo tiene,
                ingrésalo aquí para evitar registros duplicados.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={microchip}
                onChange={(e) => {
                  const valor = e.target.value.replace(/\D/g, ''); // Solo números
                  setMicrochip(valor);
                  setMicrochipVerificado(false);
                }}
                maxLength={15}
                placeholder="123456789012345 (15 dígitos)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={handleVerificarMicrochip}
                disabled={verificandoMicrochip || !microchip.trim()}
                className={`px-6 py-3 rounded-lg font-medium transition ${
                  verificandoMicrochip || !microchip.trim()
                    ? 'bg-gray-300 text-gray-500'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {verificandoMicrochip ? 'Verificando...' : 'Verificar'}
              </button>
            </div>

            {microchip && (
              <p className="text-xs text-gray-500 mt-2">
                {microchip.length}/15 dígitos
              </p>
            )}

            {microchipVerificado && microchip && (
              <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                ✅ Microchip disponible
              </div>
            )}
          </div>
        )}

        {/* ==================== PASO 4: DATOS DE LA MASCOTA ==================== */}
        {(!tieneDueno || tutorSeleccionado) && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              📝 Paso 4: Datos de la Mascota
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nombre */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  maxLength={25}
                  placeholder="Ej: Firulais"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {nombre.length}/25 caracteres
                </p>
              </div>

              {/* Especie */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Especie <span className="text-red-500">*</span>
                </label>
                <select
                  value={especie}
                  onChange={(e) => setEspecie(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Seleccionar...</option>
                  {ESPECIES.map((e) => (
                    <option key={e.value} value={e.value}>{e.label}</option>
                  ))}
                </select>
              </div>

              {/* Raza */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Raza <span className="text-red-500">*</span>
                </label>
                <select
                  value={raza}
                  onChange={(e) => setRaza(e.target.value)}
                  required
                  disabled={!especie}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100"
                >
                  <option value="">Seleccionar...</option>
                  {razasDisponibles.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
                {!especie && (
                  <p className="text-xs text-gray-500 mt-1">
                    Primero selecciona una especie
                  </p>
                )}
              </div>

              {/* Sexo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sexo <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-4">
                  {SEXOS.map((s) => (
                    <label key={s.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="sexo"
                        value={s.value}
                        checked={sexo === s.value}
                        onChange={(e) => setSexo(e.target.value)}
                        required
                        className="w-4 h-4 text-orange-500"
                      />
                      <span className="text-gray-700">{s.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Estado Reproductivo */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estado Reproductivo <span className="text-red-500">*</span>
                </label>
                <select
                  value={estadoReproductivo}
                  onChange={(e) => setEstadoReproductivo(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Seleccionar...</option>
                  {ESTADOS_REPRODUCTIVOS.map((er) => (
                    <option key={er.value} value={er.value}>{er.label}</option>
                  ))}
                </select>
              </div>

              {/* Color */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color
                </label>
                <input
                  type="text"
                  list="colores"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="Ej: Negro, Blanco, Café..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <datalist id="colores">
                  {COLORES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>
            </div>
          </div>
        )}

        {/* ==================== PASO 5: DATOS OPCIONALES ==================== */}
        {(!tieneDueno || tutorSeleccionado) && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              📊 Paso 5: Datos Opcionales
            </h2>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-yellow-800">
                💡 Estos datos son opcionales. El veterinario puede agregarlos en la primera atención.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Edad */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Edad (años)
                </label>
                <input
                  type="number"
                  value={edad}
                  onChange={(e) => setEdad(e.target.value)}
                  min="0"
                  max="30"
                  step="1"
                  placeholder="Ej: 4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              {/* Peso */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Peso (kg)
                </label>
                <input
                  type="number"
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)}
                  min="0"
                  max="200"
                  step="0.1"
                  placeholder="Ej: 15.5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              {/* Fecha Nacimiento */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha Nacimiento
                </label>
                <input
                  type="date"
                  value={fechaNacimiento}
                  onChange={(e) => setFechaNacimiento(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== PASO 6: CONTEXTO ==================== */}
        {(!tieneDueno || tutorSeleccionado) && (
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              🎯 Paso 6: Contexto
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Razón de Tenencia */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Razón de Tenencia <span className="text-red-500">*</span>
                </label>
                <select
                  value={razonTenencia}
                  onChange={(e) => setRazonTenencia(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Seleccionar...</option>
                  {RAZONES_TENENCIA.map((rt) => (
                    <option key={rt.value} value={rt.value}>{rt.label}</option>
                  ))}
                </select>
              </div>

              {/* Modo de Obtención */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modo de Obtención <span className="text-red-500">*</span>
                </label>
                <select
                  value={modoObtencion}
                  onChange={(e) => setModoObtencion(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Seleccionar...</option>
                  {MODOS_OBTENCION.map((mo) => (
                    <option key={mo.value} value={mo.value}>{mo.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ==================== BOTONES ==================== */}
        {(!tieneDueno || tutorSeleccionado) && (
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-3 rounded-lg font-medium transition flex items-center gap-2 ${
                loading
                  ? 'bg-orange-300 cursor-not-allowed text-white'
                  : 'bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg'
              }`}
            >
              <PawPrint size={18} />
              {loading ? 'Registrando...' : 'Registrar Mascota'}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}