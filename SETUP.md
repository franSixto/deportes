# 🚀 Guía de Instalación y Setup - Prode App

Esta guía te llevará paso a paso para configurar y ejecutar la aplicación de Prode.

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18 o superior ([Descargar](https://nodejs.org/))
- **PostgreSQL** 14 o superior ([Descargar](https://www.postgresql.org/download/))
- **npm** (viene con Node.js)

## 🔧 Paso 1: Instalar Dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Este comando instalará todas las dependencias necesarias del proyecto.

## 🗄️ Paso 2: Configurar la Base de Datos

### 2.1 Crear la Base de Datos en PostgreSQL

Abre PostgreSQL y crea una nueva base de datos:

```sql
CREATE DATABASE prode_db;
```

### 2.2 Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (copia el `.env.example`):

```bash
cp .env.example .env
```

Edita el archivo `.env` y configura tus credenciales:

```env
# Base de datos - Reemplaza con tus credenciales
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/prode_db"
DIRECT_URL="postgresql://usuario:contraseña@localhost:5432/prode_db"

# Autenticación - Genera un secret aleatorio
NEXTAUTH_SECRET="tu-secret-key-super-segura-aqui"
NEXTAUTH_URL="http://localhost:3000"

# OAuth (Opcional - solo si quieres login con Google)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# Configuración
NODE_ENV="development"
```

**Importante**: Para generar un `NEXTAUTH_SECRET` seguro, puedes usar:

```bash
openssl rand -base64 32
```

### 2.3 Crear las Tablas en la Base de Datos

Ejecuta el siguiente comando para crear todas las tablas:

```bash
npm run db:push
```

### 2.4 Poblar la Base de Datos con Datos Iniciales

Ejecuta el seed para crear deportes, ligas, equipos y partidos de ejemplo:

```bash
npm run db:seed
```

## ✅ Paso 3: Verificar la Instalación

Para verificar que todo está correcto, puedes abrir Prisma Studio:

```bash
npm run db:studio
```

Esto abrirá una interfaz web en `http://localhost:5555` donde podrás ver todas las tablas y datos.

## 🚀 Paso 4: Iniciar la Aplicación

Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## 🎉 ¡Listo!

Ahora puedes:

1. Ir a `http://localhost:3000`
2. Hacer clic en "Registrarse"
3. Crear una cuenta nueva
4. Comenzar a hacer predicciones

## 🔍 Comandos Útiles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo

# Base de datos
npm run db:push          # Sincronizar schema con DB
npm run db:studio        # Abrir Prisma Studio
npm run db:generate      # Generar Prisma Client
npm run db:seed          # Poblar DB con datos iniciales

# Producción
npm run build            # Build para producción
npm run start            # Iniciar en producción

# Otros
npm run lint             # Ejecutar linter
```

## 🐛 Solución de Problemas

### Error: "Can't reach database server"

- Verifica que PostgreSQL esté corriendo
- Verifica que las credenciales en `.env` sean correctas
- Verifica que la base de datos `prode_db` exista

### Error: "NEXTAUTH_SECRET is not defined"

- Asegúrate de tener el archivo `.env` en la raíz del proyecto
- Verifica que `NEXTAUTH_SECRET` tenga un valor

### Error: "Module not found"

- Ejecuta `npm install` nuevamente
- Borra la carpeta `node_modules` y ejecuta `npm install`

### La aplicación no carga

- Verifica que el puerto 3000 no esté en uso
- Revisa la consola para ver errores específicos
- Asegúrate de que todas las dependencias estén instaladas

## 📚 Próximos Pasos

Una vez que la aplicación esté funcionando:

1. **Explora el Dashboard**: Ve los partidos disponibles
2. **Haz Predicciones**: Predice resultados de partidos futuros
3. **Revisa Rankings**: Compite con otros usuarios
4. **Personaliza tu Perfil**: Ve tus estadísticas

## 🔐 Configurar Google OAuth (Opcional)

Si quieres habilitar el login con Google:

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto
3. Habilita Google+ API
4. Crea credenciales OAuth 2.0
5. Agrega `http://localhost:3000/api/auth/callback/google` como redirect URI
6. Copia el Client ID y Client Secret al archivo `.env`

## 📞 Soporte

Si tienes problemas:

1. Revisa esta guía nuevamente
2. Verifica los logs en la consola
3. Abre un issue en GitHub con detalles del error

---

¡Disfruta usando Prode App! ⚽🏆
