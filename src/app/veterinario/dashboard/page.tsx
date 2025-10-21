'use client';

import ProtectedRoute from '@/components/protectedRoute';

export default function VeterinarioDashboard() {
  return (
    <ProtectedRoute allowedRoles={['veterinario']}>
      <main className="p-6">
        <h1 className="text-3xl font-bold text-gray-900">Panel del Veterinario</h1>
        <p className="mt-2 text-gray-600">Bienvenido a tus atenciones clínicas</p>
      </main>
    </ProtectedRoute>
  );
}
