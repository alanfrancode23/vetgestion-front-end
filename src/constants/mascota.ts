// 🐾 Constantes para Registro de Mascota - VetGestión 360

// ====================================
// RAZAS DE PERROS (Nombres en Español Chileno)
// ====================================
export const RAZAS_CANINO = [
  'Mestizo',
  'Labrador',
  'Golden Retriever',
  'Pastor Alemán',
  'Bulldog Francés',
  'Chihuahua',
  'Poodle (Caniche)',
  'Beagle',
  'Rottweiler',
  'Yorkshire Terrier',
  'Boxer',
  'Dachshund (Salchicha)',
  'Husky Siberiano',
  'Schnauzer',
  'Cocker Spaniel',
  'Shih Tzu',
  'Pug',
  'Border Collie',
  'Pitbull',
  'Gran Danés',
  'Dálmata',
  'Akita',
  'Samoyedo',
  'San Bernardo',
  'Dobermann',
  'Bulldog Inglés',
  'Pastor Belga Malinois',
  'Pastor Inglés (Bobtail)',
  'Terranova',
  'Mastín',
  'Weimaraner',
  'Corgi',
  'Shar Pei',
  'Bull Terrier',
  'Jack Russell Terrier',
  'Fox Terrier',
  'Pointer',
  'Setter Irlandés',
  'Galgo',
  'Chow Chow',
  'Basset Hound',
  'Bloodhound',
  'Bichón Frisé',
  'Maltés',
  'Cocker Americano',
  'Springer Spaniel',
  'Whippet',
  'Ratonero Bodeguero',
  'Otro'
];

// ====================================
// RAZAS DE GATOS
// ====================================
export const RAZAS_FELINO = [
  'Mestizo',
  'Persa',
  'Siamés',
  'Maine Coon',
  'Británico de Pelo Corto',
  'Bengalí',
  'Ragdoll',
  'Sphynx (sin pelo)',
  'Angora Turco',
  'Exótico de Pelo Corto',
  'Scottish Fold',
  'Scottish Straight',
  'Birmano',
  'Abisinio',
  'Oriental de Pelo Corto',
  'Oriental de Pelo Largo',
  'Bosque de Noruega',
  'Siberiano',
  'Azul Ruso',
  'Van Turco',
  'Tonkinés',
  'Singapura',
  'Ocicat',
  'Savannah',
  'Pixiebob',
  'Snowshoe',
  'Selkirk Rex',
  'Peterbald',
  'Toyger',
  'Thai (Tailandés)',
  'Doméstico Pelo Corto',
  'Doméstico Pelo Largo',
  'Otro'
];

// ====================================
// ESPECIES
// ====================================
export const ESPECIES = [
  { value: 'canino', label: 'Canino (Perro)' },
  { value: 'felino', label: 'Felino (Gato)' },
  { value: 'ave', label: 'Ave' },
  { value: 'roedor', label: 'Roedor' },
  { value: 'lagomorfo', label: 'Lagomorfo (Conejo)' },
  { value: 'otro', label: 'Otro' }
];

// ====================================
// RAZAS GENÉRICAS (para otras especies)
// ====================================
export const RAZAS_OTRAS = ['No especificada', 'Mestizo', 'Otro'];

// ====================================
// FUNCIÓN: Obtener razas según especie
// ====================================
export const obtenerRazasPorEspecie = (especie: string): string[] => {
  const especieLower = especie.toLowerCase();
  
  if (especieLower.includes('canino') || especieLower.includes('perro')) {
    return RAZAS_CANINO;
  }
  
  if (especieLower.includes('felino') || especieLower.includes('gato')) {
    return RAZAS_FELINO;
  }
  
  return RAZAS_OTRAS;
};

// ====================================
// SEXO
// ====================================
export const SEXOS = [
  { value: 'macho', label: 'Macho' },
  { value: 'hembra', label: 'Hembra' }
];

