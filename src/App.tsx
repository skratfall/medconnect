/**
 * App.tsx
 * Configuración de rutas con React Router v6.
 * Flujo completo: /login → /register → / → /onboarding → /agendar → /videollamada → /historial
 * Con Error Boundary para capturar errores no controlados.
 */
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Onboarding } from './pages/Onboarding';
import { Register } from './pages/Register';
import { RegisterPage } from './pages/RegisterPage';
import { Schedule } from './pages/Schedule';
import { VideoCall } from './pages/VideoCall';
import { History } from './pages/History';
import { NotFound } from './pages/NotFound';
import { useAppStore } from './store/useAppStore';

function App() {
  const { user, setUser, setToken } = useAppStore();

  // Restaurar sesión al montar la aplicación
  useEffect(() => {
    const currentUser = localStorage.getItem('medconnect_current_user');
    const token = localStorage.getItem('medconnect_token');

    if (currentUser && token) {
      try {
        const userData = JSON.parse(currentUser);
        setUser(userData);
        setToken(token);
      } catch (err) {
        console.error('Error restoring session:', err);
      }
    }
  }, [setUser, setToken]);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* Autenticación sin Layout */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Onboarding sin Layout (pantalla completa) */}
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Rutas principales con Layout (Navbar + contenido) */}
          <Route element={<Layout />}>
            <Route index path="/"           element={<Home />} />
            <Route path="/registro"         element={<Register />} />
            <Route path="/agendar"          element={<Schedule />} />
            <Route path="/videollamada"     element={<VideoCall />} />
            <Route path="/historial"        element={<History />} />
            <Route path="*"                 element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
