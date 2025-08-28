## Proyecto: Reservas de Recursos del Campus (React + Express, SQL definido)

### Idea del proyecto
Aplicación web para gestionar la reserva de recursos del campus universitario (salas de estudio, proyectores, laboratorios, equipos). Los usuarios pueden explorar recursos disponibles, ver detalles y crear reservas en franjas horarias.

### Objetivo
- Facilitar la organización y disponibilidad de recursos compartidos del campus.
- Reducir conflictos y solapamientos de reservas con reglas claras.
- Proveer visibilidad del uso de recursos para la administración.

### Justificación
Hoy las reservas suelen gestionarse por correos o procesos manuales, generando confusiones y poca trazabilidad. Un sistema centralizado reduce dobles reservas, agiliza la experiencia del estudiante y entrega métricas útiles para decisiones (picos de uso, recursos más demandados).

### Arquitectura
- Frontend: React (Vite) – SPA que consulta `/api` (proxy a `http://localhost:4000`).
- Backend: Node.js + Express – API REST con endpoints de salud, recursos y reservas (persistencia temporal en memoria para demo).
- Base de datos: Esquema SQL definido en `database/schema.sql` (no montado). Orientado a PostgreSQL/MySQL.

### Endpoints iniciales
- `GET /api/health` – Estado del servicio.
- `GET /api/resources` – Lista de recursos.
- `GET /api/bookings` – Lista de reservas.
- `POST /api/bookings` – Crea una reserva (validación básica y antisolape en memoria).
- `DELETE /api/bookings/:id` – Cancela una reserva.

### Entidades (SQL)
- `users`: usuarios (estudiantes/administradores).
- `resource_types`: tipos de recursos (sala, proyector...).
- `resources`: recursos concretos.
- `bookings`: reservas con inicio y fin.

Nota: La validación de solapamiento se maneja en la capa de aplicación en esta versión; en SQL se agregan índices y unicidades básicas para performance.

---

## Guía de instalación

### Requisitos
- Node.js 18+
- npm (o pnpm/yarn)

### Backend
```
cd backend
npm install
# Crea un archivo .env si deseas cambiar el puerto
# PORT=4000
npm run dev
```
Servirá en `http://localhost:4000`.

### Frontend
```
cd frontend
npm install
npm run dev
```
Abrirá `http://localhost:5173` y proxiará `/api` al backend.

---

## Flujo de uso (demo)
1. Abrir el frontend y ver la página de inicio.
2. Ir a Recursos para listar y filtrar recursos.
3. Ir a Reservas para ver y crear nuevas reservas.

## Cómo explicarlo (presentación)
- Problema: reservas dispersas y poco controladas generan ineficiencia.
- Solución: plataforma única con catálogo de recursos y reservas con reglas claras.
- Impacto: mejora la experiencia estudiantil y provee datos para decisiones.
- Escalabilidad: esquema SQL preparado para crecer; el backend puede migrar de memoria a DB real sin romper el contrato del frontend.

## Estructura del repo
```
backend/
  src/
    server.js
  package.json
frontend/
  index.html
  src/
    main.jsx
    App.jsx
    pages/
      Home.jsx
      Resources.jsx
      Bookings.jsx
    components/
      Navbar.jsx
  package.json
  vite.config.js
database/
  schema.sql
```

## Próximos pasos sugeridos
- Autenticación (JWT) y roles (admin/estudiante).
- Persistencia real en la base de datos.
- Validación de solapamientos en SQL (según motor) o procedimientos almacenados.
- Tests end-to-end (Playwright) e integración continua.


