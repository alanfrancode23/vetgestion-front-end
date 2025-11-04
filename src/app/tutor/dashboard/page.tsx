'use client';

import ProtectedRoute from '@/components/protectedRoute';

export default function TutorDashboard() {
  return (
    <ProtectedRoute allowedRoles={['tutor']}>
      <main className="p-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Bienvenido, Tutor 🐾
        </h1>
        <p className="mt-2 text-gray-600">
          Aquí podrás gestionar tus mascotas y citas veterinarias.
        </p>

        {/* Agregar contenido del dashboard */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg">Mis Mascotas</h3>
            <p className="text-gray-600 mt-2">0 mascotas registradas</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg">Próximas Citas</h3>
            <p className="text-gray-600 mt-2">No hay citas pendientes</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg">Historial</h3>
            <p className="text-gray-600 mt-2">Ver historial completo</p>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}