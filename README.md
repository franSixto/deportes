# Prode App - Aplicación de Predicciones Deportivas

Una aplicación web moderna para realizar predicciones deportivas, competir con amigos y escalar en rankings dinámicos.

## 🚀 Características

- ✅ **Autenticación completa** con NextAuth.js (credenciales y Google OAuth)
- ✅ **Sistema de predicciones** con niveles de confianza
- ✅ **Cálculo automático de puntos** basado en precisión
- ✅ **Rankings dinámicos** (global y semanal)
- ✅ **Perfil de usuario** con estadísticas detalladas
- ✅ **Sistema de logros** y gamificación
- ✅ **Diseño responsive** y moderno
- ✅ **Modo oscuro** (próximamente)

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: NextAuth.js v5
- **Styling**: Tailwind CSS + shadcn/ui
- **Validación**: Zod
- **TypeScript**: Tipado estricto

## 📋 Requisitos Previos

- Node.js 18+ 
- PostgreSQL 14+
- npm o yarn

## 🔧 Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd prode_app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/prode_db"
DIRECT_URL="postgresql://user:password@localhost:5432/prode_db"
NEXTAUTH_SECRET="tu-secret-key-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

4. **Configurar la base de datos**
```bash
npm run db:push
```

5. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router (Next.js 14)
│   ├── (auth)/            # Rutas de autenticación
│   ├── (dashboard)/       # Dashboard protegido
│   ├── api/               # API Routes
│   └── page.tsx           # Landing page
├── components/            # Componentes reutilizables
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   └── matches/          # Match components
├── lib/                  # Utilidades y configuraciones
│   ├── db.ts            # Prisma client
│   ├── auth.ts          # NextAuth config
│   ├── scoring.ts       # Sistema de puntuación
│   └── validations/     # Esquemas Zod
└── types/               # TypeScript types
```

## 🎮 Sistema de Puntuación

- **Resultado exacto**: 10 puntos
- **Ganador correcto**: 5 puntos
- **Diferencia de goles correcta**: +3 puntos adicionales
- **Un gol de diferencia**: 2 puntos
- **Participación**: 1 punto

### Multiplicadores de Confianza
- **Baja**: 0.8x
- **Media**: 1.0x
- **Alta**: 1.5x

### Bonificaciones por Racha
- 5 aciertos consecutivos: +5 puntos
- 10 aciertos consecutivos: +15 puntos
- 20 aciertos consecutivos: +50 puntos

## 🗄️ Base de Datos

El esquema incluye:
- **Users**: Usuarios y estadísticas
- **Sports**: Deportes disponibles
- **Leagues**: Ligas/competiciones
- **Teams**: Equipos
- **Matches**: Partidos
- **Predictions**: Predicciones de usuarios
- **Achievements**: Sistema de logros
- **Groups**: Grupos privados (próximamente)

## 🚀 Deployment

### Vercel (Recomendado)

1. Push tu código a GitHub
2. Importa el proyecto en Vercel
3. Configura las variables de entorno
4. Deploy automático

### Variables de Entorno en Producción

Asegúrate de configurar:
- `DATABASE_URL`
- `DIRECT_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `GOOGLE_CLIENT_ID` (opcional)
- `GOOGLE_CLIENT_SECRET` (opcional)

## 📝 Scripts Disponibles

```bash
npm run dev          # Desarrollo
npm run build        # Build para producción
npm run start        # Iniciar producción
npm run lint         # Linter
npm run db:push      # Push schema a DB
npm run db:studio    # Abrir Prisma Studio
npm run db:generate  # Generar Prisma Client
```

## 🎨 Personalización

### Colores
Edita `tailwind.config.ts` para cambiar la paleta de colores.

### Componentes UI
Los componentes están en `src/components/ui/` y pueden ser personalizados.

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🐛 Reportar Bugs

Si encuentras algún bug, por favor abre un issue en GitHub con:
- Descripción del problema
- Pasos para reproducirlo
- Comportamiento esperado vs actual
- Screenshots (si aplica)

## 📧 Contacto

Para preguntas o sugerencias, abre un issue en GitHub.

---

Desarrollado con ❤️ usando Next.js y TypeScript
