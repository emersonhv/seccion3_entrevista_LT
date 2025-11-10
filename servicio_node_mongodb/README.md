# Servicio de Usuarios - Node.js + MongoDB

API REST simple para gestionar usuarios. Hecha con Node.js, Express y MongoDB.

## Qué hace

- CRUD completo de usuarios (crear, listar, actualizar, eliminar)
- Validaciones de datos
- Paginación cuando hay muchos usuarios
- Connection pooling para MongoDB
- Manejo de errores centralizado
- Logs de las peticiones HTTP

## Requisitos

- Node.js (versión 14 o superior)
- MongoDB instalado y corriendo
- npm

## Instalación

1. **Instalar dependencias**

```bash
npm install
```

2. **Configurar variables de entorno**

Crear un archivo `.env` en la raíz:

```
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/usuarios_db
DB_POOL_MIN=10
DB_POOL_MAX=100
```

3. **Asegurarse que MongoDB está corriendo**

```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
```

4. **Iniciar el servidor**

```bash
# Desarrollo (con auto-reload)
npm run dev

# Producción
npm start
```

El servidor estará en `http://localhost:3000`

## Endpoints

### GET /users
Lista todos los usuarios. Acepta parámetros de paginación:
- `page`: número de página (default: 1)
- `limit`: usuarios por página (default: 10)
- `active`: filtrar por activos (true/false)

Ejemplo: `GET /users?page=1&limit=5`

### GET /users/:id
Obtiene un usuario específico por su ID.

### POST /users
Crea un nuevo usuario.

Body:
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "age": 30
}
```

Validaciones:
- `name`: obligatorio, 2-100 caracteres
- `email`: obligatorio, debe ser válido y único
- `age`: opcional, entre 0-150

### PUT /users/:id
Actualiza un usuario existente.

### DELETE /users/:id
Elimina un usuario.

### PATCH /users/:id/deactivate
Desactiva un usuario sin eliminarlo de la BD (soft delete).

## Estructura del proyecto

```
src/
├── config/
│   └── database.js          # Configuración y conexión a MongoDB
├── controllers/
│   └── userController.js    # Lógica de negocio
├── middleware/
│   ├── errorHandler.js      # Manejo de errores
│   ├── requestLogger.js     # Logs de peticiones
│   └── validators.js        # Validaciones
├── models/
│   └── User.js              # Schema de Usuario
├── routes/
│   └── userRoutes.js        # Definición de rutas
└── server.js                # Punto de entrada
```

## Buenas prácticas implementadas

### Connection Pooling
Configurado con un pool de 10-100 conexiones para optimizar el rendimiento de MongoDB.

### Arquitectura en capas
El código está organizado siguiendo el patrón MVC:
- **Models**: Schemas de Mongoose
- **Controllers**: Lógica de negocio
- **Routes**: Definición de endpoints
- **Middleware**: Validaciones, logs, manejo de errores

### Validaciones
Validaciones en múltiples capas:
- A nivel de rutas con `express-validator`
- A nivel de modelo con Mongoose
- A nivel de controlador para lógica de negocio

### Manejo de errores
Todos los errores pasan por un handler centralizado que devuelve respuestas consistentes en formato JSON.

### Graceful Shutdown
El servidor cierra las conexiones correctamente cuando se detiene (SIGTERM/SIGINT).

## Ejemplos de uso

### Crear un usuario
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"María García","email":"maria@example.com","age":28}'
```

### Listar usuarios
```bash
curl http://localhost:3000/users
```

### Actualizar un usuario
```bash
curl -X PUT http://localhost:3000/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{"name":"María Fernanda García","age":29}'
```

### Eliminar un usuario
```bash
curl -X DELETE http://localhost:3000/users/USER_ID
```

## Códigos de respuesta

- `200`: Todo OK
- `201`: Recurso creado
- `400`: Error de validación
- `404`: No encontrado
- `409`: Conflicto (ej: email duplicado)
- `500`: Error del servidor

## Docker (Opcional)

Si tienes Docker instalado, puedes levantar todo con:

```bash
docker-compose up -d
```

Esto levanta MongoDB y la API automáticamente.

## Stack tecnológico

- **Node.js** + Express
- **MongoDB** + Mongoose
- express-validator (validaciones)
- dotenv (variables de entorno)
- cors

## Notas

- El proyecto usa connection pooling para manejar las conexiones a MongoDB eficientemente
- Todas las rutas devuelven JSON
- Los errores están centralizados y tienen un formato consistente
- Hay logs de todas las peticiones HTTP

---

Desarrollado para una prueba técnica.

