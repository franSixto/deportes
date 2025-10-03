# ⚡ Quick Start - Prode App

## 🚀 Inicio Rápido (5 minutos)

### 1️⃣ Instalar Dependencias
```bash
npm install
```

### 2️⃣ Configurar Base de Datos

Crea un archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/prode_db"
DIRECT_URL="postgresql://usuario:password@localhost:5432/prode_db"
NEXTAUTH_SECRET="genera-un-secret-aleatorio-aqui"
NEXTAUTH_URL="http://localhost:3000"
NODE_ENV="development"
```

**Genera un secret seguro:**
```bash
openssl rand -base64 32
```

### 3️⃣ Crear la Base de Datos

En PostgreSQL:
```sql
CREATE DATABASE prode_db;
```

### 4️⃣ Sincronizar Schema y Poblar Datos
```bash
npm run db:push
npm run db:seed
```

### 5️⃣ Iniciar la Aplicación
```bash
npm run dev
```

Abre: **http://localhost:3000**

---

## ✅ Verificación

Si todo funciona correctamente, deberías ver:
- ✅ Landing page con botones de registro/login
- ✅ Poder crear una cuenta nueva
- ✅ Acceder al dashboard
- ✅ Ver partidos disponibles para predecir

---

## 📚 Documentación Completa

Para más detalles, consulta:
- **SETUP.md** - Guía completa de instalación
- **README.md** - Documentación del proyecto

---

## 🐛 ¿Problemas?

**Error de conexión a DB:**
```bash
# Verifica que PostgreSQL esté corriendo
# Verifica las credenciales en .env
```

**Módulos no encontrados:**
```bash
rm -rf node_modules
npm install
```

**Puerto 3000 en uso:**
```bash
# Cambia el puerto
npm run dev -- -p 3001
```

---

## 🎮 Primeros Pasos en la App

1. **Registrarse**: Crea tu cuenta
2. **Dashboard**: Ve los partidos disponibles
3. **Predecir**: Haz tu primera predicción
4. **Rankings**: Compite con otros usuarios
5. **Perfil**: Ve tus estadísticas

---

¡Disfruta! ⚽🏆
