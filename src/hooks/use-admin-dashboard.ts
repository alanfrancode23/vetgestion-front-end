// src/hooks/reportes/use-dashboard.ts
'use client';

import { useState, useEffect } from 'react';
import  type { EstadisticasDashboard } from '@/lib/api/reportes/reportes';
import { reportesApi } from '@/lib/api/reportes/reportes';
import { toast } from 'sonner';

export function useDashboard() {
  const [estadisticas, setEstadisticas] = useState<EstadisticasDashboard | null>(null);
  const [loading, setLoading] = useState(true);

  const cargarEstadisticas = async () => {
    setLoading(true);
    try {
      const data = await reportesApi.obtenerDashboard();
      setEstadisticas(data);
    } catch (error: any) {
      console.error('Error al cargar estadísticas:', error);
      toast.error('Error al cargar estadísticas del dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  return {
    estadisticas,
    loading,
    refrescar: cargarEstadisticas,
  };
}