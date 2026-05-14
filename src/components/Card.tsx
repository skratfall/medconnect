/**
 * Card.tsx – Contenedor visual accesible y reutilizable.
 */
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  onClick?: () => void;
  selected?: boolean;
  role?: string;
  ariaLabel?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  as: Tag = 'div',
  onClick,
  selected,
  role,
  ariaLabel,
}) => {
  const interactive = !!onClick;

  return (
    <Tag
      role={role}
      aria-label={ariaLabel}
      aria-pressed={interactive && selected !== undefined ? selected : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        interactive
          ? (e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      className={[
        'bg-white rounded-2xl shadow-sm border-2 p-5',
        interactive
          ? 'cursor-pointer transition-all duration-150 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2'
          : '',
        selected
          ? 'border-brand-500 bg-brand-50 shadow-md'
          : interactive
          ? 'border-gray-200 hover:border-brand-300'
          : 'border-gray-100',
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  );
};
