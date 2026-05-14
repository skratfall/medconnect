/**
 * Home.tsx
 * Accesibilidad: heading hierarchy (h1→h2→h3), botones grandes (min 44px),
 *   sección "¿Cómo funciona?" con lista ordenada semánticamente.
 * UX Writing: microcopia empática, trust badges, modo demo para pruebas.
 * Flujo: CTA → /registro | Demo → /agendar | Info → scroll in-page.
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeartPulse,
  UserPlus,
  CalendarCheck,
  Video,
  ChevronDown,
  Zap,
  Info,
  ClipboardList,
} from 'lucide-react';
import { COPY } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

const iconMap: Record<string, React.FC<{ size: number; className: string; 'aria-hidden': true }>> = {
  UserPlus: (p) => <UserPlus {...p} />,
  CalendarCheck: (p) => <CalendarCheck {...p} />,
  Video: (p) => <Video {...p} />,
};

export const Home: React.FC = () => {
  const [showHow, setShowHow] = useState(false);
  const { setDemo, user, hasSeenOnboarding } = useAppStore();
  const navigate = useNavigate();

  const handleStart = () => {
    if (user) {
      navigate('/agendar');
    } else {
      navigate('/onboarding');
    }
  };

  const handleDemo = () => {
    setDemo();
    navigate('/agendar');
  };

  if (user) {
    return (
      <>
        {/* ── BIENVENIDA LOGUEADO ── */}
        <section className="text-center py-12 px-4">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg">
              <HeartPulse size={36} className="text-white" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="font-display font-bold text-3xl text-brand-700 leading-none">
                {COPY.appName}
              </div>
              <div className="text-sm text-gray-500 font-medium">{COPY.appTagline}</div>
            </div>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 mb-4 leading-tight">
            ¡Bienvenido, {user.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
            ¿Necesitas agendar una cita? Estamos aquí para ayudarte.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Button size="lg" onClick={handleStart} aria-describedby="cta-hint">
              <CalendarCheck size={22} aria-hidden="true" />
              Agendar cita
            </Button>

            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/historial')}
            >
              <ClipboardList size={20} aria-hidden="true" />
              Ver mis citas
            </Button>
          </div>

          <p id="cta-hint" className="mt-3 text-sm text-gray-500">
            Gestiona todas tus citas médicas en un solo lugar.
          </p>
        </section>

        {/* ── QUICK ACTIONS ── */}
        <section className="mt-4 mb-10">
          <h2 className="font-display font-bold text-2xl text-gray-900 text-center mb-6">
            Acciones rápidas
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/agendar')}
              className="bg-white rounded-2xl border-2 border-gray-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center">
                <CalendarCheck size={28} className="text-brand-600" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Nueva cita</h3>
              <p className="text-gray-600 text-sm">Agenda una consulta médica</p>
            </button>

            <button
              onClick={() => navigate('/historial')}
              className="bg-white rounded-2xl border-2 border-gray-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
                <ClipboardList size={28} className="text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Mis citas</h3>
              <p className="text-gray-600 text-sm">Revisa tu historial</p>
            </button>

            <button
              onClick={() => navigate('/videollamada')}
              className="bg-white rounded-2xl border-2 border-gray-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center">
                <Video size={28} className="text-purple-600" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Videollamada</h3>
              <p className="text-gray-600 text-sm">Inicia una consulta virtual</p>
            </button>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {/* ── HERO SIN USUARIO ── */}
      <section className="text-center py-12 px-4">
        {/* Logo */}
        <div className="flex justify-center items-center gap-3 mb-6">
          <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center shadow-lg">
            <HeartPulse size={36} className="text-white" aria-hidden="true" />
          </div>
          <div className="text-left">
            <div className="font-display font-bold text-3xl text-brand-700 leading-none">
              {COPY.appName}
            </div>
            <div className="text-sm text-gray-500 font-medium">{COPY.appTagline}</div>
          </div>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 mb-4 leading-tight">
          {COPY.home.hero}
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
          {COPY.home.heroSub}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Button size="lg" onClick={handleStart} aria-describedby="cta-hint">
            <HeartPulse size={22} aria-hidden="true" />
            {COPY.home.ctaPrimary}
          </Button>

          <Button
            variant="secondary"
            size="lg"
            onClick={handleDemo}
            aria-label="Modo demo: acceder directamente a la pantalla de agendar sin registrarse"
          >
            <Zap size={20} aria-hidden="true" />
            {COPY.home.ctaDemo}
          </Button>
        </div>

        <p id="cta-hint" className="mt-3 text-sm text-gray-500">
          Sin cuenta todavía? Usa el modo demo para explorar.
        </p>

        {/* Cómo funciona */}
        <button
          onClick={() => setShowHow(true)}
          className="mt-6 inline-flex items-center gap-1.5 text-brand-600 font-semibold text-base
                     hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg px-2 py-1"
          aria-expanded={showHow}
          aria-controls="how-modal"
        >
          <Info size={18} aria-hidden="true" />
          {COPY.home.howItWorks}
          <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${showHow ? 'rotate-180' : ''}`} />
        </button>
      </section>

      {/* ── TRUST BADGES ── */}
      <section aria-label="Por qué confiar en MedConnect" className="mt-2 mb-10">
        <ul className="flex flex-wrap justify-center gap-3" role="list">
          {COPY.home.trustBadges.map((badge) => (
            <li
              key={badge}
              className="bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm"
            >
              {badge}
            </li>
          ))}
        </ul>
      </section>

      {/* ── PASOS RÁPIDOS ── */}
      <section aria-labelledby="steps-heading" className="mt-4">
        <h2
          id="steps-heading"
          className="font-display font-bold text-2xl text-gray-900 text-center mb-6"
        >
          Tres pasos para tu consulta
        </h2>

        <ol className="grid sm:grid-cols-3 gap-4 list-none" role="list">
          {COPY.home.howSteps.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <li
                key={s.title}
                className="bg-white rounded-2xl border-2 border-gray-100 p-6 flex flex-col items-center text-center gap-3 shadow-sm"
              >
                <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center">
                  <Icon size={28} className="text-brand-600" aria-hidden={true} />
                </div>
                <div className="w-7 h-7 rounded-full bg-brand-600 text-white text-sm font-bold flex items-center justify-center -mt-1">
                  {i + 1}
                </div>
                <h3 className="font-display font-bold text-lg text-gray-900">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ── CTA BOTTOM ── */}
      <section className="mt-12 text-center bg-brand-600 rounded-3xl p-8 text-white">
        <h2 className="font-display font-bold text-2xl mb-3">
          ¿Listo para hablar con un médico?
        </h2>
        <p className="text-brand-100 mb-6 text-lg">Es gratis registrarse. Sin filas. Sin esperas largas.</p>
        <Button
          variant="secondary"
          size="lg"
          onClick={handleStart}
        >
          <HeartPulse size={22} aria-hidden="true" />
          {COPY.home.ctaPrimary}
        </Button>
      </section>

      {/* ── MODAL CÓMO FUNCIONA ── */}
      <Modal
        isOpen={showHow}
        onClose={() => setShowHow(false)}
        title="¿Cómo funciona MedConnect?"
      >
        <div id="how-modal">
          <ol className="space-y-4 mt-2">
            {COPY.home.howSteps.map((s, i) => {
              const Icon = iconMap[s.icon];
              return (
                <li key={s.title} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center">
                    <Icon size={20} className="text-brand-600" aria-hidden={true} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{i + 1}. {s.title}</p>
                    <p className="text-gray-600 text-sm mt-0.5">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="mt-6">
            <Button
              fullWidth
              onClick={() => {
                setShowHow(false);
                handleStart();
              }}
            >
              <HeartPulse size={20} aria-hidden="true" />
              {COPY.home.ctaPrimary}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
