/**
 * Onboarding.tsx
 * Tutorial de 3 pasos para usuarios nuevos.
 * UX Writing: lenguaje simple, texto grande, botones claros.
 * Accesibilidad: foco en el diálogo, Escape no cierra (obliga completar o saltar).
 * Flujo: aparece automáticamente al inicio si no se ha visto.
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, ChevronRight, SkipForward } from 'lucide-react';
import { COPY } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';

const STEP_ICONS = ['🏠', '🩺', '🔔'];

export const Onboarding: React.FC = () => {
  const [step, setStep] = useState(0);
  const { setOnboardingSeen } = useAppStore();
  const navigate = useNavigate();
  const steps = COPY.onboarding.steps;
  const current = steps[step];

  const finish = () => {
    setOnboardingSeen();
    navigate('/');
  };

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      finish();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header verde */}
        <div className="bg-brand-600 px-6 pt-8 pb-6 text-white text-center">
          <div className="flex justify-center mb-3">
            <HeartPulse size={40} aria-hidden="true" className="text-white" />
          </div>
          <h1 className="font-display font-bold text-2xl">{COPY.onboarding.title}</h1>
        </div>

        {/* Contenido del paso */}
        <div className="px-6 py-8">
          <ProgressBar
            current={step + 1}
            total={steps.length}
            label={current.step}
          />

          <div
            key={step}
            className="mt-6 text-center animate-[fadeInUp_0.3s_ease]"
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="text-6xl mb-4" aria-hidden="true">
              {STEP_ICONS[step]}
            </div>
            <h2
              id="onboarding-title"
              className="font-display font-bold text-2xl text-gray-900 mb-3 leading-snug"
            >
              {current.heading}
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">{current.body}</p>
          </div>

          {/* Botones */}
          <div className="mt-8 flex flex-col gap-3">
            <Button
              onClick={handleNext}
              size="lg"
              fullWidth
              aria-label={
                step < steps.length - 1
                  ? `${current.cta} – ir al paso ${step + 2} de ${steps.length}`
                  : current.cta
              }
            >
              {current.cta}
              {step < steps.length - 1 && (
                <ChevronRight size={20} aria-hidden="true" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="md"
              fullWidth
              onClick={finish}
              aria-label="Saltar tutorial e ir al inicio"
            >
              <SkipForward size={18} aria-hidden="true" />
              {COPY.onboarding.skipLabel}
            </Button>
          </div>
        </div>

        {/* Indicadores de paso (decorativos) */}
        <div className="flex justify-center gap-2 pb-6" aria-hidden="true">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? 'w-6 bg-brand-600' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
