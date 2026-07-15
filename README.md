# MedConnect - Plataforma de Telemedicina

<div align="center">
     <img src="public/favicon.svg" width="190" alt="MedConnect Logo" />
</div>

---

Una aplicación moderna de telemedicina construida con **React**, **TypeScript**, y **Vite**. Permite a usuarios agendar citas médicas y realizar consultas por videollamada.

## 🚀 Características

- ✅ **Sistema de citas inteligente** - Agenda consultas médicas por especialidad
- ✅ **Videollamadas** - Consultas médicas en tiempo real
- ✅ **Historial médico** - Registro de todas tus citas
- ✅ **Autenticación segura** - JWT tokens y persistencia
- ✅ **Diseño responsivo** - Mobile-first con Tailwind CSS
- ✅ **Accesibilidad WCAG** - Cumple estándares de accesibilidad
- ✅ **Logging centralizado** - Sistema de debugging integrado
- ✅ **Manejo de errores** - Error Boundary para máxima confiabilidad

## 📋 Requisitos Previos

- Node.js 18+
- npm 9+

## 🛠️ Instalación

```bash
# Clonar repositorio
git clone <repo-url>
cd medconnect

# Instalar dependencias
npm install

# Crear archivo .env con variables
cp .env.example .env
```

## 📝 Configuración

Crear archivo `.env` en la raíz del proyecto:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_TIMEOUT=5000
VITE_ENABLE_DEMO_MODE=true
```

Ver [.env.example](.env.example) para todas las opciones disponibles.

## 🚀 Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# Acceder en http://localhost:5173
```

## 🔨 Build

```bash
# Compilar TypeScript y crear bundle de producción
npm run build

# Ver preview de la build
npm run preview
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Ejecutar tests con coverage
npm test -- --coverage
```

## 📁 Estructura del Proyecto

```
src/
├── components/       # Componentes reutilizables
│   ├── Button.tsx
│   ├── ErrorBoundary.tsx
│   ├── Toast.tsx
│   └── ...
├── pages/           # Páginas/Vistas principales
│   ├── Home.tsx
│   ├── Register.tsx
│   ├── Schedule.tsx
│   └── ...
├── services/        # Servicios API centralizados
│   ├── api.ts
│   ├── auth.ts
│   └── appointments.ts
├── store/          # Estado global (Zustand)
│   └── useAppStore.ts
├── hooks/          # Custom hooks
│   ├── useNotification.ts
│   └── useAsync.ts
├── types/          # Tipos TypeScript globales
│   └── index.ts
├── utils/          # Utilidades
│   ├── logger.ts
│   ├── validation.ts
│   └── ...
├── constants.ts    # Constantes y copy
├── App.tsx         # Componente raíz
└── main.tsx        # Entry point
```

## 🏗️ Arquitectura

### Flujo de Datos

```
UI Components → Hooks (useAppStore, useNotification)
                     ↓
                Services (auth, appointments)
                     ↓
                API Client
                     ↓
                Backend API
```

### Gestión de Estado

- **Zustand** - Estado global persistente
- **React Hook Form** - Gestión de formularios
- **Custom Hooks** - Lógica reutilizable

### Validación

- **Zod** - Esquemas de validación tipados
- **React Hook Form** - Integración con resolvers

## 🔒 Seguridad

- ✅ Validación de datos en el cliente y servidor
- ✅ JWT tokens con localStorage
- ✅ HTTPS recomendado en producción
- ✅ Sanitización de inputs
- ✅ CORS configurado

## 📊 Logging

Sistema centralizado de logging para debugging:

```typescript
import { logger } from './utils/logger';

logger.info('Usuario registrado', { userId: 123 });
logger.error('Error al obtener citas', error);
logger.warn('API lenta', { duration: 5000 });
```

## 🐛 Error Handling

Los errores no controlados se capturan automáticamente con **Error Boundary**:

```typescript
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

## 🤝 Contribuir

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 👥 Soporte

Para soporte, abre un issue en el repositorio o contacta a Discord <div aling="left">
 <a href="https://discord.com/users/742371315859587094" target="_blank">
    <img src="https://img.shields.io/static/v1?message=Discord&logo=discord&label=&color=7289DA&logoColor=white&labelColor=&style=for-the-badge" height="40" alt="discord logo"  />
  </a>
  </div>

---

**Última actualización:** 14 de mayo de 2026
