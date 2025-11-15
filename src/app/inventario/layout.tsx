import type { Metadata } from 'next';
import { InventarioNav } from '@/components/inventario/shared/InventarioNav';

export const metadata: Metadata = {
  title: 'Inventario | VetGestion',
  description: 'Sistema de gestión de inventario para veterinarias',
};

export default function InventarioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Navegación del módulo */}
      <InventarioNav />
      
      {/* Contenido principal */}
      <main className="pb-8">
        {children}
      </main>
    </div>
  );
}