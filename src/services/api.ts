/**
 * services/api.ts
 * Cliente HTTP centralizado para todas las llamadas a la API
 */

import { logger } from '../utils/logger';
import { ApiResponse, ApiError } from '../types';

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  retries?: number;
}

class ApiClient {
  private baseURL: string;
  private timeout: number;
  private retries: number;

  constructor(config: ApiClientConfig) {
    this.baseURL = config.baseURL;
    this.timeout = config.timeout || 5000;
    this.retries = config.retries || 3;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    retryCount = 0
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          message: `HTTP ${response.status}`,
        }));

        logger.error(`API Error: ${endpoint}`, error);

        return {
          success: false,
          error: error.message || 'Error en la solicitud',
        };
      }

      const data = await response.json();
      logger.debug(`API Success: ${endpoint}`, data);

      return {
        success: true,
        data,
      };
    } catch (err: any) {
      if (retryCount < this.retries && err.name !== 'AbortError') {
        logger.warn(`Reintentando ${endpoint} (${retryCount + 1}/${this.retries})`);
        return this.request<T>(endpoint, options, retryCount + 1);
      }

      const errorMessage = err.name === 'AbortError'
        ? 'Timeout en la solicitud'
        : err.message || 'Error desconocido';

      logger.error(`API Failure: ${endpoint}`, err);

      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  async get<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  }

  async post<T>(endpoint: string, body?: any, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async put<T>(endpoint: string, body?: any, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async delete<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });
  }

  setBaseURL(baseURL: string) {
    this.baseURL = baseURL;
  }

  setTimeout(timeout: number) {
    this.timeout = timeout;
  }

  setRetries(retries: number) {
    this.retries = retries;
  }
}

// Inicializar con URL base por defecto (puede ser del .env)
export const apiClient = new ApiClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: import.meta.env.VITE_API_TIMEOUT ? parseInt(import.meta.env.VITE_API_TIMEOUT) : 5000,
});
