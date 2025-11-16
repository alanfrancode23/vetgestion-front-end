// ==================== TIPOS DE ROL ====================

export type RolUsuario = 'admin' | 'veterinario' | 'secretaria' | 'tutor';

// ==================== INTERFACES DE USUARIO ====================

/**
 * Usuario completo (como viene del backend)
 */
export interface Usuario {
  id: string;
  correo: string;
  rol: RolUsuario;
  activo: boolean;
  creado_en?: string;
  actualizado_en?: string;
}

/**
 * Usuario para autenticación (más simple)
 */
export interface UsuarioAuth {
  id: string;
  correo: string;
  rol: RolUsuario;
  activo: boolean;
}

/**
 * Datos para crear usuario
 */
export interface CrearUsuarioDto {
  correo: string;
  password: string;
  rol: RolUsuario;
}

/**
 * Datos para actualizar usuario
 */
export interface ActualizarUsuarioDto {
  correo?: string;
  rol?: RolUsuario;
  activo?: boolean;
}

// ==================== HELPERS DE ROL ====================

export const ROLES = {
  ADMIN: 'admin' as const,
  VETERINARIO: 'veterinario' as const,
  SECRETARIA: 'secretaria' as const,
  TUTOR: 'tutor' as const,
};

export const ROLES_STAFF: RolUsuario[] = ['admin', 'veterinario', 'secretaria'];
export const ROLES_TODOS: RolUsuario[] = ['admin', 'veterinario', 'secretaria', 'tutor'];

/**
 * Verifica si un rol es de staff (no tutor)
 */
export function esStaff(rol: RolUsuario): boolean {
  return ROLES_STAFF.includes(rol);
}

/**
 * Verifica si un rol tiene permisos de admin
 */
export function esAdmin(rol: RolUsuario): boolean {
  return rol === ROLES.ADMIN;
}

/**
 * Obtiene el label en español del rol
 */
export function getLabelRol(rol: RolUsuario): string {
  const labels: Record<RolUsuario, string> = {
    admin: 'Administrador',
    veterinario: 'Veterinario',
    secretaria: 'Secretaria',
    tutor: 'Tutor',
  };
  return labels[rol];
}

/**
 * Obtiene la ruta del dashboard según el rol
 */
export function getDashboardRoute(rol: RolUsuario): string {
  const routes: Record<RolUsuario, string> = {
    admin: '/admin/dashboard',
    veterinario: '/veterinario/dashboard',
    secretaria: '/secretaria/dashboard',
    tutor: '/tutor',
  };
  return routes[rol];
}