# Aula Clara

Aplicación académica para registrar y administrar estudiantes. La solución está dividida en `backend` (Spring Boot, JWT y MySQL) y `frontend` (React).

## Requisitos

- Java 21 y Maven 3.9+
- Node.js 20 o superior
- Docker Desktop, o una instancia local de MySQL 8

## Puesta en marcha

1. Inicia MySQL con `docker compose up -d mysql`.
2. El esquema está en `backend/database/schema.sql`; la aplicación también crea y actualiza las tablas al iniciar. En `backend`, puedes copiar `.env.example` a `.env` y ajustar sus valores. Ejecuta `mvn spring-boot:run`.
3. En `frontend`, ejecuta `npm install` y `npm run dev`.
4. Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

Con ambos servicios activos, puedes recorrer el flujo de registro, login y CRUD con `./scripts/smoke-api.ps1` desde PowerShell. El script usa un correo de prueba único en cada ejecución.

La API está en `http://localhost:8080/api`. No se crea una cuenta docente por defecto: el primer usuario se registra desde la pantalla de acceso.

## Rutas principales

| Método | Ruta | Acceso | Uso |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Público | Crear cuenta y recibir JWT |
| POST | `/api/auth/login` | Público | Iniciar sesión y recibir JWT |
| GET | `/api/students` | JWT | Listar estudiantes |
| POST | `/api/students` | JWT | Registrar estudiante |
| PUT | `/api/students/{id}` | JWT | Actualizar estudiante |
| DELETE | `/api/students/{id}` | JWT | Eliminar estudiante |

Las credenciales de ejemplo de MySQL sirven solo para desarrollo local. Para un despliegue, define contraseñas propias y un `JWT_SECRET` Base64 de al menos 32 bytes.

## Estructura

```text
backend/   API REST, autenticación y persistencia
frontend/  interfaz web React
```
