/**
 * VideoCall.tsx
 * UX Writing: mensajes de estado claros en lenguaje simple.
 * Accesibilidad: botones con texto + icono, live region para cambios de estado,
 *   confirmación antes de finalizar.
 * Flujo: connecting → connected → ended → /historial
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Video, VideoOff, Mic, MicOff, PhoneOff,
  Wifi, WifiOff, CheckCircle2, ArrowRight, AlertTriangle,
  UserCircle2,
} from 'lucide-react';
import { COPY } from '../constants';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

type CallState = 'connecting' | 'connected' | 'ended';

export const VideoCall: React.FC = () => {
  const [callState, setCallState] = useState<CallState>('connecting');
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [weakSignal, setWeakSignal] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const { user } = useAppStore();
  const navigate = useNavigate();

  // Simula conexión: 3 seg → connected
  useEffect(() => {
    if (callState === 'connecting') {
      const t = setTimeout(() => setCallState('connected'), 3000);
      return () => clearTimeout(t);
    }
  }, [callState]);

  // Simula señal débil aleatoria mientras está conectado
  useEffect(() => {
    if (callState !== 'connected') return;
    const t = setTimeout(() => setWeakSignal(true), 8000);
    const t2 = setTimeout(() => setWeakSignal(false), 12000);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [callState]);

  // Contador de tiempo en llamada
  useEffect(() => {
    if (callState !== 'connected') return;
    const iv = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(iv);
  }, [callState]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const handleEndCall = () => {
    setShowEndConfirm(false);
    setCallState('ended');
  };

  // ── PANTALLA POST-LLAMADA ──
  if (callState === 'ended') {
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
          {COPY.video.postCallTitle}
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-sm leading-relaxed">
          {COPY.video.postCallBody}
        </p>
        <Button
          size="lg"
          onClick={() => navigate('/historial')}
          aria-label="Ver mis visitas y documentos"
        >
          {COPY.video.postCallCta}
          <ArrowRight size={20} aria-hidden="true" />
        </Button>
      </div>
    );
  }

  // ── VIDEOLLAMADA ──
  return (
    <>
      <div className="max-w-2xl mx-auto">
        <h1 className="font-display font-bold text-2xl text-gray-900 mb-2">
          Videollamada médica
        </h1>

        {/* Banner de señal débil */}
        {weakSignal && (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-4 flex items-start gap-3 bg-amber-50 border-2 border-amber-400 rounded-2xl p-4"
          >
            <WifiOff size={22} className="text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-amber-800 font-semibold">{COPY.errors.weakSignal}</p>
          </div>
        )}

        {/* Área de video principal */}
        <div className="relative bg-gray-900 rounded-3xl overflow-hidden aspect-video mb-4">
          {/* Video del médico (simulado) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            {callState === 'connecting' ? (
              <>
                <div className="w-16 h-16 border-4 border-brand-400 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <p className="text-white text-center text-lg font-semibold px-4 max-w-xs leading-relaxed">
                  {COPY.video.connecting}
                </p>
              </>
            ) : (
              <>
                {/* Avatar médico simulado */}
                <div className="w-24 h-24 bg-brand-700 rounded-full flex items-center justify-center border-4 border-brand-400">
                  <UserCircle2 size={56} className="text-brand-200" aria-hidden="true" />
                </div>
                <p className="text-white font-semibold text-lg">Dr. Carlos Ramírez</p>
                <p className="text-brand-300 text-sm">Médico General</p>
              </>
            )}
          </div>

          {/* Indicador de señal */}
          <div className="absolute top-3 right-3">
            {weakSignal ? (
              <div className="flex items-center gap-1 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                <WifiOff size={12} aria-hidden="true" />
                <span>Señal débil</span>
              </div>
            ) : callState === 'connected' ? (
              <div className="flex items-center gap-1 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                <Wifi size={12} aria-hidden="true" />
                <span>Conectado</span>
              </div>
            ) : null}
          </div>

          {/* Temporizador */}
          {callState === 'connected' && (
            <div
              className="absolute top-3 left-3 bg-black/60 text-white text-sm font-mono font-bold px-3 py-1 rounded-full"
              aria-label={`Tiempo de llamada: ${formatTime(elapsed)}`}
            >
              {formatTime(elapsed)}
            </div>
          )}

          {/* Vista previa propia (pequeña) */}
          <div className="absolute bottom-3 right-3 w-24 h-16 bg-gray-700 rounded-xl border-2 border-gray-600 overflow-hidden flex items-center justify-center">
            {cameraOn ? (
              <div className="flex flex-col items-center gap-1">
                <UserCircle2 size={24} className="text-gray-300" aria-hidden="true" />
                <span className="text-gray-300 text-xs">{user?.name?.split(' ')[0] ?? 'Tú'}</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-1">
                <VideoOff size={20} className="text-gray-400" aria-hidden="true" />
                <span className="text-gray-400 text-xs">Cámara apagada</span>
              </div>
            )}
          </div>
        </div>

        {/* Estado voz a texto (live region) */}
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {callState === 'connecting' && COPY.video.connecting}
          {callState === 'connected' && COPY.video.statusMessages.doctorJoined}
          {weakSignal && COPY.video.statusMessages.weakSignal}
        </div>

        {/* Estado visible */}
        {callState === 'connected' && (
          <p className="text-center text-gray-600 mb-4 font-medium">
            🟢 {COPY.video.connected}
          </p>
        )}
        {callState === 'connecting' && (
          <p className="text-center text-gray-500 mb-4 flex items-center justify-center gap-2">
            <AlertTriangle size={16} className="text-amber-500" aria-hidden="true" />
            {COPY.video.statusMessages.checkingDevices}
          </p>
        )}

        {/* Controles */}
        <div className="flex justify-center items-center gap-3 flex-wrap">
          {/* Cámara */}
          <button
            onClick={() => setCameraOn((v) => !v)}
            aria-pressed={!cameraOn}
            aria-label={cameraOn ? COPY.video.controls.cameraOn : COPY.video.controls.cameraOff}
            className={[
              'flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border-2 transition-all min-w-[90px]',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
              cameraOn
                ? 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                : 'bg-gray-800 border-gray-700 text-white',
            ].join(' ')}
          >
            {cameraOn ? (
              <Video size={24} aria-hidden="true" />
            ) : (
              <VideoOff size={24} aria-hidden="true" />
            )}
            <span className="text-xs font-semibold">
              {cameraOn ? COPY.video.controls.cameraOn : COPY.video.controls.cameraOff}
            </span>
          </button>

          {/* Micrófono */}
          <button
            onClick={() => setMicOn((v) => !v)}
            aria-pressed={!micOn}
            aria-label={micOn ? COPY.video.controls.micOn : COPY.video.controls.micOff}
            className={[
              'flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border-2 transition-all min-w-[90px]',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
              micOn
                ? 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                : 'bg-gray-800 border-gray-700 text-white',
            ].join(' ')}
          >
            {micOn ? (
              <Mic size={24} aria-hidden="true" />
            ) : (
              <MicOff size={24} aria-hidden="true" />
            )}
            <span className="text-xs font-semibold">
              {micOn ? COPY.video.controls.micOn : COPY.video.controls.micOff}
            </span>
          </button>

          {/* Finalizar */}
          <button
            onClick={() => setShowEndConfirm(true)}
            aria-label={COPY.video.controls.endCall}
            className={[
              'flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border-2 transition-all min-w-[90px]',
              'bg-red-600 border-red-600 text-white hover:bg-red-700',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500',
            ].join(' ')}
          >
            <PhoneOff size={24} aria-hidden="true" />
            <span className="text-xs font-semibold">{COPY.video.controls.endCall}</span>
          </button>
        </div>

        {/* Tips de dispositivo */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <p className="text-blue-800 font-semibold mb-2 text-sm">Consejos para mejor calidad:</p>
          <ul className="text-blue-700 text-sm space-y-1 list-disc list-inside">
            <li>Ubícate en un lugar con buena luz (de frente a una ventana).</li>
            <li>Conecta a WiFi si puedes, tendrás mejor señal.</li>
            <li>Habla despacio y claro para que el médico te entienda bien.</li>
          </ul>
        </div>
      </div>

      {/* Modal de confirmación para finalizar */}
      <Modal
        isOpen={showEndConfirm}
        onClose={() => setShowEndConfirm(false)}
        title={COPY.video.endConfirm}
      >
        <p className="text-gray-600 mb-6">
          Si finalizas la llamada, la consulta quedará registrada en tus visitas.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="danger" fullWidth onClick={handleEndCall}>
            <PhoneOff size={18} aria-hidden="true" />
            {COPY.video.endConfirmYes}
          </Button>
          <Button variant="secondary" fullWidth onClick={() => setShowEndConfirm(false)}>
            {COPY.video.endConfirmNo}
          </Button>
        </div>
      </Modal>
    </>
  );
};
