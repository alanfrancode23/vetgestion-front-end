'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Save, CheckCircle, Clock } from 'lucide-react';
import { useAtenciones } from '@/hooks/use-atenciones';
import SeccionFormulario from '@/components/veterinario/atencion/SeccionFormulario';
import SidebarNavegacion from '@/components/veterinario/atencion/SidebarNavegacion';
import InfoPacienteCard from '@/components/veterinario/atencion/InfoPacienteCard';
import AnamnesisSection from '@/components/veterinario/atencion/secciones/AnamnesisSection';
import ExamenFisicoSection from '@/components/veterinario/atencion/secciones/ExamenFisicoSection';
import DiagnosticoSection from '@/components/veterinario/atencion/secciones/DiagnosticoSection';
import TratamientoSection from '@/components/veterinario/atencion/secciones/TratamientoSection';
import ProcedimientosSection from '@/components/veterinario/atencion/secciones/ProcedimientosSection';
import SeguimientoSection from '@/components/veterinario/atencion/secciones/SeguimientoSection';
import ObservacionesSection from '@/components/veterinario/atencion/secciones/ObservacionesSection';
import toast from 'react-hot-toast';

// Navegación
const NAV_ITEMS = [
  { id: 'anamnesis', label: 'Anamnesis', icono: '📋' },
  { id: 'examen-fisico', label: 'Examen Físico', icono: '🩺' },
  { id: 'diagnostico', label: 'Diagnóstico', icono: '🔍' },
  { id: 'tratamiento', label: 'Tratamiento', icono: '💊' },
  { id: 'procedimientos', label: 'Procedimientos', icono: '🔬' },
  { id: 'seguimiento', label: 'Seguimiento', icono: '📅' },
  { id: 'observaciones', label: 'Observaciones', icono: '📝' },
];

function FormularioAtencionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    loading,
    atencionActual,
    crear,
    actualizar,
    obtenerPorId,
    setHasUnsavedChanges,
    iniciarAutosave,
    detenerAutosave,
  } = useAtenciones();

  // Params de URL
  const salaEsperaId = searchParams.get('salaEsperaId');
  const mascotaId = searchParams.get('mascotaId');
  const atencionId = searchParams.get('atencionId');

  // Estado del formulario
  const [formData, setFormData] = useState<any>({
    // Anamnesis
    motivoConsulta: '',
    historiaEnfermedadActual: '',
    antecedentesRelevantes: '',

    // Examen Físico
    pesoKg: '',
    temperaturaCelsius: '',
    frecuenciaCardiacaLpm: '',
    frecuenciaRespiratoriaRpm: '',
    condicionCorporal: '',
    hidratacionPorcentaje: '',
    mucosas: '',
    linfonodos: '',
    auscultacionCardiopulmonar: '',
    palpacionAbdominal: '',
    examenFisicoObservaciones: '',

    // Diagnóstico
    diagnostico: '',
    gravedad: 'leve',
    codigoCie10: '',

    // Tratamiento
    planTerapeutico: '',
    medicamentosRecetados: '',
    indicacionesTratamiento: '',

    // Procedimientos
    procedimientosRealizados: '',
    vacunasAplicadas: '',
    desparasitacion: '',

    // Seguimiento
    proximoControl: '',
    recomendacionesTutor: '',
    senalesAlarma: '',

    // Observaciones
    observacionesGenerales: '',
  });

  const [guardando, setGuardando] = useState(false);

  // Cargar atención existente (si es edición/borrador)
  useEffect(() => {
    if (atencionId) {
      obtenerPorId(atencionId);
    }
  }, [atencionId, obtenerPorId]);

  // Cargar datos de atención existente en el formulario
  useEffect(() => {
    if (atencionActual) {
      setFormData({
        motivoConsulta: atencionActual.motivoConsulta || '',
        historiaEnfermedadActual: atencionActual.historiaEnfermedadActual || '',
        antecedentesRelevantes: atencionActual.antecedentesRelevantes || '',
        pesoKg: atencionActual.pesoKg?.toString() || '',
        temperaturaCelsius: atencionActual.temperaturaCelsius?.toString() || '',
        frecuenciaCardiacaLpm: atencionActual.frecuenciaCardiacaLpm?.toString() || '',
        frecuenciaRespiratoriaRpm: atencionActual.frecuenciaRespiratoriaRpm?.toString() || '',
        condicionCorporal: atencionActual.condicionCorporal?.toString() || '',
        hidratacionPorcentaje: atencionActual.hidratacionPorcentaje?.toString() || '',
        mucosas: atencionActual.mucosas || '',
        linfonodos: atencionActual.linfonodos || '',
        auscultacionCardiopulmonar: atencionActual.auscultacionCardiopulmonar || '',
        palpacionAbdominal: atencionActual.palpacionAbdominal || '',
        examenFisicoObservaciones: atencionActual.examenFisicoObservaciones || '',
        diagnostico: atencionActual.diagnostico || '',
        gravedad: atencionActual.gravedad || 'leve',
        codigoCie10: atencionActual.codigoCie10 || '',
        planTerapeutico: atencionActual.planTerapeutico || '',
        medicamentosRecetados: atencionActual.medicamentosRecetados || '',
        indicacionesTratamiento: atencionActual.indicacionesTratamiento || '',
        procedimientosRealizados: atencionActual.procedimientosRealizados || '',
        vacunasAplicadas: atencionActual.vacunasAplicadas || '',
        desparasitacion: atencionActual.desparasitacion || '',
        proximoControl: atencionActual.proximoControl || '',
        recomendacionesTutor: atencionActual.recomendacionesTutor || '',
        senalesAlarma: atencionActual.senalesAlarma || '',
        observacionesGenerales: atencionActual.observacionesGenerales || '',
      });
    }
  }, [atencionActual]);

  // Marcar cambios no guardados
  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  // Validar campos obligatorios
  const validarFormulario = (esFinalizado = false) => {
    const errores: string[] = [];

    if (!formData.motivoConsulta || formData.motivoConsulta.length < 5) {
      errores.push('El motivo de consulta es obligatorio (mínimo 5 caracteres)');
    }

    if (!formData.pesoKg || isNaN(Number(formData.pesoKg))) {
      errores.push('El peso es obligatorio');
    }

    if (esFinalizado && (!formData.diagnostico || formData.diagnostico.length < 5)) {
      errores.push('El diagnóstico es obligatorio para finalizar (mínimo 5 caracteres)');
    }

    return errores;
  };

  // Guardar borrador
  const handleGuardarBorrador = async () => {
    const errores = validarFormulario(false);
    if (errores.length > 0) {
      toast.error(errores[0]);
      return;
    }

    setGuardando(true);

    try {
      // TODO: Obtener veterinarioId del usuario logueado
      // Por ahora usamos un placeholder
      const veterinarioId = 'REEMPLAZAR_CON_ID_VETERINARIO';

      const dto = {
        mascotaId: mascotaId!,
        veterinarioId,
        salaEsperaId: salaEsperaId || undefined,
        estado: 'borrador' as const,
        ...prepararDatos(),
      };

      if (atencionActual) {
        // Actualizar borrador existente
        await actualizar(atencionActual.id, { ...prepararDatos(), estado: 'borrador' });
      } else {
        // Crear nuevo borrador
        const nuevaAtencion = await crear(dto);
        if (nuevaAtencion) {
          // Actualizar URL con el ID
          router.replace(`/veterinario/atencion/nueva?atencionId=${nuevaAtencion.id}&mascotaId=${mascotaId}`);
        }
      }
    } finally {
      setGuardando(false);
    }
  };

  // Guardar y finalizar
  const handleGuardarYFinalizar = async () => {
    const errores = validarFormulario(true);
    if (errores.length > 0) {
      toast.error(errores.join('\n'));
      return;
    }

    const confirmar = window.confirm(
      '¿Finalizar atención?\n\nEsto marcará la atención como completada y no podrás editarla después.'
    );

    if (!confirmar) return;

    setGuardando(true);

    try {
      const veterinarioId = 'REEMPLAZAR_CON_ID_VETERINARIO';

      const dto = {
        mascotaId: mascotaId!,
        veterinarioId,
        salaEsperaId: salaEsperaId || undefined,
        estado: 'finalizada' as const,
        ...prepararDatos(),
      };

      if (atencionActual) {
        await actualizar(atencionActual.id, { ...prepararDatos(), estado: 'finalizada' });
      } else {
        await crear(dto);
      }

      // Volver a sala de espera
      router.push('/veterinario/sala-espera');
    } finally {
      setGuardando(false);
    }
  };

  // Preparar datos para enviar
  const prepararDatos = () => {
    const datos: any = { ...formData };

    // Convertir strings a números donde corresponda
    if (datos.pesoKg) datos.pesoKg = Number(datos.pesoKg);
    if (datos.temperaturaCelsius) datos.temperaturaCelsius = Number(datos.temperaturaCelsius);
    if (datos.frecuenciaCardiacaLpm) datos.frecuenciaCardiacaLpm = Number(datos.frecuenciaCardiacaLpm);
    if (datos.frecuenciaRespiratoriaRpm) datos.frecuenciaRespiratoriaRpm = Number(datos.frecuenciaRespiratoriaRpm);
    if (datos.condicionCorporal) datos.condicionCorporal = Number(datos.condicionCorporal);
    if (datos.hidratacionPorcentaje) datos.hidratacionPorcentaje = Number(datos.hidratacionPorcentaje);

    // Eliminar campos vacíos
    Object.keys(datos).forEach((key) => {
      if (datos[key] === '' || datos[key] === null || datos[key] === undefined) {
        delete datos[key];
      }
    });

    return datos;
  };

  // Autosave
  useEffect(() => {
    if (atencionActual) {
      iniciarAutosave(atencionActual.id, prepararDatos);
    }

    return () => {
      detenerAutosave();
    };
  }, [atencionActual, formData, iniciarAutosave, detenerAutosave]);

  // Advertencia al salir
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header Fijo */}
      <header className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Volver */}
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Volver a Sala de Espera</span>
            </button>

            {/* Acciones */}
            <div className="flex items-center gap-3">
              {/* Indicador de autosave */}
              {atencionActual && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock size={16} />
                  <span>Autoguardado activado</span>
                </div>
              )}

              {/* Guardar Borrador */}
              <button
                onClick={handleGuardarBorrador}
                disabled={guardando || loading}
                className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save size={18} />
                {guardando ? 'Guardando...' : 'Guardar Borrador'}
              </button>

              {/* Guardar y Finalizar */}
              <button
                onClick={handleGuardarYFinalizar}
                disabled={guardando || loading}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle size={18} />
                {guardando ? 'Finalizando...' : 'Guardar y Finalizar'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Layout Principal */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Sidebar */}
        <SidebarNavegacion items={NAV_ITEMS} />

        {/* Contenido Principal */}
        <div className="lg:ml-72">
          {/* Info del Paciente */}
          {atencionActual?.mascota && (
            <InfoPacienteCard
              mascota={atencionActual.mascota}
              motivoConsulta={formData.motivoConsulta}
            />
          )}

          {/* TODAS LAS SECCIONES DEL FORMULARIO */}
          <AnamnesisSection formData={formData} onChange={handleChange} />
          <ExamenFisicoSection formData={formData} onChange={handleChange} />
          <DiagnosticoSection formData={formData} onChange={handleChange} />
          <TratamientoSection formData={formData} onChange={handleChange} />
          <ProcedimientosSection formData={formData} onChange={handleChange} />
          <SeguimientoSection formData={formData} onChange={handleChange} />
          <ObservacionesSection formData={formData} onChange={handleChange} />

          {/* Botones finales (repetidos para comodidad) */}
          <div className="flex justify-end gap-3 mt-8">
            <button
              onClick={handleGuardarBorrador}
              disabled={guardando || loading}
              className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition disabled:opacity-50"
            >
              <Save size={18} />
              Guardar Borrador
            </button>

            <button
              onClick={handleGuardarYFinalizar}
              disabled={guardando || loading}
              className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              <CheckCircle size={20} />
              Guardar y Finalizar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FormularioAtencionPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500"></div>
      </div>
    }>
      <FormularioAtencionContent />
    </Suspense>
  );
}