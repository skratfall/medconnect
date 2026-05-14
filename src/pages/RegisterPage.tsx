/**
 * pages/RegisterPage.tsx
 * Página de registro sin base de datos (estado local)
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useNotification } from '../hooks/useNotification';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Toast } from '../components/Toast';
import { validateEmail, validatePhone } from '../utils/validation';
import { logger } from '../utils/logger';

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  docType: string;
  docNum: string;
  specialization?: string;
}

const DOC_TYPES = [
  { label: 'Cédula de identidad', value: 'CI' },
  { label: 'Pasaporte', value: 'PASSPORT' },
  { label: 'RUC', value: 'RUC' },
];

export function RegisterPage() {
  const navigate = useNavigate();
  const { setUser, setToken, setLoading, isLoading } = useAppStore();
  const { notifications, addNotification, removeNotification } = useNotification();

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    docType: 'CI',
    docNum: '',
    specialization: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!formData.name.trim()) {
      addNotification('El nombre es requerido', 'error');
      return;
    }

    if (!validateEmail(formData.email)) {
      addNotification('Email inválido', 'error');
      return;
    }

    if (!validatePhone(formData.phone)) {
      addNotification('Teléfono inválido (ej: +598 99 123 456)', 'error');
      return;
    }

    if (formData.password.length < 6) {
      addNotification('La contraseña debe tener al menos 6 caracteres', 'error');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      addNotification('Las contraseñas no coinciden', 'error');
      return;
    }

    if (!formData.docNum.trim()) {
      addNotification('Número de documento requerido', 'error');
      return;
    }

    setLoading(true);

    try {
      // Simulamos una pequeña demora
      await new Promise(resolve => setTimeout(resolve, 800));

      // Obtener usuarios registrados del localStorage
      const registeredUsers = JSON.parse(
        localStorage.getItem('medconnect_registered_users') || '[]'
      );

      // Verificar si el email ya existe
      if (
        registeredUsers.some(
          (u: any) => u.email.toLowerCase() === formData.email.toLowerCase()
        )
      ) {
        throw new Error('Este email ya está registrado');
      }

      // Verificar si el documento ya existe
      if (
        registeredUsers.some(
          (u: any) =>
            u.docType === formData.docType && u.docNum === formData.docNum
        )
      ) {
        throw new Error('Este documento ya está registrado');
      }

      // Crear nuevo usuario
      const newUser = {
        id: `user_${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        docType: formData.docType,
        docNum: formData.docNum,
        specialization: formData.specialization || 'Paciente',
        password: formData.password, // En producción, usar bcrypt
        createdAt: new Date().toISOString(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`,
      };

      // Guardar usuario en localStorage
      registeredUsers.push(newUser);
      localStorage.setItem(
        'medconnect_registered_users',
        JSON.stringify(registeredUsers)
      );

      // Crear token simulado
      const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Guardar sesión actual
      localStorage.setItem('medconnect_current_user', JSON.stringify(newUser));
      localStorage.setItem('medconnect_token', token);

      // Actualizar store
      setUser(newUser);
      setToken(token);

      logger.info('Registration successful', { email: formData.email });

      addNotification('¡Registro exitoso! Bienvenido a MedConnect', 'success', 2000);

      // Redirigir a home después de 1 segundo
      setTimeout(() => {
        navigate('/');
      }, 1000);

    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al registrarse';
      logger.error('Registration error', { error: message });
      addNotification(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">MedConnect</h1>
          <p className="text-gray-600">Crea tu cuenta</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nombre */}
          <Input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Juan Pérez"
            disabled={isLoading}
            label="Nombre completo"
            required
          />

          {/* Email */}
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            disabled={isLoading}
            label="Email"
            required
          />

          {/* Teléfono */}
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+598 99 123 456"
            disabled={isLoading}
            label="Teléfono"
            required
          />

          {/* Tipo de documento */}
          <Select
            id="docType"
            name="docType"
            value={formData.docType}
            onChange={handleChange}
            options={DOC_TYPES}
            disabled={isLoading}
            label="Tipo de documento"
          />

          {/* Número de documento */}
          <Input
            id="docNum"
            name="docNum"
            type="text"
            value={formData.docNum}
            onChange={handleChange}
            placeholder="1234567"
            disabled={isLoading}
            label="Número de documento"
            required
          />

          {/* Contraseña */}
          <Input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            disabled={isLoading}
            label="Contraseña"
            required
          />

          {/* Confirmar contraseña */}
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="••••••••"
            disabled={isLoading}
            label="Confirmar contraseña"
            required
          />

          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full mt-6"
            variant="primary"
          >
            {isLoading ? 'Registrando...' : 'Registrarse'}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-2 text-sm text-gray-500">O</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Sign in link */}
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link
              to="/login"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        {/* Back link */}
        <div className="mt-6 pt-6 border-t border-gray-200 text-center">
          <Link
            to="/"
            className="text-gray-600 hover:text-gray-700 text-sm transition-colors"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {notifications.map(notification => (
          <Toast
            key={notification.id}
            {...notification}
            onRemove={removeNotification}
          />
        ))}
      </div>
    </div>
  );
}
