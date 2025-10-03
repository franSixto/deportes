# 📁 Estructura del Proyecto - Prode App

## 🏗️ Arquitectura General

```
prode_app/
├── 📄 Documentación
│   ├── README.md                    # Documentación principal
│   ├── SETUP.md                     # Guía de instalación completa
│   ├── QUICKSTART.md                # Inicio rápido
│   ├── INSTRUCCIONES_INICIALES.txt  # Instrucciones paso a paso
│   └── PROMPT_OPTIMIZADO_PRODE_APP.md
│
├── ⚙️ Configuración
│   ├── .env.example                 # Ejemplo de variables de entorno
│   ├── .gitignore                   # Archivos ignorados por git
│   ├── next.config.mjs              # Configuración de Next.js
│   ├── tailwind.config.ts           # Configuración de Tailwind
│   ├── tsconfig.json                # Configuración de TypeScript
│   ├── postcss.config.mjs           # Configuración de PostCSS
│   └── package.json                 # Dependencias y scripts
│
├── 🗄️ Base de Datos (prisma/)
│   ├── schema.prisma                # Esquema de base de datos
│   └── seed.ts                      # Datos iniciales
│
└── 💻 Código Fuente (src/)
    ├── app/                         # App Router de Next.js 14
    ├── components/                  # Componentes reutilizables
    └── lib/                         # Utilidades y configuraciones
```

---

## 📂 Detalle de `src/app/` (Rutas)

```
src/app/
├── 🏠 page.tsx                      # Landing page (/)
├── 🎨 layout.tsx                    # Layout principal
├── 🎨 globals.css                   # Estilos globales
│
├── 🔐 (auth)/                       # Rutas de autenticación
│   ├── login/
│   │   └── page.tsx                 # Página de login
│   └── register/
│       └── page.tsx                 # Página de registro
│
├── 📊 (dashboard)/                  # Rutas protegidas
│   ├── layout.tsx                   # Layout del dashboard
│   ├── dashboard/
│   │   └── page.tsx                 # Dashboard principal
│   ├── rankings/
│   │   └── page.tsx                 # Rankings globales/semanales
│   └── profile/
│       └── page.tsx                 # Perfil de usuario
│
└── 🔌 api/                          # API Routes
    ├── auth/
    │   ├── [...nextauth]/
    │   │   └── route.ts             # NextAuth handler
    │   └── register/
    │       └── route.ts             # Registro de usuarios
    └── predictions/
        └── route.ts                 # CRUD de predicciones
```

---

## 🧩 Detalle de `src/components/`

```
src/components/
├── 🎨 ui/                           # Componentes UI base (shadcn/ui)
│   ├── button.tsx                   # Botón
│   ├── input.tsx                    # Input
│   ├── card.tsx                     # Card
│   ├── label.tsx                    # Label
│   ├── badge.tsx                    # Badge
│   ├── avatar.tsx                   # Avatar
│   └── tabs.tsx                     # Tabs
│
├── 🏗️ layout/                       # Componentes de layout
│   └── navbar.tsx                   # Barra de navegación
│
├── ⚽ matches/                       # Componentes de partidos
│   └── match-card.tsx               # Card de partido con predicción
│
└── 🔧 providers/                    # Providers
    └── session-provider.tsx         # Provider de sesión
```

---

## 🛠️ Detalle de `src/lib/`

```
src/lib/
├── 🗄️ db.ts                         # Cliente de Prisma
├── 🔐 auth.ts                       # Configuración de NextAuth
├── 🎯 scoring.ts                    # Sistema de puntuación
├── 🔧 utils.ts                      # Utilidades generales
│
└── ✅ validations/                  # Esquemas de validación (Zod)
    ├── auth.ts                      # Validaciones de auth
    └── prediction.ts                # Validaciones de predicciones
```

---

## 🗄️ Modelos de Base de Datos

### Principales Entidades

```
┌─────────────┐
│    User     │  Usuario del sistema
├─────────────┤
│ id          │
│ email       │
│ username    │
│ totalPoints │
│ accuracy    │
└─────────────┘
      │
      │ 1:N
      ▼
┌─────────────┐
│ Prediction  │  Predicción de un partido
├─────────────┤
│ homeScore   │
│ awayScore   │
│ confidence  │
│ points      │
└─────────────┘
      │
      │ N:1
      ▼
┌─────────────┐
│   Match     │  Partido deportivo
├─────────────┤
│ date        │
│ homeScore   │
│ awayScore   │
│ status      │
└─────────────┘
      │
      │ N:1
      ▼
┌─────────────┐
│   League    │  Liga/Competición
├─────────────┤
│ name        │
│ country     │
│ season      │
└─────────────┘
```

