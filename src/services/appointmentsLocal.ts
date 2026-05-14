/**
 * services/appointmentsLocal.ts
 * Servicio de citas con persistencia local (sin backend)
 */

import { Appointment } from '../types';
import { logger } from '../utils/logger';

export interface AppointmentData {
  specialty: string;
  doctor: string;
  date: string;
  time: string;
  reason: string;
  notes?: string;
  userId: string;
}

class AppointmentsLocalService {
  private storageKey = 'medconnect_appointments';

  /**
   * Obtener todas las citas del usuario actual
   */
  getAppointments(userId: string): Appointment[] {
    try {
      const appointments = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );
      return appointments.filter((apt: any) => apt.userId === userId);
    } catch (err) {
      logger.error('Error getting appointments', { error: err });
      return [];
    }
  }

  /**
   * Crear una nueva cita
   */
  createAppointment(data: AppointmentData): Appointment {
    try {
      const appointments = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );

      const newAppointment: Appointment = {
        id: `apt_${Date.now()}`,
        ...data,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      appointments.push(newAppointment);
      localStorage.setItem(this.storageKey, JSON.stringify(appointments));

      logger.info('Appointment created', { 
        id: newAppointment.id, 
        specialty: data.specialty 
      });

      return newAppointment;
    } catch (err) {
      logger.error('Error creating appointment', { error: err });
      throw err;
    }
  }

  /**
   * Obtener una cita por ID
   */
  getAppointmentById(id: string): Appointment | null {
    try {
      const appointments = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );
      return appointments.find((apt: any) => apt.id === id) || null;
    } catch (err) {
      logger.error('Error getting appointment', { error: err });
      return null;
    }
  }

  /**
   * Actualizar una cita
   */
  updateAppointment(id: string, data: Partial<AppointmentData>): Appointment | null {
    try {
      const appointments = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );

      const index = appointments.findIndex((apt: any) => apt.id === id);
      if (index === -1) {
        logger.warn('Appointment not found', { id });
        return null;
      }

      appointments[index] = {
        ...appointments[index],
        ...data,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(this.storageKey, JSON.stringify(appointments));

      logger.info('Appointment updated', { id });
      return appointments[index];
    } catch (err) {
      logger.error('Error updating appointment', { error: err });
      return null;
    }
  }

  /**
   * Eliminar una cita
   */
  deleteAppointment(id: string): boolean {
    try {
      const appointments = JSON.parse(
        localStorage.getItem(this.storageKey) || '[]'
      );

      const filteredAppointments = appointments.filter((apt: any) => apt.id !== id);
      localStorage.setItem(this.storageKey, JSON.stringify(filteredAppointments));

      logger.info('Appointment deleted', { id });
      return true;
    } catch (err) {
      logger.error('Error deleting appointment', { error: err });
      return false;
    }
  }

  /**
   * Cambiar estado de una cita
   */
  updateAppointmentStatus(
    id: string,
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  ): Appointment | null {
    return this.updateAppointment(id, { status } as any);
  }

  /**
   * Limpiar todas las citas
   */
  clearAppointments(): void {
    try {
      localStorage.removeItem(this.storageKey);
      logger.info('All appointments cleared');
    } catch (err) {
      logger.error('Error clearing appointments', { error: err });
    }
  }
}

export const appointmentsLocalService = new AppointmentsLocalService();