// ====================================
// ESTADO REPRODUCTIVO
// ====================================
export const ESTADOS_REPRODUCTIVOS = [
  { value: 'entero', label: 'Entero/a (no castrado)' },
  { value: 'castrado', label: 'Castrado/a (esterilizado)' },
  { value: 'gestante', label: 'Gestante (solo hembras)' },
  { value: 'lactante', label: 'Lactante (solo hembras)' }
];

// ====================================
// COLORES COMUNES
// ====================================
export const COLORES = [
  'Negro',
  'Blanco',
  'Café (Marrón)',
  'Gris',
  'Beige',
  'Dorado',
  'Rubio',
  'Atigrado',
  'Manchado',
  'Tricolor',
  'Bicolor',
  'Rojizo',
  'Chocolate',
  'Crema',
  'Azul (gris azulado)',
  'Naranja',
  'Carey (Tortoiseshell)',
  'Otro'
];

// ====================================
// RAZÓN DE TENENCIA
// ====================================
export const RAZONES_TENENCIA = [
  { value: 'compañia', label: 'Compañía' },
  { value: 'asistencia', label: 'Asistencia' },
  { value: 'terapia', label: 'Terapia' },
  { value: 'trabajo', label: 'Trabajo' },
  { value: 'seguridad', label: 'Seguridad' },
  { value: 'caza', label: 'Caza' },
  { value: 'deporte', label: 'Deporte' },
  { value: 'exposicion', label: 'Exposición' },
  { value: 'reproduccion', label: 'Reproducción' },
  { value: 'otro', label: 'Otro' }
];

// ====================================
// MODO DE OBTENCIÓN
// ====================================
export const MODOS_OBTENCION = [
  { value: 'compra', label: 'Compra' },
  { value: 'regalo', label: 'Regalo' },
  { value: 'nacido_en_casa', label: 'Nacido en casa' },
  { value: 'adopcion', label: 'Adopción o Reubicación' },
  { value: 'recogido', label: 'Recogido' }
];

// ====================================
// TIPO DE TENENCIA
// ====================================
export const TIPOS_TENENCIA = [
  { value: true, label: 'Sí, tiene dueño', tipo: 'CON_DUENO' },
  { value: false, label: 'No, sin dueño (rescate/municipal)', tipo: 'SIN_DUENO' }
];

// ====================================
// VALIDACIONES
// ====================================

/**
 * Valida microchip
 * - Opcional (puede estar vacío)
 * - Si existe, debe tener exactamente 15 dígitos numéricos
 * - Debe ser único (verificar en backend)
 */
export const validarMicrochip = (chip: string): { valido: boolean; mensaje: string } => {
  // Si está vacío, es válido (opcional)
  if (!chip || chip.trim() === '') {
    return { valido: true, mensaje: '' };
  }
  
  // Si tiene contenido, debe ser exactamente 15 dígitos
  if (!/^\d{15}$/.test(chip)) {
    return { 
      valido: false, 
      mensaje: 'El microchip debe tener exactamente 15 dígitos numéricos' 
    };
  }
  
  return { valido: true, mensaje: '' };
};

/**
 * Valida nombre de mascota
 * - Obligatorio
 * - Entre 2 y 25 caracteres
 */
export const validarNombre = (nombre: string): { valido: boolean; mensaje: string } => {
  if (!nombre || nombre.trim() === '') {
    return { valido: false, mensaje: 'El nombre es obligatorio' };
  }
  
  if (nombre.trim().length < 2) {
    return { valido: false, mensaje: 'El nombre debe tener al menos 2 caracteres' };
  }
  
  if (nombre.length > 25) {
    return { valido: false, mensaje: 'El nombre no puede tener más de 25 caracteres' };
  }
  
  return { valido: true, mensaje: '' };
};

/**
 * Valida coherencia entre sexo y estado reproductivo
 */
export const validarEstadoReproductivo = (
  sexo: string, 
  estado: string
): { valido: boolean; mensaje: string } => {
  if (sexo === 'macho' && ['gestante', 'lactante'].includes(estado)) {
    return { 
      valido: false, 
      mensaje: 'Un macho no puede estar gestante o lactante' 
    };
  }
  
  return { valido: true, mensaje: '' };
};

