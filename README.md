# Aula Clara

Aplicación académica para registrar y administrar estudiantes. La solución está dividida en `backend` (Spring Boot, JWT y MySQL) y `frontend` (React).

## Requisitos

- Java 21 y Maven 3.9+
- Node.js 20 o superior
- Docker Desktop, o una instancia local de MySQL 8

## Puesta en marcha

1. Inicia MySQL con `docker compose up -d mysql`.
2. En `backend`, copia `.env.example` a `.env` o configura las variables indicadas en el archivo. Ejecuta `mvn spring-boot:run`.
3. En `frontend`, ejecuta `npm install` y `npm run dev`.
4. Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

La API está en `http://localhost:8080/api`; la documentación de rutas y el usuario inicial se detallan más abajo conforme se completen los módulos.

## Estructura

```text
backend/   API REST, autenticación y persistencia
frontend/  interfaz web React
```
