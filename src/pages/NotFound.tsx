import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';
import { Button } from '../components/Button';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center text-center py-16 px-4">
      <HeartPulse size={56} className="text-brand-400 mb-4" aria-hidden="true" />
      <h1 className="font-display font-bold text-3xl text-gray-900 mb-3">Página no encontrada</h1>
      <p className="text-gray-600 text-lg mb-8 max-w-sm">
        Parece que esta página no existe. No te preocupes, podemos llevarte de vuelta al inicio.
      </p>
      <Button size="lg" onClick={() => navigate('/')}>
        Ir al inicio
      </Button>
    </div>
  );
};
