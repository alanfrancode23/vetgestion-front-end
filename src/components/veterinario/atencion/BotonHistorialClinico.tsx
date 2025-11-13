'use client';

import { useState } from 'react';
import { 
  FileText, 
  X, 
  Calendar, 
  Activity, 
  ChevronDown, 
  ChevronUp,
  Stethoscope,
  Pill,
  Syringe,
  AlertCircle,
  Heart,
  Thermometer,
  Wind,
  Scale,
  Droplet
} from 'lucide-react';
import apiClient from '@/lib/api/config';

interface ModalHistorialProps {
  mascotaId: string;
  nombreMascota: string;
}

interface AtencionDetalle {
  id: string;
  fechaAtencion: string;
  estado: string;
  gravedad?: string;
  
  // Anamnesis
  motivoConsulta: string;
  historiaEnfermedadActual?: string;
  antecedentesRelevantes?: string;
  
  // Examen Físico
  pesoKg: number;
  temperaturaCelsius?: number;
  frecuenciaCardiacaLpm?: number;
  frecuenciaRespiratoriaRpm?: number;
  condicionCorporal?: number;
  hidratacionPorcentaje?: number;
  mucosas?: string;
  linfonodos?: string;
  auscultacionCardiopulmonar?: string;
  palpacionAbdominal?: string;
  examenFisicoObservaciones?: string;
  
  // Diagnóstico
  diagnostico?: string;
  codigoCie10?: string;
  
  // Tratamiento
  planTerapeutico?: string;
  medicamentosRecetados?: string;
  indicacionesTratamiento?: string;
  
  // Procedimientos
  procedimientosRealizados?: string;
  vacunasAplicadas?: string;
  desparasitacion?: string;
  
  // Relaciones
  veterinario?: {
    correo: string;
    nombre?: string;
  };
}

