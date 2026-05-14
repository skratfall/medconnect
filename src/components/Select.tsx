/**
 * Select.tsx
 * Select accesible con label visible y mensaje de error.
 */
import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id?: string;
  label: string;
  options: Option[];
  placeholder?: string;
  error?: string;
}

export const Select: React.FC<SelectProps> = ({
  id = '',
  label,
  options,
  placeholder,
  error,
  name = '',
  className = '',
  ...props
}) => {
  // Generar id desde name si no se proporciona
  const finalId = id || name || Math.random().toString();
  const errorId = `${finalId}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={finalId} className="text-base font-semibold text-gray-800">
        {label}
        {props.required && (
          <span className="text-red-600 ml-1" aria-label="obligatorio">*</span>
        )}
      </label>

      <select
        id={finalId}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={[
          'w-full px-4 py-3 text-base rounded-xl border-2 bg-white text-gray-900',
          'transition-colors duration-150 appearance-none',
          'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500',
          error
            ? 'border-red-500 bg-red-50'
            : 'border-gray-300 hover:border-gray-400',
          className,
        ].join(' ')}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && (
        <p id={errorId} role="alert" className="flex items-center gap-1.5 text-sm text-red-700 font-medium">
          <span aria-hidden="true">⚠️</span>
          {error}
        </p>
      )}
    </div>
  );
};
