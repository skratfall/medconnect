/**
 * services/auth.ts
 * Servicios de autenticación
 */

import { apiClient } from './api';
import { User, ApiResponse } from '../types';
import { logger } from '../utils/logger';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  docType: string;
  docNum: string;
}

export interface AuthResponse {
  user: User;
  token?: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    logger.info('Attempting login', { email: credentials.email });
    return apiClient.post<AuthResponse>('/auth/login', credentials);
  }

  async register(data: RegisterData): Promise<ApiResponse<AuthResponse>> {
    logger.info('Attempting registration', { email: data.email });
    return apiClient.post<AuthResponse>('/auth/register', data);
  }

  async logout(): Promise<ApiResponse<void>> {
    logger.info('User logging out');
    return apiClient.post<void>('/auth/logout');
  }

  async getCurrentUser(): Promise<ApiResponse<User>> {
    logger.debug('Fetching current user');
    return apiClient.get<User>('/auth/me');
  }

  async refreshToken(): Promise<ApiResponse<{ token: string }>> {
    logger.debug('Refreshing token');
    return apiClient.post<{ token: string }>('/auth/refresh');
  }

  async validateEmail(email: string): Promise<ApiResponse<{ available: boolean }>> {
    logger.debug('Validating email', { email });
    return apiClient.get<{ available: boolean }>(`/auth/validate-email?email=${email}`);
  }
}

export const authService = new AuthService();
