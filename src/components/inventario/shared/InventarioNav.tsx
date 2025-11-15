'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  Package, 
  Warehouse, 
  Stethoscope, 
  ArrowRightLeft, 
  TrendingDown,
  LayoutDashboard,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    label: 'Dashboard',
    href: '/inventario/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Productos',
    href: '/inventario/productos',
    icon: Package,
  },
  {
    label: 'Bodega',
    href: '/inventario/bodega',
    icon: Warehouse,
  },
  {
    label: 'Consulta',
    href: '/inventario/consulta',
    icon: Stethoscope,
  },
  {
    label: 'Traslados',
    href: '/inventario/traslados',
    icon: ArrowRightLeft,
  },
  {
    label: 'Mermas',
    href: '/inventario/mermas',
    icon: TrendingDown,
  },
];

export function InventarioNav() {
  const pathname = usePathname();

  // Generar breadcrumbs basado en la ruta actual
  const generateBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Inicio', href: '/' }];

    segments.forEach((segment, index) => {
      const href = '/' + segments.slice(0, index + 1).join('/');
      const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
      breadcrumbs.push({ label, href });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-40">
      <div className="container mx-auto">
        {/* Breadcrumbs */}
        <div className="flex items-center py-3 text-sm">
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground" />
              )}
              {index === breadcrumbs.length - 1 ? (
                <span className="font-medium">{crumb.label}</span>
              ) : (
                <Link
                  href={crumb.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {crumb.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Navegación por tabs */}
        <nav className="flex space-x-1 overflow-x-auto pb-px" aria-label="Navegación de inventario">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap',
                  'hover:bg-accent hover:text-accent-foreground',
                  isActive
                    ? 'bg-background text-foreground border-b-2 border-primary'
                    : 'text-muted-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}