### Relaciones Completas

- **User** → Predictions (1:N)
- **User** → Achievements (N:N)
- **User** → Groups (N:N)
- **Match** → Predictions (1:N)
- **Match** → League (N:1)
- **Match** → HomeTeam (N:1)
- **Match** → AwayTeam (N:1)
- **League** → Sport (N:1)
- **League** → Teams (1:N)

---

## 🎮 Flujo de Datos

### 1. Registro/Login
```
Usuario → /register → API /api/auth/register → DB (crear user)
Usuario → /login → NextAuth → Session → Dashboard
```

### 2. Hacer Predicción
```
Dashboard → MatchCard → API /api/predictions → DB (crear/actualizar)
```

### 3. Calcular Puntos
```
Partido finaliza → Sistema calcula puntos → Actualiza user.totalPoints
```

### 4. Ver Rankings
```
/rankings → Query DB (orderBy points) → Mostrar tabla
```

---

## 🎨 Sistema de Diseño

### Colores Principales
- **Primary**: `#1E40AF` (Azul deportivo)
- **Secondary**: `#10B981` (Verde éxito)
- **Accent**: `#F59E0B` (Amarillo/dorado)
- **Destructive**: `#EF4444` (Rojo)

### Tipografía
- **Sans**: Inter (textos)
- **Mono**: JetBrains Mono (números/stats)

### Componentes UI
- Basados en **shadcn/ui**
- Estilizados con **Tailwind CSS**
- Animaciones con **Framer Motion**

---

## 🔐 Autenticación

### Estrategia
- **NextAuth.js v5**
- Session strategy: **JWT**
- Providers:
  - ✅ Credentials (email/password)
  - ✅ Google OAuth (opcional)

### Protección de Rutas
- Rutas públicas: `/`, `/login`, `/register`
- Rutas protegidas: `/dashboard/*`
- Middleware: Server-side con `getServerSession`

---

## 📊 Sistema de Puntuación

### Reglas
| Tipo de Acierto | Puntos Base |
|----------------|-------------|
| Resultado exacto | 10 pts |
| Ganador correcto | 5 pts |
| Diferencia de goles | +3 pts |
| Un gol de diferencia | 2 pts |
| Participación | 1 pt |

### Multiplicadores
- **Confianza Baja**: 0.8x
- **Confianza Media**: 1.0x
- **Confianza Alta**: 1.5x

### Bonos por Racha
- 5 aciertos: +5 pts
- 10 aciertos: +15 pts
- 20 aciertos: +50 pts

---

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Servidor de desarrollo (puerto 3000)

# Base de datos
npm run db:push          # Sincronizar schema con DB
npm run db:studio        # Abrir Prisma Studio
npm run db:generate      # Generar Prisma Client
npm run db:seed          # Poblar con datos iniciales

# Producción
npm run build            # Build optimizado
npm run start            # Servidor de producción

# Calidad
npm run lint             # ESLint
```

---

## 📦 Dependencias Principales

### Framework & Core
- **next**: 14.2.0
- **react**: 18.2.0
- **typescript**: 5.x

### Base de Datos
- **@prisma/client**: 5.11.0
- **prisma**: 5.11.0

### Autenticación
- **next-auth**: 5.0.0-beta.16
- **bcryptjs**: 2.4.3

### UI & Styling
- **tailwindcss**: 3.4.1
- **@radix-ui/react-***: Componentes UI
- **lucide-react**: Iconos
- **framer-motion**: Animaciones

### Validación & Utilidades
- **zod**: 3.22.4
- **zustand**: 4.5.2
- **date-fns**: 3.6.0

---

## 🎯 Próximas Mejoras Sugeridas

1. **Notificaciones en tiempo real** (WebSockets)
2. **PWA** (Progressive Web App)
3. **Modo oscuro**
4. **Grupos privados** funcionales
5. **Integración con API de deportes** real
6. **Chat entre usuarios**
7. **Estadísticas avanzadas** con gráficos
8. **Sistema de apuestas** con monedas virtuales
9. **Torneos y ligas privadas**
10. **Aplicación móvil** (React Native)

---

Esta estructura está diseñada para ser **escalable**, **mantenible** y seguir las **mejores prácticas** de Next.js 14 y React.
