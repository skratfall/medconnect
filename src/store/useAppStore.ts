/**
 * store/useAppStore.ts (MEJORADO)
 * Estado global con Zustand, persist y devtools
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { User, Appointment } from '../types';
import { logger } from '../utils/logger';

interface AppState {
  user: User | null;
  isDemo: boolean;
  hasSeenOnboarding: boolean;
  appointment: Appointment | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;

  setUser: (user: User) => void;
  setDemo: () => void;
  setOnboardingSeen: () => void;
  setAppointment: (apt: Appointment) => void;
  setToken: (token: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
  clearError: () => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isDemo: false,
        hasSeenOnboarding: false,
        appointment: null,
        token: null,
        isLoading: false,
        error: null,

        setUser: (user) => {
          logger.info('User set', { userId: user.id });
          set({ user, isDemo: false });
        },

        setDemo: () => {
          logger.info('Demo mode activated');
          set({
            isDemo: true,
            user: {
              id: 'demo',
              name: 'Usuario Demo',
              email: 'demo@medconnect.co',
              phone: '3000000000',
              docType: 'CC',
              docNum: '123456789',
            },
          });
        },

        setOnboardingSeen: () => {
          logger.debug('Onboarding marked as seen');
          set({ hasSeenOnboarding: true });
        },

        setAppointment: (appointment) => {
          logger.info('Appointment set', { specialty: appointment.specialty });
          set({ appointment });
        },

        setToken: (token) => {
          logger.debug('Token set');
          set({ token });
        },

        setLoading: (loading) => {
          set({ isLoading: loading });
        },

        setError: (error) => {
          if (error) logger.warn('Store error set', { error });
          set({ error });
        },

        clearError: () => {
          set({ error: null });
        },

        logout: () => {
          logger.info('User logged out');
          // Limpiar localStorage
          localStorage.removeItem('medconnect_current_user');
          localStorage.removeItem('medconnect_token');
          set({
            user: null,
            isDemo: false,
            appointment: null,
            token: null,
            error: null,
          });
        },
      }),
      {
        name: 'medconnect-store', // nombre de la clave en localStorage
        partialize: (state) => ({
          user: state.user,
          hasSeenOnboarding: state.hasSeenOnboarding,
          appointment: state.appointment,
          token: state.token,
        }),
      }
    ),
    { name: 'AppStore' }
  )
);
