#!/bin/bash

echo "========================================"
echo "  Setup del Servicio de Usuarios"
echo "========================================"
echo ""

# Colores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}[ERROR]${NC} Node.js no está instalado"
    echo "Por favor instala Node.js desde https://nodejs.org"
    exit 1
fi

echo -e "${GREEN}[OK]${NC} Node.js instalado: $(node --version)"

# Verificar si MongoDB está instalado
if ! command -v mongosh &> /dev/null; then
    echo -e "${YELLOW}[ADVERTENCIA]${NC} MongoDB Shell no encontrado"
    echo "Asegúrate de que MongoDB esté instalado y corriendo"
else
    echo -e "${GREEN}[OK]${NC} MongoDB Shell instalado"
fi

echo ""
echo "[1/4] Creando archivo .env..."

# Crear archivo .env desde el ejemplo
if [ -f .env ]; then
    echo "El archivo .env ya existe. Saltando..."
else
    if [ -f ENV_EXAMPLE.txt ]; then
        cp ENV_EXAMPLE.txt .env
        echo -e "${GREEN}[OK]${NC} Archivo .env creado"
    else
        cat > .env << EOF
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/usuarios_db
DB_POOL_MIN=10
DB_POOL_MAX=100
EOF
        echo -e "${GREEN}[OK]${NC} Archivo .env creado con valores por defecto"
    fi
fi

echo ""
echo "[2/4] Instalando dependencias..."
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}[ERROR]${NC} Falló la instalación de dependencias"
    exit 1
fi

echo ""
echo "[3/4] Verificando MongoDB..."

# Verificar si MongoDB está corriendo
if pgrep -x mongod > /dev/null; then
    echo -e "${GREEN}[OK]${NC} MongoDB está corriendo"
else
    echo -e "${YELLOW}[ADVERTENCIA]${NC} MongoDB no parece estar corriendo"
    echo "Por favor inicia MongoDB con: sudo systemctl start mongod"
fi

echo ""
echo "[4/4] Poblando base de datos con datos de prueba..."
npm run seed

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}[ADVERTENCIA]${NC} No se pudieron insertar datos de prueba"
    echo "Esto puede ser porque MongoDB no está corriendo"
fi

echo ""
echo "========================================"
echo "  Setup Completado!"
echo "========================================"
echo ""
echo "Para iniciar el servidor:"
echo "  npm run dev"
echo ""
echo "El servidor estará disponible en:"
echo "  http://localhost:3000"
echo ""
echo "Para ver la documentación:"
echo "  Abre README.md"
echo ""


