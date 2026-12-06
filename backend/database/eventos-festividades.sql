-- ============================================
-- MODULO: EVENTOS Y FESTIVIDADES
-- SISTEMA TURISTICO DE HUAMANGA
-- ============================================

CREATE TABLE eventos_turisticos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    tipo VARCHAR(80) NOT NULL,
    lugar VARCHAR(200) NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    horario VARCHAR(150),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_fechas_evento
        CHECK (fecha_fin >= fecha_inicio)
);

-- Indice para consultar eventos activos
CREATE INDEX idx_eventos_estado
ON eventos_turisticos(estado);

-- Indice para consultar eventos por fecha
CREATE INDEX idx_eventos_fecha
ON eventos_turisticos(fecha_inicio, fecha_fin);