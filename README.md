# Match&Go - Frontend

Frontend de Match&Go, plataforma de trabajos ocasionales para Chile.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Estado:** Zustand
- **Autenticación:** Supabase Auth (Google OAuth)
- **API:** Supabase Edge Functions

## Estructura del Proyecto

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Rutas de autenticación
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/        # Rutas protegidas
│   │   ├── empresa/
│   │   │   ├── dashboard/
│   │   │   ├── ofertas/
│   │   │   ├── candidatos/
│   │   │   ├── suscripcion/
│   │   │   └── perfil/
│   │   └── trabajador/
│   │       ├── dashboard/
│   │       ├── ofertas/
│   │       ├── postulaciones/
│   │       └── perfil/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                # Componentes base
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Avatar.tsx
│   └── layout/            # Componentes de layout
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── ProtectedRoute.tsx
├── hooks/                  # Custom hooks
│   └── useAuth.ts
├── lib/                    # Configuración
│   └── supabase.ts
├── store/                  # Estado global
│   ├── authStore.ts
│   └── ofertasStore.ts
├── types/                  # Tipos TypeScript
│   ├── index.ts
│   └── database.ts
└── utils/                  # Utilidades
    └── helpers.ts
```

## Instalación

```bash
# Clonar repositorio
git clone https://github.com/LTassoD/matchgo-frontend.git
cd matchgo-frontend

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local

# Editar .env.local con tus credenciales de Supabase
```

## Demo (Sin Backend)

Para ver la interfaz sin necesidad del backend, usa el branch `demo`:

```bash
# Cambiar al branch demo
git checkout demo

# Instalar y ejecutar
npm install
npm run dev
```

El branch demo incluye:
- Datos de ejemplo precargados
- Dashboards funcionales (empresa y trabajador)
- Vista previa completa de la UI

> Para volver al código con backend real: `git checkout main`

## Variables de Entorno

```env
NEXT_PUBLIC_SUPABASE_URL="https://tu-proyecto.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="tu-anon-key"
```

## Scripts

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Producción
npm run start

# Linting
npm run lint
```

## Funcionalidades

### Para Empresas
- Registro/Login con Google
- Dashboard con estadísticas
- Publicar ofertas de trabajo
- Buscar candidatos manualmente
- Ver postulaciones
- Gestionar suscripción

### Para Trabajadores
- Registro/Login con Google
- Dashboard personalizado
- Ver ofertas compatibles (match)
- Postular a ofertas
- Ver estado de postulaciones
- Completar perfil laboral

## Páginas Principales

| Ruta | Descripción |
|------|-------------|
| `/` | Landing page |
| `/login` | Inicio de sesión |
| `/register` | Registro |
| `/empresa/dashboard` | Dashboard empresa |
| `/trabajador/dashboard` | Dashboard trabajador |

## Backend

El backend está en el repositorio:
https://github.com/MiguelAAV/busqueda_de_trabajo_Match-Go

## Licencia

MIT
