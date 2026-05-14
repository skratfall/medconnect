/**
 * ProgressBar.tsx – Indicador visual de progreso accesible.
 */
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, label }) => {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      {label && (
        <p className="text-sm font-semibold text-brand-700 mb-1.5">{label}</p>
      )}
      <div
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={label ?? `Paso ${current} de ${total}`}
        className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-brand-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
