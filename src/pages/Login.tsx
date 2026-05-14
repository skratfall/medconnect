/**
 * pages/Login.tsx
 * Página de login sin base de datos (estado local)
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useNotification } from '../hooks/useNotification';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Toast } from '../components/Toast';
import { logger } from '../utils/logger';

export function Login() {
  const navigate = useNavigate();
  const { setUser, setToken, setLoading, isLoading } = useAppStore();
  const { notifications, addNotification, removeNotification } = useNotification();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.email || !formData.password) {
      addNotification('Por favor completa todos los campos', 'error');
      return;
    }

    if (!formData.email.includes('@')) {
      addNotification('Email inválido', 'error');
      return;
    }

    setLoading(true);

    try {
      // Simulamos una pequeña demora para que se vea más real
      await new Promise(resolve => setTimeout(resolve, 500));

      // Obtener usuarios registrados del localStorage
      const registeredUsers = JSON.parse(
        localStorage.getItem('medconnect_registered_users') || '[]'
      );

      // Buscar usuario por email
      const user = registeredUsers.find(
        (u: any) => u.email.toLowerCase() === formData.email.toLowerCase()
      );

      if (!user) {
        throw new Error('Usuario no encontrado. Por favor regístrate primero.');
      }

      // Validar contraseña (simple comparación - en producción usar bcrypt)
      if (user.password !== formData.password) {
        throw new Error('Contraseña incorrecta');
      }

      // Crear token simulado
      const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Guardar sesión actual en localStorage
      localStorage.setItem('medconnect_current_user', JSON.stringify(user));
      localStorage.setItem('medconnect_token', token);

      // Actualizar store
      setUser(user);
      setToken(token);

      logger.info('Login successful', { email: formData.email });

      addNotification('¡Inicio de sesión exitoso!', 'success', 2000);

      // Redirigir a home después de 1 segundo
      setTimeout(() => {
        navigate('/');
      }, 1000);

    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al iniciar sesión';
      logger.error('Login error', { error: message });
      addNotification(message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">MedConnect</h1>
          <p className="text-gray-600">Inicia sesión en tu cuenta</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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

          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full mt-6"
            variant="primary"
          >
            {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-2 text-sm text-gray-500">O</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Sign up link */}
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            ¿No tienes cuenta?{' '}
            <Link
              to="/register"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>

        {/* Demo mode link */}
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
