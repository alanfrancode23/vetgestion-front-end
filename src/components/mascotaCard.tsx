'use client';
import { useState } from "react"; // 👈 Agregado
import { Calendar, Phone, Mail, MapPin, Hash, Clock } from "lucide-react"; // 👈 Clock agregado
import type { Mascota } from "@/hooks/use-mascotas";
import ModalAgregarEspera from "@/components/secretaria/modalAgregarEspera";

interface MascotaCardProps {
  mascota: Mascota;
  onVerDetalle?: (mascota: Mascota) => void;
  onEditar?: (mascota: Mascota) => void;
  onAgendarHora?: (mascota: Mascota) => void;
}

export default function MascotaCard({
  mascota,
  onVerDetalle,
  onEditar,
  onAgendarHora,
}: MascotaCardProps) {
  // 🆕 ESTADO PARA EL MODAL
  const [mostrarModalEspera, setMostrarModalEspera] = useState(false);

  const tienesTutor = mascota.tipo_tenencia === "CON_DUENO" && mascota.tutor;
  const fechaRegistro = new Date(mascota.creado_en).toLocaleDateString("es-CL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  // Emoji según especie
  const getEmojiEspecie = (especie: string) => {
    const especieLower = especie.toLowerCase();
    if (especieLower.includes("canino") || especieLower.includes("perro")) return "🐕";
    if (especieLower.includes("felino") || especieLower.includes("gato")) return "🐈";
    if (especieLower.includes("ave")) return "🦜";
    if (especieLower.includes("conejo")) return "🐰";
    return "🐾";
  };

  // Color del badge según tenencia
  const badgeTenencia = tienesTutor
    ? "bg-green-100 text-green-800 border border-green-200"
    : "bg-blue-100 text-blue-800 border border-blue-200";

  // 🆕 HANDLERS PARA EL MODAL
  const handleAbrirModalEspera = () => {
    setMostrarModalEspera(true);
  };

  const handleCerrarModalEspera = () => {
    setMostrarModalEspera(false);
  };

  const handleExitoAgregarEspera = () => {
    // Aquí puedes agregar lógica adicional si necesitas
    // Por ejemplo, recargar la lista, mostrar un mensaje, etc.
    console.log("Mascota agregada a sala de espera exitosamente");
  };

  return (
    <>
      {/* CARD DE MASCOTA */}
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
        {/* Header de la Card */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{getEmojiEspecie(mascota.especie)}</span>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                  {mascota.nombre}
                </h3>
                <p className="text-orange-100 text-sm">
                  ID: #{mascota.nro_mascota || mascota.id.slice(0, 8)}
                </p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeTenencia}`}>
              {tienesTutor ? "🔵 Con dueño" : "🟡 Sin dueño"}
            </span>
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="p-6 space-y-4">
          {/* Información de la Mascota */}
          <div className="grid grid-cols-2 gap-3 pb-4 border-b border-gray-200">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Especie</p>
              <p className="text-sm font-semibold text-gray-800">{mascota.especie}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Raza</p>
              <p className="text-sm font-semibold text-gray-800">{mascota.raza}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Sexo</p>
              <p className="text-sm font-semibold text-gray-800 capitalize">{mascota.sexo}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Edad</p>
              <p className="text-sm font-semibold text-gray-800">
                {mascota.edad ? `${mascota.edad} años` : "No especificada"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Peso</p>
              <p className="text-sm font-semibold text-gray-800">
                {mascota.peso ? `${mascota.peso} kg` : "No especificado"}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Color</p>
              <p className="text-sm font-semibold text-gray-800 capitalize">
                {mascota.color || "No especificado"}
              </p>
            </div>
          </div>

          {/* Microchip */}
          {mascota.microchip && (
            <div className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
              <Hash size={16} className="text-gray-600" />
              <div>
                <p className="text-xs text-gray-500">Microchip</p>
                <p className="text-sm font-mono font-semibold text-gray-800">{mascota.microchip}</p>
              </div>
            </div>
          )}

          {/* Información del Tutor */}
          {tienesTutor && mascota.tutor && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">👤</span>
                <h4 className="font-bold text-indigo-900">
                  {mascota.tutor.nombre} {mascota.tutor.apellidos}
                </h4>
              </div>

              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-indigo-700">
                  <Hash size={14} />
                  <span className="font-medium">{mascota.tutor.rut_dni_pasaporte}</span>
                </div>

                <div className="flex items-center gap-2 text-indigo-700">
                  <Phone size={14} />
                  <span>{mascota.tutor.telefono}</span>
                </div>

                <div className="flex items-center gap-2 text-indigo-700">
                  <Mail size={14} />
                  <span className="truncate">{mascota.tutor.correo}</span>
                </div>

                <div className="flex items-center gap-2 text-indigo-700">
                  <MapPin size={14} />
                  <span className="text-xs">
                    {mascota.tutor.comuna}, {mascota.tutor.region}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Sin Tutor */}
          {!tienesTutor && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <p className="text-sm text-blue-700 font-medium">🏠 Mascota sin tutor asignado</p>
            </div>
          )}

          {/* Fecha de Registro */}
          <div className="flex items-center gap-2 text-xs text-gray-500 pt-2 border-t border-gray-100">
            <Calendar size={14} />
            <span>Registrado el {fechaRegistro}</span>
          </div>
        </div>

        {/* Acciones */}
        <div className="bg-gray-50 px-6 py-4 flex gap-2 justify-end">
          {onVerDetalle && (
            <button
              onClick={() => onVerDetalle(mascota)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition"
            >
              Ver Ficha
            </button>
          )}

          {onEditar && (
            <button
              onClick={() => onEditar(mascota)}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              Editar
            </button>
          )}

          {/* 🆕 BOTÓN AGREGAR A SALA DE ESPERA */}
          <button
            onClick={handleAbrirModalEspera}
            className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition flex items-center gap-2"
          >
            <Clock size={16} />
            Agregar a Espera
          </button>

          {/* BOTÓN ANTIGUO DE AGENDAR (comentado por si lo quieres conservar) */}
          {/* {onAgendarHora && tienesTutor && (
            <button
              onClick={() => onAgendarHora(mascota)}
              className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition"
            >
              Agendar Hora
            </button>
          )} */}
        </div>
      </div>

      {/* 🆕 MODAL DE AGREGAR A SALA DE ESPERA */}
      <ModalAgregarEspera
        mascota={mascota}
        show={mostrarModalEspera}
        onClose={handleCerrarModalEspera}
        onSuccess={handleExitoAgregarEspera}
      />
    </>
  );
}