/**
 * Valida peso (opcional según tu requerimiento)
 * Si se ingresa, debe ser mayor a 0
 */
export const validarPeso = (peso: number | string): { valido: boolean; mensaje: string } => {
  // Si está vacío, es válido (opcional ahora)
  if (peso === '' || peso === null || peso === undefined) {
    return { valido: true, mensaje: '' };
  }
  
  const pesoNum = Number(peso);
  
  if (isNaN(pesoNum)) {
    return { valido: false, mensaje: 'El peso debe ser un número' };
  }
  
  if (pesoNum <= 0) {
    return { valido: false, mensaje: 'El peso debe ser mayor a 0' };
  }
  
  if (pesoNum > 200) {
    return { valido: false, mensaje: 'El peso parece inusualmente alto. Verifica.' };
  }
  
  return { valido: true, mensaje: '' };
};

/**
 * Valida edad (opcional según tu requerimiento)
 * Si se ingresa, debe estar en rango lógico
 */
export const validarEdad = (edad: number | string): { valido: boolean; mensaje: string } => {
  // Si está vacío, es válido (opcional ahora)
  if (edad === '' || edad === null || edad === undefined) {
    return { valido: true, mensaje: '' };
  }
  
  const edadNum = Number(edad);
  
  if (isNaN(edadNum)) {
    return { valido: false, mensaje: 'La edad debe ser un número' };
  }
  
  if (edadNum < 0) {
    return { valido: false, mensaje: 'La edad no puede ser negativa' };
  }
  
  if (edadNum > 30) {
    return { valido: false, mensaje: 'La edad parece inusualmente alta. Verifica.' };
  }
  
  return { valido: true, mensaje: '' };
};

/**
 * Calcula edad a partir de fecha de nacimiento
 */
export const calcularEdad = (fechaNacimiento: Date): number => {
  const hoy = new Date();
  const diffMs = hoy.getTime() - fechaNacimiento.getTime();
  const edadAnios = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25));
  return edadAnios;
};

// ====================================
// CAMPOS OBLIGATORIOS VS OPCIONALES
// ====================================

export const CAMPOS_OBLIGATORIOS = [
  'nombre',           // ✅ Obligatorio
  'especie',          // ✅ Obligatorio
  'raza',             // ✅ Obligatorio
  'sexo',             // ✅ Obligatorio
  'estado_reproductivo', // ✅ Obligatorio
  'razon_tenencia',   // ✅ Obligatorio
  'modo_obtencion',   // ✅ Obligatorio
  'tipo_tenencia',    // ✅ Obligatorio (con/sin dueño)
];

export const CAMPOS_OPCIONALES = [
  'microchip',        // ⚠️ Opcional pero único si existe
  'fecha_nacimiento', // ⚠️ Opcional (veterinario lo puede agregar después)
  'edad',             // ⚠️ Opcional (calculado de fecha_nacimiento)
  'peso',             // ⚠️ Opcional (veterinario lo puede agregar después)
  'color',            // ⚠️ Opcional
  'tutorId',          // ⚠️ Solo si tipo_tenencia = CON_DUENO
];

// ====================================
// NOTAS IMPORTANTES
// ====================================

/**
 * 🔴 MICROCHIP:
 * - Primera validación en el formulario
 * - Si existe, verificar en backend que sea único
 * - Si ya está registrado, buscar la mascota y mostrar error
 * 
 * 🔴 PESO Y FECHA:
 * - Ahora son opcionales (veterinario los agrega en atención)
 * - Si no se ingresan, guardar como null
 * 
 * 🔴 NOMBRE:
 * - Máximo 25 caracteres
 * - Obligatorio
 * 
 * 🔴 TUTOR:
 * - Solo obligatorio si tipo_tenencia = CON_DUENO
 * - Si SIN_DUENO, tutorId debe ser null
 */