'use client';

import { useState } from "react";
import { Syringe, Pill, Zap, Plus, Check, Trash2 } from "lucide-react";
import SeccionFormulario from "../SeccionFormulario";
import toast from "react-hot-toast";

const PROCEDIMIENTOS_COMUNES = [
  {
    id: "antirrabica",
    nombre: "Vacuna Antirrábica",
    icon: Syringe,
    color: "bg-red-100 text-red-700 border-red-300",
    tipo: "vacuna",
  },
  {
    id: "sextuple",
    nombre: "Vacuna Séxtuple",
    icon: Syringe,
    color: "bg-blue-100 text-blue-700 border-blue-300",
    tipo: "vacuna",
  },
  {
    id: "quintuple",
    nombre: "Vacuna Quíntuple",
    icon: Syringe,
    color: "bg-purple-100 text-purple-700 border-purple-300",
    tipo: "vacuna",
  },
  {
    id: "triple_felina",
    nombre: "Vacuna Triple Felina",
    icon: Syringe,
    color: "bg-pink-100 text-pink-700 border-pink-300",
    tipo: "vacuna",
  },
  {
    id: "desparasitacion_interna",
    nombre: "Desparasitación Interna",
    icon: Pill,
    color: "bg-green-100 text-green-700 border-green-300",
    tipo: "desparasitacion",
  },
  {
    id: "desparasitacion_externa",
    nombre: "Desparasitación Externa",
    icon: Pill,
    color: "bg-yellow-100 text-yellow-700 border-yellow-300",
    tipo: "desparasitacion",
  },
  {
    id: "microchip",
    nombre: "Implantación Microchip",
    icon: Zap,
    color: "bg-indigo-100 text-indigo-700 border-indigo-300",
    tipo: "identificacion",
  },
];

interface ProcedimientosSectionProps {
  formData: any;
  onChange: (field: string, value: any) => void;
}

