/**
 * Navbar.tsx
 * Navegación principal. Iconos siempre acompañados de texto.
 * skip-link para navegación por teclado (buen patrón de accesibilidad).
 */
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { HeartPulse, CalendarDays, ClipboardList, LogOut, Home, LogIn, UserPlus } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { COPY } from '../constants';

const navItems = [
  { to: '/',         icon: Home,          label: COPY.nav.home },
  { to: '/agendar',  icon: CalendarDays,  label: COPY.nav.schedule },
  { to: '/historial',icon: ClipboardList, label: COPY.nav.history },
];

export const Navbar: React.FC = () => {
  const { user, logout } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    localStorage.removeItem('medconnect_current_user');
    localStorage.removeItem('medconnect_token');
    navigate('/login');
  };

  return (
    <>
      {/* Skip link para accesibilidad por teclado */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50
                   bg-brand-600 text-white px-4 py-2 rounded-lg font-semibold"
      >
        Ir al contenido principal
      </a>

      <header className="bg-white border-b-2 border-gray-100 sticky top-0 z-40">
        <nav
          aria-label="Navegación principal"
          className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between"
        >
          {/* Logo */}
          <NavLink
            to="/"
            aria-label="MedConnect – Ir al inicio"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg p-1"
          >
            <HeartPulse className="text-brand-600" size={28} aria-hidden="true" />
            <span className="font-display font-bold text-xl text-brand-700">
              {COPY.appName}
            </span>
          </NavLink>

          {/* Desktop nav */}
          <ul className="hidden sm:flex items-center gap-1" role="list">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    [
                      'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
                    ].join(' ')
                  }
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* User + logout / Login + Register */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="hidden sm:block text-sm text-gray-600 font-medium">
                  Hola, {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={handleLogout}
                  aria-label="Cerrar sesión"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-gray-600
                             hover:bg-red-50 hover:text-red-700 transition-colors
                             focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <LogOut size={18} aria-hidden="true" />
                  <span className="hidden sm:inline">Salir</span>
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-gray-600
                             hover:bg-gray-100 hover:text-gray-900 transition-colors
                             focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <LogIn size={18} aria-hidden="true" />
                  Iniciar sesión
                </NavLink>
                <NavLink
                  to="/register"
                  className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold 
                             bg-brand-600 text-white hover:bg-brand-700 transition-colors
                             focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <UserPlus size={18} aria-hidden="true" />
                  Registrarse
                </NavLink>
                {/* Mobile: only Register button */}
                <NavLink
                  to="/register"
                  className="sm:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold 
                             bg-brand-600 text-white hover:bg-brand-700 transition-colors
                             focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <UserPlus size={18} aria-hidden="true" />
                </NavLink>
              </>
            )}
          </div>
        </nav>

        {/* Mobile bottom nav */}
        <nav
          aria-label="Navegación móvil"
          className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-100 z-40"
        >
          <ul className="flex justify-around" role="list">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to} className="flex-1">
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    [
                      'flex flex-col items-center gap-0.5 py-2 px-1 text-xs font-semibold transition-colors',
                      'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
                      isActive ? 'text-brand-700' : 'text-gray-500',
                    ].join(' ')
                  }
                >
                  <Icon size={22} aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
};
