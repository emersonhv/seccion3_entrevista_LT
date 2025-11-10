@echo off
echo ========================================
echo   Setup del Servicio de Usuarios
echo ========================================
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js no esta instalado
    echo Por favor instala Node.js desde https://nodejs.org
    pause
    exit /b 1
)

echo [OK] Node.js instalado

REM Verificar si MongoDB está instalado
mongosh --version >nul 2>&1
if errorlevel 1 (
    echo [ADVERTENCIA] MongoDB Shell no encontrado
    echo Asegurate de que MongoDB este instalado y corriendo
) else (
    echo [OK] MongoDB Shell instalado
)

echo.
echo [1/4] Creando archivo .env...

REM Crear archivo .env desde el ejemplo
if exist .env (
    echo El archivo .env ya existe. Saltando...
) else (
    if exist ENV_EXAMPLE.txt (
        copy ENV_EXAMPLE.txt .env >nul
        echo [OK] Archivo .env creado
    ) else (
        echo PORT=3000 > .env
        echo NODE_ENV=development >> .env
        echo MONGODB_URI=mongodb://localhost:27017/usuarios_db >> .env
        echo DB_POOL_MIN=10 >> .env
        echo DB_POOL_MAX=100 >> .env
        echo [OK] Archivo .env creado con valores por defecto
    )
)

echo.
echo [2/4] Instalando dependencias...
call npm install

if errorlevel 1 (
    echo [ERROR] Fallo la instalacion de dependencias
    pause
    exit /b 1
)

echo.
echo [3/4] Verificando MongoDB...
net start | find "MongoDB" >nul
if errorlevel 1 (
    echo [ADVERTENCIA] MongoDB no parece estar corriendo
    echo Intentando iniciar MongoDB...
    net start MongoDB >nul 2>&1
    if errorlevel 1 (
        echo [ADVERTENCIA] No se pudo iniciar MongoDB automaticamente
        echo Por favor inicia MongoDB manualmente con: net start MongoDB
    ) else (
        echo [OK] MongoDB iniciado
    )
) else (
    echo [OK] MongoDB esta corriendo
)

echo.
echo [4/4] Poblando base de datos con datos de prueba...
call npm run seed

if errorlevel 1 (
    echo [ADVERTENCIA] No se pudieron insertar datos de prueba
    echo Esto puede ser porque MongoDB no esta corriendo
)

echo.
echo ========================================
echo   Setup Completado!
echo ========================================
echo.
echo Para iniciar el servidor:
echo   npm run dev
echo.
echo El servidor estara disponible en:
echo   http://localhost:3000
echo.
echo Para ver la documentacion:
echo   Abre README.md
echo.
pause


