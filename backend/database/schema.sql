
-- ============================================
-- SISTEMA INTEGRAL DE GESTIÓN TURÍSTICA
-- HUAMANGA
-- Base de datos: turismo_huamanga
-- ============================================

-- 1. Tabla de roles
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(30) NOT NULL UNIQUE,
    descripcion VARCHAR(150)
);

-- 2. Tabla de usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(150) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    rol_id INTEGER NOT NULL REFERENCES roles(id),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabla de prestadores turísticos
CREATE TABLE prestadores (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL UNIQUE REFERENCES usuarios(id),
    razon_social VARCHAR(150) NOT NULL,
    telefono VARCHAR(20),
    direccion VARCHAR(200),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabla de categorías de establecimientos
CREATE TABLE categorias_establecimiento (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL UNIQUE,
    descripcion TEXT
);

-- 5. Tabla de establecimientos
CREATE TABLE establecimientos (
    id SERIAL PRIMARY KEY,
    prestador_id INTEGER NOT NULL REFERENCES prestadores(id),
    categoria_id INTEGER NOT NULL REFERENCES categorias_establecimiento(id),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    direccion VARCHAR(200) NOT NULL,
    telefono VARCHAR(20),
    correo VARCHAR(150),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 6. Tabla de categorías de servicios
CREATE TABLE categorias_servicio (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL UNIQUE,
    descripcion TEXT
);

-- 7. Tabla de servicios turísticos
CREATE TABLE servicios_turisticos (
    id SERIAL PRIMARY KEY,
    establecimiento_id INTEGER NOT NULL REFERENCES establecimientos(id),
    categoria_id INTEGER NOT NULL REFERENCES categorias_servicio(id),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio_referencial NUMERIC(10,2),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
