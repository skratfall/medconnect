/**
 * src/types/api.ts
 * Tipos específicos para respuestas de API
 */

import { User, Appointment } from './index';

// Respuestas de autenticación
export interface LoginResponse {
  user: User;
  token: string;
  refreshToken?: string;
  expiresIn?: number;
}

export interface RegisterResponse {
  user: User;
  token: string;
  message: string;
}

export interface ProfileResponse {
  user: User;
  lastLogin?: string;
  preferences?: Record<string, any>;
}

// Respuestas de citas
export interface AppointmentsListResponse {
  appointments: Appointment[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AvailableSlotResponse {
  specialty: string;
  date: string;
  availableSlots: string[];
  bookedSlots: string[];
}

// Errores de API
export interface ApiErrorResponse {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
  path: string;
}

// Paginación
export interface PaginationParams {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    pageSize: number;
    pages: number;
  };
}
