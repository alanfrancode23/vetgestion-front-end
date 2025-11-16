// src/app/inventario/productos/nuevo/page.tsx
'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FormularioProducto } from '@/components/inventario/productos/FormularioProducto';
import { useProductos } from '@/hooks/inventario/use-productos';
import type { CrearProductoDto } from '@/lib/api/inventario/productos';

export default function NuevoProductoPage() {
  const router = useRouter();
  const { crear, loading } = useProductos();

  const handleSubmit = async (data: CrearProductoDto) => {
    try {
      await crear(data);
      router.push('/inventario/productos');
      router.refresh(); // Forzar refresh para actualizar la lista
    } catch (error) {
      // El error ya se muestra en el hook con toast
      console.error('Error al crear producto:', error);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Nuevo Producto</h1>
          <p className="text-muted-foreground">
            Registra un nuevo producto en el inventario
          </p>
        </div>
      </div>

      {/* Formulario */}
      <FormularioProducto
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        loading={loading}
      />
    </div>
  );
}