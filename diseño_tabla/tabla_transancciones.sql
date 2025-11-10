CREATE TABLE transacciones (
    id_transaccion BIGSERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE NOT NULL,
    id_cuenta_origen INTEGER NOT NULL REFERENCES cuentas(id_cuenta) ON DELETE RESTRICT,
    id_cuenta_destino INTEGER REFERENCES cuentas(id_cuenta) ON DELETE RESTRICT,
    id_tipo_transaccion INTEGER NOT NULL REFERENCES tipos_transaccion(id_tipo_transaccion),
    id_estado INTEGER NOT NULL REFERENCES estados_transaccion(id_estado),
    
    monto DECIMAL(15,2) NOT NULL CHECK (monto > 0),
    moneda CHAR(3) NOT NULL DEFAULT 'USD',
    comision DECIMAL(15,2) DEFAULT 0.00 CHECK (comision >= 0),
    impuesto DECIMAL(15,2) DEFAULT 0.00 CHECK (impuesto >= 0),
    monto_total DECIMAL(15,2) GENERATED ALWAYS AS (monto + comision + impuesto) STORED,
    
    saldo_origen_antes DECIMAL(15,2),
    saldo_origen_despues DECIMAL(15,2),
    saldo_destino_antes DECIMAL(15,2),
    saldo_destino_despues DECIMAL(15,2),
    
    referencia VARCHAR(100),
    descripcion TEXT,
    codigo_autorizacion VARCHAR(50),
    ip_origen INET,
    dispositivo VARCHAR(100),
    ubicacion VARCHAR(200),
    
    metadata JSONB,
    
    fecha_transaccion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_procesamiento TIMESTAMP,
    fecha_completado TIMESTAMP,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    id_transaccion_original BIGINT REFERENCES transacciones(id_transaccion),
    
    CONSTRAINT cuentas_diferentes CHECK (
        id_cuenta_destino IS NULL OR id_cuenta_origen != id_cuenta_destino
    ),
    CONSTRAINT fecha_procesamiento_valida CHECK (
        fecha_procesamiento IS NULL OR fecha_procesamiento >= fecha_transaccion
    ),
    CONSTRAINT fecha_completado_valida CHECK (
        fecha_completado IS NULL OR fecha_completado >= fecha_transaccion
    )
);

CREATE TABLE cuentas (
    id_cuenta SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE NOT NULL,
    id_usuario INTEGER NOT NULL REFERENCES usuarios(id_usuario) ON DELETE RESTRICT,
    id_tipo_cuenta INTEGER NOT NULL REFERENCES tipos_cuenta(id_tipo_cuenta),
    numero_cuenta VARCHAR(50) UNIQUE NOT NULL,
    moneda CHAR(3) NOT NULL DEFAULT 'USD' CHECK (moneda IN ('USD', 'EUR', 'PEN', 'MXN', 'COP', 'ARS')),
    saldo_actual DECIMAL(15,2) DEFAULT 0.00 NOT NULL CHECK (saldo_actual >= 0),
    saldo_disponible DECIMAL(15,2) DEFAULT 0.00 NOT NULL CHECK (saldo_disponible >= 0),
    fecha_apertura DATE DEFAULT CURRENT_DATE,
    fecha_cierre DATE,
    estado VARCHAR(20) DEFAULT 'ACTIVA' CHECK (estado IN ('ACTIVA', 'BLOQUEADA', 'CERRADA', 'SUSPENDIDA')),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT saldo_disponible_valido CHECK (saldo_disponible <= saldo_actual),
    CONSTRAINT fecha_cierre_valida CHECK (fecha_cierre IS NULL OR fecha_cierre >= fecha_apertura)
);

CREATE TABLE tipos_transaccion (
    id_tipo_transaccion SERIAL PRIMARY KEY,
    codigo VARCHAR(30) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    requiere_cuenta_destino BOOLEAN DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE estados_transaccion (
    id_estado SERIAL PRIMARY KEY,
    codigo VARCHAR(30) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    es_final BOOLEAN DEFAULT FALSE,
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    uuid UUID DEFAULT uuid_generate_v4() UNIQUE NOT NULL,
    nombre_completo VARCHAR(200) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    documento_identidad VARCHAR(50) UNIQUE NOT NULL,
    tipo_documento VARCHAR(20) NOT NULL CHECK (tipo_documento IN ('DNI', 'PASAPORTE', 'RUC', 'CEDULA')),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    CONSTRAINT email_formato CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$')
);