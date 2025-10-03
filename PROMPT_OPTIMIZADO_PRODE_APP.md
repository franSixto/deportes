# PROMPT OPTIMIZADO: APLICACIÓN PRODE DEPORTIVO

## 🎯 OBJETIVO PRINCIPAL
Desarrollar una aplicación web completa en Next.js para predicciones deportivas estilo "prode" con enfoque lúdico y competitivo. La aplicación permitirá a los usuarios realizar predicciones sobre resultados deportivos futuros, competir entre ellos mediante un sistema de puntuación y visualizar rankings dinámicos.

## 🏗️ ARQUITECTURA TÉCNICA

### Stack Tecnológico Principal
- **Frontend**: Next.js 14+ (App Router)
- **Backend**: Next.js API Routes + tRPC
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: NextAuth.js v5
- **Styling**: Tailwind CSS + shadcn/ui
- **Estado Global**: Zustand
- **Validación**: Zod
- **Deployment**: Vercel
- **Cache**: Redis (Upstash)

### Arquitectura de Carpetas
```
src/
├── app/                    # App Router (Next.js 14+)
│   ├── (auth)/            # Rutas de autenticación
│   ├── (dashboard)/       # Dashboard principal
│   ├── api/               # API Routes
│   └── globals.css
├── components/            # Componentes reutilizables
│   ├── ui/               # shadcn/ui components
│   ├── forms/            # Formularios específicos
│   ├── charts/           # Gráficos y visualizaciones
│   └── layout/           # Componentes de layout
├── lib/                  # Utilidades y configuraciones
│   ├── db.ts            # Configuración Prisma
│   ├── auth.ts          # Configuración NextAuth
│   ├── validations/     # Esquemas Zod
│   └── utils.ts
├── hooks/               # Custom hooks
├── stores/              # Zustand stores
├── types/               # TypeScript types
└── server/              # tRPC server logic
    ├── api/
    ├── routers/
    └── trpc.ts
```

## 🎨 DISEÑO Y PALETA DE COLORES

### Paleta de Colores Principal
```css
:root {
  /* Colores primarios - Tema deportivo moderno */
  --primary: #1E40AF;        /* Azul deportivo */
  --primary-dark: #1E3A8A;   /* Azul oscuro */
  --secondary: #10B981;      /* Verde éxito */
  --accent: #F59E0B;         /* Amarillo/dorado */
  --danger: #EF4444;         /* Rojo error */
  
  /* Colores neutros */
  --background: #FAFAFA;     /* Fondo claro */
  --surface: #FFFFFF;        /* Superficie */
  --surface-dark: #1F2937;   /* Superficie oscura */
  --text: #111827;           /* Texto principal */
  --text-muted: #6B7280;     /* Texto secundario */
  
  /* Gradientes */
  --gradient-primary: linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%);
  --gradient-success: linear-gradient(135deg, #10B981 0%, #34D399 100%);
  --gradient-ranking: linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%);
}
```

### Estilo Visual
- **Diseño**: Moderno, limpio, orientado al deporte
- **Tipografía**: Inter (primary), JetBrains Mono (números/stats)
- **Iconografía**: Lucide React + iconos deportivos personalizados
- **Animaciones**: Framer Motion para transiciones suaves
- **Responsive**: Mobile-first design

## 🗄️ ESTRUCTURA DE BASE DE DATOS

