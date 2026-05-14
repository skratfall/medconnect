/**
 * Schedule.tsx
 * UX Writing: especialidades en lenguaje claro y cotidiano.
 * Accesibilidad: tarjetas seleccionables con role="radio" en grupo,
 *   calendario simple con aria-labels, errores descriptivos.
 * Flujo: Especialidad → Fecha → Hora → Confirmar → Success → /historial
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarDays, Clock, CheckCircle2, ArrowRight,
  Heart, Pill, Thermometer, Scan, Brain, Stethoscope,
} from 'lucide-react';
import { COPY } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

// Mapa de iconos para especialidades
const SPEC_ICONS: Record<string, React.FC<{ size: number; 'aria-hidden': true; className: string }>> = {
  Heart:       (p) => <Heart {...p} />,
  Pill:        (p) => <Pill {...p} />,
  Thermometer: (p) => <Thermometer {...p} />,
  Scan:        (p) => <Scan {...p} />,
  Brain:       (p) => <Brain {...p} />,
  Stethoscope: (p) => <Stethoscope {...p} />,
};

// Genera los próximos 7 días
function getNextDays(n: number): { label: string; value: string; dayName: string }[] {
  const days = [];
  const now = new Date();
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const monthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  for (let i = 1; i <= n; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    days.push({
      value: d.toISOString().split('T')[0],
      label: `${d.getDate()} ${monthNames[d.getMonth()]}`,
      dayName: dayNames[d.getDay()],
    });
  }
  return days;
}

export const Schedule: React.FC = () => {
  const [specialty, setSpecialty] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ specialty?: string; date?: string; time?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { setAppointment, user } = useAppStore();
  const navigate = useNavigate();

  const days = getNextDays(7);
  const specialties = COPY.schedule.specialties;
  const timeSlots = COPY.schedule.timeSlots;

  const selectedSpecialtyLabel = specialties.find((s) => s.id === specialty)?.label ?? '';
  const selectedDateLabel = days.find((d) => d.value === date)
    ? `${days.find((d) => d.value === date)!.dayName} ${days.find((d) => d.value === date)!.label}`
    : '';

  const handleSubmit = async () => {
    const errs: typeof fieldErrors = {};
    if (!specialty) errs.specialty = COPY.schedule.noSpecialty;
    if (!date) errs.date = COPY.schedule.noDate;
    if (!time) errs.time = COPY.schedule.noTime;
    setFieldErrors(errs);

    if (Object.keys(errs).length > 0) {
      // Foco al primer error
      const firstErr = Object.keys(errs)[0];
      document.getElementById(`section-${firstErr}`)?.focus();
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setAppointment({ specialty, specialtyLabel: selectedSpecialtyLabel, date, time, userId: user?.id || 'demo' });
    setSuccess(true);
  };

  // ── PANTALLA DE ÉXITO ──
  if (success) {
    const successText = COPY.schedule.successBody(selectedDateLabel, time);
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
          {COPY.schedule.successTitle}
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-sm leading-relaxed">{successText}</p>

        <div className="bg-brand-50 border-2 border-brand-200 rounded-2xl p-4 mb-8 w-full max-w-sm text-left space-y-2">
          <div className="flex items-center gap-2 text-brand-800 font-semibold">
            <Stethoscope size={18} aria-hidden="true" />
            <span>{selectedSpecialtyLabel}</span>
          </div>
          <div className="flex items-center gap-2 text-brand-700">
            <CalendarDays size={18} aria-hidden="true" />
            <span>{selectedDateLabel}</span>
          </div>
          <div className="flex items-center gap-2 text-brand-700">
            <Clock size={18} aria-hidden="true" />
            <span>{time}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
          <Button
            size="lg"
            fullWidth
            onClick={() => navigate('/videollamada')}
            aria-label="Unirme a la videollamada ahora"
          >
            Unirme ahora
            <ArrowRight size={20} aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            onClick={() => navigate('/historial')}
          >
            {COPY.schedule.successCta}
          </Button>
        </div>
      </div>
    );
  }

  // ── FORMULARIO PRINCIPAL ──
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="font-display font-bold text-3xl text-gray-900 mb-2">
          {COPY.schedule.title}
        </h1>
        <p className="text-gray-600 text-lg">{COPY.schedule.subtitle}</p>
      </div>

      {/* ── ESPECIALIDADES ── */}
      <section aria-labelledby="section-specialty">
        <h2
          id="section-specialty"
          tabIndex={-1}
          className="font-display font-semibold text-xl text-gray-900 mb-4 focus:outline-none"
        >
          1. ¿Qué tipo de médico necesitas?
        </h2>

        {fieldErrors.specialty && (
          <p role="alert" className="text-red-700 font-semibold mb-3 flex items-center gap-1.5">
            <span aria-hidden="true">⚠️</span> {fieldErrors.specialty}
          </p>
        )}

        <div
          role="radiogroup"
          aria-label="Elige una especialidad médica"
          aria-required="true"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {specialties.map((s) => {
            const Icon = SPEC_ICONS[s.icon];
            const isSelected = specialty === s.id;
            return (
              <Card
                key={s.id}
                role="radio"
                selected={isSelected}
                onClick={() => {
                  setSpecialty(s.id);
                  setFieldErrors((e) => ({ ...e, specialty: undefined }));
                }}
                ariaLabel={`${s.label}: ${s.desc}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-brand-600' : 'bg-brand-100'
                    }`}
                  >
                    <Icon
                      size={22}
                      aria-hidden={true}
                      className={isSelected ? 'text-white' : 'text-brand-600'}
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{s.label}</p>
                    <p className="text-sm text-gray-500 mt-0.5 leading-snug">{s.desc}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ── FECHA ── */}
      <section aria-labelledby="section-date">
        <h2
          id="section-date"
          tabIndex={-1}
          className="font-display font-semibold text-xl text-gray-900 mb-4 focus:outline-none"
        >
          2. {COPY.schedule.selectDate}
        </h2>

        {fieldErrors.date && (
          <p role="alert" className="text-red-700 font-semibold mb-3 flex items-center gap-1.5">
            <span aria-hidden="true">⚠️</span> {fieldErrors.date}
          </p>
        )}

        <div
          role="radiogroup"
          aria-label="Elige el día de tu cita"
          aria-required="true"
          className="flex gap-2 overflow-x-auto pb-2"
        >
          {days.map((d) => (
            <button
              key={d.value}
              role="radio"
              aria-checked={date === d.value}
              aria-label={`${d.dayName} ${d.label}`}
              onClick={() => {
                setDate(d.value);
                setTime('');
                setFieldErrors((e) => ({ ...e, date: undefined }));
              }}
              className={[
                'flex-shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-xl border-2 min-w-[72px]',
                'transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                date === d.value
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-brand-300',
              ].join(' ')}
            >
              <span className="text-xs font-semibold opacity-75">{d.dayName}</span>
              <span className="text-base font-bold">{d.label.split(' ')[0]}</span>
              <span className="text-xs">{d.label.split(' ')[1]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── HORA ── */}
      {date && (
        <section aria-labelledby="section-time">
          <h2
            id="section-time"
            tabIndex={-1}
            className="font-display font-semibold text-xl text-gray-900 mb-4 focus:outline-none"
          >
            3. {COPY.schedule.selectTime}
          </h2>

          {fieldErrors.time && (
            <p role="alert" className="text-red-700 font-semibold mb-3 flex items-center gap-1.5">
              <span aria-hidden="true">⚠️</span> {fieldErrors.time}
            </p>
          )}

          <div
            role="radiogroup"
            aria-label="Elige la hora de tu cita"
            className="grid grid-cols-4 sm:grid-cols-8 gap-2"
          >
            {timeSlots.map((t) => (
              <button
                key={t}
                role="radio"
                aria-checked={time === t}
                aria-label={`${t} horas`}
                onClick={() => {
                  setTime(t);
                  setFieldErrors((e) => ({ ...e, time: undefined }));
                }}
                className={[
                  'py-2.5 px-2 rounded-xl border-2 text-sm font-semibold transition-all',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                  time === t
                    ? 'bg-brand-600 border-brand-600 text-white'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-brand-300',
                ].join(' ')}
              >
                {t}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── RESUMEN Y CONFIRMAR ── */}
      {specialty && date && time && (
        <div className="bg-brand-50 border-2 border-brand-200 rounded-2xl p-4 space-y-1.5">
          <p className="font-semibold text-brand-800 text-base">Tu cita seleccionada:</p>
          <p className="text-brand-700 flex items-center gap-2">
            <Stethoscope size={16} aria-hidden="true" /> {selectedSpecialtyLabel}
          </p>
          <p className="text-brand-700 flex items-center gap-2">
            <CalendarDays size={16} aria-hidden="true" /> {selectedDateLabel}
          </p>
          <p className="text-brand-700 flex items-center gap-2">
            <Clock size={16} aria-hidden="true" /> {time}
          </p>
        </div>
      )}

      <Button
        size="lg"
        fullWidth
        onClick={handleSubmit}
        loading={loading}
        aria-label="Confirmar y agendar mi cita médica"
      >
        <CalendarDays size={22} aria-hidden="true" />
        {COPY.schedule.submit}
      </Button>
    </div>
  );
};
