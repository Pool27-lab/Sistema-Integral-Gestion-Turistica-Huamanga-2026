
-- ==========================================
-- MODULO: RUTAS Y UBICACIONES TURISTICAS
-- ==========================================

-- 1. Tabla de rutas turisticas
CREATE TABLE rutas_turisticas (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    duracion_estimada VARCHAR(100),
    distancia_km NUMERIC(8,2),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_distancia
        CHECK (distancia_km IS NULL OR distancia_km >= 0)
);

-- 2. Tabla de ubicaciones de cada ruta
CREATE TABLE ubicaciones_ruta (
    id SERIAL PRIMARY KEY,
    ruta_id INTEGER NOT NULL
        REFERENCES rutas_turisticas(id),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    direccion VARCHAR(200),
    latitud NUMERIC(10,7),
    longitud NUMERIC(10,7),
    orden_visita INTEGER NOT NULL,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_orden_visita
        CHECK (orden_visita > 0),

    CONSTRAINT chk_latitud_ruta
        CHECK (latitud IS NULL OR latitud BETWEEN -90 AND 90),

    CONSTRAINT chk_longitud_ruta
        CHECK (longitud IS NULL OR longitud BETWEEN -180 AND 180),

    CONSTRAINT uq_ruta_orden
        UNIQUE (ruta_id, orden_visita)
);

-- 3. Indice para buscar ubicaciones por ruta
CREATE INDEX idx_ubicaciones_ruta
ON ubicaciones_ruta(ruta_id);

-- 4. Indice para consultar rutas activas
CREATE INDEX idx_rutas_estado
ON rutas_turisticas(estado);
