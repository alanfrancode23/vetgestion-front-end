// 'use client';

// Reexporta el servicio principal
import { AuthApiService } from './api/services/auth.service';

// Alias más corto para usar en hooks o componentes
export const AuthService = AuthApiService;

// Reexporta los tipos actuales
export type {
  LoginData,
  RegisterData,
  AuthResponse
} from './api/services/auth.service';
