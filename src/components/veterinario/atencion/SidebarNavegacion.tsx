'use client';
import { useEffect, useState } from 'react';

interface NavItem {
  id: string;
  label: string;
  icono: string;
}

interface SidebarNavegacionProps {
  items: NavItem[];
}

export default function SidebarNavegacion({ items }: SidebarNavegacionProps) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = items.map((item) => document.getElementById(item.id));
      
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 300) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ejecutar al montar

    return () => window.removeEventListener('scroll', handleScroll);
  }, [items]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset para el header fijo
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <aside className="hidden lg:block fixed left-8 top-32 w-64 bg-white rounded-xl shadow-lg border border-gray-200 p-4 max-h-[calc(100vh-150px)] overflow-y-auto">
      <h3 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
        Navegación
      </h3>
      <nav className="space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-3 ${
              activeSection === item.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <span className="text-xl">{item.icono}</span>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}