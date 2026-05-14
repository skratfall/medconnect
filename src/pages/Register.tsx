/**
 * Register.tsx (MEJORADO)
 * Accesibilidad, validación robusta con React Hook Form + Zod
 * Flujo: Registro exitoso → animación → /agendar
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserPlus, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';
import { COPY } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { UserSchema, UserFormData } from '../utils/validation';
import { authService } from '../services/auth';
import { logger } from '../utils/logger';

export const Register: React.FC = () => {
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const { setUser } = useAppStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm<UserFormData>({
    resolver: zodResolver(UserSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      docType: '',
      docNum: '',
    },
  });

  const onSubmit = async (data: UserFormData) => {
    try {
      setApiError(null);

      // Intentar registro via API
      const response = await authService.register(data);

      if (!response.success) {
        logger.error('Registration failed', response.error);
        setApiError(response.error || 'Error al registrar. Por favor, intenta de nuevo.');
        return;
      }

      // Guardar usuario en el store
      if (response.data?.user) {
        setUser(response.data.user);
        
        // Guardar token si lo proporciona
        if (response.data.token) {
          localStorage.setItem('auth_token', response.data.token);
        }

        logger.info('Registration successful', { userId: response.data.user.id });
        setSuccess(true);
      }
    } catch (err: any) {
      logger.error('Registration error', err);
      setApiError('Error inesperado. Por favor, intenta más tarde.');
    }
  };

  // ── PANTALLA DE ÉXITO ──
  if (success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center text-center py-16 px-4 animate-[fadeInUp_0.4s_ease]"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 size={48} className="text-green-600" aria-hidden="true" />
        </div>
        <h1 className="font-display font-bold text-3xl text-gray-900 mb-3">
          {COPY.register.successTitle}
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-sm leading-relaxed">
          {COPY.register.successBody}
        </p>
        <Button
          size="lg"
          onClick={() => navigate('/agendar')}
          aria-label="Continuar a agendar tu primera cita médica"
        >
          {COPY.register.successCta}
          <ArrowRight size={20} aria-hidden="true" />
        </Button>
      </div>
    );
  }

  // ── FORMULARIO ──
  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <UserPlus size={28} className="text-brand-600" aria-hidden="true" />
          <h1 className="font-display font-bold text-3xl text-gray-900">
            {COPY.register.title}
          </h1>
        </div>
        <p className="text-gray-600 text-lg">{COPY.register.subtitle}</p>
        <p className="text-sm text-gray-500 mt-1">
          Los campos con <span className="text-red-600 font-bold">*</span> son obligatorios.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Formulario de registro"
        className="bg-white rounded-2xl border-2 border-gray-100 p-6 shadow-sm space-y-5"
      >
        {/* Error general del API */}
        {apiError && (
          <div
            role="alert"
            className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg"
          >
            <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-red-800 font-medium">{apiError}</p>
          </div>
        )}

        <fieldset>
          <legend className="sr-only">Información personal</legend>

          <div className="space-y-5">
            <Input
              label={COPY.register.fields.name.label}
              placeholder={COPY.register.fields.name.placeholder}
              error={errors.name?.message}
              required
              autoComplete="name"
              hint="Tal como aparece en tu documento de identidad."
              {...register('name')}
            />

            <Input
              type="email"
              label={COPY.register.fields.email.label}
              placeholder={COPY.register.fields.email.placeholder}
              error={errors.email?.message}
              required
              autoComplete="email"
              inputMode="email"
              {...register('email')}
            />

            <Input
              type="tel"
              label={COPY.register.fields.phone.label}
              placeholder={COPY.register.fields.phone.placeholder}
              error={errors.phone?.message}
              required
              autoComplete="tel"
              inputMode="tel"
              {...register('phone')}
            />
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-semibold text-gray-800 mb-3 block">
            Documento de identidad
          </legend>
          <div className="space-y-4">
            <Select
              label={COPY.register.fields.docType.label}
              placeholder="Selecciona tu tipo de documento"
              options={COPY.register.docTypes.map((d) => ({ value: d.value, label: d.label }))}
              error={errors.docType?.message}
              required
              {...register('docType')}
            />

            <Input
              label={COPY.register.fields.docNum.label}
              placeholder={COPY.register.fields.docNum.placeholder}
              error={errors.docNum?.message}
              required
              inputMode="numeric"
              {...register('docNum')}
            />
          </div>
        </fieldset>

        <Button
          type="submit"
          size="lg"
          fullWidth
          loading={isSubmitting}
          aria-label="Crear mi cuenta en MedConnect"
        >
          <UserPlus size={20} aria-hidden="true" />
          {COPY.register.submit}
        </Button>

        <p className="text-center text-sm text-gray-500">
          {COPY.register.alreadyHave}{' '}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-brand-600 font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
          >
            {COPY.register.login}
          </button>
        </p>
      </form>
    </div>
  );
};