### Esquema Prisma
```prisma
// prisma/schema.prisma

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  username      String    @unique
  name          String?
  image         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  // Estadísticas del usuario
  totalPoints   Int       @default(0)
  totalPredictions Int    @default(0)
  correctPredictions Int  @default(0)
  accuracy      Float     @default(0)
  currentStreak Int       @default(0)
  bestStreak    Int       @default(0)
  
  // Relaciones
  predictions   Prediction[]
  achievements  UserAchievement[]
  sessions      Session[]
  accounts      Account[]
  
  @@map("users")
}

model Sport {
  id          String    @id @default(cuid())
  name        String    @unique
  slug        String    @unique
  icon        String?
  isActive    Boolean   @default(true)
  
  leagues     League[]
  
  @@map("sports")
}

model League {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  country     String?
  season      String?
  isActive    Boolean   @default(true)
  
  sportId     String
  sport       Sport     @relation(fields: [sportId], references: [id])
  
  teams       Team[]
  matches     Match[]
  
  @@map("leagues")
}

model Team {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  logo        String?
  country     String?
  
  leagueId    String
  league      League    @relation(fields: [leagueId], references: [id])
  
  homeMatches Match[]   @relation("HomeTeam")
  awayMatches Match[]   @relation("AwayTeam")
  
  @@map("teams")
}

model Match {
  id              String      @id @default(cuid())
  date            DateTime
  status          MatchStatus @default(SCHEDULED)
  round           Int?
  
  homeTeamId      String
  awayTeamId      String
  leagueId        String
  
  homeTeam        Team        @relation("HomeTeam", fields: [homeTeamId], references: [id])
  awayTeam        Team        @relation("AwayTeam", fields: [awayTeamId], references: [id])
  league          League      @relation(fields: [leagueId], references: [id])
  
  // Resultados reales
  homeScore       Int?
  awayScore       Int?
  
  // Metadatos
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt
  
  predictions     Prediction[]
  
  @@map("matches")
}

model Prediction {
  id              String          @id @default(cuid())
  homeScore       Int
  awayScore       Int
  confidence      ConfidenceLevel @default(MEDIUM)
  
  userId          String
  matchId         String
  
  user            User            @relation(fields: [userId], references: [id])
  match           Match           @relation(fields: [matchId], references: [id])
  
  // Puntuación obtenida
  points          Int?
  isCorrect       Boolean?
  
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt
  
  @@unique([userId, matchId])
  @@map("predictions")
}

model Achievement {
  id              String    @id @default(cuid())
  name            String    @unique
  description     String
  icon            String
  points          Int       @default(0)
  category        String
  
  userAchievements UserAchievement[]
  
  @@map("achievements")
}

model UserAchievement {
  id              String      @id @default(cuid())
  unlockedAt      DateTime    @default(now())
  
  userId          String
  achievementId   String
  
  user            User        @relation(fields: [userId], references: [id])
  achievement     Achievement @relation(fields: [achievementId], references: [id])
  
  @@unique([userId, achievementId])
  @@map("user_achievements")
}

enum MatchStatus {
  SCHEDULED
  LIVE
  FINISHED
  POSTPONED
  CANCELLED
}

enum ConfidenceLevel {
  LOW
  MEDIUM
  HIGH
}
```

## 🎮 SISTEMA DE PUNTUACIÓN

### Reglas de Puntuación
```typescript
interface ScoringSystem {
  exactScore: 10;           // Resultado exacto
  correctResult: 5;         // Ganador correcto (1, X, 2)
  correctGoalDifference: 3; // Diferencia de goles correcta
  oneGoalOff: 2;           // Un gol de diferencia en cualquier equipo
  participation: 1;         // Por participar
  
  // Multiplicadores
  confidenceMultiplier: {
    LOW: 0.8;
    MEDIUM: 1.0;
    HIGH: 1.5;
  };
  
  // Bonificaciones especiales
  streakBonus: {
    5: 5;   // 5 aciertos seguidos
    10: 15; // 10 aciertos seguidos
    20: 50; // 20 aciertos seguidos
  };
  
  // Penalizaciones
  latePrediction: -1; // Predicción tardía
}
```

### Algoritmo de Cálculo
```typescript
function calculatePoints(prediction: Prediction, match: Match): number {
  const { homeScore: predHome, awayScore: predAway } = prediction;
  const { homeScore: realHome, awayScore: realAway } = match;
  
  let points = 1; // Puntos base por participar
  
  // Resultado exacto
  if (predHome === realHome && predAway === realAway) {
    points = 10;
  }
  // Resultado correcto (ganador)
  else if (getResult(predHome, predAway) === getResult(realHome, realAway)) {
    points = 5;
    
    // Diferencia de goles correcta
    if (Math.abs(predHome - predAway) === Math.abs(realHome - realAway)) {
      points += 3;
    }
  }
  // Un gol de diferencia
  else if (Math.abs(predHome - realHome) <= 1 && Math.abs(predAway - realAway) <= 1) {
    points = 2;
  }
  
  // Aplicar multiplicador de confianza
  points *= CONFIDENCE_MULTIPLIERS[prediction.confidence];
  
  return Math.round(points);
}
```

## 🏆 SISTEMA DE RANKING Y ACHIEVEMENTS

### Tipos de Rankings
1. **Global**: Todos los usuarios
2. **Semanal**: Reseteo cada lunes
3. **Por Liga**: Específico por competición
4. **Entre Amigos**: Grupos privados

### Achievements System
```typescript
const ACHIEVEMENTS = [
  {
    id: "first_prediction",
    name: "Primera Predicción",
    description: "Realiza tu primera predicción",
    points: 10,
    category: "inicio"
  },
  {
    id: "perfect_week",
    name: "Semana Perfecta",
    description: "Acierta todos los resultados de una semana",
    points: 100,
    category: "precision"
  },
  {
    id: "streak_master",
    name: "Racha Maestra",
    description: "Consigue 10 aciertos consecutivos",
    points: 150,
    category: "racha"
  },
  // ... más achievements
];
```

