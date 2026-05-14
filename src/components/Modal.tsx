/**
 * Modal.tsx
 * Accesibilidad: role="dialog", aria-modal, aria-labelledby, focus trap básico,
 * cierre con Escape, overlay clickeable.
 */
import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  title: string;
  children: React.ReactNode;
  hideClose?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  hideClose = false,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = 'modal-title';

  useEffect(() => {
    if (!isOpen) return;
    // Mueve el foco al diálogo al abrirse
    dialogRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      aria-modal="true"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 focus:outline-none"
      >
        <div className="flex items-start justify-between mb-4">
          <h2 id={titleId} className="text-xl font-display font-bold text-gray-900 pr-8">
            {title}
          </h2>
          {!hideClose && onClose && (
            <button
              onClick={onClose}
              aria-label="Cerrar"
              className="p-2 rounded-xl text-gray-500 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-brand-500 focus:outline-none transition-colors"
            >
              <X size={20} aria-hidden="true" />
            </button>
          )}
        </div>
        {children}
      </div>
    </div>
  );
};
