/**
 * Input.tsx
 * Accesibilidad: <label> visible siempre arriba, nunca solo placeholder.
 * Mensajes de error con role="alert" para lectores de pantalla.
 * Estado de error marcado con aria-invalid y aria-describedby.
 */
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id?: string;
  label: string;
  error?: string;
  hint?: string;
}

export const Input: React.FC<InputProps> = ({
  id = '',
  label,
  error,
  hint,
  name = '',
  className = '',
  ...props
}) => {
  // Generar id desde name si no se proporciona
  const finalId = id || name || Math.random().toString();
  const errorId = `${finalId}-error`;
  const hintId  = `${finalId}-hint`;
  const describedBy = [error ? errorId : '', hint ? hintId : ''].filter(Boolean).join(' ');

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={finalId} className="text-base font-semibold text-gray-800">
        {label}
        {props.required && (
          <span className="text-red-600 ml-1" aria-label="obligatorio">*</span>
        )}
      </label>

      {hint && (
        <p id={hintId} className="text-sm text-gray-500 leading-snug">
          {hint}
        </p>
      )}

      <input
        id={finalId}
        aria-invalid={!!error}
        aria-describedby={describedBy || undefined}
        className={[
          'w-full px-4 py-3 text-base rounded-xl border-2 bg-white text-gray-900',
          'placeholder:text-gray-400',
          'transition-colors duration-150',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500',
          error
            ? 'border-red-500 bg-red-50'
            : 'border-gray-300 hover:border-gray-400',
          className,
        ].join(' ')}
        {...props}
      />

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-sm text-red-700 font-medium"
        >
          <span aria-hidden="true">⚠️</span>
          {error}
        </p>
      )}
    </div>
  );
};
