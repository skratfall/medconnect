# Guía de Desarrollo

Esta guía describe cómo trabajar con MedConnect después de las mejoras implementadas.

## 📚 Tabla de Contenidos

- [Configuración Inicial](#configuración-inicial)
- [Crear Servicios API](#crear-servicios-api)
- [Crear Formularios](#crear-formularios)
- [Usar el Store](#usar-el-store)
- [Logging](#logging)
- [Testing](#testing)
- [Buenas Prácticas](#buenas-prácticas)

---

## Configuración Inicial

### 1. Instalar dependencias
```bash
npm install
```

### 2. Crear archivo .env
```bash
cp .env.example .env
```

### 3. Iniciar desarrollo
```bash
npm run dev
```

---

## Crear Servicios API

### Estructura
Los servicios viven en `src/services/` y usan el cliente HTTP centralizado.

### Ejemplo: Crear servicio de Usuarios

```typescript
// src/services/users.ts
import { apiClient } from './api';
import { User, ApiResponse } from '../types';
import { logger } from '../utils/logger';

class UserService {
  async getUserById(id: string): Promise<ApiResponse<User>> {
    logger.debug('Fetching user', { id });
    return apiClient.get<User>(`/users/${id}`);
  }

  async updateUser(id: string, data: Partial<User>): Promise<ApiResponse<User>> {
    logger.info('Updating user', { id });
    return apiClient.put<User>(`/users/${id}`, data);
  }
}

export const userService = new UserService();
```

### Usar en componentes
```typescript
import { userService } from '../services/users';

const response = await userService.getUserById('123');
if (response.success) {
  setUser(response.data);
} else {
  showError(response.error);
}
```

---

## Crear Formularios

### 1. Definir esquema de validación

```typescript
// src/utils/validation.ts
import { z } from 'zod';

export const BlogPostSchema = z.object({
  title: z.string()
    .min(5, 'El título debe tener al menos 5 caracteres')
    .max(200),
  content: z.string()
    .min(10, 'El contenido debe tener al menos 10 caracteres'),
  tags: z.array(z.string()).min(1, 'Al menos una etiqueta requerida'),
});

export type BlogPostFormData = z.infer<typeof BlogPostSchema>;
```

### 2. Crear componente de formulario

```typescript
// src/pages/CreatePost.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BlogPostSchema, BlogPostFormData } from '../utils/validation';

export const CreatePost: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BlogPostFormData>({
    resolver: zodResolver(BlogPostSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data: BlogPostFormData) => {
    try {
      const response = await postService.create(data);
      if (response.success) {
        showSuccess('Post creado');
        navigate('/posts');
      } else {
        showError(response.error);
      }
    } catch (err) {
      logger.error('Error creating post', err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} />
      {errors.title && <span>{errors.title.message}</span>}

      <textarea {...register('content')} />
      {errors.content && <span>{errors.content.message}</span>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Guardando...' : 'Crear Post'}
      </button>
    </form>
  );
};
```

---

## Usar el Store

### Acceder al estado

```typescript
import { useAppStore } from '../store/useAppStore';

export const MyComponent = () => {
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);
  
  return <div>{user?.name}</div>;
};
```

### Gestionar errores globales

```typescript
const { error, setError, clearError } = useAppStore();

// Mostrar error
setError('Algo salió mal');

// Limpiar error
clearError();
```

### Gestionar carga

```typescript
const { isLoading, setLoading } = useAppStore();

// Activar indicador de carga
setLoading(true);

// Hacer operación async
await someAsyncOperation();

setLoading(false);
```

---

## Logging

### Niveles de Log

```typescript
import { logger } from '../utils/logger';

// DEBUG - Información muy detallada
logger.debug('Estado actual', state);

// INFO - Eventos importantes
logger.info('Usuario registrado', { userId: '123' });

// WARN - Advertencias
logger.warn('API respondió lento', { duration: 5000 });

// ERROR - Errores
logger.error('Error de conexión', error);
```

### Consultar logs

```typescript
// Obtener todos los logs
const logs = logger.getLogs();
console.log(logs);

// Limpiar logs
logger.clearLogs();

// Cambiar nivel
import { LogLevel } from '../utils/logger';
logger.setLevel(LogLevel.DEBUG);
```

---

## Testing

### Estructura de Tests

Coloca tests junto a los componentes:

```
src/
├── components/
│   ├── Button.tsx
│   └── Button.test.tsx
└── __tests__/
    ├── useAppStore.test.ts
    └── validation.test.ts
```

### Escribir un Test

```typescript
import { describe, it, expect, beforeEach } from 'vitest';

describe('MyComponent', () => {
  beforeEach(() => {
    // Setup
  });

  it('should render correctly', () => {
    expect(1 + 1).toBe(2);
  });

  it('should handle user input', async () => {
    // Test
  });
});
```

### Ejecutar Tests

```bash
# Tests una sola vez
npm test

# Watch mode
npm test -- --watch

# UI interactiva
npm run test:ui

# Con coverage
npm run test:coverage
```

---

## Buenas Prácticas

### 1. Siempre usar servicios centralizados

❌ **Evitar:**
```typescript
const response = await fetch('http://api.com/users');
```

✅ **Hacer:**
```typescript
const response = await userService.getUsers();
```

### 2. Usar tipos TypeScript

❌ **Evitar:**
```typescript
const data: any = await getUser();
```

✅ **Hacer:**
```typescript
const data: User = await getUser();
```

### 3. Validar datos con Zod

❌ **Evitar:**
```typescript
if (email && email.includes('@')) {
  // ...
}
```

✅ **Hacer:**
```typescript
const schema = z.object({ email: z.string().email() });
```

### 4. Usar logger en operaciones importantes

```typescript
logger.info('Usuario autenticado', { userId: user.id });
logger.error('Error al conectar', error);
```

### 5. Usar Error Boundary en rutas principales

```tsx
<ErrorBoundary>
  <Router>
    {/* Routes */}
  </Router>
</ErrorBoundary>
```

### 6. Mantener componentes pequeños y reutilizables

```typescript
// ❌ Evitar: Componente gigante
const MegaComponent = () => { /* 500 líneas */ };

// ✅ Hacer: Componentes pequeños
const UserCard = () => { /* 50 líneas */ };
const UserList = () => { /* 30 líneas */ };
```

### 7. Usar custom hooks para lógica reutilizable

```typescript
// src/hooks/useFetchUser.ts
export const useFetchUser = (userId: string) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const response = await userService.getUserById(userId);
        if (response.success) {
          setUser(response.data);
        } else {
          setError(response.error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [userId]);

  return { user, loading, error };
};
```

---

## Estructura de Carpetas Recomendada

```
src/
├── __tests__/              # Tests
├── components/             # Componentes UI reutilizables
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── ErrorBoundary.tsx
│   ├── Toast.tsx
│   └── Layout.tsx
├── pages/                  # Páginas/vistas principales
│   ├── Home.tsx
│   ├── Register.tsx
│   └── ...
├── services/               # Servicios API
│   ├── api.ts
│   ├── auth.ts
│   └── appointments.ts
├── store/                  # Estado global
│   └── useAppStore.ts
├── hooks/                  # Custom hooks
│   ├── useNotification.ts
│   ├── useAsync.ts
│   └── ...
├── types/                  # Tipos TypeScript
│   ├── index.ts
│   └── api.ts
├── utils/                  # Utilidades
│   ├── logger.ts
│   ├── validation.ts
│   └── ...
├── constants.ts            # Constantes y copy
├── App.tsx                 # Componente raíz
└── main.tsx                # Entry point
```

---

## Recursos Útiles

- [React Hook Form Docs](https://react-hook-form.com/)
- [Zod Docs](https://zod.dev/)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Vitest Docs](https://vitest.dev/)
- [Prettier Docs](https://prettier.io/)
- [ESLint Docs](https://eslint.org/)

---

**Última actualización:** 14 de mayo de 2026
