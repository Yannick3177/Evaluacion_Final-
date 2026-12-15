-- Esquema inicial para Aula Clara (MySQL 8.4).
-- Hibernate valida y actualiza estas tablas al iniciar la aplicación.

CREATE DATABASE IF NOT EXISTS aula_clara
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;

USE aula_clara;

CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT NOT NULL AUTO_INCREMENT,
    correo VARCHAR(160) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    creado_en DATETIME(6) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_usuarios_correo UNIQUE (correo)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS estudiantes (
    id BIGINT NOT NULL AUTO_INCREMENT,
    codigo VARCHAR(20) NOT NULL,
    dni VARCHAR(8) NOT NULL,
    nombres VARCHAR(80) NOT NULL,
    apellidos VARCHAR(80) NOT NULL,
    correo_electronico VARCHAR(160) NOT NULL,
    carrera_profesional VARCHAR(120) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_estudiante_codigo UNIQUE (codigo),
    CONSTRAINT uk_estudiante_dni UNIQUE (dni),
    CONSTRAINT uk_estudiante_correo UNIQUE (correo_electronico)
) ENGINE=InnoDB;
