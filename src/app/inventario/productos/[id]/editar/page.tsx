// src/app/inventario/productos/[id]/editar/page.tsx
'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FormularioProducto } from '@/components/inventario/productos/FormularioProducto';
import { useProductos } from '@/hooks/inventario/use-productos';
import type { CrearProductoDto } from '@/lib/api/inventario/productos';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function EditarProductoPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const { productoActual, loading, obtenerPorId, actualizar } = useProductos();

  useEffect(() => {
    if (id) {
      obtenerPorId(id);
    }
  }, [id, obtenerPorId]);

  const handleSubmit = async (data: Partial<CrearProductoDto>) => {
    try {
      await actualizar(id, data);
      router.push(`/inventario/productos/${id}`);
      router.refresh();
    } catch (error) {
      // El error ya se muestra en el hook
      console.error('Error al actualizar producto:', error);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  // Loading inicial
  if (loading && !productoActual) {
    return (
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
            <p className="text-muted-foreground">Cargando producto...</p>
          </div>
        </div>
      </div>
    );
  }

  // Producto no encontrado
  if (!productoActual && !loading) {
    return (
      <div className="container mx-auto py-6">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Producto no encontrado</CardTitle>
            <CardDescription>
              El producto que buscas no existe o fue eliminado.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => router.push('/inventario/productos')}
              className="w-full"
            >
              Volver a Productos
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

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
          <h1 className="text-3xl font-bold">Editar Producto</h1>
          <p className="text-muted-foreground">
            Modifica la información de {productoActual?.nombre}
          </p>
        </div>
      </div>

      {/* Formulario */}
      {productoActual && (
        <FormularioProducto
          producto={productoActual}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          loading={loading}
        />
      )}
    </div>
  );
}