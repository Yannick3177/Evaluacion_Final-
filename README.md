# Aula Clara

Aula Clara es una aplicación web académica para registrar y administrar estudiantes. El proyecto cumple la evaluación final de Desarrollo de Aplicaciones Web y está separado en una API Java y una interfaz React.

## Tecnologías

- **Backend:** Java 21, Spring Boot 3.4, Spring Security, Spring Data JPA y JWT.
- **Base de datos:** MySQL 8.4.
- **Frontend:** React 18, Vite, Axios y CSS responsive.
- **Contraseñas:** se almacenan como hash BCrypt. El token JWT se conserva en `LocalStorage`.

## Requisitos para ejecutar

- JDK 21 o superior.
- Maven 3.9 o superior.
- Node.js 20 o superior y npm.
- Docker Desktop con Docker Compose, o una instalación local de MySQL 8.

## Inicio rápido con Docker

Desde la raíz del proyecto, inicia la base de datos:

```powershell
docker compose up -d mysql
```

El esquema SQL está en [`backend/database/schema.sql`](backend/database/schema.sql). Al iniciar, Hibernate también crea o actualiza las tablas.

En una terminal, inicia el backend:

```powershell
cd backend
mvn spring-boot:run
```

En otra terminal, inicia el frontend:

```powershell
cd frontend
npm ci
npm run dev
```

Abre la dirección que muestra Vite; normalmente es `http://localhost:5173`. La API escucha en `http://localhost:8080/api`.

La configuración local está en `backend/.env.example`. Si necesitas cambiar los valores, desde `backend` copia el archivo a `.env` y edita sus propiedades. No subas secretos reales al repositorio. Los valores incluidos en Compose son solo para desarrollo local.

Antes de desplegar la aplicación, cambia las contraseñas de MySQL y configura un `JWT_SECRET` propio en Base64 con al menos 32 bytes.

No se crea una cuenta inicial. Registra la primera cuenta desde la pantalla de inicio de sesión.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Emisión y validación de tokens JWT para proteger la API.
- Alta, consulta, edición y eliminación de estudiantes.
- Búsqueda por código, DNI, nombre, apellido, correo o carrera.
- Interfaz adaptable a escritorio y móvil.
- Validación de DNI de ocho dígitos y unicidad de código, DNI y correo.

Cada estudiante tiene estos datos: `id`, `codigo`, `dni`, `nombres`, `apellidos`, `correoElectronico` y `carreraProfesional`.

## Rutas de la API

Las rutas de autenticación son públicas. Las rutas de estudiantes requieren el encabezado `Authorization: Bearer <token>`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Registra una cuenta y devuelve un JWT. |
| `POST` | `/api/auth/login` | Valida las credenciales y devuelve un JWT. |
| `GET` | `/api/students` | Lista estudiantes. |
| `POST` | `/api/students` | Registra un estudiante. |
| `PUT` | `/api/students/{id}` | Actualiza un estudiante. |
| `DELETE` | `/api/students/{id}` | Elimina un estudiante. |

Ejemplo del cuerpo para crear o actualizar un estudiante:

```json
{
  "codigo": "20240125",
  "dni": "12345678",
  "nombres": "Lucía",
  "apellidos": "Quispe Rojas",
  "correoElectronico": "lucia.quispe@example.com",
  "carreraProfesional": "Ingeniería de Sistemas"
}
```

## Comprobación del flujo

Con MySQL y el backend activos, ejecuta desde la raíz en PowerShell:

```powershell
./scripts/smoke-api.ps1
```

El guion usa cuentas de prueba únicas y comprueba que las peticiones sin token y las credenciales incorrectas se rechacen, además del registro, login y CRUD completo.

La interfaz también se puede compilar para producción:

```powershell
cd frontend
npm run build
```

## Estructura del proyecto

```text
backend/
  database/schema.sql       Esquema MySQL
  src/main/java/            API, autenticación, seguridad y entidades
  src/main/resources/       Configuración de Spring Boot
frontend/
  src/                      Aplicación React, API y estilos
scripts/
  smoke-api.ps1             Comprobación manual de los endpoints
compose.yaml                Servicio local de MySQL
```
