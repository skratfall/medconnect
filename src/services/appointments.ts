/**
 * services/appointments.ts
 * Servicios para gestionar citas
 */

import { apiClient } from './api';
import { Appointment, ApiResponse, Specialty } from '../types';
import { logger } from '../utils/logger';

class AppointmentService {
  async getSpecialties(): Promise<ApiResponse<Specialty[]>> {
    logger.debug('Fetching specialties');
    return apiClient.get<Specialty[]>('/appointments/specialties');
  }

  async getAvailableSlots(
    specialty: string,
    date: string
  ): Promise<ApiResponse<string[]>> {
    logger.debug('Fetching available slots', { specialty, date });
    return apiClient.get<string[]>(
      `/appointments/available-slots?specialty=${specialty}&date=${date}`
    );
  }

  async createAppointment(data: Appointment): Promise<ApiResponse<Appointment>> {
    logger.info('Creating appointment', { specialty: data.specialty, date: data.date });
    return apiClient.post<Appointment>('/appointments', data);
  }

  async getAppointments(): Promise<ApiResponse<Appointment[]>> {
    logger.debug('Fetching user appointments');
    return apiClient.get<Appointment[]>('/appointments');
  }

  async getAppointmentById(id: string): Promise<ApiResponse<Appointment>> {
    logger.debug('Fetching appointment', { id });
    return apiClient.get<Appointment>(`/appointments/${id}`);
  }

  async updateAppointment(
    id: string,
    data: Partial<Appointment>
  ): Promise<ApiResponse<Appointment>> {
    logger.info('Updating appointment', { id });
    return apiClient.put<Appointment>(`/appointments/${id}`, data);
  }

  async cancelAppointment(id: string): Promise<ApiResponse<void>> {
    logger.info('Cancelling appointment', { id });
    return apiClient.delete<void>(`/appointments/${id}`);
  }

  async getRescheduleOptions(id: string): Promise<ApiResponse<Appointment[]>> {
    logger.debug('Fetching reschedule options', { id });
    return apiClient.get<Appointment[]>(`/appointments/${id}/reschedule-options`);
  }
}

export const appointmentService = new AppointmentService();
