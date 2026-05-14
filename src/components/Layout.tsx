/**
 * Layout.tsx – Wrapper base con Navbar y área de contenido principal.
 * id="main-content" para el skip-link de accesibilidad.
 */
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';

export const Layout: React.FC = () => (
  <div className="min-h-screen bg-gray-50 font-sans">
    <Navbar />
    <main
      id="main-content"
      tabIndex={-1}
      className="max-w-5xl mx-auto px-4 py-8 pb-24 sm:pb-8 focus:outline-none"
    >
      <Outlet />
    </main>
  </div>
);
