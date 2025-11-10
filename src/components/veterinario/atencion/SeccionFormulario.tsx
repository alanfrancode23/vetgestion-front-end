'use client';
import type { ReactNode } from 'react';

interface SeccionFormularioProps {
  id: string;
  titulo: string;
  icono: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function SeccionFormulario({
  id,
  titulo,
  icono,
  children,
  className = '',
}: SeccionFormularioProps) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6">
        {/* Header de Sección */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-gray-200">
          <div className="text-3xl">{icono}</div>
          <h2 className="text-2xl font-bold text-gray-900">{titulo}</h2>
        </div>

        {/* Contenido */}
        <div className="space-y-4">
          {children}
        </div>
      </div>
    </section>
  );
}