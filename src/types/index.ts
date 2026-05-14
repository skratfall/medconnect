/**
 * types/index.ts
 * Tipos globales de la aplicación
 */

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  docType: string;
  docNum: string;
  createdAt?: string;
}

export interface Appointment {
  id?: string;
  specialty: string;
  specialtyLabel?: string;
  doctor?: string;
  date: string;
  time: string;
  reason?: string;
  notes?: string;
  status?: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  doctorName?: string;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export type Specialty = {
  id: string;
  label: string;
  icon?: string;
};
