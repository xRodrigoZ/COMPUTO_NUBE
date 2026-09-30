-- SISTEMA INTEGRAL DE GESTIÓN ESCOLAR
-- INSCRIPCIONES, REINSCRIPCIONES Y PAGOS
-- PostgreSQL
-- =========================================================
 
 
-- =========================================================
-- 1. CARRERAS
-- =========================================================
 
CREATE TABLE carreras (
    id_carrera BIGSERIAL PRIMARY KEY,
 
    clave VARCHAR(20) NOT NULL UNIQUE,
 
    nombre VARCHAR(150) NOT NULL,
 
    activo BOOLEAN NOT NULL DEFAULT TRUE,
 
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
 
 
-- =========================================================
-- 2. ALUMNOS
-- =========================================================
 
CREATE TABLE alumnos (
    id_alumno BIGSERIAL PRIMARY KEY,
 
    matricula VARCHAR(20) NOT NULL UNIQUE,
 
    nombre VARCHAR(100) NOT NULL,
 
    apellido_paterno VARCHAR(100) NOT NULL,
 
    apellido_materno VARCHAR(100),
 
    fecha_nacimiento DATE,
 
    correo VARCHAR(150) NOT NULL UNIQUE,
 
    telefono VARCHAR(20),
 
    id_carrera BIGINT NOT NULL,
 
    semestre_actual INTEGER NOT NULL DEFAULT 1,
 
    estatus VARCHAR(20) NOT NULL DEFAULT 'ACTIVO',
 
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_alumno_carrera
        FOREIGN KEY (id_carrera)
        REFERENCES carreras(id_carrera),
 
    CONSTRAINT chk_alumno_semestre
        CHECK (semestre_actual > 0),
 
    CONSTRAINT chk_alumno_estatus
        CHECK (
            estatus IN (
                'ACTIVO',
                'BAJA',
                'EGRESADO'
            )
        )
);
 
 
-- =========================================================
-- 3. PERIODOS ESCOLARES
-- =========================================================
 
CREATE TABLE periodos_escolares (
    id_periodo BIGSERIAL PRIMARY KEY,
 
    nombre VARCHAR(50) NOT NULL,
 
    fecha_inicio DATE NOT NULL,
 
    fecha_fin DATE NOT NULL,
 
    activo BOOLEAN NOT NULL DEFAULT TRUE,
 
    CONSTRAINT chk_periodo_fechas
        CHECK (fecha_fin > fecha_inicio)
);
 
 
-- =========================================================
-- 4. MATERIAS
-- =========================================================
 
CREATE TABLE materias (
    id_materia BIGSERIAL PRIMARY KEY,
 
    clave VARCHAR(20) NOT NULL UNIQUE,
 
    nombre VARCHAR(150) NOT NULL,
 
    creditos INTEGER NOT NULL,
 
    semestre INTEGER NOT NULL,
 
    id_carrera BIGINT NOT NULL,
 
    activo BOOLEAN NOT NULL DEFAULT TRUE,
 
    CONSTRAINT fk_materia_carrera
        FOREIGN KEY (id_carrera)
        REFERENCES carreras(id_carrera),
 
    CONSTRAINT chk_materia_creditos
        CHECK (creditos > 0),
 
    CONSTRAINT chk_materia_semestre
        CHECK (semestre > 0)
);
 
 
-- =========================================================
-- 5. GRUPOS
-- =========================================================
 
CREATE TABLE grupos (
    id_grupo BIGSERIAL PRIMARY KEY,
 
    nombre VARCHAR(20) NOT NULL,
 
    semestre INTEGER NOT NULL,
 
    id_carrera BIGINT NOT NULL,
 
    id_periodo BIGINT NOT NULL,
 
    activo BOOLEAN NOT NULL DEFAULT TRUE,
 
    CONSTRAINT fk_grupo_carrera
        FOREIGN KEY (id_carrera)
        REFERENCES carreras(id_carrera),
 
    CONSTRAINT fk_grupo_periodo
        FOREIGN KEY (id_periodo)
        REFERENCES periodos_escolares(id_periodo),
 
    CONSTRAINT chk_grupo_semestre
        CHECK (semestre > 0),
 
    CONSTRAINT uk_grupo_periodo
        UNIQUE (nombre, id_periodo)
);
 
 
-- =========================================================
-- 6. INSCRIPCIONES
-- =========================================================
 
CREATE TABLE inscripciones (
    id_inscripcion BIGSERIAL PRIMARY KEY,
 
    id_alumno BIGINT NOT NULL,
 
    id_periodo BIGINT NOT NULL,
 
    id_grupo BIGINT,
 
    tipo VARCHAR(20) NOT NULL,
 
    estado VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
 
    fecha_inicio TIMESTAMP,
 
    fecha_finalizacion TIMESTAMP,
 
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_inscripcion_alumno
        FOREIGN KEY (id_alumno)
        REFERENCES alumnos(id_alumno),
 
    CONSTRAINT fk_inscripcion_periodo
        FOREIGN KEY (id_periodo)
        REFERENCES periodos_escolares(id_periodo),
 
    CONSTRAINT fk_inscripcion_grupo
        FOREIGN KEY (id_grupo)
        REFERENCES grupos(id_grupo),
 
    CONSTRAINT chk_inscripcion_tipo
        CHECK (
            tipo IN (
                'INSCRIPCION',
                'REINSCRIPCION'
            )
        ),
 
    CONSTRAINT chk_inscripcion_estado
        CHECK (
            estado IN (
                'PENDIENTE',
                'PAGADA',
                'COMPLETADA',
                'CANCELADA'
            )
        ),
 
    CONSTRAINT uk_alumno_periodo
        UNIQUE (id_alumno, id_periodo)
);
 
 
-- =========================================================
-- 7. DETALLE DE INSCRIPCIONES
-- =========================================================
 
CREATE TABLE detalle_inscripciones (
    id_detalle BIGSERIAL PRIMARY KEY,
 
    id_inscripcion BIGINT NOT NULL,
 
    id_materia BIGINT NOT NULL,
 
    estado VARCHAR(20) NOT NULL DEFAULT 'INSCRITA',
 
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_detalle_inscripcion
        FOREIGN KEY (id_inscripcion)
        REFERENCES inscripciones(id_inscripcion)
        ON DELETE CASCADE,
 
    CONSTRAINT fk_detalle_materia
        FOREIGN KEY (id_materia)
        REFERENCES materias(id_materia),
 
    CONSTRAINT chk_detalle_estado
        CHECK (
            estado IN (
                'INSCRITA',
                'BAJA',
                'ACREDITADA',
                'NO_ACREDITADA'
            )
        ),
 
    CONSTRAINT uk_inscripcion_materia
        UNIQUE (
            id_inscripcion,
            id_materia
        )
);
 
 
-- =========================================================
-- 8. HISTORIAL DE MATERIAS
-- =========================================================
 
CREATE TABLE historial_materias (
    id_historial BIGSERIAL PRIMARY KEY,
 
    id_alumno BIGINT NOT NULL,
 
    id_materia BIGINT NOT NULL,
 
    id_inscripcion BIGINT NOT NULL,
 
    numero_oportunidad INTEGER NOT NULL,
 
    resultado VARCHAR(20) NOT NULL DEFAULT 'CURSANDO',
 
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_historial_alumno
        FOREIGN KEY (id_alumno)
        REFERENCES alumnos(id_alumno),
 
    CONSTRAINT fk_historial_materia
        FOREIGN KEY (id_materia)
        REFERENCES materias(id_materia),
 
    CONSTRAINT fk_historial_inscripcion
        FOREIGN KEY (id_inscripcion)
        REFERENCES inscripciones(id_inscripcion)
        ON DELETE CASCADE,
 
    CONSTRAINT chk_numero_oportunidad
        CHECK (
            numero_oportunidad BETWEEN 1 AND 3
        ),
 
    CONSTRAINT chk_historial_resultado
        CHECK (
            resultado IN (
                'CURSANDO',
                'APROBADA',
                'REPROBADA',
                'BAJA'
            )
        ),
 
    CONSTRAINT uk_historial_inscripcion_materia
        UNIQUE (
            id_inscripcion,
            id_materia
        )
);
 
 
-- =========================================================
-- 9. PAGOS
-- =========================================================
 
CREATE TABLE pagos (
    id_pago BIGSERIAL PRIMARY KEY,
 
    id_alumno BIGINT NOT NULL,
 
    id_inscripcion BIGINT NOT NULL,
 
    referencia_pago VARCHAR(100) NOT NULL UNIQUE,
 
    clave_idempotencia VARCHAR(100) NOT NULL UNIQUE,
 
    monto NUMERIC(12,2) NOT NULL,
 
    moneda VARCHAR(3) NOT NULL DEFAULT 'MXN',
 
    concepto VARCHAR(100) NOT NULL DEFAULT 'INSCRIPCION',
 
    estado VARCHAR(30) NOT NULL DEFAULT 'PENDIENTE',
 
    descripcion VARCHAR(255),
 
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    fecha_actualizacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    fecha_pago TIMESTAMP,
 
    CONSTRAINT fk_pago_alumno
        FOREIGN KEY (id_alumno)
        REFERENCES alumnos(id_alumno),
 
    CONSTRAINT fk_pago_inscripcion
        FOREIGN KEY (id_inscripcion)
        REFERENCES inscripciones(id_inscripcion),
 
    CONSTRAINT chk_pago_monto
        CHECK (
            monto > 0
        ),
 
    CONSTRAINT chk_pago_estado
        CHECK (
            estado IN (
                'PENDIENTE',
                'PROCESANDO',
                'APROBADO',
                'RECHAZADO',
                'CANCELADO'
            )
        ),
 
    CONSTRAINT chk_pago_concepto
        CHECK (
            concepto IN (
                'INSCRIPCION',
                'REINSCRIPCION'
            )
        )
);
 
 
-- =========================================================
-- 10. TRANSACCIONES / HISTORIAL DE PAGOS
-- =========================================================
 
 
CREATE TABLE transacciones (
    id_transaccion BIGSERIAL PRIMARY KEY,
 
    id_pago BIGINT NOT NULL,
 
    numero_intento INTEGER NOT NULL,
 
    estado_anterior VARCHAR(30),
 
    estado_nuevo VARCHAR(30) NOT NULL,
 
    codigo_respuesta VARCHAR(50),
 
    mensaje_respuesta VARCHAR(255),
 
    fecha_transaccion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_transaccion_pago
        FOREIGN KEY (id_pago)
        REFERENCES pagos(id_pago)
        ON DELETE CASCADE,
 
    CONSTRAINT chk_numero_intento
        CHECK (
            numero_intento > 0
        )
);
 
 
-- =========================================================
-- 11. EVENTOS DE PAGO
-- =========================================================
 
CREATE TABLE eventos_pago (
    id_evento BIGSERIAL PRIMARY KEY,
 
    id_pago BIGINT NOT NULL,
 
    tipo_evento VARCHAR(50) NOT NULL,
 
    descripcion VARCHAR(500),
 
    datos JSONB,
 
    fecha_evento TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
 
    CONSTRAINT fk_evento_pago
        FOREIGN KEY (id_pago)
        REFERENCES pagos(id_pago)
        ON DELETE CASCADE
);
 
 
-- =========================================================
-- 12. ÍNDICES
-- =========================================================
 
CREATE INDEX idx_alumnos_carrera
ON alumnos(id_carrera);
 
CREATE INDEX idx_alumnos_estatus
ON alumnos(estatus);
 
CREATE INDEX idx_materias_carrera
ON materias(id_carrera);
 
CREATE INDEX idx_grupos_periodo
ON grupos(id_periodo);
 
CREATE INDEX idx_inscripciones_alumno
ON inscripciones(id_alumno);
 
CREATE INDEX idx_inscripciones_periodo
ON inscripciones(id_periodo);
 
CREATE INDEX idx_inscripciones_estado
ON inscripciones(estado);
 
CREATE INDEX idx_historial_alumno
ON historial_materias(id_alumno);
 
CREATE INDEX idx_historial_materia
ON historial_materias(id_materia);
 
CREATE INDEX idx_historial_inscripcion
ON historial_materias(id_inscripcion);
 
CREATE INDEX idx_pagos_alumno
ON pagos(id_alumno);
 
CREATE INDEX idx_pagos_inscripcion
ON pagos(id_inscripcion);
 
CREATE INDEX idx_pagos_estado
ON pagos(estado);
 
CREATE INDEX idx_pagos_fecha
ON pagos(fecha_creacion);
 
CREATE INDEX idx_transacciones_pago
ON transacciones(id_pago);
 
CREATE INDEX idx_eventos_pago
ON eventos_pago(id_pago);
 