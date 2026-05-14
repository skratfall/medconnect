/**
 * utils/validation.ts
 * Esquemas de validación con Zod
 */

import { z } from 'zod';

export const UserSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'El nombre es muy largo'),
  email: z
    .string()
    .email('Email inválido'),
  phone: z
    .string()
    .regex(/^\d{7,10}$/, 'Teléfono inválido (7-10 dígitos)'),
  docType: z
    .string()
    .min(1, 'Selecciona un tipo de documento'),
  docNum: z
    .string()
    .regex(/^\d+$/, 'El documento debe contener solo números'),
});

export const AppointmentSchema = z.object({
  specialty: z
    .string()
    .min(1, 'Selecciona una especialidad'),
  specialtyLabel: z
    .string()
    .min(1, 'Etiqueta de especialidad requerida'),
  date: z
    .string()
    .min(1, 'Selecciona una fecha'),
  time: z
    .string()
    .min(1, 'Selecciona una hora'),
});

export const LoginSchema = z.object({
  email: z
    .string()
    .email('Email inválido'),
  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export type UserFormData = z.infer<typeof UserSchema>;
export type AppointmentFormData = z.infer<typeof AppointmentSchema>;
export type LoginFormData = z.infer<typeof LoginSchema>;

/**
 * Validar email
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validar teléfono
 */
export function validatePhone(phone: string): boolean {
  // Acepta formatos como: 09912345, +598 99 123 456, 599912345
  const phoneRegex = /^(\+\d{1,3})?\s*\d{1,4}\s*\d{1,4}\s*\d{1,4}$|^\d{7,15}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
}
