/**
 * History.tsx
 * UX Writing: título claro "Mis visitas y documentos", estado vacío empático.
 * Accesibilidad: lista semántica, botones de acción con aria-label descriptivo,
 *   badges de estado con rol textual.
 * Flujo: muestra historial mock o estado vacío con CTA.
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList, CalendarDays, Stethoscope,
  FileText, Download, CalendarPlus, ChevronDown, ChevronUp,
  CheckCircle2, Clock,
} from 'lucide-react';
import { COPY, MOCK_HISTORY } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';

const STATUS_CONFIG = {
  completed: { label: COPY.history.statusLabels.completed, color: 'bg-green-100 text-green-800', icon: CheckCircle2 },
  upcoming:  { label: COPY.history.statusLabels.upcoming,  color: 'bg-blue-100 text-blue-800',  icon: Clock },
  cancelled: { label: COPY.history.statusLabels.cancelled, color: 'bg-gray-100 text-gray-600',  icon: CalendarDays },
};

const MOCK_RECIPE = `
RECETA MÉDICA

Paciente: María González
Médico: Dra. Paola Ruiz – MP 45678
Fecha: 10 de mayo de 2024

─────────────────────────────────
Medicamentos:
1. Ibuprofeno 400mg – 1 tableta cada 8 horas por 5 días. Tomar con comida.
2. Loratadina 10mg – 1 tableta al día por 7 días.
3. Vitamina C 500mg – 1 tableta diaria.

Indicaciones:
• Reposo 2 días.
• Tomar abundante agua.
• Evitar el frío.
• Control en 7 días si no mejora.

─────────────────────────────────
Firma: Dra. P. Ruiz
`.trim();

export const History: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [recipeModal, setRecipeModal] = useState<string | null>(null);
  const { user } = useAppStore();
  const navigate = useNavigate();

  // Si hay usuario usa historial mock; de lo contrario vacío
  const visits = user ? MOCK_HISTORY : [];

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  // ── ESTADO VACÍO ──
  if (visits.length === 0) {
    return (
      <div className="flex flex-col items-center text-center py-16 px-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <ClipboardList size={40} className="text-gray-400" aria-hidden="true" />
        </div>
        <h1 className="font-display font-bold text-2xl text-gray-900 mb-3">
          {COPY.history.empty.title}
        </h1>
        <p className="text-gray-600 text-lg max-w-sm leading-relaxed mb-8">
          {COPY.history.empty.body}
        </p>
        <Button
          size="lg"
          onClick={() => navigate('/agendar')}
          aria-label="Agendar mi primera cita médica"
        >
          <CalendarPlus size={22} aria-hidden="true" />
          {COPY.history.empty.cta}
        </Button>
      </div>
    );
  }

  // ── LISTA DE VISITAS ──
  return (
    <>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <ClipboardList size={28} className="text-brand-600" aria-hidden="true" />
          <h1 className="font-display font-bold text-3xl text-gray-900">
            {COPY.history.title}
          </h1>
        </div>
        <p className="text-gray-600 text-lg mb-8">{COPY.history.subtitle}</p>

        <ul className="space-y-4" role="list" aria-label="Lista de consultas médicas">
          {visits.map((visit) => {
            const status = STATUS_CONFIG[visit.status];
            const StatusIcon = status.icon;
            const isExpanded = expanded === visit.id;

            return (
              <li key={visit.id}>
                <Card className="overflow-hidden">
                  {/* Cabecera de la tarjeta */}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : visit.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`visit-detail-${visit.id}`}
                    className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Stethoscope size={20} className="text-brand-600" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate">{visit.specialty}</p>
                          <p className="text-sm text-gray-500">{visit.doctor}</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${status.color}`}
                        >
                          <StatusIcon size={12} aria-hidden="true" />
                          {status.label}
                        </span>
                        {isExpanded ? (
                          <ChevronUp size={16} className="text-gray-400" aria-hidden="true" />
                        ) : (
                          <ChevronDown size={16} className="text-gray-400" aria-hidden="true" />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} aria-hidden="true" />
                        {formatDate(visit.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} aria-hidden="true" />
                        {visit.time}
                      </span>
                    </div>
                  </button>

                  {/* Detalle expandible */}
                  {isExpanded && (
                    <div
                      id={`visit-detail-${visit.id}`}
                      className="mt-4 pt-4 border-t border-gray-100 animate-[fadeInUp_0.2s_ease]"
                    >
                      <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3 mb-4 leading-relaxed">
                        <strong>Notas:</strong> {visit.notes}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {visit.hasRecipe && (
                          <button
                            onClick={() => setRecipeModal(visit.id)}
                            aria-label={`Ver receta médica de la consulta del ${formatDate(visit.date)}`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
                                       bg-brand-50 border border-brand-200 text-brand-700 font-semibold text-sm
                                       hover:bg-brand-100 transition-colors
                                       focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                          >
                            <FileText size={16} aria-hidden="true" />
                            {COPY.history.viewRecipe}
                          </button>
                        )}

                        {visit.hasResults && (
                          <button
                            aria-label={`Descargar resultados de la consulta del ${formatDate(visit.date)}`}
                            onClick={() => alert('Descarga simulada. En producción aquí se descargará el PDF.')}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
                                       bg-warm-50 border border-warm-200 text-warm-700 font-semibold text-sm
                                       hover:bg-warm-100 transition-colors
                                       focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-400"
                          >
                            <Download size={16} aria-hidden="true" />
                            {COPY.history.downloadResults}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>

        {/* CTA para agendar más */}
        <div className="mt-8 text-center">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/agendar')}
            aria-label="Agendar una nueva cita médica"
          >
            <CalendarPlus size={20} aria-hidden="true" />
            Agendar otra cita
          </Button>
        </div>
      </div>

      {/* Modal de receta */}
      <Modal
        isOpen={!!recipeModal}
        onClose={() => setRecipeModal(null)}
        title="Tu receta médica"
      >
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono leading-relaxed">
            {MOCK_RECIPE}
          </pre>
        </div>
        <Button
          fullWidth
          variant="secondary"
          onClick={() => {
            alert('Descarga simulada. En producción aquí se generará el PDF.');
            setRecipeModal(null);
          }}
        >
          <Download size={18} aria-hidden="true" />
          Descargar receta en PDF
        </Button>
      </Modal>
    </>
  );
};
