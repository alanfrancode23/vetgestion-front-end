// src/components/inventario/shared/BuscadorProductos.tsx
'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useProductos } from '@/hooks/inventario/use-productos';
import type { Producto } from '@/lib/api/inventario/productos';

interface BuscadorProductosProps {
  onSelect: (producto: Producto) => void;
  placeholder?: string;
  soloActivos?: boolean;
  className?: string;
}

export function BuscadorProductos({
  onSelect,
  placeholder = 'Buscar producto...',
  soloActivos = true,
  className,
}: BuscadorProductosProps) {
  const [open, setOpen] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const { productos, obtenerTodos } = useProductos();

  useEffect(() => {
    if (busqueda.length >= 2) {
      obtenerTodos({
        busqueda,
        activo: soloActivos,
        limite: 10,
      });
    }
  }, [busqueda, soloActivos, obtenerTodos]);

  const handleSelect = (producto: Producto) => {
    onSelect(producto);
    setOpen(false);
    setBusqueda('');
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className={`relative ${className}`}>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={placeholder}
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setOpen(true);
            }}
            className="pl-10 pr-10"
          />
          {busqueda && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
              onClick={() => {
                setBusqueda('');
                setOpen(false);
              }}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </PopoverTrigger>
      {busqueda.length >= 2 && (
        <PopoverContent className="p-0 w-[400px]" align="start">
          <Command>
            <CommandList>
              {productos.length === 0 ? (
                <CommandEmpty>
                  No se encontraron productos con "{busqueda}"
                </CommandEmpty>
              ) : (
                <CommandGroup>
                  {productos.map((producto) => (
                    <CommandItem
                      key={producto.id}
                      onSelect={() => handleSelect(producto)}
                      className="cursor-pointer"
                    >
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <p className="font-medium">{producto.nombre}</p>
                          <p className="text-xs text-muted-foreground">
                            {producto.codigo} • {producto.categoria}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            ${producto.precioVenta.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      )}
    </Popover>
  );
}