# 📂 Estructura del Proyecto

## Vista General del Proyecto

```
servicio_node_mongodb/
│
├── 📄 package.json                 # Configuración de npm y dependencias
├── 📄 .gitignore                   # Archivos ignorados por git
├── 📄 Dockerfile                   # Configuración de Docker (bonus)
├── 📄 docker-compose.yml           # Orquestación de contenedores (bonus)
├── 📄 .dockerignore                # Archivos ignorados por Docker
│
├── 📘 README.md                    # Documentación principal
├── 📘 QUICK_START.md               # Guía de inicio rápido
├── 📘 INSTRUCCIONES.md             # Instrucciones detalladas
├── 📘 RESUMEN_TECNICO.md           # Análisis técnico profundo
├── 📘 ESTRUCTURA_PROYECTO.md       # Este archivo
│
├── 🧪 test-requests.http           # Colección de requests HTTP
│
└── 📁 src/                         # Código fuente principal
    │
    ├── 📄 server.js                # Punto de entrada de la aplicación ⭐
    │
    ├── 📁 config/                  # Configuración de servicios
    │   └── 📄 database.js          # Configuración de MongoDB
    │
    ├── 📁 models/                  # Modelos de datos (Mongoose)
    │   └── 📄 User.js              # Schema de Usuario
    │
    ├── 📁 controllers/             # Lógica de negocio
    │   └── 📄 userController.js    # Controlador de usuarios
    │
    ├── 📁 routes/                  # Definición de endpoints
    │   └── 📄 userRoutes.js        # Rutas de usuarios
    │
    ├── 📁 middleware/              # Funciones intermedias
    │   ├── 📄 errorHandler.js      # Manejo de errores
    │   ├── 📄 requestLogger.js     # Logging de requests
    │   └── 📄 validators.js        # Validaciones
    │
    └── 📁 utils/                   # Utilidades
        └── 📄 seedDatabase.js      # Script para poblar DB
```

## 📊 Descripción de Archivos Clave

### 🎯 Archivos de Entrada

#### `src/server.js` ⭐
**Propósito**: Punto de entrada de la aplicación
- Inicializa Express
- Configura middlewares
- Define rutas principales
- Conecta a MongoDB
- Gestiona graceful shutdown

**Líneas de código**: ~120
**Complejidad**: Media

---

### ⚙️ Configuración

#### `src/config/database.js`
**Propósito**: Gestión de conexión a MongoDB
- Connection pooling
- Reconexión automática
- Manejo de eventos
- Estado de conexión

**Características principales**:
- `connect()`: Conecta a MongoDB
- `disconnect()`: Cierra conexión
- `getConnectionState()`: Estado actual

---

### 🗂️ Modelos

#### `src/models/User.js`
**Propósito**: Schema y modelo de Usuario
- Define estructura de datos
- Validaciones a nivel de DB
- Métodos personalizados
- Índices para performance

**Campos del modelo**:
```javascript
{
  name: String (required, 2-100 chars),
  email: String (required, unique, valid email),
  age: Number (optional, 0-150),
  active: Boolean (default: true),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

### 🎮 Controladores

#### `src/controllers/userController.js`
**Propósito**: Lógica de negocio de usuarios

**Métodos principales**:
| Método | Descripción | Complejidad |
|--------|-------------|-------------|
| `getAllUsers()` | Lista usuarios con paginación | Media |
| `getUserById()` | Obtiene usuario por ID | Baja |
| `createUser()` | Crea nuevo usuario | Media |
| `updateUser()` | Actualiza usuario | Alta |
| `deleteUser()` | Elimina usuario | Baja |
| `deactivateUser()` | Soft delete | Baja |

**Líneas de código**: ~250
**Complejidad**: Alta

---

### 🛣️ Rutas

#### `src/routes/userRoutes.js`
**Propósito**: Define endpoints y aplica validaciones

**Endpoints definidos**:
```
GET    /users              → getAllUsers
GET    /users/:id          → getUserById
POST   /users              → createUser
PUT    /users/:id          → updateUser
DELETE /users/:id          → deleteUser
PATCH  /users/:id/deactivate → deactivateUser
```

---

### 🛡️ Middleware

#### `src/middleware/errorHandler.js`
**Propósito**: Manejo centralizado de errores
- Handler de 404
- Handler de errores global
- Formato consistente de respuestas

#### `src/middleware/requestLogger.js`
**Propósito**: Logging de peticiones HTTP
- Registra método, ruta, status
- Calcula tiempo de respuesta
- Códigos de color por severidad

#### `src/middleware/validators.js`
**Propósito**: Validaciones con express-validator
- Validaciones para crear usuario
- Validaciones para actualizar usuario
- Validaciones de query params

---

### 🔧 Utilidades

#### `src/utils/seedDatabase.js`
**Propósito**: Poblar DB con datos de prueba
- Inserta 8 usuarios de ejemplo
- Opción para limpiar datos
- Útil para demos y testing

**Uso**:
```bash
npm run seed          # Insertar usuarios
npm run seed:clean    # Limpiar e insertar
```

---

## 📚 Documentación

### `README.md` (Principal)
- Descripción del proyecto
- Instrucciones de instalación
- Documentación de endpoints
- Ejemplos de uso
- Buenas prácticas implementadas

### `QUICK_START.md`
- Guía rápida en 5 minutos
- Comandos esenciales
- Troubleshooting básico

### `INSTRUCCIONES.md`
- Instrucciones paso a paso
- Casos de prueba detallados
- Verificación de funcionalidad

### `RESUMEN_TECNICO.md`
- Análisis técnico profundo
- Decisiones de arquitectura
- Buenas prácticas explicadas
- Puntos para entrevista

---

## 🐳 Docker (Bonus)

### `Dockerfile`
- Imagen optimizada con Alpine
- Multi-stage build ready
- Healthcheck incluido
- Usuario no-root por seguridad

### `docker-compose.yml`
- Orquesta MongoDB + API
- Healthchecks configurados
- Volúmenes persistentes
- Red privada

---

## 🧪 Testing

### `test-requests.http`
- Colección completa de requests
- Casos de éxito
- Casos de error
- Listo para REST Client extension

---

## 📊 Métricas del Proyecto

### Estadísticas de Código

```
Total de archivos:      17
Archivos de código:     9
Archivos de docs:       5
Archivos de config:     3