export default function BotonHistorialClinico({ 
  mascotaId, 
  nombreMascota 
}: ModalHistorialProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [atenciones, setAtenciones] = useState<AtencionDetalle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});

  const abrirHistorial = async () => {
    setIsOpen(true);
    setLoading(true);
    setError(null);
    
    try {
      const res = await apiClient.get(`/atenciones/mascota/${mascotaId}`);
      setAtenciones(res.data || []);
    } catch (err: any) {
      console.error('Error al cargar historial:', err);
      setError('No se pudo cargar el historial. Intenta nuevamente.');
      setAtenciones([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (atencionId: string, section: string) => {
    const key = `${atencionId}-${section}`;
    setExpandedSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const isSectionExpanded = (atencionId: string, section: string) => {
    return expandedSections[`${atencionId}-${section}`] || false;
  };

  const formatFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-CL', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Componente reutilizable para secciones colapsables
  const SeccionColapsable = ({ 
    atencionId, 
    sectionKey, 
    titulo, 
    icon: Icon, 
    children,
    colorClass = "bg-blue-50 border-blue-200 text-blue-900"
  }: {
    atencionId: string;
    sectionKey: string;
    titulo: string;
    icon: any;
    children: React.ReactNode;
    colorClass?: string;
  }) => {
    const expanded = isSectionExpanded(atencionId, sectionKey);
    
    
    return (
      <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection(atencionId, sectionKey)}
          className={`w-full flex items-center justify-between px-4 py-3 ${colorClass} hover:opacity-80 transition`}
        >
          <div className="flex items-center gap-2">
            <Icon size={18} />
            <span className="font-bold text-sm">{titulo}</span>
          </div>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {expanded && (
          <div className="p-4 bg-white">
            {children}
          </div>
        )}
      </div>
    );
  };

  // Renderizar atención individual
  const renderAtencion = (atencion: AtencionDetalle, index: number) => {
    // Verificar qué secciones tienen contenido
    const tieneAnamnesis = atencion.historiaEnfermedadActual || atencion.antecedentesRelevantes;
    
    const tieneExamenFisico = 
      atencion.temperaturaCelsius ||
      atencion.frecuenciaCardiacaLpm ||
      atencion.frecuenciaRespiratoriaRpm ||
      atencion.condicionCorporal ||
      atencion.hidratacionPorcentaje ||
      atencion.mucosas ||
      atencion.linfonodos ||
      atencion.auscultacionCardiopulmonar ||
      atencion.palpacionAbdominal ||
      atencion.examenFisicoObservaciones;
    
    const tieneTratamiento = 
      atencion.planTerapeutico ||
      atencion.medicamentosRecetados ||
      atencion.indicacionesTratamiento;
    
    const tieneProcedimientos = 
      atencion.procedimientosRealizados ||
      atencion.vacunasAplicadas ||
      atencion.desparasitacion;

    return (
      <div
        key={atencion.id}
        className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition bg-white"
      >
        {/* Header de Atención */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-200">
          <div className="flex items-center gap-3">
            <Calendar size={22} className="text-blue-600" />
            <div>
              <span className="font-bold text-xl text-gray-900 block">
                {formatFecha(atencion.fechaAtencion)}
              </span>
              {index === 0 && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold inline-block mt-1">
                  ÚLTIMA ATENCIÓN
                </span>
              )}
            </div>
          </div>
          
          {/* Badge de Gravedad */}
          {atencion.gravedad && (
            <span
              className={`px-4 py-2 rounded-full text-sm font-bold ${
                atencion.gravedad === 'leve'
                  ? 'bg-green-100 text-green-700'
                  : atencion.gravedad === 'moderado'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {atencion.gravedad?.toUpperCase()}
            </span>
          )}
        </div>

        {/* Motivo de Consulta - SIEMPRE VISIBLE */}
        <div className="mb-4">
          <p className="font-bold text-gray-700 mb-2 flex items-center gap-2">
            <AlertCircle size={18} className="text-orange-600" />
            Motivo de Consulta
          </p>
          <p className="text-gray-900 bg-orange-50 p-4 rounded-lg border-2 border-orange-200 font-medium">
            {atencion.motivoConsulta}
          </p>
        </div>

        {/* Peso - SIEMPRE VISIBLE */}
        <div className="mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="font-bold text-gray-700 mb-1 flex items-center gap-2">
            <Scale size={18} className="text-gray-600" />
            Peso Registrado
          </p>
          <p className="text-gray-900 text-2xl font-bold">
            {atencion.pesoKg} kg
          </p>
        </div>

        {/* SECCIONES COLAPSABLES */}
        <div className="space-y-3">
          
          {/* Anamnesis Detallada */}
          {tieneAnamnesis && (
            <SeccionColapsable
              atencionId={atencion.id}
              sectionKey="anamnesis"
              titulo="📋 Anamnesis Detallada"
              icon={FileText}
              colorClass="bg-blue-50 border-blue-200 text-blue-900"
            >
              <div className="space-y-4">
                {atencion.historiaEnfermedadActual && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm">
                      Historia de la Enfermedad Actual:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded border border-gray-200 whitespace-pre-wrap text-sm">
                      {atencion.historiaEnfermedadActual}
                    </p>
                  </div>
                )}
                
                {atencion.antecedentesRelevantes && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm">
                      Antecedentes Relevantes:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded border border-gray-200 whitespace-pre-wrap text-sm">
                      {atencion.antecedentesRelevantes}
                    </p>
                  </div>
                )}
              </div>
            </SeccionColapsable>
          )}

          {/* Examen Físico */}
          {tieneExamenFisico && (
            <SeccionColapsable
              atencionId={atencion.id}
              sectionKey="examen"
              titulo="🩺 Examen Físico Completo"
              icon={Stethoscope}
              colorClass="bg-green-50 border-green-200 text-green-900"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Signos Vitales */}
                {atencion.temperaturaCelsius && (
                  <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                    <p className="font-bold text-gray-700 mb-1 flex items-center gap-2 text-sm">
                      <Thermometer size={16} className="text-red-600" />
                      Temperatura
                    </p>
                    <p className="text-gray-900 text-lg font-semibold">
                      {atencion.temperaturaCelsius} °C
                    </p>
                  </div>
                )}

                {atencion.frecuenciaCardiacaLpm && (
                  <div className="bg-pink-50 p-3 rounded-lg border border-pink-200">
                    <p className="font-bold text-gray-700 mb-1 flex items-center gap-2 text-sm">
                      <Heart size={16} className="text-pink-600" />
                      Frecuencia Cardíaca
                    </p>
                    <p className="text-gray-900 text-lg font-semibold">
                      {atencion.frecuenciaCardiacaLpm} lpm
                    </p>
                  </div>
                )}

                {atencion.frecuenciaRespiratoriaRpm && (
                  <div className="bg-cyan-50 p-3 rounded-lg border border-cyan-200">
                    <p className="font-bold text-gray-700 mb-1 flex items-center gap-2 text-sm">
                      <Wind size={16} className="text-cyan-600" />
                      Frecuencia Respiratoria
                    </p>
                    <p className="text-gray-900 text-lg font-semibold">
                      {atencion.frecuenciaRespiratoriaRpm} rpm
                    </p>
                  </div>
                )}

                {atencion.condicionCorporal && (
                  <div className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                    <p className="font-bold text-gray-700 mb-1 text-sm">
                      Condición Corporal
                    </p>
                    <p className="text-gray-900 text-lg font-semibold">
                      {atencion.condicionCorporal}/5
                    </p>
                  </div>
                )}

                {atencion.hidratacionPorcentaje && (
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <p className="font-bold text-gray-700 mb-1 flex items-center gap-2 text-sm">
                      <Droplet size={16} className="text-blue-600" />
                      Hidratación
                    </p>
                    <p className="text-gray-900 text-lg font-semibold">
                      {atencion.hidratacionPorcentaje}%
                    </p>
                  </div>
                )}
              </div>

              {/* Hallazgos del Examen */}
              <div className="space-y-3 mt-4">
                {atencion.mucosas && (
                  <div>
                    <p className="font-bold text-gray-700 mb-1 text-sm">Mucosas:</p>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded text-sm">
                      {atencion.mucosas}
                    </p>
                  </div>
                )}

                {atencion.linfonodos && (
                  <div>
                    <p className="font-bold text-gray-700 mb-1 text-sm">Linfonodos:</p>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded text-sm">
                      {atencion.linfonodos}
                    </p>
                  </div>
                )}

                {atencion.auscultacionCardiopulmonar && (
                  <div>
                    <p className="font-bold text-gray-700 mb-1 text-sm">
                      Auscultación Cardiopulmonar:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded text-sm whitespace-pre-wrap">
                      {atencion.auscultacionCardiopulmonar}
                    </p>
                  </div>
                )}

                {atencion.palpacionAbdominal && (
                  <div>
                    <p className="font-bold text-gray-700 mb-1 text-sm">
                      Palpación Abdominal:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded text-sm whitespace-pre-wrap">
                      {atencion.palpacionAbdominal}
                    </p>
                  </div>
                )}

                {atencion.examenFisicoObservaciones && (
                  <div>
                    <p className="font-bold text-gray-700 mb-1 text-sm">
                      Observaciones Adicionales:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded text-sm whitespace-pre-wrap">
                      {atencion.examenFisicoObservaciones}
                    </p>
                  </div>
                )}
              </div>
            </SeccionColapsable>
          )}

          {/* Diagnóstico */}
          {atencion.diagnostico && (
            <SeccionColapsable
              atencionId={atencion.id}
              sectionKey="diagnostico"
              titulo="🔍 Diagnóstico"
              icon={AlertCircle}
              colorClass="bg-indigo-50 border-indigo-200 text-indigo-900"
            >
              <div className="space-y-3">
                <div>
                  <p className="font-bold text-gray-700 mb-2 text-sm">
                    Diagnóstico Principal:
                  </p>
                  <p className="text-gray-900 bg-indigo-50 p-4 rounded-lg border-2 border-indigo-200 font-medium text-base">
                    {atencion.diagnostico}
                  </p>
                </div>

                {atencion.codigoCie10 && (
                  <div>
                    <p className="font-bold text-gray-700 mb-1 text-sm">
                      Código CIE-10:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded font-mono text-sm">
                      {atencion.codigoCie10}
                    </p>
                  </div>
                )}
              </div>
            </SeccionColapsable>
          )}

          {/* Tratamiento */}
          {tieneTratamiento && (
            <SeccionColapsable
              atencionId={atencion.id}
              sectionKey="tratamiento"
              titulo="💊 Tratamiento Prescrito"
              icon={Pill}
              colorClass="bg-purple-50 border-purple-200 text-purple-900"
            >
              <div className="space-y-4">
                {atencion.planTerapeutico && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm">
                      Plan Terapéutico:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded border border-gray-200 whitespace-pre-wrap text-sm">
                      {atencion.planTerapeutico}
                    </p>
                  </div>
                )}

                {atencion.medicamentosRecetados && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm">
                      Medicamentos Recetados:
                    </p>
                    <pre className="text-gray-900 whitespace-pre-wrap bg-purple-50 p-4 rounded-lg border-2 border-purple-200 font-sans text-sm">
                      {atencion.medicamentosRecetados}
                    </pre>
                  </div>
                )}

                {atencion.indicacionesTratamiento && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm">
                      Indicaciones Especiales:
                    </p>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded border border-gray-200 whitespace-pre-wrap text-sm">
                      {atencion.indicacionesTratamiento}
                    </p>
                  </div>
                )}
              </div>
            </SeccionColapsable>
          )}

          {/* Procedimientos */}
          {tieneProcedimientos && (
            <SeccionColapsable
              atencionId={atencion.id}
              sectionKey="procedimientos"
              titulo="🔬 Procedimientos y Vacunas"
              icon={Syringe}
              colorClass="bg-emerald-50 border-emerald-200 text-emerald-900"
            >
              <div className="space-y-4">
                {atencion.procedimientosRealizados && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm">
                      Procedimientos Realizados:
                    </p>
                    <pre className="text-gray-900 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg border border-gray-200 font-sans text-sm">
                      {atencion.procedimientosRealizados}
                    </pre>
                  </div>
                )}

                {atencion.vacunasAplicadas && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm flex items-center gap-2">
                      <Syringe size={16} className="text-green-600" />
                      Vacunas Aplicadas:
                    </p>
                    <pre className="text-gray-900 whitespace-pre-wrap bg-green-50 p-4 rounded-lg border-2 border-green-200 font-sans text-sm">
                      {atencion.vacunasAplicadas}
                    </pre>
                  </div>
                )}

                {atencion.desparasitacion && (
                  <div>
                    <p className="font-bold text-gray-700 mb-2 text-sm flex items-center gap-2">
                      <Pill size={16} className="text-blue-600" />
                      Desparasitación:
                    </p>
                    <pre className="text-gray-900 whitespace-pre-wrap bg-blue-50 p-4 rounded-lg border-2 border-blue-200 font-sans text-sm">
                      {atencion.desparasitacion}
                    </pre>
                  </div>
                )}
              </div>
            </SeccionColapsable>
          )}
        </div>

        {/* Footer con Veterinario */}
        <div className="mt-6 pt-4 border-t-2 border-gray-200 flex items-center justify-between text-sm">
          <span className="text-gray-600">
            Atendido por: <strong className="text-gray-900">
              Dr(a). {atencion.veterinario?.correo?.split('@')[0] || 'Desconocido'}
            </strong>
          </span>
          <span className="text-gray-600">
            Estado: <strong className={`${
              atencion.estado === 'finalizada' ? 'text-green-600' : 'text-orange-600'
            }`}>
              {atencion.estado?.toUpperCase()}
            </strong>
          </span>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* BOTÓN FLOTANTE */}
      <button
        onClick={abrirHistorial}
        className="fixed bottom-8 right-8 bg-blue-600 text-white rounded-full p-4 shadow-2xl hover:bg-blue-700 transition-all hover:scale-110 z-40 group"
        title="Ver Historial Clínico Completo"
      >
        <FileText size={28} />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
      </button>

      {/* MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden flex flex-col">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 text-white p-6 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <FileText size={32} />
                  Historial Clínico Completo
                </h2>
                <p className="text-blue-100 mt-2 text-lg">
                  Paciente: <strong className="text-white">{nombreMascota}</strong>
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition hover:rotate-90 duration-300"
              >
                <X size={28} />
              </button>
            </div>

            {/* Contenido */}
            <div className="p-6 overflow-y-auto flex-1 bg-gray-50">
              {loading ? (
                <div className="text-center py-16">
                  <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 text-lg">Cargando historial médico completo...</p>
                </div>
              ) : error ? (
                <div className="text-center py-16">
                  <Activity size={72} className="mx-auto text-red-300 mb-4" />
                  <p className="text-red-600 text-xl font-semibold mb-4">{error}</p>
                  <button
                    onClick={abrirHistorial}
                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold shadow-lg"
                  >
                    Reintentar
                  </button>
                </div>
              ) : atenciones.length === 0 ? (
                <div className="text-center py-16">
                  <Activity size={80} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-700 text-xl font-bold mb-2">
                    No hay atenciones previas registradas
                  </p>
                  <p className="text-gray-500 text-base">
                    Esta será la primera atención médica de <strong>{nombreMascota}</strong>
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Resumen del Historial */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-blue-700 font-semibold mb-1">
                          📊 Resumen del Historial Médico
                        </p>
                        <p className="text-blue-900 text-lg font-bold">
                          Total de atenciones: {atenciones.length}
                        </p>
                      </div>
                      <div className="text-blue-600">
                        <FileText size={40} />
                      </div>
                    </div>
                  </div>

                  {/* Lista de Atenciones */}
                  {atenciones.map((atencion, index) => renderAtencion(atencion, index))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t-2 border-gray-200 p-5 bg-white flex justify-between items-center">
              <p className="text-sm text-gray-600">
                📚 Historial completo de <strong className="text-gray-900">{nombreMascota}</strong>
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-semibold shadow-lg hover:shadow-xl"
              >
                Cerrar Historial
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}