## 🔄 FLUJOS PRINCIPALES

### 1. Flujo de Registro/Login
```
Usuario nuevo → Registro → Verificación email → Onboarding → Dashboard
Usuario existente → Login → Dashboard
```

### 2. Flujo de Predicción
```
Dashboard → Ver partidos → Seleccionar partido → Hacer predicción → Confirmar → Guardar
```

### 3. Flujo de Resultados
```
Partido finalizado → Actualizar resultado → Calcular puntos → Actualizar rankings → Notificar usuarios
```

### 4. Flujo de Rankings
```
Dashboard → Ver rankings → Filtrar por tipo → Ver detalles → Comparar con amigos
```

## 📱 FUNCIONALIDADES PRINCIPALES

### Core Features
- ✅ **Autenticación completa** (registro, login, recuperación)
- ✅ **Dashboard interactivo** con próximos partidos
- ✅ **Sistema de predicciones** con validaciones
- ✅ **Cálculo automático de puntos**
- ✅ **Rankings dinámicos** (global, semanal, por liga)
- ✅ **Perfil de usuario** con estadísticas
- ✅ **Sistema de achievements**
- ✅ **Notificaciones** (resultados, rankings)

### Features Avanzadas
- 🔄 **Modo offline** con sincronización
- 📊 **Analytics detallados** de rendimiento
- 👥 **Grupos privados** entre amigos
- 🎯 **Predicciones especiales** (goleador, tarjetas)
- 📱 **PWA** para instalación móvil
- 🌙 **Modo oscuro**
- 🌍 **Internacionalización** (ES/EN)

## 🔧 CONFIGURACIONES TÉCNICAS

### Variables de Entorno
```env
# Base de datos
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."

# Autenticación
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="http://localhost:3000"

# Providers OAuth
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# APIs externas
FOOTBALL_API_KEY="..."
REDIS_URL="..."

# Configuración
NODE_ENV="development"
```

### Configuración de Performance
- **ISR** para páginas de partidos
- **SWR** para datos en tiempo real
- **Image optimization** con Next.js
- **Bundle analysis** con @next/bundle-analyzer
- **Caching strategy** con Redis

## 📋 TAREAS DE IMPLEMENTACIÓN

### Fase 1: Setup y Autenticación
1. Configurar proyecto Next.js 14
2. Setup Prisma + PostgreSQL
3. Implementar NextAuth.js
4. Crear componentes UI base con shadcn/ui

### Fase 2: Core Functionality
1. Modelos de datos y migraciones
2. API routes para CRUD operations
3. Sistema de predicciones
4. Cálculo de puntuación

### Fase 3: Rankings y Gamificación
1. Sistema de rankings
2. Achievements y badges
3. Dashboard con estadísticas
4. Notificaciones

### Fase 4: UX y Optimización
1. Responsive design
2. Performance optimization
3. Testing (Jest + Cypress)
4. Deployment en Vercel

## 🎯 CRITERIOS DE ÉXITO

### Métricas Técnicas
- **Performance**: Lighthouse score > 90
- **Accessibility**: WCAG 2.1 AA compliance
- **SEO**: Meta tags optimizados
- **Bundle size**: < 500KB inicial

### Métricas de Usuario
- **Engagement**: Tiempo promedio > 10 min
- **Retention**: 70% usuarios activos semanalmente
- **Accuracy**: Predicciones precisas > 30%
- **Satisfaction**: NPS > 8/10

## 🚀 INSTRUCCIONES PARA EL DESARROLLO

**Desarrolla esta aplicación paso a paso, comenzando por:**

1. **Setup inicial del proyecto** con todas las dependencias
2. **Configuración de la base de datos** y modelos Prisma
3. **Sistema de autenticación** completo y funcional
4. **API routes** para todas las operaciones CRUD
5. **Interfaz de usuario** moderna y responsive
6. **Sistema de puntuación** y rankings
7. **Testing y optimización** final

**Asegúrate de:**
- Seguir las mejores prácticas de Next.js 14
- Implementar TypeScript estricto
- Crear componentes reutilizables
- Optimizar para performance y SEO
- Incluir manejo de errores robusto
- Documentar el código apropiadamente

**El resultado debe ser una aplicación completamente funcional, lista para producción, con una experiencia de usuario excepcional y código mantenible.**
