// src/types/inventario.ts

// Re-exportar los tipos de la API para uso en componentes
export type {
  Producto,
  CrearProductoDto,
  FiltrosProductos,
  RespuestaProductos,
} from '@/lib/api/inventario/productos';

// Categorías de productos
export const CATEGORIAS_PRODUCTOS = [
  { value: 'medicamento', label: 'Medicamento' },
  { value: 'vacuna', label: 'Vacuna' },
  { value: 'antiparasitario', label: 'Antiparasitario' },
  { value: 'suplemento', label: 'Suplemento' },
  { value: 'material_curacion', label: 'Material de Curación' },
  { value: 'instrumental', label: 'Instrumental' },
  { value: 'alimento', label: 'Alimento' },
  { value: 'higiene', label: 'Higiene' },
  { value: 'otro', label: 'Otro' },
] as const;

// Tipos de medicamentos
export const TIPOS_MEDICAMENTO = [
  { value: 'antibiotico', label: 'Antibiótico' },
  { value: 'antiinflamatorio', label: 'Antiinflamatorio' },
  { value: 'analgesico', label: 'Analgésico' },
  { value: 'antiparasitario_interno', label: 'Antiparasitario Interno' },
  { value: 'antiparasitario_externo', label: 'Antiparasitario Externo' },
  { value: 'vitamina', label: 'Vitamina' },
  { value: 'hormonal', label: 'Hormonal' },
  { value: 'anestesico', label: 'Anestésico' },
  { value: 'otro', label: 'Otro' },
] as const;

// Unidades de medida
export const UNIDADES_MEDIDA = [
  { value: 'unidad', label: 'Unidad' },
  { value: 'caja', label: 'Caja' },
  { value: 'blister', label: 'Blíster' },
  { value: 'frasco', label: 'Frasco' },
  { value: 'ampolla', label: 'Ampolla' },
  { value: 'ml', label: 'Mililitros (ml)' },
  { value: 'mg', label: 'Miligramos (mg)' },
  { value: 'gr', label: 'Gramos (gr)' },
  { value: 'kg', label: 'Kilogramos (kg)' },
  { value: 'sobre', label: 'Sobre' },
] as const;

// Formas farmacéuticas
export const FORMAS_FARMACEUTICAS = [
  { value: 'tableta', label: 'Tableta' },
  { value: 'capsula', label: 'Cápsula' },
  { value: 'jarabe', label: 'Jarabe' },
  { value: 'suspension', label: 'Suspensión' },
  { value: 'solucion', label: 'Solución' },
  { value: 'inyectable', label: 'Inyectable' },
  { value: 'topico', label: 'Tópico' },
  { value: 'polvo', label: 'Polvo' },
  { value: 'otro', label: 'Otro' },
] as const;

// Vías de administración
export const VIAS_ADMINISTRACION = [
  { value: 'oral', label: 'Oral' },
  { value: 'intravenosa', label: 'Intravenosa (IV)' },
  { value: 'intramuscular', label: 'Intramuscular (IM)' },
  { value: 'subcutanea', label: 'Subcutánea (SC)' },
  { value: 'topica', label: 'Tópica' },
  { value: 'oftalmica', label: 'Oftálmica' },
  { value: 'otica', label: 'Ótica' },
  { value: 'otro', label: 'Otro' },
] as const;