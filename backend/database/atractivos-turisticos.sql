
-- ==========================================
-- MODULO: ATRACTIVOS TURISTICOS
-- ==========================================

-- 1. Categorias de atractivos
CREATE TABLE categorias_atractivo (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL UNIQUE,
    descripcion TEXT
);

-- 2. Atractivos turisticos
CREATE TABLE atractivos_turisticos (
    id SERIAL PRIMARY KEY,
    categoria_id INTEGER NOT NULL
        REFERENCES categorias_atractivo(id),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    direccion VARCHAR(200) NOT NULL,
    latitud NUMERIC(10,7),
    longitud NUMERIC(10,7),
    horario_visita VARCHAR(150),
    costo_entrada NUMERIC(10,2),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_latitud
        CHECK (latitud IS NULL OR latitud BETWEEN -90 AND 90),

    CONSTRAINT chk_longitud
        CHECK (longitud IS NULL OR longitud BETWEEN -180 AND 180),

    CONSTRAINT chk_costo
        CHECK (costo_entrada IS NULL OR costo_entrada >= 0)
);

-- 3. Categorias iniciales
INSERT INTO categorias_atractivo (nombre, descripcion)
VALUES
    ('Historico-cultural', 'Monumentos y lugares de valor historico y cultural'),
    ('Natural', 'Espacios naturales y paisajes turisticos'),
    ('Religioso', 'Templos y lugares de importancia religiosa'),
    ('Arqueologico', 'Restos y sitios de importancia arqueologica'),
    ('Recreativo', 'Espacios destinados a actividades recreativas');

-- 4. Indice para consultas por categoria
CREATE INDEX idx_atractivos_categoria
ON atractivos_turisticos(categoria_id);

-- 5. Indice para consultas de atractivos activos
CREATE INDEX idx_atractivos_estado
ON atractivos_turisticos(estado);