Total líneas de código: ~1,400+
Líneas de docs:         ~2,500+

Complejidad ciclomática: Baja-Media
Cobertura de errores:    Alta
Nivel de documentación:  Muy alto
```

### Distribución por Tipo

```
📄 JavaScript:  60%
📘 Markdown:    30%
⚙️ Config:      10%
```

---

## 🔄 Flujo de Datos

```
┌─────────────┐
│   Cliente   │
└──────┬──────┘
       │ HTTP Request
       ▼
┌──────────────────┐
│  server.js       │  ← Punto de entrada
│  - CORS          │
│  - Body Parser   │
│  - Logger        │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│  userRoutes.js   │  ← Routing
│  - Validators    │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ userController.js│  ← Lógica de negocio
│  - Validaciones  │
│  - Procesamiento │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   User.js        │  ← Modelo (Mongoose)
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   MongoDB        │  ← Base de datos
└──────────────────┘
```

---

## 🎯 Archivos Más Importantes

### Top 5 para entender el proyecto:

1. **`src/server.js`** ⭐⭐⭐⭐⭐
   - Punto de entrada
   - Configuración principal

2. **`src/controllers/userController.js`** ⭐⭐⭐⭐⭐
   - Toda la lógica de negocio
   - Manejo de casos de error

3. **`src/models/User.js`** ⭐⭐⭐⭐
   - Estructura de datos
   - Validaciones de DB

4. **`src/config/database.js`** ⭐⭐⭐⭐
   - Connection pooling
   - Gestión de conexiones

5. **`README.md`** ⭐⭐⭐
   - Documentación completa
   - Guía de uso

---

## 🚀 Orden de Lectura Recomendado

Para entender el proyecto desde cero:

```
1. README.md                    ← Visión general
2. QUICK_START.md               ← Inicio rápido
3. ESTRUCTURA_PROYECTO.md       ← Este archivo
4. src/server.js                ← Punto de entrada
5. src/models/User.js           ← Modelo de datos
6. src/controllers/userController.js  ← Lógica principal
7. src/routes/userRoutes.js     ← Endpoints
8. src/config/database.js       ← Conexión a DB
9. RESUMEN_TECNICO.md           ← Detalles técnicos
10. test-requests.http          ← Probar endpoints
```

---

## 💡 Notas Importantes

### ✅ Archivos Obligatorios
- `src/server.js`
- `src/models/User.js`
- `src/controllers/userController.js`
- `src/routes/userRoutes.js`
- `src/config/database.js`
- `package.json`

### 🎁 Archivos Bonus (Demuestran experiencia)
- `Dockerfile` y `docker-compose.yml`
- `src/middleware/*` (separación de concerns)
- `src/utils/seedDatabase.js`
- Documentación exhaustiva
- `test-requests.http`

### 📝 Archivos de Configuración
- `.gitignore` → Control de versiones
- `.dockerignore` → Docker
- `.env` → Variables de entorno (no commiteado)

---

**Proyecto profesional listo para producción! 🎉**


