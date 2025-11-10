# ⚡ Quick Start - Inicio Rápido

## 🚀 Setup Automático (Recomendado)

### Windows
```bash
setup.bat
```

### Linux/Mac
```bash
chmod +x setup.sh
./setup.sh
```

El script automático:
- ✅ Crea el archivo .env
- ✅ Instala dependencias
- ✅ Verifica MongoDB
- ✅ Puebla la base de datos

---

## 📝 Setup Manual (En 5 Pasos)

### 1️⃣ Instalar dependencias
```bash
npm install
```

### 2️⃣ Crear archivo .env
```bash
# Windows
copy ENV_EXAMPLE.txt .env

# Linux/Mac
cp ENV_EXAMPLE.txt .env
```

### 3️⃣ Asegurar que MongoDB está corriendo
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 4️⃣ Poblar base de datos (opcional)
```bash
npm run seed
```

### 5️⃣ Iniciar servidor
```bash
npm run dev
```

## ✅ Verificar que Funciona

Abrir navegador en: http://localhost:3000

O ejecutar:
```bash
curl http://localhost:3000/health
```

## 🧪 Probar los Endpoints

### Crear un usuario
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"age\":30}"
```

### Listar usuarios
```bash
curl http://localhost:3000/users
```

### Obtener usuario por ID (reemplazar ID_AQUI)
```bash
curl http://localhost:3000/users/ID_AQUI
```

### Actualizar usuario (reemplazar ID_AQUI)
```bash
curl -X PUT http://localhost:3000/users/ID_AQUI \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Updated Name\",\"age\":31}"
```

### Eliminar usuario (reemplazar ID_AQUI)
```bash
curl -X DELETE http://localhost:3000/users/ID_AQUI
```

## 📁 Archivos Importantes

- `src/server.js` - Punto de entrada del servidor
- `src/routes/userRoutes.js` - Definición de endpoints
- `src/controllers/userController.js` - Lógica de negocio
- `src/models/User.js` - Schema de MongoDB
- `README.md` - Documentación completa
- `test-requests.http` - Ejemplos de peticiones HTTP

## 🆘 Problemas Comunes

### MongoDB no conecta
```bash
# Verificar que MongoDB está corriendo
mongosh

# Si no está, iniciarlo:
net start MongoDB  # Windows
sudo systemctl start mongod  # Linux
```

### Puerto en uso
Cambiar el `PORT` en el archivo `.env` a otro número (ej: 3001)

### Dependencias no instaladas
```bash
npm install
```

## 🎯 Siguiente Paso

Ver `README.md` para documentación completa y `RESUMEN_TECNICO.md` para detalles técnicos.

---

**¡Listo para la entrevista! 💪**