export default function ProcedimientosSection({ formData, onChange }: ProcedimientosSectionProps) {
  const [procedimientosAplicados, setProcedimientosAplicados] = useState<string[]>([]);
  const [showCustom, setShowCustom] = useState(false);
  const [customProcedimiento, setCustomProcedimiento] = useState({
    nombre: "",
    descripcion: "",
    lote: "",
    precio: "",
  });

  const toggleProcedimiento = (id: string) => {
    let nuevosProcs: string[];
    if (procedimientosAplicados.includes(id)) {
      nuevosProcs = procedimientosAplicados.filter((p) => p !== id);
      toast.success("Procedimiento removido");
    } else {
      nuevosProcs = [...procedimientosAplicados, id];
      const proc = PROCEDIMIENTOS_COMUNES.find((p) => p.id === id);
      toast.success(`✅ ${proc?.nombre} agregado`);
    }
    setProcedimientosAplicados(nuevosProcs);

    // Actualizar el campo de texto para el backend
    actualizarCamposProcedimientos(nuevosProcs);
  };

  const actualizarCamposProcedimientos = (procs: string[]) => {
    const vacunas = procs
      .filter((id) => {
        const proc = PROCEDIMIENTOS_COMUNES.find((p) => p.id === id);
        return proc?.tipo === "vacuna";
      })
      .map((id) => PROCEDIMIENTOS_COMUNES.find((p) => p.id === id)?.nombre)
      .join("\n• ");

    const desparasitaciones = procs
      .filter((id) => {
        const proc = PROCEDIMIENTOS_COMUNES.find((p) => p.id === id);
        return proc?.tipo === "desparasitacion";
      })
      .map((id) => PROCEDIMIENTOS_COMUNES.find((p) => p.id === id)?.nombre)
      .join("\n• ");

    const otros = procs
      .filter((id) => {
        const proc = PROCEDIMIENTOS_COMUNES.find((p) => p.id === id);
        return proc?.tipo !== "vacuna" && proc?.tipo !== "desparasitacion";
      })
      .map((id) => PROCEDIMIENTOS_COMUNES.find((p) => p.id === id)?.nombre)
      .join("\n• ");

    // Actualizar campos del formulario
    if (vacunas) {
      onChange("vacunasAplicadas", vacunas ? `• ${vacunas}` : "");
    }
    if (desparasitaciones) {
      onChange("desparasitacion", desparasitaciones ? `• ${desparasitaciones}` : "");
    }
    if (otros) {
      const procedimientosActuales = formData.procedimientosRealizados || "";
      onChange(
        "procedimientosRealizados",
        procedimientosActuales + (procedimientosActuales ? "\n" : "") + `• ${otros}`,
      );
    }
  };

  const agregarProcedimientoCustom = () => {
    if (!customProcedimiento.nombre) {
      toast.error("Ingresa el nombre del procedimiento");
      return;
    }

    // Agregar al campo de procedimientos realizados
    const texto = `• ${customProcedimiento.nombre}${customProcedimiento.lote ? ` - Lote: ${customProcedimiento.lote}` : ""}${customProcedimiento.descripcion ? ` - ${customProcedimiento.descripcion}` : ""}`;

    const procedimientosActuales = formData.procedimientosRealizados || "";
    onChange(
      "procedimientosRealizados",
      procedimientosActuales + (procedimientosActuales ? "\n" : "") + texto,
    );

    toast.success(`✅ ${customProcedimiento.nombre} agregado`);

    setCustomProcedimiento({ nombre: "", descripcion: "", lote: "", precio: "" });
    setShowCustom(false);
  };

  return (
    <SeccionFormulario id="procedimientos" titulo="Procedimientos Aplicados" icono="🔬">
      <p className="text-gray-600 mb-6 text-sm">
        Selecciona los procedimientos realizados durante esta atención médica
      </p>

      {/* Grid de procedimientos comunes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {PROCEDIMIENTOS_COMUNES.map((proc) => {
          const Icon = proc.icon;
          const isSelected = procedimientosAplicados.includes(proc.id);

          return (
            <button
              key={proc.id}
              type="button"
              onClick={() => toggleProcedimiento(proc.id)}
              className={`
                relative p-4 rounded-xl border-2 transition-all
                ${
                  isSelected
                    ? `${proc.color} border-current shadow-lg scale-105`
                    : "bg-gray-50 border-gray-200 hover:border-gray-300 hover:shadow-md"
                }
              `}
            >
              {/* Check badge */}
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <Check size={20} className="text-white" />
                </div>
              )}

              <div className="flex items-center gap-3">
                <div
                  className={`
                  w-12 h-12 rounded-full flex items-center justify-center
                  ${isSelected ? "bg-white/50" : "bg-gray-200"}
                `}
                >
                  <Icon size={24} />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-bold text-sm">{proc.nombre}</p>
                  <p className="text-xs opacity-75 capitalize">{proc.tipo}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Botón para agregar procedimiento personalizado */}
      <button
        type="button"
        onClick={() => setShowCustom(!showCustom)}
        className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition text-gray-600 hover:text-blue-600 font-semibold flex items-center justify-center gap-2"
      >
        <Plus size={20} />
        Agregar Otro Procedimiento Personalizado
      </button>

      {/* Formulario para procedimiento custom */}
      {showCustom && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4">Procedimiento Personalizado</h3>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Nombre del Procedimiento *
              </label>
              <input
                type="text"
                value={customProcedimiento.nombre}
                onChange={(e) =>
                  setCustomProcedimiento({ ...customProcedimiento, nombre: e.target.value })
                }
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ej: Limpieza dental"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Descripción</label>
              <textarea
                value={customProcedimiento.descripcion}
                onChange={(e) =>
                  setCustomProcedimiento({
                    ...customProcedimiento,
                    descripcion: e.target.value,
                  })
                }
                rows={2}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Detalles del procedimiento..."
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Lote (si aplica)
                </label>
                <input
                  type="text"
                  value={customProcedimiento.lote}
                  onChange={(e) =>
                    setCustomProcedimiento({ ...customProcedimiento, lote: e.target.value })
                  }
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="Lote..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Precio (opcional)
                </label>
                <input
                  type="number"
                  value={customProcedimiento.precio}
                  onChange={(e) =>
                    setCustomProcedimiento({
                      ...customProcedimiento,
                      precio: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="15000"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={agregarProcedimientoCustom}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Agregar
              </button>
              <button
                type="button"
                onClick={() => setShowCustom(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resumen de procedimientos seleccionados */}
      {procedimientosAplicados.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
          <p className="font-bold text-green-900 mb-2 flex items-center gap-2">
            <Check size={20} className="text-green-600" />
            Procedimientos Seleccionados ({procedimientosAplicados.length}):
          </p>
          <ul className="space-y-1">
            {procedimientosAplicados.map((id) => {
              const proc = PROCEDIMIENTOS_COMUNES.find((p) => p.id === id);
              return (
                <li key={id} className="text-sm text-green-700 flex items-center gap-2">
                  <Check size={14} />
                  {proc?.nombre}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3 mt-6">
        <Syringe className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
        <div className="text-sm text-blue-800">
          <p className="font-medium mb-1">💉 Registro de Procedimientos:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Los procedimientos quedarán registrados en el historial clínico</li>
            <li>Las vacunas y desparasitaciones se agrupan automáticamente</li>
            <li>Puedes agregar procedimientos personalizados según necesites</li>
          </ul>
        </div>
      </div>
    </SeccionFormulario>
  );
}