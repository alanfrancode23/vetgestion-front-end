'use client';

import ProtectedRoute from '@/components/protectedRoute';

export default function SecretariaDashboard() {
  return (
    <ProtectedRoute allowedRoles={['secretaria']}>
      <main className="p-6">
        <h1 className="text-3xl font-bold text-gray-900">Panel de Secretaría</h1>
        <p className="mt-2 text-gray-600">Gestión de citas y tutores</p>
      </main>
    </ProtectedRoute>
  );
}