'use client';

import { useState } from 'react';
import { Search, FileText, History } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import apiClient from '@/lib/api/config';
import BotonHistorialClinico from '@/components/veterinario/atencion/BotonHistorialClinico';

interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  raza?: string;
  tutor?: {
    nombreCompleto: string;
  };
}

export default function HistorialClinicoPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedMascota, setSelectedMascota] = useState<Mascota | null>(null);

  const buscarMascotas = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setSearched(true);
    
    try {
      const res = await apiClient.get(`/mascotas/buscar?termino=${searchTerm}`);
      setMascotas(res.data || []);
    } catch (error) {
      console.error('Error buscando mascotas:', error);
      setMascotas([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      buscarMascotas();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <FileText className="h-8 w-8" />
          Historial Clínico
        </h1>
        <p className="text-muted-foreground mt-2">
          Busca una mascota para ver su historial médico completo
        </p>
      </div>

      {/* Buscador */}
      <Card>
        <CardHeader>
          <CardTitle>Buscar Paciente</CardTitle>
          <CardDescription>
            Ingresa el nombre de la mascota o del tutor
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Ej: Firulais, Luna, Juan Pérez..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-9"
              />
            </div>
            <Button onClick={buscarMascotas} disabled={loading || !searchTerm.trim()}>
              {loading ? 'Buscando...' : 'Buscar'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resultados */}
      {searched && (
        <Card>
          <CardHeader>
            <CardTitle>Resultados de búsqueda</CardTitle>
            <CardDescription>
              {mascotas.length} mascota(s) encontrada(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              </div>
            ) : mascotas.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No se encontraron mascotas con ese término
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {mascotas.map((mascota) => (
                  <Card
                    key={mascota.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedMascota(mascota)}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        {mascota.nombre}
                      </CardTitle>
                      <CardDescription>
                        {mascota.especie} {mascota.raza && `• ${mascota.raza}`}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        Tutor: {mascota.tutor?.nombreCompleto || 'No especificado'}
                      </p>
                      <Button 
                        size="sm" 
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMascota(mascota);
                        }}
                      >
                        <History className="mr-2 h-4 w-4" />
                        Ver Historial
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Historial Modal */}
      {selectedMascota && (
        <BotonHistorialClinico
          mascotaId={selectedMascota.id}
          nombreMascota={selectedMascota.nombre}
        />
      )}
    </div>
  );
}