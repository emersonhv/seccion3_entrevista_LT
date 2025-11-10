# 📋 Instrucciones de Instalación y Prueba

## Pasos para Ejecutar el Proyecto

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/usuarios_db
DB_POOL_MIN=10
DB_POOL_MAX=100
```

### 3. Asegurarse de que MongoDB esté Ejecutándose

**Windows:**
```bash
# Iniciar servicio de MongoDB
net start MongoDB

# O ejecutar directamente
mongod
```

**Linux/Mac:**
```bash
sudo systemctl start mongod
# O
sudo service mongod start
```

**Verificar conexión:**
```bash
mongosh
# o
mongo
```

### 4. (Opcional) Poblar la Base de Datos con Datos de Prueba

```bash
# Insertar 8 usuarios de ejemplo
npm run seed

# O limpiar datos existentes e insertar usuarios nuevos
npm run seed:clean
```

### 5. Iniciar el Servidor

**Modo desarrollo (con auto-reload):**
```bash
npm run dev
```

**Modo producción:**
```bash
npm start
```

### 6. Verificar que el Servidor Funciona

Abrir el navegador en: `http://localhost:3000`

O usar curl:
```bash
curl http://localhost:3000/health
```

## 🧪 Pruebas Manuales de los Endpoints

### Crear Usuarios

```bash
# Usuario 1
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Ana Martínez\", \"email\": \"ana@example.com\", \"age\": 25}"

# Usuario 2
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Carlos López\", \"email\": \"carlos@example.com\", \"age\": 30}"

# Usuario 3
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"María García\", \"email\": \"maria@example.com\", \"age\": 28}"
```

### Listar Todos los Usuarios

```bash
curl http://localhost:3000/users
```

### Listar con Paginación

```bash
curl "http://localhost:3000/users?page=1&limit=2"
```

### Obtener Usuario por ID

```bash
# Reemplazar {ID} con el ID real de un usuario
curl http://localhost:3000/users/{ID}
```

### Actualizar Usuario

```bash
# Reemplazar {ID} con el ID real de un usuario
curl -X PUT http://localhost:3000/users/{ID} \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Ana María Martínez\", \"age\": 26}"
```

### Desactivar Usuario (Soft Delete)

```bash
# Reemplazar {ID} con el ID real de un usuario
curl -X PATCH http://localhost:3000/users/{ID}/deactivate
```

### Eliminar Usuario

```bash
# Reemplazar {ID} con el ID real de un usuario
curl -X DELETE http://localhost:3000/users/{ID}
```

## 🛠️ Usando Postman o Thunder Client

### Colección de Requests

1. **GET** `http://localhost:3000/` - Información de la API
2. **GET** `http://localhost:3000/health` - Health check
3. **GET** `http://localhost:3000/users` - Listar usuarios
4. **GET** `http://localhost:3000/users?page=1&limit=5&active=true` - Con filtros
5. **POST** `http://localhost:3000/users` - Crear usuario
   ```json
   {
     "name": "Pedro Sánchez",
     "email": "pedro@example.com",
     "age": 35
   }
   ```
6. **GET** `http://localhost:3000/users/{ID}` - Ver usuario
7. **PUT** `http://localhost:3000/users/{ID}` - Actualizar usuario
   ```json
   {
     "name": "Pedro Antonio Sánchez",
     "age": 36
   }
   ```
8. **PATCH** `http://localhost:3000/users/{ID}/deactivate` - Desactivar
9. **DELETE** `http://localhost:3000/users/{ID}` - Eliminar

## 🔍 Casos de Prueba de Validación

### Email Duplicado
```bash
# Intentar crear un usuario con email existente
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test\", \"email\": \"ana@example.com\"}"

# Respuesta esperada: 409 Conflict
```

### Validación de Campos
```bash
# Nombre muy corto
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"A\", \"email\": \"test@example.com\"}"

# Email inválido
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test User\", \"email\": \"invalid-email\"}"

# Edad fuera de rango
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"Test User\", \"email\": \"test@example.com\", \"age\": 200}"
```

### ID Inválido
```bash
curl http://localhost:3000/users/invalid-id
# Respuesta esperada: 400 Bad Request
```

### Usuario No Encontrado
```bash
curl http://localhost:3000/users/507f1f77bcf86cd799439011
# Respuesta esperada: 404 Not Found (si no existe)
```

## 📊 Verificar Base de Datos

### Usando MongoDB Shell

```bash
# Conectar a MongoDB
mongosh

# Usar la base de datos
use usuarios_db

# Ver todos los usuarios
db.users.find().pretty()

# Contar usuarios
db.users.countDocuments()

# Ver usuarios activos
db.users.find({active: true}).pretty()

# Ver estructura de índices
db.users.getIndexes()
```

## 🎯 Checklist de Funcionalidades

- [ ] Servidor inicia correctamente
- [ ] Health check responde
- [ ] Crear usuario funciona
- [ ] Listar usuarios funciona
- [ ] Paginación funciona
- [ ] Obtener usuario por ID funciona
- [ ] Actualizar usuario funciona
- [ ] Eliminar usuario funciona
- [ ] Soft delete funciona
- [ ] Validaciones funcionan correctamente
- [ ] Email duplicado es rechazado
- [ ] Manejo de errores es consistente
- [ ] Logs aparecen en consola
- [ ] Graceful shutdown funciona (Ctrl+C)

## 🚨 Solución de Problemas

### MongoDB no está corriendo
**Error:** `MongoServerSelectionError: connect ECONNREFUSED`

**Solución:**
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### Puerto 3000 ya en uso
**Error:** `EADDRINUSE: address already in use :::3000`

**Solución:**
```bash
# Cambiar el puerto en .env
PORT=3001

# O matar el proceso que usa el puerto 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>
```

### Dependencias no instaladas
**Error:** `Cannot find module 'express'`

**Solución:**
```bash
npm install
```

## ✅ Criterios de Evaluación Cumplidos

1. ✅ **Endpoint /users** que permite listar, crear y eliminar usuarios
2. ✅ **Conexión a MongoDB** implementada eficientemente
3. ✅ **Buenas prácticas:**
   - Arquitectura modular (MVC)
   - Manejo de errores centralizado
   - Validaciones robustas
   - Connection pooling
   - Graceful shutdown
   - Logging de requests
   - Código limpio y documentado
4. ✅ **Administración eficiente de conexiones:**
   - Pool de conexiones configurado
   - Reconexión automática
   - Cierre correcto al terminar
   - Manejo de eventos de conexión

---

**¡Listo para demostrar en la entrevista! 🎯**

