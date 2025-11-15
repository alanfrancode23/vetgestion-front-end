'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ProductosError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log del error para debugging
    console.error('Error en página de productos:', error);
  }, [error]);

  return (
    <div className="container mx-auto py-6">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <CardTitle>Error al cargar productos</CardTitle>
          </div>
          <CardDescription>
            Ocurrió un problema al intentar cargar la lista de productos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertTitle>Detalles del error</AlertTitle>
            <AlertDescription className="mt-2">
              {error.message || 'Error desconocido'}
            </AlertDescription>
          </Alert>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={reset} className="flex-1">
              <RefreshCcw className="mr-2 h-4 w-4" />
              Intentar nuevamente
            </Button>
            <Button
              variant="outline"
              onClick={() => window.location.href = '/inventario/dashboard'}
              className="flex-1"
            >
              Ir al Dashboard
            </Button>
          </div>

          {error.digest && (
            <p className="text-xs text-muted-foreground text-center">
              ID de error: {error.digest}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}